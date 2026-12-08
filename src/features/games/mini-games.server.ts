import "server-only";

import { listLessonRoutes, loadLesson } from "@/features/curriculum/lessons.server";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { listPassiveVocabIds, loadVocabCards } from "@/features/vocab/vocab-cards.server";

import type { MiniGameLesson } from "./mini-games";

/**
 * ข้อมูลมินิเกมจาก content (อ่านตอน build — หน้า static) · สถานะจบบทอ่านฝั่ง browser (localStorage + บัญชี)
 * lessons = ทุกบทเรียงตามลำดับเรียน · cards = ทุกคำของบทที่มีจริง · passiveIds = คำ passive (เกมพูดไม่ใช้)
 * ตอนนี้มีเนื้อหาแค่ Stage 1 (~200 คำ) — เนื้อหาเต็ม 8 stage (เฟส 13) ค่อยแยกโหลดคำตาม stage ที่ปลดล็อก
 */
export function loadMiniGameLessons(locale: "th" | "en"): MiniGameLesson[] {
  return listLessonRoutes().flatMap(({ stageSlug, lessonSlug }) => {
    const lesson = loadLesson(stageSlug, lessonSlug)?.lesson;
    if (!lesson) return [];
    return [
      {
        key: `${lesson.stage}/${lesson.slug}`,
        stage: lesson.stage,
        number: lesson.number,
        title: lesson.title[locale],
        games: lesson.games,
        vocab: lesson.vocab,
      },
    ];
  });
}

export function loadMiniGameCards(): { cards: VocabCardData[]; passiveIds: string[] } {
  const stageSlugs = [...new Set(listLessonRoutes().map((route) => route.stageSlug))];
  const cards = new Map<string, VocabCardData>();
  for (const stageSlug of stageSlugs) {
    for (const card of loadVocabCards(stageSlug)) if (!cards.has(card.id)) cards.set(card.id, card);
  }
  return { cards: [...cards.values()], passiveIds: stageSlugs.flatMap(listPassiveVocabIds) };
}
