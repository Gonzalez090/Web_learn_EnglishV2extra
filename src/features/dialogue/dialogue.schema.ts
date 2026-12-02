import { z } from "zod";

import {
  audioPathSchema,
  contentIdSchema,
  contentText,
  findDuplicates,
  lessonSlugSchema,
  stageNumberSchema,
} from "@/features/curriculum/content.schema";
import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";

/**
 * บทสนทนาผลัดกันพูด — ในบทเรียน (content/dialogues/<stage-slug>/<lesson-slug>.json)
 * และในสถานที่ (city-map/place.schema.ts ใช้ dialogueBody + dialogueIssues ร่วมกัน)
 */

const turnBase = {
  id: contentIdSchema,
  /** ภาษาอังกฤษ — เทิร์นผู้เรียน = คำตอบที่เป็นธรรมชาติที่สุด (ใช้แนะนำหลังตอบ) */
  text: contentText(300),
  /** คำแปลไทย */
  thai: contentText(300),
  thaiPhonetic: contentText(300),
  /** ภาพฉากของเทิร์น — ยังไม่มีภาพ = ไม่ใส่ (แสดง placeholder) */
  imageId: contentIdSchema.optional(),
  /** path เสียงใน media/ — ใส่หลังสร้างด้วย generate-audio (เทิร์นผู้เรียน = เสียงตัวอย่างคำตอบ) */
  audio: audioPathSchema.optional(),
};

export const dialogueTurnSchema = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("character"), characterId: contentIdSchema, ...turnBase }),
  z.strictObject({
    kind: z.literal("learner"),
    ...turnBase,
    /** คำตอบอื่นที่ยอมรับได้ (ตรวจแบบ fuzzy match ร่วมกับ text) */
    acceptedAnswers: z.array(contentText(300)).max(10),
  }),
]);

export type DialogueTurn = z.infer<typeof dialogueTurnSchema>;

/** field ที่บทสนทนาทุกแบบมีร่วมกัน */
export const dialogueBody = {
  /** ตัวละครที่พูดในบทนี้ (id ใน content/characters.json) */
  characters: z.array(contentIdSchema).min(1).max(6),
  turns: z.array(dialogueTurnSchema).min(2).max(40),
};

type DialogueIssue = { path: (string | number)[]; message: string };

/** กติกาของบทสนทนา + เสียงต้องอยู่ใน audioFolder และชื่อไฟล์ = id ของเทิร์น */
export function dialogueIssues(
  dialogue: { characters: string[]; turns: DialogueTurn[] },
  audioFolder: string,
): DialogueIssue[] {
  const issues: DialogueIssue[] = [];
  const { characters, turns } = dialogue;

  if (turns[0]?.kind !== "character") issues.push({ path: ["turns", 0], message: "เทิร์นแรกต้องเป็นตัวละคร (ตัวละครพูดก่อน)" });
  if (!turns.some((t) => t.kind === "learner")) issues.push({ path: ["turns"], message: "ต้องมีเทิร์นของผู้เรียนอย่างน้อย 1 เทิร์น" });

  for (const [field, values] of [
    ["characters", characters],
    ["turns", turns.map((t) => t.id)],
  ] as const) {
    const duplicates = findDuplicates(values);
    if (duplicates.length > 0) issues.push({ path: [field], message: `ห้ามซ้ำ: ${duplicates.join(", ")}` });
  }

  turns.forEach((turn, index) => {
    if (turn.kind === "learner" && turns[index - 1]?.kind === "learner") {
      issues.push({ path: ["turns", index], message: "เทิร์นผู้เรียนห้ามติดกัน" });
    }
    if (turn.kind === "character" && !characters.includes(turn.characterId)) {
      issues.push({ path: ["turns", index, "characterId"], message: `${turn.characterId} ไม่อยู่ใน characters` });
    }
    if (turn.kind === "learner") {
      const answers = findDuplicates([turn.text, ...turn.acceptedAnswers].map((a) => a.toLowerCase()));
      if (answers.length > 0) issues.push({ path: ["turns", index, "acceptedAnswers"], message: `คำตอบซ้ำ: ${answers.join(", ")}` });
    }
    if (turn.audio && !new RegExp(`^${audioFolder}/${turn.id}(?:\\.v\\d+)?\\.mp3$`).test(turn.audio)) {
      issues.push({ path: ["turns", index, "audio"], message: `ไฟล์เสียงต้องเป็น ${audioFolder}/${turn.id}.mp3` });
    }
  });

  return issues;
}

/** บทสนทนาในบทเรียน */
export const lessonDialogueSchema = z
  .strictObject({ stage: stageNumberSchema, lesson: lessonSlugSchema, ...dialogueBody })
  .superRefine((dialogue, ctx) => {
    const folder = `audio/dialogues/${STAGE_SLUGS[dialogue.stage - 1]}/${dialogue.lesson}`;
    for (const issue of dialogueIssues(dialogue, folder)) ctx.addIssue({ code: "custom", ...issue });
  });

export type LessonDialogue = z.infer<typeof lessonDialogueSchema>;
