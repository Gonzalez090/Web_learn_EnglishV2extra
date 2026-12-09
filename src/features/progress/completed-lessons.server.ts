import "server-only";

import { db } from "@/lib/db.server";

import { lessonKey } from "./load-progress";
import { LESSON_PASS_SCORE } from "./progress.constants";

/**
 * บทที่ผู้ใช้เรียนจบแล้วในบัญชี (ตาราง progress) — key "<stage>/<lessonSlug>" · กติกาเดียวกับ loadCompletedLessons ฝั่ง browser
 * (completedAt มีค่า หรือ bestScore ≥ LESSON_PASS_SCORE) · ใช้ตรวจสิทธิ์ฝั่ง server: มินิเกม (7.6.2) · แผนที่เมือง (9.1)
 */
export async function completedLessonKeysForUser(userId: string): Promise<Set<string>> {
  const rows = await db().progress.findMany({
    where: { userId },
    select: { stage: true, lessonSlug: true, bestScore: true, completedAt: true },
  });
  return new Set(
    rows
      .filter((row) => row.completedAt !== null || (row.bestScore ?? 0) >= LESSON_PASS_SCORE)
      .map((row) => lessonKey(row.stage, row.lessonSlug)),
  );
}
