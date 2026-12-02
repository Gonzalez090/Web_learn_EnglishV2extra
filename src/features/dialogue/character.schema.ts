import { z } from "zod";

import {
  ageGroupSchema,
  contentIdSchema,
  contentText,
  findDuplicates,
  genderSchema,
} from "@/features/curriculum/content.schema";

/**
 * ตัวละครในบทสนทนาและคนประจำสถานที่: content/characters.json
 * ตรวจข้ามไฟล์ (check script): voiceId มีใน voices.json และเพศ/วัยของเสียงตรงกับตัวละคร
 */
export const characterSchema = z.strictObject({
  id: contentIdSchema,
  /** ชื่อภาษาอังกฤษ เช่น "Mia" */
  name: contentText(40),
  gender: genderSchema,
  age: ageGroupSchema,
  voiceId: contentIdSchema,
  imageId: contentIdSchema.optional(),
});

export type Character = z.infer<typeof characterSchema>;

export const charactersFileSchema = z
  .strictObject({ characters: z.array(characterSchema).min(1).max(200) })
  .superRefine((file, ctx) => {
    const ids = findDuplicates(file.characters.map((c) => c.id));
    if (ids.length > 0) ctx.addIssue({ code: "custom", path: ["characters"], message: `id ซ้ำ: ${ids.join(", ")}` });
  });
