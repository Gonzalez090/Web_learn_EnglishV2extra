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
import { db } from "@/lib/db.server";

import type { Prisma } from "../../../prisma/generated/client/client";

import { lessonKey } from "./load-progress";
import { LESSON_PASS_SCORE } from "./progress.constants";
import type { RecordMiniGameResultInput, RecordSpeedTapResultInput, SpeedTapSaveResult } from "./progress.schema";

const DAY_MS = 24 * 60 * 60 * 1000;

/** วันที่ตามเครื่องผู้ใช้ต้องอยู่ห่างวันที่ UTC ตอนนี้ไม่เกิน 1 วัน (เขตเวลา −12 ถึง +14) — กันส่งวันอื่นมาปั๊ม XP */
export function isPlausibleLocalDate(localDate: string, now: Date): boolean {
  const date = Date.parse(`${localDate}T00:00:00Z`);
  if (Number.isNaN(date) || new Date(date).toISOString().slice(0, 10) !== localDate) return false;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.abs(date - today) <= DAY_MS;
}

/** localDate ใหม่กว่าวันในคีย์ XP ล่าสุด ("mini:YYYY-MM-DD:<gameId>") หรือไม่ */
export function isNewerXpDate(localDate: string, latestKey: string): boolean {
  return localDate > latestKey.slice("mini:".length, "mini:".length + 10);
}

/** บทที่ผู้ใช้เรียนจบแล้ว (ตาราง progress · กติกาเดียวกับ loadCompletedLessons ฝั่ง browser) */
async function completedLessonsForUser(userId: string): Promise<MiniGameLesson[]> {
  const rows = await db().progress.findMany({
    where: { userId },
    select: { stage: true, lessonSlug: true, bestScore: true, completedAt: true },
  });
  const completed = new Set(
    rows
      .filter((row) => row.completedAt !== null || (row.bestScore ?? 0) >= LESSON_PASS_SCORE)
      .map((row) => lessonKey(row.stage, row.lessonSlug)),
  );
  return completedLessonsOf(loadMiniGameLessons("th"), completed);
}

/**
 * XP มินิเกมวันละครั้งต่อเกม (ผู้ใช้เลือก 2026-12-08) — idempotencyKey "mini:<วันที่ตามเครื่อง>:<gameId>" · ON CONFLICT DO NOTHING ·
 * วันที่ต้องใหม่กว่าวันล่าสุดที่เกมนี้เคยได้ XP — กันส่ง เมื่อวาน/วันนี้/พรุ่งนี้ (ยอม ±1 วัน) แล้วได้ XP 3 ครั้งในวันจริงวันเดียว
 * (แชททดสอบ 7.6.2) → รวม XP ไม่เกินจำนวนวันจริง + 1 · คีย์เรียงตามวันที่ได้ด้วยการเรียงตัวอักษร
 */
async function awardDailyMiniXp(
  tx: Prisma.TransactionClient,
  args: { userId: string; gameId: string; localDate: string; amount: number; sourceRef: string },
): Promise<number> {
  if (args.amount <= 0) return 0;
  const latest = await tx.xpEvent.findFirst({
    where: { userId: args.userId, idempotencyKey: { startsWith: "mini:", endsWith: `:${args.gameId}` } },
    orderBy: { idempotencyKey: "desc" },
    select: { idempotencyKey: true },
  });
  if (latest?.idempotencyKey && !isNewerXpDate(args.localDate, latest.idempotencyKey)) return 0;
  const created = await tx.xpEvent.createMany({
    data: [
      {
        userId: args.userId,
        amount: args.amount,
        source: "GAME",
        sourceRef: `${args.sourceRef}:${args.gameId}`,
        idempotencyKey: `mini:${args.localDate}:${args.gameId}`,
      },
    ],
    skipDuplicates: true,
  });
  return created.count > 0 ? args.amount : 0;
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
