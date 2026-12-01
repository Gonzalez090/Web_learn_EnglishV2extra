import type { z } from "zod";

/**
 * ตัวช่วยตรวจค่า env ที่ใช้ร่วมกันระหว่าง env.ts (client) และ env.server.ts (server)
 * ไฟล์นี้ต้องไม่มี side effect ตอน import (ไม่ parse ค่าใดๆ) — ให้แต่ละ feature พังแยกกันได้
 */

/** ไฟล์ .env ที่เว้นค่าว่างไว้ (KEY=) ให้ถือว่า "ยังไม่ได้ใส่ค่า" */
export function emptyToUndefined(value: unknown): unknown {
  return typeof value === "string" && value.trim() === "" ? undefined : value;
}

export class EnvError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EnvError";
  }
}

type EnvSource = Record<string, string | undefined>;

/**
 * ตรวจค่า env ของฟีเจอร์หนึ่ง ถ้าไม่ผ่านจะ throw EnvError ที่บอกชื่อ key ที่ขาด/ผิด
 * (ข้อความ error ไม่มีค่าจริงของ env เพื่อไม่ให้ค่าลับหลุดลง log)
 */
export function parseEnvGroup<T extends z.ZodType>(
  feature: string,
  schema: T,
  source: EnvSource,
): z.output<T> {
  const result = schema.safeParse(source);
  if (result.success) return result.data;

  const problems = new Map<string, string>();
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? "(unknown)");
    if (problems.has(key)) continue;
    const raw = source[key];
    const isMissing = raw === undefined || raw.trim() === "";
    // ข้อความ custom (เช่น "ต้องใส่เมื่อ TTS_PROVIDER=google") บอกเหตุผลได้ดีกว่า จึงให้ชนะ
    const problem = issue.code === "custom" || !isMissing ? issue.message : "ยังไม่ได้ใส่ค่า";
    problems.set(key, problem);
  }

  const lines = [...problems].map(([key, problem]) => `  - ${key}: ${problem}`);
  throw new EnvError(
    [
      `[env] ฟีเจอร์ "${feature}" ใช้งานไม่ได้ เพราะค่า env ต่อไปนี้ยังไม่ถูกต้อง:`,
      ...lines,
      "ใส่ค่าใน .env.local (dev) หรือ Vercel → Settings → Environment Variables (production)",
      "วิธีเอาแต่ละ key ดูที่ docs/api-keys.md",
    ].join("\n"),
  );
}
