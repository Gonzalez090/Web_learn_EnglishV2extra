import "server-only";

import { cityLessons } from "@/features/city-map/city-map.server";
import { loadMiniGameLessons } from "@/features/games/mini-games.server";
import { completedLessonKeysForUser } from "@/features/progress/completed-lessons.server";
import { db } from "@/lib/db.server";

import type { Prisma } from "../../../prisma/generated/client/client";

import {
  chooseQuests,
  GAME_SCORE_PERCENT,
  LEARN_WORDS_GOAL,
  PRONOUNCE_GOAL,
  QUEST_BONUS_XP,
  QUEST_XP,
  type QuestCandidate,
  type QuestType,
  type QuestView,
  shuffle,
} from "./quests";

/**
 * ภารกิจประจำวันฝั่ง server (10.3.1): สร้างครั้งเดียวต่อวัน (วันที่ตามเครื่องผู้ใช้) แล้วเก็บใน DB — ทุกเครื่องเห็นชุดเดียวกัน
 * unique(userId,date,slot) + unique(userId,date,type) + createMany skipDuplicates → 2 เครื่องสร้างพร้อมกันก็ไม่เกิน 3 อัน/ไม่ซ้ำชนิด
 * ชนิดที่สุ่มได้ตอนนี้ (บทที่เรียนแล้ว/กำลังเรียนเท่านั้น):
 *   LEARN_NEW_WORDS (มีบทถัดไป · เป้า 10 คำ) · GAME_SCORE (เกมของบทที่จบแล้วหรือบทถัดไป ≥ 80%) ·
 *   REVIEW_MISTAKES (มีรายการผิดบ่อย · ทบทวนให้จบ 1 รอบ) · PRONOUNCE_WORDS (บทถัดไปอยู่ Stage 2+ ที่มีส่วนพูด · ผ่าน 5 คำ)
 * 10.3.2 นับความคืบหน้า (applyQuestEvent — เรียกใน transaction ของการบันทึกผล): จบบทครั้งแรก (ทักษะฟัง) = +คำของบท ·
 *   เกมของบทเป้าหมายได้ ≥ 80% = ครบ · ทบทวนจบ 1 รอบ = ครบ · พูดผ่าน = +จำนวนคำที่ผ่าน
 *   ครบเป้า → completed + XP 20 (คีย์ "quest:<วันที่>:<ชนิด>") · ครบทั้งวัน → โบนัส 30 (คีย์ "quest-bonus:<วันที่>") — ON CONFLICT DO NOTHING
 *   วันที่: ใช้วันที่ตามเครื่องที่คำขอส่งมา · ไม่มี (บันทึกผลบท) = ภารกิจชุดล่าสุดของผู้ใช้ (สร้างตามวันที่ตามเครื่องอยู่แล้ว)
 */

const toDate = (localDate: string) => new Date(`${localDate}T00:00:00Z`);

async function questCandidates(userId: string): Promise<QuestCandidate[]> {
  const lessons = loadMiniGameLessons("th");
  const completed = await completedLessonKeysForUser(userId);
  const next = lessons.find((lesson) => !completed.has(lesson.key));
  const candidates: QuestCandidate[] = [];
  if (next) candidates.push({ type: "LEARN_NEW_WORDS", goal: Math.min(LEARN_WORDS_GOAL, next.vocab.length), targetRef: next.key });
  const gameLessons = lessons.filter((lesson) => lesson.games.length > 0 && (completed.has(lesson.key) || lesson.key === next?.key));
  const gameLesson = shuffle(gameLessons)[0];
  if (gameLesson) candidates.push({ type: "GAME_SCORE", goal: 1, targetRef: gameLesson.key });
  const mistakes = await db().reviewItem.count({ where: { userId, wrongCount: { gt: 0 }, masteredAt: null } });
  if (mistakes > 0) candidates.push({ type: "REVIEW_MISTAKES", goal: 1, targetRef: "review" });
  if (next && next.stage >= 2) candidates.push({ type: "PRONOUNCE_WORDS", goal: PRONOUNCE_GOAL, targetRef: next.key });
  return candidates;
}

export type QuestEvent =
  | { type: "LEARN_NEW_WORDS"; words: number }
  | { type: "GAME_SCORE"; lessonKey: string; percent: number }
  | { type: "REVIEW_MISTAKES" }
  | { type: "PRONOUNCE_WORDS"; passed: number };

/** เพิ่มความคืบหน้าภารกิจของวัน (ไม่มีภารกิจชนิดนี้/ครบแล้ว = ไม่ทำอะไร) · คืน XP ที่ให้เพิ่ม (ภารกิจ + โบนัส) */
export async function applyQuestEvent(tx: Prisma.TransactionClient, userId: string, event: QuestEvent, localDate?: string): Promise<number> {
  const date = localDate
    ? toDate(localDate)
    : (await tx.dailyQuest.findFirst({ where: { userId }, orderBy: { date: "desc" }, select: { date: true } }))?.date;
  if (!date) return 0;
  const quest = await tx.dailyQuest.findFirst({ where: { userId, date, type: event.type as QuestType, completed: false } });
  if (!quest) return 0;
  if (event.type === "GAME_SCORE" && (event.lessonKey !== quest.targetRef || event.percent < GAME_SCORE_PERCENT)) return 0;
  const add = event.type === "LEARN_NEW_WORDS" ? event.words : event.type === "PRONOUNCE_WORDS" ? event.passed : quest.goal;
  if (add <= 0) return 0;
  const progress = Math.min(quest.goal, quest.progress + add);
  const completed = progress >= quest.goal;
  await tx.dailyQuest.update({
    where: { id: quest.id },
    data: { progress, ...(completed ? { completed: true, completedAt: new Date(), xpAwarded: QUEST_XP } : {}) },
  });
  if (!completed) return 0;
  const day = date.toISOString().slice(0, 10);
  const xp = await tx.xpEvent.createMany({
    data: [{ userId, amount: QUEST_XP, source: "QUEST", sourceRef: `quest:${quest.type}`, idempotencyKey: `quest:${day}:${quest.type}` }],
    skipDuplicates: true,
  });
  let awarded = xp.count > 0 ? QUEST_XP : 0;
  const remaining = await tx.dailyQuest.count({ where: { userId, date, completed: false } });
  if (remaining === 0) {
    const bonus = await tx.xpEvent.createMany({
      data: [{ userId, amount: QUEST_BONUS_XP, source: "QUEST_BONUS", sourceRef: "quest-bonus", idempotencyKey: `quest-bonus:${day}` }],
      skipDuplicates: true,
    });
    awarded += bonus.count > 0 ? QUEST_BONUS_XP : 0;
  }
  return awarded;
}

export async function getOrCreateQuests(userId: string, localDate: string, locale: "th" | "en" = "th"): Promise<QuestView[]> {
  const date = toDate(localDate);
  const existing = await db().dailyQuest.count({ where: { userId, date } });
  if (existing === 0) {
    const chosen = chooseQuests(await questCandidates(userId));
    if (chosen.length > 0) {
      await db().dailyQuest.createMany({
        data: chosen.map((quest, slot) => ({ userId, date, slot, type: quest.type, targetRef: quest.targetRef, goal: quest.goal })),
        skipDuplicates: true,
      });
    }
  }
  const hrefs = new Map(cityLessons().map((lesson) => [lesson.key, lesson.href]));
  // ชื่อบทของภารกิจที่ชี้ไปบท (ข้อเสนอแชททดสอบ 10.3.1: ภารกิจเกมไม่บอกว่าบทไหน)
  const lessonInfo = new Map(loadMiniGameLessons(locale).map((lesson) => [lesson.key, { number: lesson.number, title: lesson.title }]));
  const rows = await db().dailyQuest.findMany({ where: { userId, date }, orderBy: { slot: "asc" } });
  return rows.map((row) => ({
    slot: row.slot,
    type: row.type,
    goal: row.goal,
    targetRef: row.targetRef,
    progress: Math.min(row.progress, row.goal),
    completed: row.completed,
    href: row.targetRef === "review" ? "/review" : (hrefs.get(row.targetRef) ?? "/stage"),
    ...(lessonInfo.has(row.targetRef) ? { lesson: lessonInfo.get(row.targetRef) } : {}),
  }));
}
