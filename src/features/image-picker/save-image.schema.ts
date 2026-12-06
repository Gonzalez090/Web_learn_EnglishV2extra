import { z } from "zod";

import { contentIdSchema } from "@/features/curriculum/content.schema";

import { pixabaySearchQuerySchema } from "./pixabay.schema";

/** คำ (stage + บท) หรือสถานที่ — server หา item จาก content จริงอีกครั้งเสมอ */
export const imageTargetSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("vocab"), stage: z.string().max(40), lesson: z.string().max(80) }),
  z.strictObject({ kind: z.literal("place"), place: z.string().max(40) }),
  /** ภาพประจำ Stage (การ์ดหน้ารายการ Stage — spec UI/UX "เมนู Stage 2 ชั้น", 6.8.4) */
  z.strictObject({ kind: z.literal("stage") }),
]);

/**
 * POST /api/dev/images — กดเลือกภาพ 1 ภาพจากผลค้น (dev-only)
 * ไม่รับ URL ภาพจาก client: server หาภาพจาก pixabayId ในผลค้น (cache) เอง กัน SSRF/โหลดไฟล์จากที่อื่น
 */
export const saveImageRequestSchema = z.strictObject({
  target: imageTargetSchema,
  /** id คำ หรือ id ภาพสถานที่ (<place>-cover / <place>-<topic>) */
  itemId: contentIdSchema,
  pixabayId: z.number().int().positive(),
  /** คำค้นที่ได้ภาพนี้มา — ใช้หาภาพใน cache เดิม */
  search: pixabaySearchQuerySchema,
});

export type SaveImageRequest = z.input<typeof saveImageRequestSchema>;
export type SaveImageTarget = SaveImageRequest["target"];

export type SaveImageResponse = {
  imageId: string;
  /** path ใน media/ เช่น images/vocab/family/mom.webp */
  path: string;
  width: number;
  height: number;
  bytes: number;
  /** true = มีภาพเดิมของ id นี้อยู่แล้ว → บันทึกเป็นไฟล์ version ใหม่ (ไม่เขียนทับ) */
  replaced: boolean;
};

/** error เฉพาะของการบันทึกภาพ (นอกเหนือจาก error ทั่วไปของ API) */
export const SAVE_IMAGE_ERRORS = ["image_not_found", "download_failed", "invalid_image", "too_large"] as const;
export type SaveImageErrorCode = (typeof SAVE_IMAGE_ERRORS)[number];

/**
 * POST /api/dev/images/actions — จัดการภาพของคำโดยไม่ดาวน์โหลดใหม่
 * reuse = ให้คำนี้ใช้ภาพที่มีอยู่แล้ว (เฉพาะคำศัพท์) · needs-ai = ทำเครื่องหมาย/ยกเลิก "ต้องใช้ภาพ AI"
 * voice = ตั้งเสียงของคำตามเพศคนในภาพ (เฉพาะคำศัพท์)
 */
export const imageActionRequestSchema = z.discriminatedUnion("action", [
  z.strictObject({ action: z.literal("reuse"), target: imageTargetSchema, itemId: contentIdSchema, imageId: contentIdSchema }),
  z.strictObject({ action: z.literal("needs-ai"), target: imageTargetSchema, itemId: contentIdSchema, needsAi: z.boolean() }),
  /** เพศคนในภาพ → field voice ของคำใน content/vocab (เฉพาะคำศัพท์) */
  z.strictObject({ action: z.literal("voice"), target: imageTargetSchema, itemId: contentIdSchema, voice: z.enum(["male", "female"]) }),
]);

export type ImageActionRequest = z.input<typeof imageActionRequestSchema>;
export type ImageActionResponse = { imageId?: string; needsAi: boolean } | { voice: "male" | "female"; changed: boolean };

export const IMAGE_ACTION_ERRORS = ["image_not_found", "not_vocab", "not_vocab_image"] as const;
export type ImageActionErrorCode = (typeof IMAGE_ACTION_ERRORS)[number];
