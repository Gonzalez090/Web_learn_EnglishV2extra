import { z } from "zod";

import { skillSchema, stageNumberSchema, stageSlugSchema } from "./content.schema";
import { COMMUNICATE_LAST_STAGE, STAGE_MAX, STAGE_SLUGS } from "./curriculum.constants";

/**
 * 1 stage ใน content/stages.ts — ชื่อ stage อยู่ใน i18n (stages.<slug>) ไม่อยู่ที่นี่
 * skills = ทักษะที่ปลดล็อกแล้วใน stage นี้ (เกมเลือกได้เฉพาะเกมที่ใช้ทักษะเหล่านี้)
 */
export const stageSchema = z
  .strictObject({
    number: stageNumberSchema,
    slug: stageSlugSchema,
    /** communicate = ระดับ "พูดสื่อสารได้" (Stage 1–6) · fluent = "พูดคล่อง" (Stage 7–8) */
    level: z.enum(["communicate", "fluent"]),
    ageFrom: z.number().int().min(0).max(20),
    /** null = ไม่มีเพดาน เช่น "13+ ปี" */
    ageTo: z.number().int().min(1).max(20).nullable(),
    lessonCount: z.number().int().min(1).max(200),
    targetWordCount: z.number().int().min(1).max(3000),
    skills: z.array(skillSchema).min(1),
  })
  .superRefine((stage, ctx) => {
    if (STAGE_SLUGS[stage.number - 1] !== stage.slug) {
      ctx.addIssue({ code: "custom", path: ["slug"], message: `stage ${stage.number} ต้องใช้ slug ${STAGE_SLUGS[stage.number - 1]}` });
    }
    const expectedLevel = stage.number <= COMMUNICATE_LAST_STAGE ? "communicate" : "fluent";
    if (stage.level !== expectedLevel) {
      ctx.addIssue({ code: "custom", path: ["level"], message: `stage ${stage.number} ต้องเป็นระดับ ${expectedLevel}` });
    }
    if (stage.ageTo !== null && stage.ageTo <= stage.ageFrom) {
      ctx.addIssue({ code: "custom", path: ["ageTo"], message: "ageTo ต้องมากกว่า ageFrom" });
    }
    if (new Set(stage.skills).size !== stage.skills.length) {
      ctx.addIssue({ code: "custom", path: ["skills"], message: "skills ห้ามซ้ำ" });
    }
  });

export type Stage = z.infer<typeof stageSchema>;

/** ทั้ง 8 stage เรียงตามลำดับ 1–8 */
export const stagesSchema = z
  .array(stageSchema)
  .length(STAGE_MAX)
  .superRefine((stages, ctx) => {
    stages.forEach((stage, index) => {
      if (stage.number !== index + 1) {
        ctx.addIssue({ code: "custom", path: [index, "number"], message: `ลำดับที่ ${index + 1} ต้องเป็น stage ${index + 1}` });
      }
    });
  });
