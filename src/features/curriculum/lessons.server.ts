import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { gameProblemForLesson } from "@/features/games/registry";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";

import { stages } from "../../../content/stages";
import { STAGE_SLUGS } from "./curriculum.constants";
import type { UnlockContext } from "./lesson-lock";
import { type Lesson, lessonSchema } from "./lesson.schema";

/**
 * โหลดบทเรียนจาก content/lessons/<stage-slug>/<lesson-slug>.json (ฝั่ง server)
 * readFileSync: หน้าบทเรียน prerender แบบ static ได้ภายใต้ Cache Components (เหมือน /credits)
 * slug มาจาก URL → ตรวจกับรายชื่อไฟล์จริงก่อนเปิด (กันออกนอกโฟลเดอร์) · ไม่มี = null → หน้า 404
 */

const LESSONS_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "lessons");

function isStageSlug(value: string): value is (typeof STAGE_SLUGS)[number] {
  return (STAGE_SLUGS as readonly string[]).includes(value);
}

/** slug ของบททั้งหมดใน stage เรียงตามเลขบท (ยังไม่มีโฟลเดอร์ = []) */
export function listLessonSlugs(stageSlug: string): string[] {
  if (!isStageSlug(stageSlug)) return [];
  try {
    return readdirSync(/*turbopackIgnore: true*/ path.join(LESSONS_DIR, stageSlug))
      .filter((file) => file.endsWith(".json"))
      .map((file) => file.slice(0, -".json".length))
      .sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

/** ข้อมูลที่ใช้ตัดสินว่า stage/บทนี้ล็อกไหม (lesson-lock · 13.3.2b) — stage ไม่มีจริง = null */
export function unlockContextFor(stageSlug: string): UnlockContext | null {
  const index = stages.findIndex((stage) => stage.slug === stageSlug);
  if (index < 0) return null;
  const stage = stages[index];
  const previous = stages[index - 1];
  return {
    stage: stage.number,
    lessonSlugs: listLessonSlugs(stage.slug),
    ...(previous ? { previous: { stage: previous.number, lessonCount: previous.lessonCount, lessonSlugs: listLessonSlugs(previous.slug) } } : {}),
  };
}

/** ทุกบทของทุก stage — ใช้ใน generateStaticParams */
export function listLessonRoutes(): { stageSlug: string; lessonSlug: string }[] {
  return STAGE_SLUGS.flatMap((stageSlug) => listLessonSlugs(stageSlug).map((lessonSlug) => ({ stageSlug, lessonSlug })));
}

export type LessonWithNext = { lesson: Lesson; nextLessonSlug: string | null };

/** ข้อมูลย่อของบท (การ์ดบทถัดไปในหน้าหลัก) — รูปบท = ภาพของคำแรกในบทที่มีภาพ (spec 6.7 · ไม่มีช่องรูปใน content) */
export type LessonSummary = {
  stage: number;
  stageSlug: string;
  slug: string;
  number: number;
  /** review = บททบทวน (แผนที่เกาะแสดงเป็นเพชรสีม่วง) */
  kind: Lesson["kind"];
  title: string;
  /** เวลาเรียนโดยประมาณ (นาที) และจำนวนคำของบท — แสดงในการ์ดบทถัดไป (6.8.3) */
  minutes: number;
  wordCount: number;
  image?: { path: string; width: number; height: number };
};

/** ทุกบทเรียงตามลำดับเรียน (stage → เลขบท) */
export function listLessonSummaries(locale: "th" | "en"): LessonSummary[] {
  return listLessonRoutes().flatMap(({ stageSlug, lessonSlug }) => {
    const loaded = loadLesson(stageSlug, lessonSlug);
    if (!loaded) return [];
    const { lesson } = loaded;
    const image = loadVocabCards(stageSlug, lesson.vocab).find((card) => card.image)?.image;
    return [
      {
        stage: lesson.stage,
        stageSlug,
        slug: lesson.slug,
        number: lesson.number,
        kind: lesson.kind,
        title: lesson.title[locale],
        minutes: lesson.minutes,
        wordCount: lesson.vocab.length,
        ...(image ? { image } : {}),
      },
    ];
  });
}

export function loadLesson(stageSlug: string, lessonSlug: string): LessonWithNext | null {
  const slugs = listLessonSlugs(stageSlug);
  const index = slugs.indexOf(lessonSlug);
  if (index === -1) return null;
  const file = path.join(LESSONS_DIR, stageSlug, `${slugs[index]}.json`);
  const lesson = lessonSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8")));
  if (STAGE_SLUGS[lesson.stage - 1] !== stageSlug || lesson.slug !== lessonSlug) {
    throw new Error(`content/lessons/${stageSlug}/${lessonSlug}.json: stage/slug ในไฟล์ไม่ตรงกับตำแหน่งไฟล์`);
  }
  // เกมต้องมีใน registry และเล่นได้ใน stage/ทักษะของบท — ผิด = build ล้ม (ทุกบท prerender) ไม่ไปพังที่หน้าผู้ใช้
  const gameProblems = lesson.games.flatMap((gameId) => gameProblemForLesson(gameId, lesson) ?? []);
  if (gameProblems.length > 0) {
    throw new Error(`content/lessons/${stageSlug}/${lessonSlug}.json: ${gameProblems.join(" · ")}`);
  }
  return { lesson, nextLessonSlug: slugs[index + 1] ?? null };
}

/**
 * คำของบทนี้และบทก่อนหน้าใน stage เดียวกัน (ไม่ซ้ำ เรียงตามบท) — ตัวหลอกของเกมรูป (หลักการใช้งาน ข้อ 6: "เกมใช้เฉพาะคำของบทนั้นและบทก่อนหน้า")
 * บทที่ไม่มีจริง = []
 */
export function listVocabUpToLesson(stageSlug: string, lessonSlug: string): string[] {
  const slugs = listLessonSlugs(stageSlug);
  const index = slugs.indexOf(lessonSlug);
  if (index === -1) return [];
  const ids = slugs.slice(0, index + 1).flatMap((slug) => loadLesson(stageSlug, slug)?.lesson.vocab ?? []);
  return [...new Set(ids)];
}
