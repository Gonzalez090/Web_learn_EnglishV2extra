import type { Skill } from "./content.schema";

/**
 * ลำดับข้อในหน้าบทเรียน (spec เฟส 6.5: "ลำดับส่วน ฟัง/พูด/อ่าน/เขียน") — pure ไว้ทดสอบได้
 * บทเรียนเรียงเป็นส่วนตามทักษะ: ฟังทุกคำก่อน → พูดทุกคำ → อ่าน → เขียน (เฉพาะทักษะที่บทนั้นมี)
 * อ่าน/เขียนทำเมื่อมีเนื้อหา Stage 4+ (เฟส 13) — ทักษะที่ยังไม่มีส่วน ข้ามไป
 */

/** ทักษะที่หน้าบทเรียนมีส่วนให้แล้ว เรียงตามลำดับที่เรียน */
export const LESSON_SECTION_ORDER = ["LISTEN", "SPEAK"] as const satisfies readonly Skill[];

export type LessonSection = (typeof LESSON_SECTION_ORDER)[number];

export type LessonStep = { section: LessonSection; cardId: string };

export function buildLessonSteps(skills: readonly Skill[], cardIds: readonly string[]): LessonStep[] {
  return LESSON_SECTION_ORDER.filter((section) => skills.includes(section)).flatMap((section) =>
    cardIds.map((cardId) => ({ section, cardId })),
  );
}

/** ทักษะที่มีส่วนในบทนี้จริง */
export function lessonSectionsOf(steps: readonly LessonStep[]): LessonSection[] {
  return LESSON_SECTION_ORDER.filter((section) => steps.some((step) => step.section === section));
}

/** ตำแหน่งในส่วนเดียวกัน (แสดง "คำที่ x จาก y" ของส่วนนั้น) */
export function positionInSection(steps: readonly LessonStep[], index: number): { current: number; total: number } {
  const section = steps[index]?.section;
  const inSection = steps.filter((step) => step.section === section);
  return { current: inSection.indexOf(steps[index]) + 1, total: inSection.length };
}

/** คะแนนของส่วนฟัง: ฟังครบทุกคำ = 100 (ส่วนฟังในบทไม่มีการตรวจ — ตรวจในเกม) */
export const LISTEN_SECTION_SCORE = 100;

/**
 * ผลข้อพูด 1 คำ: passed/failed = พูดแล้ว (กติกา 3 ครั้ง/ข้าม) · choice-correct/choice-wrong = ไมค์ใช้ไม่ได้ → ตอบแบบกดเลือกแทน
 * failed และ choice-wrong = ไม่ผ่าน → ทบทวนพรุ่งนี้ (บันทึกจริงเฟส 10)
 */
export type SpeakResult = "passed" | "failed" | "choice-correct" | "choice-wrong";

/** spoken = คำที่ได้พูดจริง · choice = คำที่ตอบแบบกดเลือก · review = คำที่ไปทบทวนพรุ่งนี้ (พูดไม่ผ่าน + กดเลือกผิด) */
export type SpeakSummary = { spoken: number; passed: number; failed: number; choice: number; review: number };

export function summarizeSpeak(results: Readonly<Record<string, SpeakResult>>): SpeakSummary {
  const values = Object.values(results);
  const passed = values.filter((value) => value === "passed").length;
  const failed = values.filter((value) => value === "failed").length;
  const choiceWrong = values.filter((value) => value === "choice-wrong").length;
  return { spoken: passed + failed, passed, failed, choice: values.length - passed - failed, review: failed + choiceWrong };
}

/** คะแนนส่วนพูด = % ของคำที่พูดผ่าน (นับเฉพาะคำที่ได้พูดจริง) · ไม่ได้พูดเลย (ไมค์ใช้ไม่ได้ทั้งบท) = null → ไม่บันทึกทักษะพูด */
export function speakSectionScore(summary: SpeakSummary): number | null {
  return summary.spoken === 0 ? null : Math.round((summary.passed / summary.spoken) * 100);
}
