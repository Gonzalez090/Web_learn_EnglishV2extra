import "server-only";

import { spawn } from "node:child_process";

import ffmpegPath from "ffmpeg-static";

import { looksLikeMp3 } from "./tts-provider";

/**
 * ปรับไฟล์เสียงให้ตรงมาตรฐาน spec "ไฟล์สื่อ": MP3 mono 48kbps · ตัดเงียบหัวท้าย · normalize ความดัง
 * ใช้ ffmpeg จาก ffmpeg-static (devDependency, GPL — ใช้แปลงไฟล์ในเครื่อง dev เท่านั้น ไม่ได้ติดไปกับเว็บ)
 * ส่ง/รับผ่าน stdin/stdout (ไม่สร้างไฟล์ชั่วคราว)
 */

const TIMEOUT_MS = 30_000;
const MAX_OUTPUT_BYTES = 5 * 1024 * 1024;

/** เงียบที่ต่ำกว่า -50dB หัว/ท้ายถูกตัด แต่เหลือไว้ 50ms กันพยัญชนะต้น/ท้ายขาด */
const TRIM = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05";
/**
 * บีบช่วงความดังก่อน (เสียง TTS บางไฟล์มี peak สูงเทียบกับความดังเฉลี่ย → loudnorm ยกขึ้นไม่ถึงเป้าเพราะชนเพดาน TP)
 * ผลวัด Stage 1 (Kokoro, 640 ไฟล์ — 5.5): ไม่มี compressor -23.8 ถึง -15.9 LUFS (±1 LU 267 ไฟล์)
 * → มี compressor -21.5 ถึง -15.6 เฉลี่ย -16.8 (±1 LU 486 ไฟล์) · ไม่มี clipping · บีบแรงกว่านี้เสียงพูดจะแบน
 */
const COMPRESS = "acompressor=threshold=-24dB:ratio=4:attack=5:release=80:makeup=2";
/**
 * EBU R128: ทุกไฟล์ดังเท่ากัน (-16 LUFS เหมาะกับเสียงพูดบนเว็บ/มือถือ)
 * TP -2: mp3 encoder ทำ peak เพิ่มราว 0.5–0.8 dB (TP -1.5 เคยได้ peak -0.7 dBTP) → ให้ไฟล์จริงไม่เกิน -1
 */
const LOUDNORM = "loudnorm=I=-16:TP=-2:LRA=11";

export const FFMPEG_ARGS = [
  "-hide_banner",
  "-loglevel", "error",
  "-i", "pipe:0",
  // ตัดหัว → กลับด้าน → ตัดหัว (คือท้ายเดิม) → กลับคืน → บีบช่วงความดัง → ปรับความดัง
  "-af", `${TRIM},areverse,${TRIM},areverse,${COMPRESS},${LOUDNORM}`,
  "-ac", "1",
  "-ar", "24000",
  "-b:a", "48k",
  "-map_metadata", "-1",
  "-id3v2_version", "0",
  "-f", "mp3",
  "pipe:1",
] as const;

export class AudioProcessError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "AudioProcessError";
  }
}

export function normalizeMp3(input: Uint8Array, { signal }: { signal?: AbortSignal } = {}): Promise<Uint8Array> {
  if (!ffmpegPath) return Promise.reject(new AudioProcessError("ไม่พบ ffmpeg (ffmpeg-static ไม่มีไฟล์สำหรับเครื่องนี้)"));
  const binary = ffmpegPath;

  return new Promise((resolve, reject) => {
    const child = spawn(binary, FFMPEG_ARGS, { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    const chunks: Buffer[] = [];
    let size = 0;
    let stderr = "";
    let settled = false;

    const finish = (error: Error | null, data?: Uint8Array) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      if (error) {
        child.kill();
        reject(error);
      } else {
        resolve(data as Uint8Array);
      }
    };
    const onAbort = () => finish(signal?.reason instanceof Error ? signal.reason : new DOMException("aborted", "AbortError"));
    const timer = setTimeout(() => finish(new AudioProcessError(`ffmpeg ทำงานเกิน ${TIMEOUT_MS / 1000} วินาที`)), TIMEOUT_MS);
    if (signal?.aborted) return onAbort();
    signal?.addEventListener("abort", onAbort, { once: true });

    child.stdout.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_OUTPUT_BYTES) return finish(new AudioProcessError("ไฟล์ที่แปลงแล้วใหญ่ผิดปกติ"));
      chunks.push(chunk);
    });
    child.stderr.on("data", (chunk: Buffer) => {
      if (stderr.length < 2000) stderr += chunk.toString("utf-8");
    });
    child.on("error", (error) => finish(new AudioProcessError("เรียก ffmpeg ไม่ได้", { cause: error })));
    child.on("close", (code) => {
      if (code !== 0) return finish(new AudioProcessError(`ffmpeg จบด้วย code ${code}: ${stderr.trim().slice(0, 300)}`));
      const data = new Uint8Array(Buffer.concat(chunks));
      if (!looksLikeMp3(data)) return finish(new AudioProcessError("ffmpeg ไม่ได้ให้ไฟล์ MP3 กลับมา"));
      finish(null, data);
    });

    // ffmpeg ปิด stdin ก่อนอ่านหมดได้ (ไฟล์เสีย) — ไม่ให้ EPIPE ทำ process ล่ม
    child.stdin.on("error", () => undefined);
    child.stdin.end(Buffer.from(input));
  });
}
