import { clientEnv } from "@/lib/env";

/**
 * URL ของไฟล์สื่อ (ภาพ/เสียง) จาก path ใน media/ เช่น "audio/words/normal/mom.mp3"
 * - ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL แล้ว (R2 — เฟส 11) → <base>/<path>
 * - ยังไม่ตั้ง + dev → /api/dev/media/<path> (เสิร์ฟจากโฟลเดอร์ media/ ในเครื่อง)
 * - ยังไม่ตั้ง + production → null (ไม่มีที่เก็บไฟล์ — หน้าเว็บแสดง placeholder/ปิดปุ่มฟัง)
 * ใช้ได้ทั้ง server และ client (ค่า NEXT_PUBLIC_* ถูกแทนตอน build)
 */

export const DEV_MEDIA_PREFIX = "/api/dev/media";

/** path ใน media/ ที่ยอมรับ: images|audio/…/<ชื่อ>.webp|mp3 (ตรงกับ imagePathSchema/audioPathSchema) */
const MEDIA_PATH = /^(?:images|audio)\/(?:[a-z0-9-]+\/)+[a-z0-9-]+(?:\.v\d+)?\.(?:webp|mp3)$/;

export function isMediaPath(path: string): boolean {
  return MEDIA_PATH.test(path);
}

export function mediaUrl(path: string | undefined | null): string | null {
  if (!path || !isMediaPath(path)) return null;
  const base = clientEnv.NEXT_PUBLIC_MEDIA_BASE_URL ?? (process.env.NODE_ENV === "development" ? DEV_MEDIA_PREFIX : null);
  return base ? `${base}/${path}` : null;
}
