import "server-only";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { loadLesson } from "@/features/curriculum/lessons.server";
import { planGameWords, summarizeAnswers } from "@/features/games/shared/game-scoring";
import { answerItemTypeForGame, recordAnswers, utcDateKey } from "@/features/daily-review/answer-log.server";
import { applyQuestEvent } from "@/features/daily-quests/quests.server";
import { db } from "@/lib/db.server";

import { isPlausibleLocalDate } from "./daily-xp.server";
import { lessonKey } from "./load-progress";
import type { RecordGameResultInput } from "./progress.schema";

/**
 * บันทึกผลเกม 1 เกมของบท (7.2.4.2 · spec "ตรวจความสมเหตุสมผลฝั่ง server")
 * ตรวจกับ content: บทมีจริง · เกมอยู่ในแผนเกมของบท · itemId = ชุดคำของเกมนั้นครบพอดี ไม่ซ้ำ (planGameWords เดียวกับหน้าบท)
 *   → ไม่ผ่าน = null (route ตอบ 400) · แชททดสอบ 7.2.4.2: เดิมรับคำของบทคำเดียวแล้วได้ XP เกมไปก่อน
 * คะแนน/XP คำนวณเองด้วย summarizeAnswers (กติกาเดียวกับหน้าผลเกม) · game_scores: score = ถูกครั้งแรก, max_score = จำนวนข้อ,
 *   lesson_slug = "<stage>/<lesson-slug>" (slug ซ้ำกันข้าม stage ได้ — ตารางไม่มีคอลัมน์ stage)
 * XP: ได้ครั้งแรกต่อบทต่อเกม (idempotencyKey · ON CONFLICT DO NOTHING) — เล่นซ้ำบันทึกคะแนนแต่ไม่ได้ XP เพิ่ม (กันปั๊ม XP)
 * ข้อที่ผิดเข้าทบทวนประจำวัน (AnswerLog/ReviewItem) — เฟส 10.1
 */
export async function recordGameResult(userId: string, input: RecordGameResultInput): Promise<{ xpAwarded: number } | null> {
  const stageSlug = STAGE_SLUGS[input.stage - 1];
  const lesson = stageSlug ? loadLesson(stageSlug, input.lessonSlug)?.lesson : undefined;
  if (!lesson) return null;
  const expected = planGameWords(lesson.games, lesson.vocab, { number: lesson.number, isReview: lesson.kind === "review" }).find(
    (game) => game.gameId === input.gameId,
  )?.words;
  if (!expected) return null;

  const itemIds = input.answers.map((answer) => answer.itemId);
  const unique = new Set(itemIds);
  if (unique.size !== itemIds.length || unique.size !== expected.length || !expected.every((id) => unique.has(id))) return null;

  const summary = summarizeAnswers(input.answers);
  const key = lessonKey(input.stage, input.lessonSlug);

  // localDate: ไม่ส่ง = วันที่ UTC (client เก่า) · ส่งมาแต่ไม่สมเหตุสมผล (วันไม่มีจริง/ห่างเกิน 1 วัน) = 400 เหมือนมินิเกม (แชททดสอบ 10.1.1)
  const now = new Date();
  if (input.localDate !== undefined && !isPlausibleLocalDate(input.localDate, now)) return null;
  const localDate = input.localDate ?? utcDateKey(now);

  return db().$transaction(async (tx) => {
    await tx.gameScore.create({
      data: { userId, gameId: input.gameId, lessonSlug: key, score: summary.correct, maxScore: summary.total },
    });
    // 10.1: ทุกข้อเข้า AnswerLog/ReviewItem (ถูกครั้งแรก = ถูก · เลือกใหม่/หมดเวลา = ผิด)
    const itemType = answerItemTypeForGame(input.gameId);
    await recordAnswers(
      tx,
      userId,
      input.answers.map((answer) => ({ itemType, itemId: answer.itemId, correct: answer.outcome === "correct", stage: input.stage })),
      localDate,
      now,
    );
    // 10.3.2 ภารกิจ "เล่นเกมของบทให้ได้ 80%": บทตรงกับเป้า + % ถูกครั้งแรก
    await applyQuestEvent(tx, userId, { type: "GAME_SCORE", lessonKey: key, percent: Math.round((summary.correct / summary.total) * 100) }, localDate);
    if (summary.xp <= 0) return { xpAwarded: 0 };
    const created = await tx.xpEvent.createMany({
      data: [
        {
          userId,
          amount: summary.xp,
          source: "GAME",
          sourceRef: `${key}:${input.gameId}`,
          idempotencyKey: `game:${key}:${input.gameId}`,
        },
      ],
      skipDuplicates: true,
    });
    return { xpAwarded: created.count > 0 ? summary.xp : 0 };
  });
}
