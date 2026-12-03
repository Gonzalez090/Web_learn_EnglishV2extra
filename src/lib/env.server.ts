import "server-only";

import { z } from "zod";

import { emptyToUndefined, parseEnvGroup } from "./env-validation";
import { TTS_PROVIDERS } from "./tts/tts-provider";

/**
 * ค่า env ฝั่ง server (ค่าลับ) — แบ่งตามฟีเจอร์ และตรวจแบบ lazy:
 * ตรวจเมื่อฟีเจอร์นั้นถูกเรียกครั้งแรกเท่านั้น ถ้าขาด key จะ throw EnvError ที่บอกชื่อ key
 * ฟีเจอร์ที่ยังไม่ได้ตั้งค่าจึงไม่ทำให้ทั้งเว็บพัง
 *
 * ใช้: serverEnv.auth.AUTH_SECRET, serverEnv.database.DATABASE_URL
 * script นอก Next.js (เช่น scripts/generate-audio.ts) ให้รันด้วย tsx --conditions=react-server
 */

const requiredString = () =>
  z.preprocess(emptyToUndefined, z.string({ error: "ยังไม่ได้ใส่ค่า" }).trim().min(1));

/**
 * ค่าตั้ง TTS ที่ไม่ใช่ความลับ (provider, KOKORO_URL, โควตา) — scripts/generate-audio.ts --dry-run ใช้ตัวนี้ได้แม้ยังไม่มี key
 * ใช้: parseEnvGroup("tts", ttsSettingsSchema, process.env)
 */
export const ttsSettingsSchema = z.object({
  TTS_PROVIDER: z.preprocess(
    emptyToUndefined,
    z.enum(TTS_PROVIDERS, { error: "ต้องเป็น google หรือ kokoro" }).default("google"),
  ),
  GOOGLE_TTS_API_KEY: z.preprocess(emptyToUndefined, z.string().optional()),
  KOKORO_URL: z.preprocess(
    emptyToUndefined,
    z
      .url({ protocol: /^https?$/, error: "ต้องเป็น URL ที่ขึ้นต้นด้วย http:// เช่น http://localhost:8880" })
      .default("http://localhost:8880")
      .transform((url) => url.replace(/\/+$/, "")),
  ),
  TTS_MONTHLY_CHAR_LIMIT: z.preprocess(
    emptyToUndefined,
    z.coerce
      .number({ error: "ต้องเป็นตัวเลข" })
      .int("ต้องเป็นจำนวนเต็ม")
      .positive("ต้องมากกว่า 0")
      .default(900_000),
  ),
});

const serverEnvSchemas = {
  database: z.object({
    DATABASE_URL: z.preprocess(
      emptyToUndefined,
      z
        .string({ error: "ยังไม่ได้ใส่ค่า" })
        .regex(/^postgres(ql)?:\/\//, "ต้องขึ้นต้นด้วย postgresql://")
        // ตรวจรูปแบบ URL ตรงนี้ — ถ้าไปพังที่ new URL() ทีหลัง error จะพก URL เต็ม (รวมรหัสผ่าน) ไปด้วย
        .refine((value) => URL.canParse(value), {
          message: "รูปแบบ URL ไม่ถูกต้อง (ถ้ารหัสผ่านมี @ # / ? % ต้องแปลงแบบ URL เช่น @ → %40)",
        }),
    ),
  }),

  auth: z.object({
    AUTH_SECRET: z.preprocess(
      emptyToUndefined,
      z.string({ error: "ยังไม่ได้ใส่ค่า" }).min(32, "ต้องยาวอย่างน้อย 32 ตัวอักษร (สุ่มใหม่ด้วย npx auth secret)"),
    ),
    AUTH_GOOGLE_ID: requiredString(),
    AUTH_GOOGLE_SECRET: requiredString(),
  }),

  pixabay: z.object({
    PIXABAY_API_KEY: requiredString(),
  }),

  tts: ttsSettingsSchema
    // ข้อความใน ctx.addIssue จะแสดงตรงๆ ใน error — ห้ามใส่ค่าของ env ลงไป
    .superRefine((env, ctx) => {
      if (env.TTS_PROVIDER === "google" && !env.GOOGLE_TTS_API_KEY) {
        ctx.addIssue({
          code: "custom",
          path: ["GOOGLE_TTS_API_KEY"],
          message: "ต้องใส่เมื่อ TTS_PROVIDER=google (ค่าเริ่มต้น) — ถ้าจะใช้ Kokoro ให้ตั้ง TTS_PROVIDER=kokoro",
        });
      }
    }),

  r2: z.object({
    R2_ACCOUNT_ID: requiredString(),
    R2_ACCESS_KEY_ID: requiredString(),
    R2_SECRET_ACCESS_KEY: requiredString(),
    R2_BUCKET: requiredString(),
  }),
} as const;

type ServerEnvSchemas = typeof serverEnvSchemas;
export type ServerEnvFeature = keyof ServerEnvSchemas;
export type ServerEnv<F extends ServerEnvFeature> = z.output<ServerEnvSchemas[F]>;

const cache = new Map<ServerEnvFeature, unknown>();

function loadFeature<F extends ServerEnvFeature>(feature: F): ServerEnv<F> {
  if (!cache.has(feature)) {
    cache.set(feature, parseEnvGroup(feature, serverEnvSchemas[feature], process.env));
  }
  return cache.get(feature) as ServerEnv<F>;
}

export const serverEnv = {
  get database(): ServerEnv<"database"> {
    return loadFeature("database");
  },
  get auth(): ServerEnv<"auth"> {
    return loadFeature("auth");
  },
  get pixabay(): ServerEnv<"pixabay"> {
    return loadFeature("pixabay");
  },
  get tts(): ServerEnv<"tts"> {
    return loadFeature("tts");
  },
  get r2(): ServerEnv<"r2"> {
    return loadFeature("r2");
  },
};
