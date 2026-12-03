import type { Skill } from "./content.schema";

/**
 * ลำดับข้อในหน้าบทเรียน (spec เฟส 6.5: "ลำดับส่วน ฟัง/พูด/อ่าน/เขียน") — pure ไว้ทดสอบได้
 * บทเรียนเรียงเป็นส่วนตามทักษะ: ฟังทุกคำก่อน → พูด → อ่าน → เขียน (เฉพาะทักษะที่บทนั้นมี)
 * 6.5.1 ทำส่วนฟัง · ส่วนพูด 6.5.2 · อ่าน/เขียนทำเมื่อมีเนื้อหา Stage 4+ (เฟส 13) — ทักษะที่ยังไม่มีส่วน ข้ามไป
 */

export type LessonStep = { section: "LISTEN"; cardId: string };

/** ทักษะที่หน้าบทเรียนมีส่วนให้แล้ว เรียงตามลำดับที่เรียน */
export const LESSON_SECTION_ORDER = ["LISTEN"] as const satisfies readonly Skill[];

export type LessonSection = (typeof LESSON_SECTION_ORDER)[number];

export function buildLessonSteps(skills: readonly Skill[], cardIds: readonly string[]): LessonStep[] {
  return LESSON_SECTION_ORDER.filter((section) => skills.includes(section)).flatMap((section) =>
    cardIds.map((cardId) => ({ section, cardId })),
  );
}

/** ทักษะที่บันทึกผลได้เมื่อจบบท (มีส่วนในบทนี้จริง) */
export function lessonSectionsOf(steps: readonly LessonStep[]): LessonSection[] {
  return LESSON_SECTION_ORDER.filter((section) => steps.some((step) => step.section === section));
}

/** คะแนนของส่วนฟัง: ฟังครบทุกคำ = 100 (ส่วนฟังในบทไม่มีการตรวจ — ตรวจในเกม) */
export const LISTEN_SECTION_SCORE = 100;
