import { z } from "zod";

import { STAGE_MAX, STAGE_MIN, STAGE_SLUGS } from "./curriculum.constants";

/**
 * ชิ้นส่วนพื้นฐานที่ schema ของ content ทุกชนิดใช้ร่วมกัน (content/README.md)
 * ใช้ทั้งในเว็บและ scripts/ (check-assets, generate-audio) — ห้าม import ของฝั่ง server/client เฉพาะ
 */

const KEBAB_CASE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** id ของคำ/ประโยค/เทิร์น/ตัวละคร/ภาพ — kebab-case ตรงกับชื่อไฟล์สื่อ (dog → dog.webp, dog.mp3) */
export const contentIdSchema = z
  .string()
  .max(64)
  .regex(KEBAB_CASE, { error: "id ต้องเป็น kebab-case (a-z, 0-9, -)" });

/** id ของเกม — loader ของบท (lessons.server.ts) ตรวจกับ features/games/registry.ts ว่ามีจริงและเล่นได้ใน stage นั้น */
export const gameIdSchema = contentIdSchema;

/** ทักษะตาม enum Skill ใน prisma/schema.prisma */
export const skillSchema = z.enum(["LISTEN", "SPEAK", "READ", "WRITE"]);
export type Skill = z.infer<typeof skillSchema>;

export const stageNumberSchema = z.number().int().min(STAGE_MIN).max(STAGE_MAX);
export const stageSlugSchema = z.enum(STAGE_SLUGS);

/** lesson slug: เลขบท 3 หลัก + หัวข้อ kebab-case เช่น "001-family-sounds" */
export const lessonSlugSchema = z
  .string()
  .max(80)
  .regex(/^\d{3}-[a-z0-9]+(?:-[a-z0-9]+)*$/, { error: 'lesson slug ต้องเป็นแบบ "001-topic-name"' });

/** เพศและวัยของตัวละคร/เสียง (เสียงต้องตรงกับคนในภาพ) */
export const genderSchema = z.enum(["male", "female"]);
export const ageGroupSchema = z.enum(["child", "teen", "adult", "elder"]);

/** ข้อความในเนื้อหา (ตัดช่องว่างหัวท้าย ห้ามว่าง) */
export function contentText(max: number) {
  return z.string().trim().min(1).max(max);
}

/** ข้อความเนื้อหา 2 ภาษา เช่น ชื่อบท ชื่อสถานที่ (ข้อความ UI ทั่วไปอยู่ใน src/i18n/messages) */
export const localizedTextSchema = z.strictObject({
  th: contentText(200),
  en: contentText(200),
});

/** path ใน media/ (โครงเดียวกับ R2) · ชื่อไฟล์ใส่ version ได้ เช่น dog.v2.webp (ห้ามเขียนทับไฟล์เดิม) */
export const imagePathSchema = z
  .string()
  .max(200)
  .regex(/^images\/(?:[a-z0-9-]+\/)+[a-z0-9-]+(?:\.v\d+)?\.webp$/, {
    error: "path ภาพต้องเป็น images/<โฟลเดอร์>/<id>.webp",
  });

export const audioPathSchema = z
  .string()
  .max(200)
  .regex(/^audio\/(?:[a-z0-9-]+\/)+[a-z0-9-]+(?:\.v\d+)?\.mp3$/, {
    error: "path เสียงต้องเป็น audio/<โฟลเดอร์>/<id>.mp3",
  });

/**
 * path เสียงที่ต้องอยู่ "ตรงใน" โฟลเดอร์ที่กำหนด (ไม่มีโฟลเดอร์ย่อย) เช่น audioInFolder("audio/words/slow")
 * กันใส่ไฟล์ normal ในช่อง slow
 */
export function audioInFolder(folder: string) {
  const prefix = `${folder}/`;
  return audioPathSchema.refine((path) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"), {
    error: `ไฟล์เสียงต้องอยู่ใน ${folder}/`,
  });
}

/** รายการที่ห้ามซ้ำ — คืนค่าที่ซ้ำ (ใช้ใน superRefine) */
export function findDuplicates(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) duplicates.add(value);
    seen.add(value);
  }
  return [...duplicates];
}
