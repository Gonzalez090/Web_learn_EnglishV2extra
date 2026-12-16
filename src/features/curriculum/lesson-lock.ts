import { lessonKey } from "@/features/progress/load-progress";

/**
 * กติกาล็อก stage/บท (13.3.2b — ผู้ใช้ให้บังคับจริง ไม่ใช่แค่ซ่อนลิงก์) · ใช้ทั้ง browser (แผนที่/หน้าบท) และ server (บันทึกผล)
 * - stage แรกเปิดเสมอ · stage ถัดไปเปิดเมื่อเรียนจบครบ lessonCount ของ stage ก่อนหน้า (กติกาเดียวกับหน้ารายการ stage)
 * - บทเปิดเมื่อ stage เปิด และ (เคยจบบทนี้แล้ว หรือบทก่อนหน้าทุกบทใน stage จบแล้ว) — เล่นซ้ำบทที่จบแล้วได้เสมอ
 * completed = key "<stage>/<lessonSlug>" ของบทที่จบ (loadCompletedLessons ฝั่ง browser · completedLessonKeysForUser ฝั่ง server)
 */
export type UnlockContext = {
  stage: number;
  /** บทของ stage นี้ เรียงตามเลขบท */
  lessonSlugs: readonly string[];
  /** stage ก่อนหน้า (ไม่มี = stage แรก) */
  previous?: { stage: number; lessonCount: number; lessonSlugs: readonly string[] };
};

export function isStageUnlocked(context: UnlockContext, completed: ReadonlySet<string>): boolean {
  const previous = context.previous;
  if (!previous) return true;
  const done = previous.lessonSlugs.filter((slug) => completed.has(lessonKey(previous.stage, slug))).length;
  return done >= previous.lessonCount;
}

export function isLessonUnlocked(context: UnlockContext, lessonSlug: string, completed: ReadonlySet<string>): boolean {
  if (!isStageUnlocked(context, completed)) return false;
  const index = context.lessonSlugs.indexOf(lessonSlug);
  if (index < 0) return false;
  const done = (slug: string) => completed.has(lessonKey(context.stage, slug));
  return done(lessonSlug) || context.lessonSlugs.slice(0, index).every(done);
}
