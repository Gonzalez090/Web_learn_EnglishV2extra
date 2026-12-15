import "server-only";

import { spawn } from "node:child_process";

import ffmpegPath from "ffmpeg-static";

import { looksLikeMp3 } from "./tts-provider";

/**
 * ปรับไฟล์เสียงให้ตรงมาตรฐาน spec "ไฟล์สื่อ": MP3 mono 48kbps · ตัดเงียบหัวท้าย · normalize ความดัง
 * ใช้ ffmpeg จาก ffmpeg-static (devDependency, GPL — ใช้แปลงไฟล์ในเครื่อง dev เท่านั้น ไม่ได้ติดไปกับเว็บ)
 * ส่ง/รับผ่าน stdin/stdout (ไม่สร้างไฟล์ชั่วคราว) · ทำ 2 รอบ: วัดความดัง → ปรับความดังแบบ linear ตามค่าที่วัด
 */

const TIMEOUT_MS = 30_000;
const MAX_OUTPUT_BYTES = 5 * 1024 * 1024;

/** เงียบที่ต่ำกว่า -50dB หัว/ท้ายถูกตัด แต่เหลือไว้ 50ms กันพยัญชนะต้น/ท้ายขาด */
const TRIM = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.05";
/**
 * ท้ายเสียง: Kokoro บางไฟล์จบกลางพยัญชนะ (10ms สุดท้ายยังดัง -36 ถึง -45 dB → ได้ยินเป็นตัดห้วน · 13.2.5 S2 27 ไฟล์, S1 9/640)
 * → fade 25ms ตรงท้ายเสียงพูด (ทำตอนกลับด้าน = fade in) แล้วเติมเงียบท้าย 50ms
 */
const TAIL_FADE = "afade=t=in:d=0.025";
const TAIL_PAD = "apad=pad_dur=0.05";
/**
 * บีบช่วงความดังก่อน (เสียง TTS บางไฟล์มี peak สูงเทียบกับความดังเฉลี่ย → loudnorm ยกขึ้นไม่ถึงเป้าเพราะชนเพดาน TP)
 * ผลวัด Stage 1 (Kokoro, 640 ไฟล์ — 5.5): ไม่มี compressor -23.8 ถึง -15.9 LUFS (±1 LU 267 ไฟล์)
 * → มี compressor -21.5 ถึง -15.6 เฉลี่ย -16.8 (±1 LU 486 ไฟล์) · ไม่มี clipping · บีบแรงกว่านี้เสียงพูดจะแบน
 */
const COMPRESS = "acompressor=threshold=-24dB:ratio=4:attack=5:release=80:makeup=2";
/**
 * EBU R128: ทุกไฟล์ดังเท่ากัน (-16 LUFS เหมาะกับเสียงพูดบนเว็บ/มือถือ)
 * เดิมใช้ loudnorm (TP -2) → ไฟล์ที่ peak สูงเทียบความดังเฉลี่ย (peak-to-loudness ~20 dB) ยกได้ไม่ถึงเป้า เพราะชนเพดาน TP
 * (13.2.5 S2 18 ไฟล์ -21 ถึง -23 LUFS · loudnorm 2 รอบ linear ก็ได้เท่าเดิม — วัดแล้ว)
 * → วัดความดังก่อน → เร่งเท่ากันทั้งไฟล์ให้ถึงเป้า → limiter กดเฉพาะ peak ไว้ที่ -3 dBFS
 * (mp3 encoder ทำ peak เพิ่มราว 0.5–0.8 dB → ไฟล์จริงไม่เกิน -1 dBFS)
 */
const TARGET_LUFS = -16;
const LOUDNORM_MEASURE = "loudnorm=I=-16:TP=-2:LRA=11:print_format=json";
/** level=false: ไม่ให้ alimiter เร่งเสียงเอง (ค่าเริ่มต้นเปิด) · 0.708 ≈ -3 dBFS */
const LIMIT = "alimiter=limit=0.708:attack=5:release=50:level=false";
/** ส่วนก่อนปรับความดัง: ตัดหัว → กลับด้าน → ตัดหัว (คือท้ายเดิม) → fade ท้าย → กลับคืน → บีบช่วงความดัง */
const SHAPE = `${TRIM},areverse,${TRIM},${TAIL_FADE},areverse,${COMPRESS}`;

const INPUT_ARGS = ["-hide_banner", "-i", "pipe:0"] as const;

/**
 * รอบ 1: วัดความดัง (loudnorm พิมพ์ JSON ออก stderr ระดับ info) ไม่เขียนไฟล์
 * เติมเงียบ 0.5 วิ เฉพาะตอนวัด: EBU R128 วัดเป็นช่วงละ 400ms — คำพยางค์เดียวที่สั้นกว่านั้น (bed, cup, eye) ได้ -inf
 * ช่วงเงียบถูกตัดทิ้งด้วย gate อยู่แล้ว → ไฟล์ยาวได้ค่าเท่าเดิม
 */
function measureArgs(): string[] {
  return [...INPUT_ARGS, "-af", `${SHAPE},apad=pad_dur=0.5,${LOUDNORM_MEASURE}`, "-f", "null", "-"];
}

type LoudnessMeasure = { input_i: string; input_tp: string; input_lra: string; input_thresh: string; target_offset: string };

/** รอบ 2: เร่งเท่ากันทั้งไฟล์ให้ถึงเป้า (ไม่บิดเสียง) → limiter กด peak → เติมเงียบท้าย → MP3 */
function encodeArgs(measure: LoudnessMeasure): string[] {
  const gainDb = (TARGET_LUFS - Number(measure.input_i)).toFixed(2);
  return [
    ...INPUT_ARGS,
    "-loglevel", "error",
    "-af", `${SHAPE},volume=${gainDb}dB,${LIMIT},${TAIL_PAD}`,
    "-ac", "1",
    "-ar", "24000",
    "-b:a", "48k",
    "-map_metadata", "-1",
    "-id3v2_version", "0",
    "-f", "mp3",
    "pipe:1",
  ];
}

export class AudioProcessError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "AudioProcessError";
  }
}

/** ตัด JSON ก้อนสุดท้ายที่ loudnorm พิมพ์ออกจาก stderr */
export function parseLoudnormJson(stderr: string): LoudnessMeasure {
  const start = stderr.lastIndexOf("{");
  const end = stderr.lastIndexOf("}");
  if (start < 0 || end < start) throw new AudioProcessError("อ่านค่าความดังจาก ffmpeg ไม่ได้");
  const parsed = JSON.parse(stderr.slice(start, end + 1)) as Partial<Record<keyof LoudnessMeasure, unknown>>;
  const keys = ["input_i", "input_tp", "input_lra", "input_thresh", "target_offset"] as const;
  const measure = {} as LoudnessMeasure;
  for (const key of keys) {
    const value = parsed[key];
    // เงียบทั้งไฟล์ → ffmpeg ให้ "-inf" · ค่าที่ไม่ใช่ตัวเลขจำกัด = ไฟล์ผิดปกติ
    if (typeof value !== "string" || !Number.isFinite(Number(value))) {
      throw new AudioProcessError(`ค่าความดังผิดปกติ (${key}=${String(value)})`);
    }
    measure[key] = value;
  }
  return measure;
}

type RunResult = { stdout: Uint8Array; stderr: string };

function runFfmpeg(args: string[], input: Uint8Array, signal?: AbortSignal): Promise<RunResult> {
  if (!ffmpegPath) return Promise.reject(new AudioProcessError("ไม่พบ ffmpeg (ffmpeg-static ไม่มีไฟล์สำหรับเครื่องนี้)"));
  const binary = ffmpegPath;

  return new Promise((resolve, reject) => {
    const child = spawn(binary, args, { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
    const chunks: Buffer[] = [];
    let size = 0;
    let stderr = "";
    let settled = false;

    const finish = (error: Error | null, result?: RunResult) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      signal?.removeEventListener("abort", onAbort);
      if (error) {
        child.kill();
        reject(error);
      } else {
        resolve(result as RunResult);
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
    // เก็บท้าย stderr (JSON ของ loudnorm อยู่ท้ายสุด) ไม่เกิน 8KB
    child.stderr.on("data", (chunk: Buffer) => {
      stderr = (stderr + chunk.toString("utf-8")).slice(-8000);
    });
    child.on("error", (error) => finish(new AudioProcessError("เรียก ffmpeg ไม่ได้", { cause: error })));
    child.on("close", (code) => {
      if (code !== 0) return finish(new AudioProcessError(`ffmpeg จบด้วย code ${code}: ${stderr.trim().slice(-300)}`));
      finish(null, { stdout: new Uint8Array(Buffer.concat(chunks)), stderr });
    });

    // ffmpeg ปิด stdin ก่อนอ่านหมดได้ (ไฟล์เสีย) — ไม่ให้ EPIPE ทำ process ล่ม
    child.stdin.on("error", () => undefined);
    child.stdin.end(Buffer.from(input));
  });
}

export async function normalizeMp3(input: Uint8Array, { signal }: { signal?: AbortSignal } = {}): Promise<Uint8Array> {
  const measured = await runFfmpeg(measureArgs(), input, signal);
  const encoded = await runFfmpeg(encodeArgs(parseLoudnormJson(measured.stderr)), input, signal);
  if (!looksLikeMp3(encoded.stdout)) throw new AudioProcessError("ffmpeg ไม่ได้ให้ไฟล์ MP3 กลับมา");
  return encoded.stdout;
}
