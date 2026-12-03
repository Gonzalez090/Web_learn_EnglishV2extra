import "server-only";

import {
  looksLikeMp3,
  MAX_TTS_AUDIO_BYTES,
  retryAfterMsFrom,
  TtsError,
  type TtsErrorCode,
  type TtsProvider,
} from "./tts-provider";

/**
 * Kokoro-82M ผ่าน Kokoro-FastAPI (รันในเครื่องด้วย Docker — ฟรี, ตัวสำรองของ Google) · docs/api-keys.md ข้อ 6
 * POST {KOKORO_URL}/v1/audio/speech (OpenAI-compatible) → ได้ไฟล์ MP3 ทั้งไฟล์ (stream: false)
 * เสียงจาก voice.kokoro.voice ใน content/voices.json (af_* = หญิงสำเนียง US, am_* = ชาย)
 */

/** CPU ช้ากว่า Google มาก — ให้เวลานานกว่า */
const TIMEOUT_MS = 90_000;

type FetchLike = (input: string, init: RequestInit) => Promise<Response>;

/** FastAPI ตอบ error เป็น { detail: string | [{ msg }] } — ดึงข้อความสั้นๆ ถ้ามี */
async function detailOf(response: Response): Promise<string> {
  const body: unknown = await response.json().catch(() => null);
  if (!body || typeof body !== "object" || !("detail" in body)) return "";
  const { detail } = body as { detail: unknown };
  if (typeof detail === "string") return detail.slice(0, 200);
  if (Array.isArray(detail)) {
    return detail
      .map((item: unknown) => (item && typeof item === "object" && "msg" in item ? String((item as { msg: unknown }).msg) : ""))
      .filter(Boolean)
      .join("; ")
      .slice(0, 200);
  }
  return "";
}

async function errorFromResponse(response: Response): Promise<TtsError> {
  const detail = await detailOf(response);
  const message = `kokoro tts: HTTP ${response.status}${detail ? ` ${detail}` : ""}`;
  let code: TtsErrorCode;
  if (response.status === 401 || response.status === 403) code = "auth";
  else if (response.status === 429) code = "rate_limited";
  else if (response.status >= 500) code = "unavailable";
  else code = "invalid_request"; // 400/404/422: เสียง/ข้อความ/ความเร็วไม่ถูกต้อง
  return new TtsError(code, { message, retryAfterMs: retryAfterMsFrom(response.headers) });
}

const tooLarge = () => new TtsError("bad_response", { message: "kokoro tts: ไฟล์เสียงใหญ่ผิดปกติ" });

/** อ่าน body ทีละ chunk หยุดทันทีเมื่อเกิน MAX_TTS_AUDIO_BYTES (ไม่โหลดทั้งก้อนเข้าหน่วยความจำ) + ปิด body ก่อนโยน error */
async function readAudio(response: Response, signal: AbortSignal | undefined): Promise<Uint8Array> {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_TTS_AUDIO_BYTES) {
    await response.body?.cancel().catch(() => undefined);
    throw tooLarge();
  }
  if (!response.body) return new Uint8Array();

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_TTS_AUDIO_BYTES) {
        await reader.cancel().catch(() => undefined);
        throw tooLarge();
      }
      chunks.push(value);
    }
  } catch (error) {
    if (error instanceof TtsError) throw error;
    if (signal?.aborted) throw error; // ผู้ใช้สั่งหยุดระหว่างอ่าน → AbortError
    throw new TtsError("unavailable", { message: "kokoro tts: อ่านไฟล์เสียงไม่สำเร็จ", cause: error });
  }

  const data = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    data.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return data;
}

export function createKokoroTtsProvider({ baseUrl, fetch: fetchImpl = fetch }: { baseUrl: string; fetch?: FetchLike }): TtsProvider {
  // KOKORO_URL ผ่าน env.server แล้ว (http/https, ตัด / ท้าย) — ตัดซ้ำไว้เผื่อเรียกตรงจาก script/ทดสอบ
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/v1/audio/speech`;

  return {
    id: "kokoro",
    async synthesize({ text, voice, speakingRate }, { signal } = {}) {
      const timeout = AbortSignal.timeout(TIMEOUT_MS);
      let response: Response;
      try {
        response = await fetchImpl(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json; charset=utf-8", Accept: "audio/mpeg" },
          body: JSON.stringify({
            model: "kokoro",
            input: text,
            voice: voice.kokoro.voice,
            response_format: "mp3",
            speed: speakingRate,
            stream: false,
          }),
          signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        });
      } catch (error) {
        if (signal?.aborted) throw error; // ผู้ใช้สั่งหยุด — ไม่ใช่ error ของ provider
        throw new TtsError("unavailable", {
          message: timeout.aborted
            ? `kokoro tts: หมดเวลา ${TIMEOUT_MS / 1000} วินาที`
            : "kokoro tts: เชื่อมต่อไม่ได้ — เปิด Kokoro-FastAPI (Docker) ที่ KOKORO_URL แล้วหรือยัง",
          cause: error,
        });
      }

      if (!response.ok) {
        const error = await errorFromResponse(response);
        signal?.throwIfAborted(); // หยุดระหว่างอ่าน body → AbortError
        throw error;
      }

      const data = await readAudio(response, signal);
      if (!looksLikeMp3(data)) throw new TtsError("bad_response", { message: "kokoro tts: ไฟล์ที่ได้ไม่ใช่ MP3" });
      return { data, mimeType: "audio/mpeg" };
    },
  };
}
