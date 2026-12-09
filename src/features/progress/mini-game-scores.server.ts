import "server-only";

import {
  completedLessonsOf,
  lessonsForFrom,
  MINI_GAME_MIN_WORDS,
  MINI_GAME_ROUND,
  type MiniGameLesson,
  SPEED_TAP_ID,
  SPEED_TAP_MAX_ANSWERS,
  SPEED_TAP_MAX_WRONG,
  SPEED_TAP_SECONDS,
  speedTapWords,
  speedTapXp,
  unlockedMiniGames,
  wordsForGame,
} from "@/features/games/mini-games";
import { loadMiniGameCards, loadMiniGameLessons } from "@/features/games/mini-games.server";
import { isPlayableGame } from "@/features/games/registry";
import { summarizeAnswers } from "@/features/games/shared/game-scoring";
import { answerItemTypeForGame, recordAnswers } from "@/features/daily-review/answer-log.server";
import { db } from "@/lib/db.server";

import type { Prisma } from "../../../prisma/generated/client/client";

import { completedLessonKeysForUser } from "./completed-lessons.server";
import { awardDailyXp, isPlausibleLocalDate } from "./daily-xp.server";
import type { RecordMiniGameResultInput, RecordSpeedTapResultInput, SpeedTapSaveResult } from "./progress.schema";

/** บทที่ผู้ใช้เรียนจบแล้ว (ตาราง progress — completed-lessons.server) */
async function completedLessonsForUser(userId: string): Promise<MiniGameLesson[]> {
  return completedLessonsOf(loadMiniGameLessons("th"), await completedLessonKeysForUser(userId));
}

/** XP มินิเกมวันละครั้งต่อเกม (ผู้ใช้เลือก 2026-12-08) — คีย์ "mini:<วันที่>:<gameId>" · กติกาวันที่อยู่ใน daily-xp.server */
function awardDailyMiniXp(
  tx: Prisma.TransactionClient,
  args: { userId: string; gameId: string; localDate: string; amount: number; sourceRef: string },
): Promise<number> {
  return awardDailyXp(tx, {
    userId: args.userId,
    prefix: "mini",
    scope: args.gameId,
    localDate: args.localDate,
    amount: args.amount,
    source: "GAME",
    sourceRef: `${args.sourceRef}:${args.gameId}`,
  });
}

/**
 * บันทึกผลมินิเกม ก. 1 รอบ (7.6.2 · spec "มินิเกม" + "ตรวจความสมเหตุสมผลฝั่ง server")
 * ตรวจกับบัญชี + content: เกมต้องปลดล็อก · from ต้องเป็นบทที่จบแล้ว (หรือ "all") ·
 *   itemId ไม่ซ้ำ อยู่ในชุดคำที่เกมนี้ใช้ได้ จำนวน = min(10, คำที่ใช้ได้) → ไม่ผ่าน = null (400)
 * game_scores: lesson_slug = "mini:<from>" (แยกจากเกมในบทที่เป็น "<stage>/<slug>") · ไม่ปลดล็อกบท · XP วันละครั้งต่อเกม
 * ข้อที่ผิดเข้าทบทวนประจำวัน (AnswerLog/ReviewItem) — เฟส 10.1 พร้อมเกมในบท
 */
export async function recordMiniGameResult(
  userId: string,
  input: RecordMiniGameResultInput,
  now: Date = new Date(),
): Promise<{ xpAwarded: number } | null> {
  if (!isPlausibleLocalDate(input.localDate, now) || !isPlayableGame(input.gameId)) return null;

  const done = await completedLessonsForUser(userId);
  if (!unlockedMiniGames(done).includes(input.gameId)) return null;

  const { cards, passiveIds } = loadMiniGameCards();
  const allowed = new Set(
    wordsForGame(input.gameId, lessonsForFrom(done, input.from), new Map(cards.map((card) => [card.id, card])), new Set(passiveIds)).map(
      (card) => card.id,
    ),
  );
  if (allowed.size < MINI_GAME_MIN_WORDS) return null;

  const itemIds = input.answers.map((answer) => answer.itemId);
  const unique = new Set(itemIds);
  const expectedCount = Math.min(MINI_GAME_ROUND, allowed.size);
  if (unique.size !== itemIds.length || unique.size !== expectedCount || !itemIds.every((id) => allowed.has(id))) return null;

  const summary = summarizeAnswers(input.answers);
  const sourceRef = `mini:${input.from}`;

  return db().$transaction(async (tx) => {
    await tx.gameScore.create({
      data: { userId, gameId: input.gameId, lessonSlug: sourceRef, score: summary.correct, maxScore: summary.total },
    });
    // 10.1: ทุกข้อเข้า AnswerLog/ReviewItem
    const itemType = answerItemTypeForGame(input.gameId);
    await recordAnswers(
      tx,
      userId,
      input.answers.map((answer) => ({ itemType, itemId: answer.itemId, correct: answer.outcome === "correct" })),
      input.localDate,
    );
    const xpAwarded = await awardDailyMiniXp(tx, { userId, gameId: input.gameId, localDate: input.localDate, amount: summary.xp, sourceRef });
    return { xpAwarded };
  });
}

const SPEED_TAP_SOURCE = "mini:speed";

/** สถิติดีสุด Speed Tap ของผู้ใช้ (ยังไม่เคยเล่น = null) */
export async function getSpeedTapBest(userId: string): Promise<number | null> {
  const result = await db().gameScore.aggregate({ where: { userId, gameId: SPEED_TAP_ID }, _max: { score: true } });
  return result._max.score ?? null;
}

/**
 * บันทึกผล Speed Tap 1 รอบ (7.6.3.2): ตรวจ: บทที่จบมีคำที่มีภาพ ≥ 4 · ทุก itemId อยู่ในคำที่มีภาพของบทที่จบ ·
 *   แตะผิด ≤ 30 (−2 วิ ต่อครั้ง ใน 60 วิ) · คำตอบรวม ≤ 120 → ไม่ผ่าน = null (400)
 *   (เวลา 60 วิ นับฝั่ง browser — server ตรวจได้แค่ความสมเหตุสมผลของจำนวน)
 * game_scores: game_id "speed-tap" · lesson_slug "mini:speed" · score = ถูก · max_score = แตะทั้งหมด · duration 60
 * XP: ถูก × 5 สูงสุด 100 วันละครั้ง (กติกาเดียวกับมินิเกม ก.) · best = คะแนนสูงสุดรวมรอบนี้ · newBest = เกินสถิติเดิม
 */
export async function recordSpeedTapResult(userId: string, input: RecordSpeedTapResultInput, now: Date = new Date()): Promise<SpeedTapSaveResult | null> {
  if (!isPlausibleLocalDate(input.localDate, now) || input.answers.length > SPEED_TAP_MAX_ANSWERS) return null;

  const { cards } = loadMiniGameCards();
  const allowed = new Set(speedTapWords(await completedLessonsForUser(userId), new Map(cards.map((card) => [card.id, card]))).map((card) => card.id));
  if (allowed.size < MINI_GAME_MIN_WORDS || !input.answers.every((answer) => allowed.has(answer.itemId))) return null;

  const correct = input.answers.filter((answer) => answer.outcome === "correct").length;
  if (input.answers.length - correct > SPEED_TAP_MAX_WRONG) return null;

  return db().$transaction(async (tx) => {
    const previous = await tx.gameScore.aggregate({ where: { userId, gameId: SPEED_TAP_ID }, _max: { score: true } });
    await tx.gameScore.create({
      data: {
        userId,
        gameId: SPEED_TAP_ID,
        lessonSlug: SPEED_TAP_SOURCE,
        score: correct,
        maxScore: input.answers.length,
        durationSeconds: SPEED_TAP_SECONDS,
      },
    });
    // 10.1: ทุกการแตะเข้า AnswerLog/ReviewItem (คำวนซ้ำได้ — คิดตามลำดับ)
    await recordAnswers(
      tx,
      userId,
      input.answers.map((answer) => ({ itemType: "WORD" as const, itemId: answer.itemId, correct: answer.outcome === "correct" })),
      input.localDate,
    );
    const xpAwarded = await awardDailyMiniXp(tx, {
      userId,
      gameId: SPEED_TAP_ID,
      localDate: input.localDate,
      amount: speedTapXp(correct),
      sourceRef: SPEED_TAP_SOURCE,
    });
    const before = previous._max.score;
    return { xpAwarded, best: Math.max(before ?? 0, correct), newBest: correct > (before ?? 0) };
  });
}
