import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { type ImageEntry, imageManifestSchema } from "./media-manifest.schema";

/**
 * เครดิตภาพของหน้า /credits — อ่าน content/image-manifest.json (ยังไม่มีไฟล์ = ยังไม่มีภาพ)
 * หน้า /credits เป็น static: อ่านตอน build (production) · ตอน dev อ่านทุก request
 * ใช้ readFileSync: Cache Components นับเป็นค่าที่คาดเดาได้ → prerender ได้ (readFile แบบ async ต้อง "use cache"/Suspense)
 */

const MANIFEST_FILE = path.join(process.cwd(), "content", "image-manifest.json");

/** ลำดับหมวดตามโฟลเดอร์ใน media/images/ (spec "ไฟล์สื่อ") */
export const IMAGE_GROUPS = ["stages", "vocab", "scenes", "places", "characters"] as const;
export type ImageGroup = (typeof IMAGE_GROUPS)[number] | "other";

export type ImageCredit = Pick<ImageEntry, "id" | "source">;

function groupOf(imagePath: string): ImageGroup {
  const folder = imagePath.split("/")[1];
  return IMAGE_GROUPS.find((group) => group === folder) ?? "other";
}

export function loadImageCredits(): { group: ImageGroup; images: ImageCredit[] }[] {
  let raw: string;
  try {
    raw = readFileSync(MANIFEST_FILE, "utf-8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
  const { images } = imageManifestSchema.parse(JSON.parse(raw));

  const groups = new Map<ImageGroup, ImageCredit[]>();
  for (const image of [...images].sort((a, b) => a.id.localeCompare(b.id))) {
    const group = groupOf(image.path);
    groups.set(group, [...(groups.get(group) ?? []), { id: image.id, source: image.source }]);
  }
  return [...IMAGE_GROUPS, "other" as const].flatMap((group) => {
    const list = groups.get(group);
    return list ? [{ group, images: list }] : [];
  });
}
