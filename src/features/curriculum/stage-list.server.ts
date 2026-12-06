import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { imageManifestSchema } from "@/features/media/media-manifest.schema";

import { stages } from "../../../content/stages";

/**
 * ข้อมูล Stage สำหรับหน้ารายการ Stage (6.8.4.2): ทุก stage ใน content/stages.ts + ภาพประจำ Stage (id stage-<slug> ใน image-manifest)
 * อ่านไฟล์ตอน build (หน้า static) · ยังไม่มีภาพ = ไม่มี image (การ์ดแสดงไอคอนแทน)
 */

export type StageCardImage = { path: string; width: number; height: number };

export type StageCardBase = { number: number; slug: string; lessonCount: number; image?: StageCardImage };

const MANIFEST_FILE = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "image-manifest.json");

function readImages(): Map<string, StageCardImage> {
  try {
    const manifest = imageManifestSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ MANIFEST_FILE, "utf-8")));
    return new Map(manifest.images.map((image) => [image.id, { path: image.path, width: image.width, height: image.height }]));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Map();
    throw error;
  }
}

export function loadStageCards(): StageCardBase[] {
  const images = readImages();
  return stages.map((stage) => {
    const image = images.get(`stage-${stage.slug}`);
    return { number: stage.number, slug: stage.slug, lessonCount: stage.lessonCount, ...(image ? { image } : {}) };
  });
}
