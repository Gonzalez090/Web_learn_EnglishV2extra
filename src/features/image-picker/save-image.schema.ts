import { z } from "zod";

import { contentIdSchema } from "@/features/curriculum/content.schema";

import { pixabaySearchQuerySchema } from "./pixabay.schema";

/**
 * POST /api/dev/images — กดเลือกภาพ 1 ภาพจากผลค้น (dev-only)
 * ไม่รับ URL ภาพจาก client: server หาภาพจาก pixabayId ในผลค้น (cache) เอง กัน SSRF/โหลดไฟล์จากที่อื่น
 */
export const saveImageRequestSchema = z.strictObject({
  target: z.discriminatedUnion("kind", [
    z.strictObject({ kind: z.literal("vocab"), stage: z.string().max(40), lesson: z.string().max(80) }),
    z.strictObject({ kind: z.literal("place"), place: z.string().max(40) }),
  ]),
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
