import "server-only";

import { z } from "zod";

import {
  looksLikeMp3,
  MAX_TTS_AUDIO_BYTES,
  retryAfterMsFrom,
  TtsError,
  type TtsErrorCode,
  type TtsProvider,
} from "./tts-provider";

/**
 * Google Cloud Text-to-Speech (REST v1 text:synthesize) — ใช้ตอนสร้างไฟล์เสียงล่วงหน้าเท่านั้น (scripts/generate-audio.ts)
 * เสียง: Chirp 3: HD (ชื่อใน content/voices.json เช่น en-US-Chirp3-HD-Aoede) · ส่ง text ธรรมดา (ไม่ใช่ SSML) · ได้ MP3
 * key ส่งทาง header X-Goog-Api-Key (ไม่ใส่ใน URL — ไม่หลุดไปใน log/error) · ข้อความ error ไม่มี key
 */

export const GOOGLE_TTS_ENDPOINT = "https://texttospeech.googleapis.com/v1/text:synthesize";
const TIMEOUT_MS = 30_000;

const successSchema = z.object({ audioContent: z.string().min(1) });
const errorSchema = z.object({
  error: z.object({
    message: z.string().optional(),
    status: z.string().optional(),
    details: z.array(z.object({ reason: z.string().optional() }).loose()).optional(),
  }),
});

type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

/** ภาษาจากชื่อเสียง: en-US-Chirp3-HD-Aoede → en-US */
function languageCodeOf(voiceName: string): string {
  return voiceName.split("-").slice(0, 2).join("-");
}

/** แปลง HTTP error ของ Google เป็น TtsError (ข้อความสั้น · ปิด key ถ้า Google ส่งกลับมาในข้อความ) */
async function errorFromResponse(response: Response, apiKey: string): Promise<TtsError> {
  const parsed = errorSchema.safeParse(await response.json().catch(() => null));
  const info = parsed.success ? parsed.data.error : undefined;
  const reasons = new Set((info?.details ?? []).map((detail) => detail.reason));
  const detail = [info?.status, info?.message?.replaceAll(apiKey, "***").slice(0, 200)].filter(Boolean).join(" ");
  const message = `google tts: HTTP ${response.status}${detail ? ` ${detail}` : ""}`;

  let code: TtsErrorCode;
  if (reasons.has("API_KEY_INVALID") || response.status === 401 || response.status === 403) code = "auth";
  else if (response.status === 429) code = "rate_limited";
  else if (response.status >= 500) code = "unavailable";
  else code = "invalid_request";
  return new TtsError(code, { message, retryAfterMs: retryAfterMsFrom(response.headers) });
}

export function createGoogleTtsProvider({ apiKey, fetch: fetchImpl = fetch }: { apiKey: string; fetch?: FetchLike }): TtsProvider {
  if (!apiKey) throw new TtsError("auth", { message: "google tts: ไม่มี GOOGLE_TTS_API_KEY" });

  return {
    id: "google",
    async synthesize({ text, voice, speakingRate }, { signal } = {}) {
      const timeout = AbortSignal.timeout(TIMEOUT_MS);
      let response: Response;
      try {
        response = await fetchImpl(GOOGLE_TTS_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=utf-8", "X-Goog-Api-Key": apiKey },
          body: JSON.stringify({
            input: { text },
            voice: { languageCode: languageCodeOf(voice.google.name), name: voice.google.name },
            audioConfig: { audioEncoding: "MP3", speakingRate },
          }),
          signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        });
      } catch (error) {
        if (signal?.aborted) throw error; // ผู้ใช้สั่งหยุด — ไม่ใช่ error ของ provider
        const timedOut = timeout.aborted;
        throw new TtsError("unavailable", {
          message: timedOut ? `google tts: หมดเวลา ${TIMEOUT_MS / 1000} วินาที` : "google tts: เชื่อมต่อไม่ได้",
          cause: error,
        });
      }

      if (!response.ok) {
        const error = await errorFromResponse(response, apiKey);
        signal?.throwIfAborted(); // หยุดระหว่างอ่าน body → AbortError ไม่ใช่ error ของ provider
        throw error;
      }

      const json = await response.json().catch(() => null);
      signal?.throwIfAborted();
      const body = successSchema.safeParse(json);
      if (!body.success) throw new TtsError("bad_response", { message: "google tts: คำตอบไม่มี audioContent" });
      if (body.data.audioContent.length > (MAX_TTS_AUDIO_BYTES * 4) / 3 + 4) {
        throw new TtsError("bad_response", { message: "google tts: ไฟล์เสียงใหญ่ผิดปกติ" });
      }
      const data = new Uint8Array(Buffer.from(body.data.audioContent, "base64"));
      if (!looksLikeMp3(data)) throw new TtsError("bad_response", { message: "google tts: ไฟล์ที่ได้ไม่ใช่ MP3" });
      return { data, mimeType: "audio/mpeg" };
    },
  };
}
