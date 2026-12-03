import { z } from "zod";

import type { Voice } from "@/features/audio/voice.schema";

/**
 * สัญญากลางของระบบสร้างเสียง (TTS) — ใช้ตอนสร้างไฟล์เสียงล่วงหน้าเท่านั้น (scripts/generate-audio.ts)
 * เว็บจริงเล่นแค่ไฟล์ที่สร้างไว้แล้ว ไม่เรียก TTS ตอนผู้ใช้กดฟัง (spec "ความปลอดภัย")
 * provider จริง: google-tts.server.ts (5.2), kokoro-tts.server.ts (5.3) — เลือกด้วย TTS_PROVIDER
 * ไฟล์นี้ไม่มี secret และ import alias แบบ type เท่านั้น (สคริปต์/ทดสอบเรียกด้วย node ได้ตรงๆ)
 */

export const TTS_PROVIDERS = ["google", "kokoro"] as const;
export type TtsProviderId = (typeof TTS_PROVIDERS)[number];

/** spec "เสียง (TTS)": เสียงช้าสร้างเป็นไฟล์แยกด้วย speakingRate 0.8 · ห้ามช้ากว่า 0.75 (เสียงเพี้ยน) */
export const NORMAL_SPEAKING_RATE = 1;
export const SLOW_SPEAKING_RATE = 0.8;
export const MIN_SPEAKING_RATE = 0.75;

/** เท่ากับ audioFileEntrySchema.text ใน media-manifest.schema.ts */
export const MAX_TTS_TEXT_LENGTH = 500;

export type TtsRequest = {
  /** ข้อความภาษาอังกฤษล้วน (ไม่ใช่ SSML) */
  text: string;
  /** จาก content/voices.json — provider เลือกชื่อเสียงของตัวเอง (voice.google.name / voice.kokoro.voice) */
  voice: Voice;
  /** 0.75–1 · ปกติ 1, ช้า 0.8 */
  speakingRate: number;
};

export type TtsAudio = {
  /** ไฟล์ mp3 ทั้งไฟล์ (media/audio/**.mp3) */
  data: Uint8Array;
  mimeType: "audio/mpeg";
};

/** MP3 ของ 1 ประโยค (≤ 500 ตัวอักษร) ไม่ควรเกินนี้ — ใหญ่กว่าแปลว่าคำตอบผิดปกติ */
export const MAX_TTS_AUDIO_BYTES = 5 * 1024 * 1024;

/** MP3 ขึ้นต้นด้วย ID3 tag หรือ frame sync (11 บิตแรกเป็น 1) — กันได้ HTML/JSON/WAV มาแทนเสียง */
export function looksLikeMp3(data: Uint8Array): boolean {
  if (data.length < 4) return false;
  if (data[0] === 0x49 && data[1] === 0x44 && data[2] === 0x33) return true;
  return data[0] === 0xff && (data[1] & 0xe0) === 0xe0;
}

/** header Retry-After (วินาที) → มิลลิวินาที · ไม่มี/อ่านไม่ได้ = undefined */
export function retryAfterMsFrom(headers: Headers): number | undefined {
  const seconds = Number(headers.get("retry-after"));
  return Number.isFinite(seconds) && seconds > 0 ? seconds * 1000 : undefined;
}

export interface TtsProvider {
  readonly id: TtsProviderId;
  /** ส่ง request ที่ผ่าน parseTtsRequest() แล้ว · พังแล้ว throw TtsError เสมอ */
  synthesize(request: TtsRequest, options?: { signal?: AbortSignal }): Promise<TtsAudio>;
}

export type TtsErrorCode =
  /** ข้อความ/ความเร็ว/เสียงไม่ถูกต้อง — แก้ content ก่อน ลองซ้ำไม่หาย */
  | "invalid_request"
  /** key ผิด/ไม่มีสิทธิ์ */
  | "auth"
  /** โควตาของ provider หมด */
  | "quota_exceeded"
  /** เรียกถี่เกิน (HTTP 429) — รอแล้วลองใหม่ */
  | "rate_limited"
  /** provider ล่ม/ต่อไม่ติด/หมดเวลา (5xx, network) — ลองใหม่ได้ */
  | "unavailable"
  /** ได้คำตอบแต่ไม่ใช่ไฟล์เสียงที่ใช้ได้ */
  | "bad_response";

const RETRYABLE: ReadonlySet<TtsErrorCode> = new Set(["rate_limited", "unavailable"]);

/** error ของ TTS — ข้อความห้ามมี key/URL ที่มี key (แสดงใน terminal และ log) */
export class TtsError extends Error {
  readonly code: TtsErrorCode;
  readonly retryable: boolean;
  /** ระยะรอก่อนลองใหม่ที่ provider บอกมา (เช่น Retry-After) */
  readonly retryAfterMs?: number;

  // ไม่ใช้ parameter property (readonly ใน constructor) — node รัน .ts แบบตัด type ไม่รองรับ
  constructor(code: TtsErrorCode, options: { message?: string; retryAfterMs?: number; cause?: unknown } = {}) {
    super(options.message ?? `tts: ${code}`, { cause: options.cause });
    this.name = "TtsError";
    this.code = code;
    this.retryable = RETRYABLE.has(code);
    this.retryAfterMs = options.retryAfterMs;
  }
}

// ตัวควบคุม/ตัวที่มองไม่เห็น ทำให้ provider ตอบผิดหรือเสียงแปลก — ไม่อนุญาต (ยกเว้นช่องว่างปกติ)
// Cc = ตัวควบคุม (\n \t \u0085 ...) · \u200b-\u200f, \u2060, \ufeff = zero-width/ทิศทาง · \u2028/\u2029 = ขึ้นบรรทัด/ย่อหน้า
const CONTROL_CHARS = /[\p{Cc}\u200b-\u200f\u2028\u2029\u2060\ufeff]/u;

const ttsInputSchema = z.object({
  text: z
    .string()
    .trim()
    .min(1, "ข้อความว่าง")
    .max(MAX_TTS_TEXT_LENGTH, `ข้อความยาวเกิน ${MAX_TTS_TEXT_LENGTH} ตัวอักษร`)
    .refine((text) => !CONTROL_CHARS.test(text), "มีตัวควบคุมหรือตัวที่มองไม่เห็น (ขึ้นบรรทัดใหม่/แท็บ/zero-width) ในข้อความ"),
  speakingRate: z
    .number({ error: "speakingRate ต้องเป็นตัวเลข" })
    .min(MIN_SPEAKING_RATE, `speakingRate ต้องไม่ต่ำกว่า ${MIN_SPEAKING_RATE}`)
    .max(NORMAL_SPEAKING_RATE, `speakingRate ต้องไม่เกิน ${NORMAL_SPEAKING_RATE}`),
});

/** ตรวจ + ตัดช่องว่างหัวท้าย ก่อนส่ง provider · ไม่ผ่าน → TtsError("invalid_request") (voice ตรวจแล้วตอนโหลด voices.json) */
export function parseTtsRequest(request: TtsRequest): TtsRequest {
  const parsed = ttsInputSchema.safeParse(request);
  if (!parsed.success) {
    throw new TtsError("invalid_request", { message: `tts: ${parsed.error.issues.map((issue) => issue.message).join(", ")}` });
  }
  return { ...request, ...parsed.data };
}

/** จำนวนตัวอักษรที่นับเทียบโควตา (TTS_MONTHLY_CHAR_LIMIT) — Google คิดตามจำนวนตัวอักษรรวมช่องว่าง */
export function billableCharacters(text: string): number {
  return [...text.trim()].length;
}

export type RetryOptions = {
  /** จำนวนครั้งที่ลองใหม่หลังครั้งแรก (ค่าเริ่มต้น 3) */
  retries?: number;
  /** รอครั้งแรก แล้วเพิ่มเท่าตัวทุกครั้ง (ค่าเริ่มต้น 1000ms) — ถ้า provider บอก retryAfterMs ใช้ค่าที่มากกว่า */
  baseDelayMs?: number;
  /** รอนานสุดต่อครั้ง (ค่าเริ่มต้น 30 วินาที) */
  maxDelayMs?: number;
  signal?: AbortSignal;
  /** แทนการรอจริง (ใช้ตอนทดสอบ) */
  sleep?: (ms: number) => Promise<void>;
  /** แจ้งก่อนรอลองใหม่ (ให้ script พิมพ์ความคืบหน้า) */
  onRetry?: (info: { attempt: number; delayMs: number; error: TtsError }) => void;
};

const defaultSleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** เรียก provider + ลองใหม่เฉพาะ error ที่ลองใหม่ได้ (rate_limited/unavailable) — error อื่นหรือ error ที่ไม่ใช่ TtsError โยนต่อทันที */
export async function synthesizeWithRetry(
  provider: TtsProvider,
  request: TtsRequest,
  { retries = 3, baseDelayMs = 1000, maxDelayMs = 30_000, signal, sleep = defaultSleep, onRetry }: RetryOptions = {},
): Promise<TtsAudio> {
  const valid = parseTtsRequest(request);
  for (let attempt = 0; ; attempt++) {
    signal?.throwIfAborted();
    try {
      return await provider.synthesize(valid, { signal });
    } catch (error) {
      if (!(error instanceof TtsError) || !error.retryable || attempt >= retries || signal?.aborted) throw error;
      const hinted = Number.isFinite(error.retryAfterMs) ? (error.retryAfterMs as number) : 0;
      const delayMs = Math.min(maxDelayMs, Math.max(baseDelayMs * 2 ** attempt, hinted));
      onRetry?.({ attempt: attempt + 1, delayMs, error });
      await sleep(delayMs);
    }
  }
}
