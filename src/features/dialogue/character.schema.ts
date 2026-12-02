import { z } from "zod";

import type { Voice } from "@/features/audio/voice.schema";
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

/** ตรวจข้ามไฟล์ characters.json ↔ voices.json: voiceId มีจริง และเพศ/วัยของเสียงตรงกับตัวละคร (คืนรายการปัญหา) */
export function findCharacterVoiceIssues(characters: readonly Character[], voices: readonly Voice[]): string[] {
  const voiceById = new Map(voices.map((voice) => [voice.id, voice]));
  const issues: string[] = [];
  for (const character of characters) {
    const voice = voiceById.get(character.voiceId);
    if (!voice) {
      issues.push(`${character.id}: ไม่มีเสียง ${character.voiceId} ใน voices.json`);
      continue;
    }
    if (voice.gender !== character.gender) {
      issues.push(`${character.id}: เพศของเสียง ${voice.id} (${voice.gender}) ไม่ตรงกับตัวละคร (${character.gender})`);
    }
    if (voice.age !== character.age) {
      issues.push(`${character.id}: วัยของเสียง ${voice.id} (${voice.age}) ไม่ตรงกับตัวละคร (${character.age})`);
    }
  }
  return issues;
}

/**
 * ตรวจข้ามไฟล์ บทสนทนา ↔ characters.json: ตัวละครในบทเดียวกันห้ามใช้เสียงเดียวกัน (ฟังแล้วแยกไม่ออกว่าใครพูด)
 * characterIds = field characters ของบทสนทนา (ในบทเรียนหรือในสถานที่) · คืนรายการปัญหา
 */
export function findSharedVoiceIssues(characterIds: readonly string[], characters: readonly Character[]): string[] {
  const characterById = new Map(characters.map((character) => [character.id, character]));
  const speakersByVoice = new Map<string, string[]>();
  for (const id of characterIds) {
    const character = characterById.get(id);
    if (!character) continue; // ตัวละครที่ไม่มีจริง ให้ตรวจแยก (ไม่ใช่หน้าที่ของฟังก์ชันนี้)
    speakersByVoice.set(character.voiceId, [...(speakersByVoice.get(character.voiceId) ?? []), id]);
  }
  return [...speakersByVoice]
    .filter(([, ids]) => ids.length > 1)
    .map(([voiceId, ids]) => `${ids.join(", ")} ใช้เสียง ${voiceId} เดียวกันในบทสนทนาเดียว`);
}
