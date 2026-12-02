import { z } from "zod";

import { ageGroupSchema, contentIdSchema, findDuplicates, genderSchema } from "@/features/curriculum/content.schema";

/**
 * เสียง TTS ทั้งหมด: content/voices.json — กำหนดที่เดียว เปลี่ยน provider ได้ (TTS_PROVIDER=google | kokoro)
 * ทุกเสียงต้องมีชื่อเสียงของทั้ง 2 provider
 */

/** เสียงที่คำศัพท์ใช้ตาม field voice ของคำ (male/female) */
export const VOCAB_VOICE_IDS = { female: "female-main", male: "male-main" } as const;

export const voiceSchema = z.strictObject({
  id: contentIdSchema,
  gender: genderSchema,
  age: ageGroupSchema,
  /** เช่น en-US-Neural2-F (สำเนียง US เป็นหลัก) */
  google: z.strictObject({
    name: z.string().max(60).regex(/^en-[A-Z]{2}-[A-Za-z0-9]+(?:-[A-Za-z0-9]+)*$/, { error: "ชื่อเสียง Google เช่น en-US-Neural2-F" }),
  }),
  /** เช่น af_heart, am_michael */
  kokoro: z.strictObject({
    voice: z.string().max(40).regex(/^[a-z]{2}_[a-z0-9]+$/, { error: "ชื่อเสียง Kokoro เช่น af_heart" }),
  }),
});

export type Voice = z.infer<typeof voiceSchema>;

export const voicesFileSchema = z
  .strictObject({ voices: z.array(voiceSchema).min(2).max(30) })
  .superRefine((file, ctx) => {
    const ids = findDuplicates(file.voices.map((v) => v.id));
    if (ids.length > 0) ctx.addIssue({ code: "custom", path: ["voices"], message: `id ซ้ำ: ${ids.join(", ")}` });

    // ชื่อเสียงของ provider ห้ามซ้ำ (ไม่งั้น 2 id จะออกเสียงเหมือนกัน)
    for (const [provider, names] of [
      ["google", file.voices.map((v) => v.google.name)],
      ["kokoro", file.voices.map((v) => v.kokoro.voice)],
    ] as const) {
      const duplicates = findDuplicates(names);
      if (duplicates.length > 0) {
        ctx.addIssue({ code: "custom", path: ["voices"], message: `ชื่อเสียง ${provider} ซ้ำ: ${duplicates.join(", ")}` });
      }
    }
    // Kokoro: ตัวที่ 2 ของชื่อบอกเพศ (af_/bf_ = หญิง, am_/bm_ = ชาย)
    file.voices.forEach((voice, index) => {
      const kokoroGender = voice.kokoro.voice[1] === "f" ? "female" : voice.kokoro.voice[1] === "m" ? "male" : null;
      if (kokoroGender !== voice.gender) {
        ctx.addIssue({
          code: "custom",
          path: ["voices", index, "kokoro", "voice"],
          message: `เสียง Kokoro ${voice.kokoro.voice} ไม่ตรงกับเพศ ${voice.gender}`,
        });
      }
    });

    for (const [gender, id] of Object.entries(VOCAB_VOICE_IDS)) {
      const voice = file.voices.find((v) => v.id === id);
      if (!voice || voice.gender !== gender) {
        ctx.addIssue({ code: "custom", path: ["voices"], message: `ต้องมีเสียง ${id} (${gender}) สำหรับคำศัพท์` });
      }
    }
  });
