import { z } from "zod";

import { emptyToUndefined, parseEnvGroup } from "./env-validation";

/**
 * ค่า env ที่ใช้ได้ทั้งฝั่ง client และ server (เฉพาะ NEXT_PUBLIC_* เท่านั้น)
 * ค่าลับทั้งหมดอยู่ใน env.server.ts (import "server-only")
 */

const clientEnvSchema = z.object({
  /** URL สาธารณะของไฟล์สื่อบน R2 (ใช้ตั้งแต่เฟส 11) — ตัด "/" ท้ายออก */
  NEXT_PUBLIC_MEDIA_BASE_URL: z.preprocess(
    emptyToUndefined,
    z
      .url({ protocol: /^https?$/, error: "ต้องเป็น URL ที่ขึ้นต้นด้วย http:// หรือ https://" })
      .transform((url) => url.replace(/\/+$/, ""))
      .optional(),
  ),
});

export type ClientEnv = z.output<typeof clientEnvSchema>;

// ต้องอ้าง process.env.NEXT_PUBLIC_* ตรงตัว Next.js จึงจะแทนค่าให้ตอน build
export const clientEnv: ClientEnv = parseEnvGroup("client", clientEnvSchema, {
  NEXT_PUBLIC_MEDIA_BASE_URL: process.env.NEXT_PUBLIC_MEDIA_BASE_URL,
});
