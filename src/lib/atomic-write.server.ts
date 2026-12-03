import "server-only";

import { randomUUID } from "node:crypto";
import { rename, rm, writeFile } from "node:fs/promises";

/**
 * เขียนไฟล์แบบไม่ขาดครึ่ง: เขียน tmp → rename ทับ (dev/script เท่านั้น — image-manifest, vocab, audio-manifest, ยอดใช้ TTS)
 * Windows: rename ทับไฟล์ที่ request อื่นกำลังเปิดอ่านอยู่จะได้ EPERM/EACCES/EBUSY ชั่วคราว → ลองใหม่สั้นๆ
 * พังจริง → ลบ tmp ทิ้งเสมอ (ไม่ให้มีไฟล์ค้างใน content/)
 */

const RETRY_CODES = new Set(["EPERM", "EACCES", "EBUSY"]);
const RETRY_DELAYS_MS = [20, 50, 100, 200, 400];

export async function writeFileAtomic(file: string, data: string | Uint8Array): Promise<void> {
  const tmp = `${file}.${process.pid}.${randomUUID()}.tmp`;
  try {
    await writeFile(/*turbopackIgnore: true*/ tmp, data);
    for (let attempt = 0; ; attempt++) {
      try {
        await rename(/*turbopackIgnore: true*/ tmp, file);
        return;
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code ?? "";
        if (!RETRY_CODES.has(code) || attempt >= RETRY_DELAYS_MS.length) throw error;
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
      }
    }
  } catch (error) {
    await rm(/*turbopackIgnore: true*/ tmp, { force: true }).catch(() => undefined);
    throw error;
  }
}
