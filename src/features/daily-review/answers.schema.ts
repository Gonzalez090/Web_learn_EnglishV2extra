import { z } from "zod";

import { contentIdSchema, lessonSlugSchema, stageNumberSchema } from "@/features/curriculum/content.schema";

/**
 * body ของ POST /api/answers (10.1.2) — ผลการพูดในบท 1 ครั้ง (ข้อพูดของการ์ด + เทิร์นผู้เรียนในบทสนทนา) · userId จาก session เท่านั้น
 * server ตรวจว่าคำอยู่ในบทนั้น / เทิร์นเป็นเทิร์นผู้เรียนของบทสนทนาของบทนั้น (ไม่ผ่าน = 400) · คะแนนเกมบันทึกทาง /api/progress/games (10.1.1)
 * speak: passed/failed = พูด (PRONUNCIATION) · choice-correct/choice-wrong = กดเลือกแทนพูด (WORD)
 * dialogue: passed/failed = DIALOGUE_LINE · unavailable (ไมค์ใช้ไม่ได้) = ไม่บันทึก
 */
export const recordLessonAnswersSchema = z
  .strictObject({
    stage: stageNumberSchema,
    lessonSlug: lessonSlugSchema,
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    speak: z
      .array(z.strictObject({ itemId: contentIdSchema, result: z.enum(["passed", "failed", "choice-correct", "choice-wrong"]) }))
      .max(60),
    dialogue: z
      .array(z.strictObject({ turnId: contentIdSchema, outcome: z.enum(["passed", "failed", "unavailable"]) }))
      .max(40),
  })
  .refine((body) => body.speak.length + body.dialogue.length > 0, { message: "ต้องมีอย่างน้อย 1 รายการ" });

export type RecordLessonAnswersInput = z.infer<typeof recordLessonAnswersSchema>;

/** รายการทบทวนที่ GET /api/answers ส่งกลับ (หน้าทบทวน 10.2) */
export type ReviewCandidate = {
  itemType: "WORD" | "PRONUNCIATION" | "SENTENCE" | "DIALOGUE_LINE";
  itemId: string;
  stage: number | null;
  attempts: number;
  wrongCount: number;
  lastWrongAt: string | null;
  lastSeenAt: string | null;
};
