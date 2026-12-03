import "server-only";

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { STAGE_SLUGS } from "./curriculum.constants";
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

/** ทุกบทของทุก stage — ใช้ใน generateStaticParams */
export function listLessonRoutes(): { stageSlug: string; lessonSlug: string }[] {
  return STAGE_SLUGS.flatMap((stageSlug) => listLessonSlugs(stageSlug).map((lessonSlug) => ({ stageSlug, lessonSlug })));
}

export type LessonWithNext = { lesson: Lesson; nextLessonSlug: string | null };

export function loadLesson(stageSlug: string, lessonSlug: string): LessonWithNext | null {
  const slugs = listLessonSlugs(stageSlug);
  const index = slugs.indexOf(lessonSlug);
  if (index === -1) return null;
  const file = path.join(LESSONS_DIR, stageSlug, `${slugs[index]}.json`);
  const lesson = lessonSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8")));
  if (STAGE_SLUGS[lesson.stage - 1] !== stageSlug || lesson.slug !== lessonSlug) {
    throw new Error(`content/lessons/${stageSlug}/${lessonSlug}.json: stage/slug ในไฟล์ไม่ตรงกับตำแหน่งไฟล์`);
  }
  return { lesson, nextLessonSlug: slugs[index + 1] ?? null };
}
