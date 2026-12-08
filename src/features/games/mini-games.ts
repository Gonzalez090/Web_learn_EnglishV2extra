import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import { findGame, isPlayableGame, PLAYABLE_GAME_IDS, type PlayableGameId } from "./registry";
import { shuffle } from "./shared/picture-rounds";

/**
 * มินิเกม (spec "มินิเกม" ก. ทบทวนคำที่เรียนแล้ว · 7.6.1) — ใช้ทั้ง server และ browser
 * ปลดล็อก = เกมที่อยู่ในรายการเกมของบทที่จบแล้วอย่างน้อย 1 บท (เคยเล่นได้ในบท → stage/ทักษะ/ช่วงบท ตรงกับบทอยู่แล้ว)
 * คำ = คำของบทที่จบแล้ว (บทเดียวที่เลือก หรือทุกบท) · สุ่มรอบละ 10 คำ · ไม่ปลดล็อกบท (บทต้องจบในหน้าบท)
 */

export const MINI_GAME_ROUND = 10;
/** เกมรูปต้องมีตัวเลือกอย่างน้อย 4 รูป → คำน้อยกว่านี้เล่นไม่ได้ */
export const MINI_GAME_MIN_WORDS = 4;
/** ค่า from = ทุกบทที่จบแล้ว (สุ่มคำ) */
export const ALL_COMPLETED = "all";

export type MiniGameLesson = {
  /** "<stage>/<lessonSlug>" — เหมือน lessonKey ของ progress */
  key: string;
  stage: number;
  number: number;
  title: string;
  games: readonly string[];
  vocab: readonly string[];
};

export function completedLessonsOf(lessons: readonly MiniGameLesson[], completed: ReadonlySet<string>): MiniGameLesson[] {
  return lessons.filter((lesson) => completed.has(lesson.key));
}

/** เกมที่เล่นได้ — ตามลำดับใน registry */
export function unlockedMiniGames(completedLessons: readonly MiniGameLesson[]): PlayableGameId[] {
  const used = new Set(completedLessons.flatMap((lesson) => lesson.games));
  return PLAYABLE_GAME_IDS.filter((id) => used.has(id));
}

/** Stage สูงสุดที่เรียนจบอย่างน้อย 1 บท (0 = ยังไม่จบบทไหน) — ใช้เลือกการแสดงตัวหนังสือ */
export function highestStageOf(completedLessons: readonly MiniGameLesson[]): number {
  return completedLessons.reduce((max, lesson) => Math.max(max, lesson.stage), 0);
}

/** บทที่ใช้คำ: from = key ของบทที่จบแล้ว หรือ ALL_COMPLETED · บทที่ยังไม่จบ/ไม่มีจริง = [] */
export function lessonsForFrom(completedLessons: readonly MiniGameLesson[], from: string): MiniGameLesson[] {
  return from === ALL_COMPLETED ? [...completedLessons] : completedLessons.filter((lesson) => lesson.key === from);
}

/** คำที่เกมนี้ใช้ได้: เกมรูปต้องมีภาพ · เกมพูด (ไม่รับคำ passive) ไม่ใช้คำ passive · ไม่ซ้ำ */
export function wordsForGame(
  gameId: string,
  lessons: readonly MiniGameLesson[],
  cardsById: ReadonlyMap<string, VocabCardData>,
  passiveIds: ReadonlySet<string>,
): VocabCardData[] {
  const game = findGame(gameId);
  if (!game || !isPlayableGame(gameId)) return [];
  const ids = [...new Set(lessons.flatMap((lesson) => lesson.vocab))];
  return ids.flatMap((id) => {
    const card = cardsById.get(id);
    if (!card) return [];
    if (game.needsImages && !card.image) return [];
    if (!game.allowsPassiveWords && passiveIds.has(id)) return [];
    return [card];
  });
}

/** สุ่มคำของรอบนี้ (สูงสุด MINI_GAME_ROUND) */
export function pickRoundWords(words: readonly VocabCardData[]): VocabCardData[] {
  return shuffle(words).slice(0, MINI_GAME_ROUND);
}
