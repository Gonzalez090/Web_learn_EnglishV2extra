import { clientEnv } from "@/lib/env";

/**
 * URL ของไฟล์สื่อ (ภาพ/เสียง) จาก path เช่น "audio/words/normal/mom.mp3"
 * - ปกติ → /media/<path> (ไฟล์อยู่ใน public/media/ เสิร์ฟจาก Vercel พร้อมเว็บ — ผู้ใช้เลือก 2026-12-10 แทน R2: ใช้คนเดียว ไม่เกินโควตาฟรี)
 * - ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL (เช่น ย้ายไป CDN/R2 วันหลัง) → <base>/<path>
 * ใช้ได้ทั้ง server และ client (ค่า NEXT_PUBLIC_* ถูกแทนตอน build)
 */

/** URL ของโฟลเดอร์ public/media/ บนเว็บ */
export const LOCAL_MEDIA_PREFIX = "/media";

/** path สื่อที่ยอมรับ: images|audio/…/<ชื่อ>.webp|mp3 (ตรงกับ imagePathSchema/audioPathSchema) */
const MEDIA_PATH = /^(?:images|audio)\/(?:[a-z0-9-]+\/)+[a-z0-9-]+(?:\.v\d+)?\.(?:webp|mp3)$/;

export function isMediaPath(path: string): boolean {
  return MEDIA_PATH.test(path);
}

export function mediaUrl(path: string | undefined | null): string | null {
  if (!path || !isMediaPath(path)) return null;
  return `${clientEnv.NEXT_PUBLIC_MEDIA_BASE_URL ?? LOCAL_MEDIA_PREFIX}/${path}`;
}
