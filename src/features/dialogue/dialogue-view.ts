/**
 * ข้อมูลบทสนทนาที่หน้าเว็บใช้ (ฝั่ง browser) — แปลงจาก content (dialogue.schema + characters.json + image-manifest) ใน 8.3
 * 8.1 ลองใน /dev/ui-preview ด้วยบทตัวอย่าง (ประโยคตัวอย่างของคำ Stage 1 ที่มีเสียงแล้ว)
 */

export type DialogueSpeaker = { id: string; name: string };

export type DialogueTurnView = {
  id: string;
  kind: "character" | "learner";
  /** เทิร์นตัวละครเท่านั้น */
  speaker?: DialogueSpeaker;
  /** ภาษาอังกฤษ — เทิร์นผู้เรียน = คำตอบที่เป็นธรรมชาติที่สุด */
  text: string;
  thai: string;
  thaiPhonetic: string;
  /** path เสียงใน media/ (ยังไม่สร้าง = ไม่มี → ปุ่มฟังแจ้งว่าไม่มีเสียง) */
  audio?: string;
  /** ภาพฉากของเทิร์น (ยังไม่มีภาพ = placeholder) */
  image?: { path: string; width: number; height: number };
};

/** ฟังช้าของบทสนทนา: ลด playbackRate + คงระดับเสียง (spec "เสียง" — ไม่มีไฟล์ช้าแยก) */
export const DIALOGUE_SLOW_RATE = 0.85;
