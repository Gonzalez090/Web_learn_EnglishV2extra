import "server-only";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { loadLesson } from "@/features/curriculum/lessons.server";
import { loadLessonDialogue } from "@/features/dialogue/dialogue.server";
import { isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { db } from "@/lib/db.server";

import { type AnswerRecord, recordAnswers } from "./answer-log.server";
import type { RecordLessonAnswersInput, ReviewCandidate } from "./answers.schema";
import { pickReviewItems, REVIEW_SESSION_SIZE } from "./review-priority";

/**
 * ทบทวนประจำวันฝั่ง server (10.1.2)
 * POST: ผลการพูดในบท → AnswerLog/ReviewItem · ตรวจ: วันที่สมเหตุสมผล · บทมีจริง · คำอยู่ในบท ไม่ซ้ำ · เทิร์นเป็นเทิร์นผู้เรียนของบทสนทนาของบท ไม่ซ้ำ
 *   (บทยังไม่มีไฟล์บทสนทนา + ส่ง dialogue มา = 400) → ไม่ผ่าน = null (400) · บันทึกจริง = จำนวนรายการที่บันทึก
 * GET: รายการทบทวนตามความสำคัญ (pickReviewItems) จาก ReviewItem ของผู้ใช้ · ไม่มีรายการผิด = รายการที่ไม่ได้เจอนานที่สุด
 */

/** itemId ของเทิร์นบทสนทนาในบท: "<stage>/<lessonSlug>/<turnId>" (เทิร์นแต่ละบทใช้ id ซ้ำกันได้) */
export function dialogueLineId(stage: number, lessonSlug: string, turnId: string): string {
  return `${stage}/${lessonSlug}/${turnId}`;
}

export async function recordLessonAnswers(userId: string, input: RecordLessonAnswersInput, now: Date = new Date()): Promise<{ recorded: number } | null> {
  if (!isPlausibleLocalDate(input.localDate, now)) return null;
  const stageSlug = STAGE_SLUGS[input.stage - 1];
  const lesson = stageSlug ? loadLesson(stageSlug, input.lessonSlug)?.lesson : undefined;
  if (!lesson || !stageSlug) return null;

  const words = new Set(lesson.vocab);
  const speakIds = input.speak.map((item) => item.itemId);
  if (new Set(speakIds).size !== speakIds.length || !speakIds.every((id) => words.has(id))) return null;

  const turnIds = input.dialogue.map((item) => item.turnId);
  if (turnIds.length > 0) {
    const learnerIds = new Set((loadLessonDialogue(stageSlug, input.lessonSlug) ?? []).filter((turn) => turn.kind === "learner").map((turn) => turn.id));
    if (new Set(turnIds).size !== turnIds.length || !turnIds.every((id) => learnerIds.has(id))) return null;
  }

  const records: AnswerRecord[] = [
    ...input.speak.map(({ itemId, result }) => ({
      itemType: result.startsWith("choice") ? ("WORD" as const) : ("PRONUNCIATION" as const),
      itemId,
      correct: result === "passed" || result === "choice-correct",
      stage: input.stage,
    })),
    ...input.dialogue
      .filter((item) => item.outcome !== "unavailable")
      .map(({ turnId, outcome }) => ({
        itemType: "DIALOGUE_LINE" as const,
        itemId: dialogueLineId(input.stage, input.lessonSlug, turnId),
        correct: outcome === "passed",
        stage: input.stage,
      })),
  ];
  if (records.length > 0) await db().$transaction((tx) => recordAnswers(tx, userId, records, input.localDate, now));
  return { recorded: records.length };
}

/** อ่านเพื่อเรียงลำดับ: ทุกรายการที่ยังไม่จำได้ + ที่เคยเห็น (จำกัดจำนวนกันโหลดหนัก) */
const CANDIDATE_POOL = 500;

export async function listReviewCandidates(userId: string, limit: number = REVIEW_SESSION_SIZE): Promise<ReviewCandidate[]> {
  const rows = await db().reviewItem.findMany({
    where: { userId },
    orderBy: [{ masteredAt: { sort: "asc", nulls: "first" } }, { lastSeenAt: "asc" }],
    take: CANDIDATE_POOL,
  });
  const picked = pickReviewItems(
    rows.map((row) => ({ ...row, lastCorrectDate: row.lastCorrectDate ? row.lastCorrectDate.toISOString().slice(0, 10) : null })),
    limit,
  );
  return picked.map((row) => ({
    itemType: row.itemType,
    itemId: row.itemId,
    stage: row.stage,
    attempts: row.attempts,
    wrongCount: row.wrongCount,
    lastWrongAt: row.lastWrongAt?.toISOString() ?? null,
    lastSeenAt: row.lastSeenAt?.toISOString() ?? null,
  }));
}
