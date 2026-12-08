import "server-only";

import {
  completedLessonsOf,
  lessonsForFrom,
  MINI_GAME_MIN_WORDS,
  MINI_GAME_ROUND,
  unlockedMiniGames,
  wordsForGame,
} from "@/features/games/mini-games";
import { loadMiniGameCards, loadMiniGameLessons } from "@/features/games/mini-games.server";
import { isPlayableGame } from "@/features/games/registry";
import { summarizeAnswers } from "@/features/games/shared/game-scoring";
import { db } from "@/lib/db.server";

import { lessonKey } from "./load-progress";
import { LESSON_PASS_SCORE } from "./progress.constants";
import type { RecordMiniGameResultInput } from "./progress.schema";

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

/**
 * บันทึกผลมินิเกม 1 รอบ (7.6.2 · spec "มินิเกม" + "ตรวจความสมเหตุสมผลฝั่ง server")
 * ตรวจกับบัญชี + content: บทที่จบแล้วอ่านจากตาราง progress (กติกาเดียวกับ loadCompletedLessons) · เกมต้องปลดล็อก ·
 *   from ต้องเป็นบทที่จบแล้ว (หรือ "all") · itemId ไม่ซ้ำ อยู่ในชุดคำที่เกมนี้ใช้ได้ จำนวน = min(10, คำที่ใช้ได้) → ไม่ผ่าน = null (400)
 * game_scores: lesson_slug = "mini:<from>" (แยกจากเกมในบทที่เป็น "<stage>/<slug>") · ไม่ปลดล็อกบท
 * XP: วันละครั้งต่อเกม (ผู้ใช้เลือก 2026-12-08) — idempotencyKey "mini:<วันที่ตามเครื่อง>:<gameId>" · ON CONFLICT DO NOTHING ·
 *   วันที่ต้องใหม่กว่าครั้งล่าสุดของเกมนั้น (ย้อนวันไม่ได้) → รวม XP ไม่เกินจำนวนวันจริง + 1
 * ข้อที่ผิดเข้าทบทวนประจำวัน (AnswerLog/ReviewItem) — เฟส 10.1 พร้อมเกมในบท
 */
export async function recordMiniGameResult(
  userId: string,
  input: RecordMiniGameResultInput,
  now: Date = new Date(),
): Promise<{ xpAwarded: number } | null> {
  if (!isPlausibleLocalDate(input.localDate, now) || !isPlayableGame(input.gameId)) return null;

  const rows = await db().progress.findMany({
    where: { userId },
    select: { stage: true, lessonSlug: true, bestScore: true, completedAt: true },
  });
  const completed = new Set(
    rows
      .filter((row) => row.completedAt !== null || (row.bestScore ?? 0) >= LESSON_PASS_SCORE)
      .map((row) => lessonKey(row.stage, row.lessonSlug)),
  );
  const done = completedLessonsOf(loadMiniGameLessons("th"), completed);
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
    if (summary.xp <= 0) return { xpAwarded: 0 };
    // วันที่ต้องใหม่กว่าวันล่าสุดที่เกมนี้เคยได้ XP — กันส่ง เมื่อวาน/วันนี้/พรุ่งนี้ (ยอม ±1 วัน) แล้วได้ XP 3 ครั้งในวันจริงวันเดียว
    // (แชททดสอบ 7.6.2) · คีย์ "mini:YYYY-MM-DD:<gameId>" เรียงตามวันที่ได้ด้วยการเรียงตัวอักษร
    const latest = await tx.xpEvent.findFirst({
      where: { userId, idempotencyKey: { startsWith: "mini:", endsWith: `:${input.gameId}` } },
      orderBy: { idempotencyKey: "desc" },
      select: { idempotencyKey: true },
    });
    if (latest?.idempotencyKey && !isNewerXpDate(input.localDate, latest.idempotencyKey)) return { xpAwarded: 0 };
    const created = await tx.xpEvent.createMany({
      data: [
        {
          userId,
          amount: summary.xp,
          source: "GAME",
          sourceRef: `${sourceRef}:${input.gameId}`,
          idempotencyKey: `mini:${input.localDate}:${input.gameId}`,
        },
      ],
      skipDuplicates: true,
    });
    return { xpAwarded: created.count > 0 ? summary.xp : 0 };
  });
}
