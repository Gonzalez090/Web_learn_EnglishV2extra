import "server-only";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { loadLesson } from "@/features/curriculum/lessons.server";
import { LISTENING_GAME_ID, OPINION_GAME_ID, planGameWords, playableGameWords, READ_SITUATION_GAME_ID, STORY_QUIZ_GAME_ID, summarizeAnswers, textQuizItemIds, WRITING_GAME_ID } from "@/features/games/shared/game-scoring";
import { answerItemTypeForGame, recordAnswers, utcDateKey } from "@/features/daily-review/answer-log.server";
import { applyQuestEvent } from "@/features/daily-quests/quests.server";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";
import { db } from "@/lib/db.server";

import { isPlausibleLocalDate } from "./daily-xp.server";
import { lessonKey } from "./load-progress";
import type { RecordGameResultInput } from "./progress.schema";

/**
 * บันทึกผลเกม 1 เกมของบท (7.2.4.2 · spec "ตรวจความสมเหตุสมผลฝั่ง server")
 * ตรวจกับ content: บทมีจริง · เกมอยู่ในแผนเกมของบท · itemId = ชุดคำของเกมนั้นที่เล่นได้จริง (มีภาพ/เสียง — playableGameWords) ครบพอดี ไม่ซ้ำ
 *   (planGameWords + playableGameWords เดียวกับหน้าบท)
 *   → ไม่ผ่าน = null (route ตอบ 400) · แชททดสอบ 7.2.4.2: เดิมรับคำของบทคำเดียวแล้วได้ XP เกมไปก่อน
 * คะแนน/XP คำนวณเองด้วย summarizeAnswers (กติกาเดียวกับหน้าผลเกม) · game_scores: score = ถูกครั้งแรก, max_score = จำนวนข้อ,
 *   lesson_slug = "<stage>/<lesson-slug>" (slug ซ้ำกันข้าม stage ได้ — ตารางไม่มีคอลัมน์ stage)
 * XP: ตามคะแนนดีที่สุดต่อบทต่อเกม (ผู้ใช้สั่ง 2026-12-10 — เดิมได้ครั้งแรกครั้งเดียว): ได้เฉพาะส่วนต่างเมื่อทำ XP ได้มากกว่าที่เคยได้
 *   (รวม XP เกมนี้ของบทนี้ที่เคยได้ จาก sourceRef) · เล่นซ้ำได้เท่าเดิม/น้อยกว่า = 0 · advisory lock ต่อ ผู้ใช้+บท+เกม กันส่งพร้อมกันแล้วได้ส่วนต่างซ้ำ
 * ข้อที่ผิดเข้าทบทวนประจำวัน (AnswerLog/ReviewItem) — เฟส 10.1
 * Story Quiz (13.5.0b): บทต้องมี story · itemId = คำของคำถาม 3 ข้อครบพอดี (textQuizItemIds) · XP/คะแนนกติกาเดียวกัน (sourceRef "<บท>:story-quiz") · Read the Situation (13.6.0) เหมือนกันแต่ใช้ reading · Listening Comprehension (13.7.0) ใช้ listening · Opinion Speaking (13.7.0b) ใช้ opinion (ผลต่อข้อเชื่อ client เหมือนเกมพูดอื่น) · Short Writing (13.7.0c): writing.words
 */
export async function recordGameResult(userId: string, input: RecordGameResultInput): Promise<{ xpAwarded: number } | null> {
  const stageSlug = STAGE_SLUGS[input.stage - 1];
  const lesson = stageSlug ? loadLesson(stageSlug, input.lessonSlug)?.lesson : undefined;
  if (!lesson || !stageSlug) return null;
  const expected = expectedItemIds(stageSlug, lesson, input.gameId);
  if (expected.length === 0) return null;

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
    const sourceRef = `${key}:${input.gameId}`;
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`game-xp:${userId}:${sourceRef}`}))`;
    const earned = await tx.xpEvent.aggregate({ where: { userId, source: "GAME", sourceRef }, _sum: { amount: true } });
    const delta = summary.xp - (earned._sum.amount ?? 0);
    if (delta <= 0) return { xpAwarded: 0 };
    // คีย์ตามยอดรวมใหม่ (ส่งคะแนนเดิมซ้ำไม่ได้ซ้ำ) · ครั้งแรกใช้คีย์เดิม "game:<บท>:<เกม>"
    const created = await tx.xpEvent.createMany({
      data: [
        {
          userId,
          amount: delta,
          source: "GAME",
          sourceRef,
          idempotencyKey: earned._sum.amount ? `game:${sourceRef}:upto:${summary.xp}` : `game:${sourceRef}`,
        },
      ],
      skipDuplicates: true,
    });
    return { xpAwarded: created.count > 0 ? delta : 0 };
  });
}

/**
 * itemId ที่เกมนี้ของบทต้องได้คำตอบครบพอดี · [] = เกมนี้ไม่อยู่ในบท/ไม่ได้เล่น (→ 400)
 * เกมคำ: ช่วงคำของเกมในแผน (planGameWords) ที่เล่นได้จริง (มีภาพ/เสียงที่เกมต้องใช้ — กติกาเดียวกับหน้าบท · 13.2.4b)
 * Story Quiz: คำของคำถามใน lesson.story (บทไม่มี story = []) · Read the Situation: คำของคำถามใน lesson.reading · Listening Comprehension: lesson.listening
 */
function expectedItemIds(
  stageSlug: string,
  lesson: NonNullable<ReturnType<typeof loadLesson>>["lesson"],
  gameId: string,
): string[] {
  if (gameId === STORY_QUIZ_GAME_ID) return lesson.story ? textQuizItemIds(lesson.story) : [];
  if (gameId === READ_SITUATION_GAME_ID) return lesson.reading ? textQuizItemIds(lesson.reading) : [];
  if (gameId === LISTENING_GAME_ID) return lesson.listening ? textQuizItemIds(lesson.listening) : [];
  if (gameId === OPINION_GAME_ID) return lesson.opinion ? textQuizItemIds(lesson.opinion) : [];
  if (gameId === WRITING_GAME_ID) return lesson.writing?.words ?? [];
  const range = planGameWords(lesson.games, lesson.vocab, { number: lesson.number, isReview: lesson.kind === "review" }).find(
    (game) => game.gameId === gameId,
  )?.words;
  if (!range) return [];
  const cards = new Map(loadVocabCards(stageSlug, range).map((card) => [card.id, card]));
  return playableGameWords(gameId, range.flatMap((id) => cards.get(id) ?? [])).map((card) => card.id);
}
