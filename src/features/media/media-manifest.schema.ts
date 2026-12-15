import { z } from "zod";

import {
  audioPathSchema,
  contentIdSchema,
  contentText,
  findDuplicates,
  imagePathSchema,
} from "@/features/curriculum/content.schema";

/**
 * content/image-manifest.json — ภาพทั้งหมด + ที่มา (ใช้ทำหน้า /credits) + map คำ → ภาพ (ภาพเดียวใช้หลายคำได้)
 * content/audio-manifest.json — รายการไฟล์เสียงที่ scripts/generate-audio.ts ต้องสร้าง
 */

const httpsUrl = z.url({ protocol: /^https$/, error: "pageUrl ต้องเป็นลิงก์ https://" }).max(500);

/** ที่มาของภาพ — Pixabay ต้องมีลิงก์หน้าภาพ + ผู้สร้าง (แสดงใน /credits) */
export const imageSourceSchema = z.discriminatedUnion("provider", [
  z.strictObject({
    provider: z.literal("pixabay"),
    pageUrl: z
      .url({ protocol: /^https$/, hostname: /^(?:www\.)?pixabay\.com$/, error: "pageUrl ต้องเป็น https://pixabay.com/…" })
      .max(500),
    author: contentText(100),
  }),
  z.strictObject({ provider: z.literal("ai"), tool: contentText(60) }),
  z.strictObject({ provider: z.literal("own"), author: contentText(100) }),
  z.strictObject({ provider: z.literal("other"), pageUrl: httpsUrl, author: contentText(100), license: contentText(100) }),
]);

export const imageEntrySchema = z
  .strictObject({
    id: contentIdSchema,
    path: imagePathSchema,
    width: z.number().int().min(1).max(1000),
    height: z.number().int().min(1).max(2000),
    source: imageSourceSchema,
  })
  .refine((image) => new RegExp(`/${image.id}(?:\\.v\\d+)?\\.webp$`).test(image.path), {
    error: "ชื่อไฟล์ภาพต้องตรงกับ id",
    path: ["path"],
  });

export type ImageEntry = z.infer<typeof imageEntrySchema>;

/** เลข version ของไฟล์ภาพ: <id>.webp = 1 · <id>.vN.webp = N */
export function imageVersion(imagePath: string): number {
  const match = /\.v(\d+)\.webp$/.exec(imagePath);
  return match ? Number(match[1]) : 1;
}

export const imageManifestSchema = z
  .strictObject({
    images: z.array(imageEntrySchema).max(10_000),
    /** id คำ → id ภาพ */
    words: z.record(contentIdSchema, contentIdSchema),
    /** id คำ/ภาพสถานที่ที่หาภาพตรงความหมายไม่ได้ — รอสร้างภาพ AI ภายหลัง (spec: ปุ่ม "ทำเครื่องหมายว่าต้องใช้ภาพ AI") */
    needsAi: z.array(contentIdSchema).max(10_000).optional(),
    /**
     * id ที่ entry ถูกถอดออก → เลข version สูงสุดที่เคยใช้ (13.2.6a) — ภาพใหม่ของ id นี้ต้องได้ version สูงกว่า
     * เพราะ /media ส่ง cache immutable 1 ปี ถ้าใช้ชื่อเดิมซ้ำ เบราว์เซอร์ที่เคยเปิดจะโชว์ภาพเก่า
     */
    retiredVersions: z.record(contentIdSchema, z.number().int().min(1).max(99)).optional(),
  })
  .superRefine((manifest, ctx) => {
    for (const [field, values] of [
      ["id", manifest.images.map((i) => i.id)],
      ["path", manifest.images.map((i) => i.path)],
    ] as const) {
      const duplicates = findDuplicates(values);
      if (duplicates.length > 0) ctx.addIssue({ code: "custom", path: ["images"], message: `${field} ซ้ำ: ${duplicates.join(", ")}` });
    }
    const needsAiDuplicates = findDuplicates(manifest.needsAi ?? []);
    if (needsAiDuplicates.length > 0) {
      ctx.addIssue({ code: "custom", path: ["needsAi"], message: `ซ้ำ: ${needsAiDuplicates.join(", ")}` });
    }
    for (const image of manifest.images) {
      const retired = manifest.retiredVersions?.[image.id];
      if (retired !== undefined && imageVersion(image.path) <= retired) {
        ctx.addIssue({ code: "custom", path: ["images"], message: `${image.path} ใช้ version ที่เคยใช้แล้ว (retiredVersions ${image.id} = ${retired})` });
      }
    }
    const imageIds = new Set(manifest.images.map((i) => i.id));
    for (const [wordId, imageId] of Object.entries(manifest.words)) {
      if (!imageIds.has(imageId)) ctx.addIssue({ code: "custom", path: ["words", wordId], message: `ไม่มีภาพ ${imageId} ใน images` });
    }
  });

export const audioFileEntrySchema = z
  .strictObject({
    path: audioPathSchema,
    /** ข้อความที่ส่งให้ TTS (นับตัวอักษรเทียบโควตา TTS_MONTHLY_CHAR_LIMIT) */
    text: contentText(500),
    voiceId: contentIdSchema,
    /** slow = speakingRate 0.8 — เฉพาะคำ/ประโยคตัวอย่าง (บทสนทนาใช้ playbackRate ตอนเล่น) */
    speed: z.enum(["normal", "slow"]),
  })
  .refine((file) => (file.speed === "slow") === /^audio\/(?:words|sentences|phrases)\/slow\//.test(file.path), {
    error: "speed slow ต้องอยู่ใน audio/words|sentences|phrases/slow/ (และ normal ห้ามอยู่ในโฟลเดอร์ slow)",
    path: ["speed"],
  });

export const audioManifestSchema = z
  .strictObject({ files: z.array(audioFileEntrySchema).max(50_000) })
  .superRefine((manifest, ctx) => {
    const duplicates = findDuplicates(manifest.files.map((f) => f.path));
    if (duplicates.length > 0) ctx.addIssue({ code: "custom", path: ["files"], message: `path ซ้ำ: ${duplicates.join(", ")}` });
  });
