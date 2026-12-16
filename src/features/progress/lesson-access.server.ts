import "server-only";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { isLessonUnlocked } from "@/features/curriculum/lesson-lock";
import { unlockContextFor } from "@/features/curriculum/lessons.server";

import { completedLessonKeysForUser } from "./completed-lessons.server";
import { lessonKey } from "./load-progress";
import { LESSON_PASS_SCORE } from "./progress.constants";

/**
 * ตรวจสิทธิ์บันทึกผลของบทฝั่ง server (13.3.2b — ผู้ใช้ให้บังคับล็อกจริง): บทที่ยังล็อก = ไม่บันทึก (กันการยิง API ตรง)
 * กติกาเดียวกับหน้าแผนที่/หน้าบท (lesson-lock) · ความคืบหน้าเดิมในบัญชีไม่ถูกลบ
 */
export async function canRecordLesson(userId: string, stage: number, lessonSlug: string): Promise<boolean> {
  const stageSlug = STAGE_SLUGS[stage - 1];
  const context = stageSlug ? unlockContextFor(stageSlug) : null;
  if (!context) return false;
  return isLessonUnlocked(context, lessonSlug, await completedLessonKeysForUser(userId));
}

type LessonEntry = { stage: number; lessonSlug: string; score: number };

/**
 * รวมผลจาก localStorage ตอน login: รับเฉพาะบทที่ปลดล็อก — ไล่ตามลำดับ stage/บท และนับบทที่เพิ่งรับ (คะแนนผ่าน) เป็นจบแล้ว
 * (ผู้เรียนที่ไม่ login เรียนตามลำดับอยู่แล้ว → ชุดปกติรับครบ · ชุดที่แก้ localStorage ข้ามลำดับ = ตัดบทที่ล็อกทิ้ง)
 */
export async function unlockedMergeEntries<T extends LessonEntry>(userId: string, entries: readonly T[]): Promise<T[]> {
  const completed = await completedLessonKeysForUser(userId);
  const byLesson = new Map<string, T[]>();
  for (const entry of entries) {
    const key = lessonKey(entry.stage, entry.lessonSlug);
    byLesson.set(key, [...(byLesson.get(key) ?? []), entry]);
  }
  const ordered = [...byLesson.values()].sort((a, b) => a[0].stage - b[0].stage || a[0].lessonSlug.localeCompare(b[0].lessonSlug));
  const accepted: T[] = [];
  for (const group of ordered) {
    const { stage, lessonSlug } = group[0];
    const stageSlug = STAGE_SLUGS[stage - 1];
    const context = stageSlug ? unlockContextFor(stageSlug) : null;
    if (!context || !isLessonUnlocked(context, lessonSlug, completed)) continue;
    accepted.push(...group);
    if (group.some((entry) => entry.score >= LESSON_PASS_SCORE)) completed.add(lessonKey(stage, lessonSlug));
  }
  return accepted;
}
