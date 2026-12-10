import "server-only";

import { cityLessons } from "@/features/city-map/city-map.server";
import { loadMiniGameLessons } from "@/features/games/mini-games.server";
import { completedLessonKeysForUser } from "@/features/progress/completed-lessons.server";
import { db } from "@/lib/db.server";

import { chooseQuests, LEARN_WORDS_GOAL, PRONOUNCE_GOAL, type QuestCandidate, type QuestView, shuffle } from "./quests";

/**
 * ภารกิจประจำวันฝั่ง server (10.3.1): สร้างครั้งเดียวต่อวัน (วันที่ตามเครื่องผู้ใช้) แล้วเก็บใน DB — ทุกเครื่องเห็นชุดเดียวกัน
 * unique(userId,date,slot) + unique(userId,date,type) + createMany skipDuplicates → 2 เครื่องสร้างพร้อมกันก็ไม่เกิน 3 อัน/ไม่ซ้ำชนิด
 * ชนิดที่สุ่มได้ตอนนี้ (บทที่เรียนแล้ว/กำลังเรียนเท่านั้น):
 *   LEARN_NEW_WORDS (มีบทถัดไป · เป้า 10 คำ) · GAME_SCORE (เกมของบทที่จบแล้วหรือบทถัดไป ≥ 80%) ·
 *   REVIEW_MISTAKES (มีรายการผิดบ่อย · ทบทวนให้จบ 1 รอบ) · PRONOUNCE_WORDS (บทถัดไปอยู่ Stage 2+ ที่มีส่วนพูด · ผ่าน 5 คำ)
 * การนับความคืบหน้า + XP อยู่ใน 10.3.2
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

export async function getOrCreateQuests(userId: string, localDate: string): Promise<QuestView[]> {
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
  const rows = await db().dailyQuest.findMany({ where: { userId, date }, orderBy: { slot: "asc" } });
  return rows.map((row) => ({
    slot: row.slot,
    type: row.type,
    goal: row.goal,
    targetRef: row.targetRef,
    progress: Math.min(row.progress, row.goal),
    completed: row.completed,
    href: row.targetRef === "review" ? "/review" : (hrefs.get(row.targetRef) ?? "/stage"),
  }));
}
