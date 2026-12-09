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

/**
 * body ของ POST /api/answers แบบทบทวนประจำวัน (mode "review" · 10.2) — ผลต่อข้อของชุดทบทวน
 * server ตรวจว่าทุกรายการเป็นรายการทบทวนของผู้ใช้จริง (มีใน ReviewItem) · XP วันละครั้ง (ถูก × 5 สูงสุด 100)
 */
export const recordReviewAnswersSchema = z.strictObject({
  mode: z.literal("review"),
  localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  answers: z
    .array(
      z.strictObject({
        itemType: z.enum(["WORD", "PRONUNCIATION", "SENTENCE", "DIALOGUE_LINE"]),
        itemId: z.string().regex(/^[a-z0-9/-]{1,120}$/),
        correct: z.boolean(),
      }),
    )
    .min(1)
    .max(60),
});

export type RecordReviewAnswersInput = z.infer<typeof recordReviewAnswersSchema>;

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
