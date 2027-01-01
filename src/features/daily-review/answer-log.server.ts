import "server-only";

import type { Prisma } from "../../../prisma/generated/client/client";

import { EMPTY_REVIEW_STATE, nextReviewState, type ReviewState } from "./review-priority";

/**
 * บันทึกคำตอบทุกข้อ (spec "ทบทวนประจำวัน" · 10.1.1): AnswerLog 1 แถวต่อคำตอบ (ไม่เก็บเสียงผู้ใช้) + ReviewItem สรุปต่อรายการ
 * (attempts / wrongCount / lastWrongAt / lastSeenAt / สตรีคถูกต่างวัน / masteredAt — กติกาใน review-priority.ts)
 * เรียกใน transaction เดียวกับการบันทึกคะแนน (เกมในบท/มินิเกม/Speed Tap) — server ตรวจเกม/คำแล้วก่อนเรียก
 * รายการเดียวกันหลายครั้งในชุดเดียว (เช่น Speed Tap คำวนซ้ำ) คิดตามลำดับ · localDate = วันที่ตามเครื่อง (นับ "ต่างวัน")
 */

export type AnswerItemType = Prisma.AnswerLogCreateManyInput["itemType"];
export type AnswerRecord = { itemType: AnswerItemType; itemId: string; correct: boolean; stage?: number };

/** ชนิดรายการทบทวนของคำตอบในเกม: เกมประโยค = SENTENCE · เกมพูดคำ/วลี = PRONUNCIATION · อื่นๆ = WORD (itemId = id คำเสมอ) */
const SENTENCE_GAMES = new Set(["listen-and-pick-scene", "say-the-sentence", "mini-role-play", "fill-in-the-blank", "sentence-order", "dictation", "answer-the-question", "opinion-speaking", "short-writing"]);
const SPEAK_WORD_GAMES = new Set(["say-it", "two-word-talk"]);
export function answerItemTypeForGame(gameId: string): AnswerItemType {
  if (SENTENCE_GAMES.has(gameId)) return "SENTENCE";
  return SPEAK_WORD_GAMES.has(gameId) ? "PRONUNCIATION" : "WORD";
}

/** วันที่ UTC วันนี้ "YYYY-MM-DD" — ใช้เมื่อคำขอไม่มีวันที่ตามเครื่อง */
export function utcDateKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

const toDate = (localDate: string) => new Date(`${localDate}T00:00:00Z`);
const fromDate = (date: Date | null) => (date ? date.toISOString().slice(0, 10) : null);

export async function recordAnswers(
  tx: Prisma.TransactionClient,
  userId: string,
  records: readonly AnswerRecord[],
  localDate: string,
  now: Date = new Date(),
): Promise<void> {
  if (records.length === 0) return;
  await tx.answerLog.createMany({
    data: records.map((record) => ({ userId, itemType: record.itemType, itemId: record.itemId, correct: record.correct, stage: record.stage ?? null })),
  });

  const keyOf = (record: Pick<AnswerRecord, "itemType" | "itemId">) => `${record.itemType}:${record.itemId}`;
  const existing = await tx.reviewItem.findMany({
    where: { userId, OR: records.map((record) => ({ itemType: record.itemType, itemId: record.itemId })) },
  });
  const states = new Map<string, ReviewState & { stage?: number | null }>(
    existing.map((row) => [
      keyOf(row),
      {
        attempts: row.attempts,
        wrongCount: row.wrongCount,
        lastWrongAt: row.lastWrongAt,
        lastSeenAt: row.lastSeenAt,
        correctStreakDays: row.correctStreakDays,
        lastCorrectDate: fromDate(row.lastCorrectDate),
        masteredAt: row.masteredAt,
        stage: row.stage,
      },
    ]),
  );
  const touched = new Map<string, AnswerRecord>();
  for (const record of records) {
    const key = keyOf(record);
    const state = states.get(key) ?? { ...EMPTY_REVIEW_STATE, stage: record.stage ?? null };
    states.set(key, { ...nextReviewState(state, record.correct, localDate, now), stage: state.stage ?? record.stage ?? null });
    touched.set(key, record);
  }

  for (const [key, record] of touched) {
    const state = states.get(key);
    if (!state) continue;
    const data = {
      stage: state.stage ?? null,
      attempts: state.attempts,
      wrongCount: state.wrongCount,
      lastWrongAt: state.lastWrongAt,
      lastSeenAt: state.lastSeenAt,
      correctStreakDays: state.correctStreakDays,
      lastCorrectDate: state.lastCorrectDate ? toDate(state.lastCorrectDate) : null,
      masteredAt: state.masteredAt,
    };
    await tx.reviewItem.upsert({
      where: { userId_itemType_itemId: { userId, itemType: record.itemType, itemId: record.itemId } },
      create: { userId, itemType: record.itemType, itemId: record.itemId, ...data },
      update: data,
    });
  }
}
