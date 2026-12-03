import "server-only";

import { type ServerEnv, serverEnv } from "@/lib/env.server";

import { createGoogleTtsProvider } from "./google-tts.server";
import { createKokoroTtsProvider } from "./kokoro-tts.server";
import type { TtsProvider } from "./tts-provider";

/**
 * เลือก TTS provider ตาม TTS_PROVIDER (google = ค่าเริ่มต้น, kokoro = ตัวสำรองฟรีในเครื่อง)
 * env ตรวจตอนเรียกครั้งแรก — google แต่ไม่มี GOOGLE_TTS_API_KEY → EnvError บอกชื่อ key (ไม่แสดงค่า)
 */
export function createTtsProvider(env: ServerEnv<"tts"> = serverEnv.tts): TtsProvider {
  return env.TTS_PROVIDER === "kokoro"
    ? createKokoroTtsProvider({ baseUrl: env.KOKORO_URL })
    : createGoogleTtsProvider({ apiKey: env.GOOGLE_TTS_API_KEY ?? "" });
}
