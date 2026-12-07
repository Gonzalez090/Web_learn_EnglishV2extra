import { readLocalProgress } from "./local-progress-store";
import { LESSON_PASS_SCORE } from "./progress.constants";

/**
 * บทที่เรียนผ่านแล้ว (ฝั่ง browser) = รวมจากบัญชี (GET /api/progress — 401 ถ้าไม่ login) + ในเครื่อง (localStorage)
 * ผ่าน = คะแนนทักษะใดทักษะหนึ่งของบท ≥ LESSON_PASS_SCORE · key = "<stage>/<lessonSlug>"
 * จบบท = เล่นเกมของบทครบ (spec หลักการใช้งาน ข้อ 6 · 7.2.4): หน้าบทบันทึกผลทักษะหลังเล่นเกมครบเท่านั้น → เงื่อนไขที่นี่ใช้ได้เหมือนเดิม
 */

export function lessonKey(stage: number, lessonSlug: string): string {
  return `${stage}/${lessonSlug}`;
}

type AccountEntry = { stage: number; lessonSlug: string; bestScore: number | null; completedAt: string | null };

async function loadAccountEntries(): Promise<AccountEntry[]> {
  try {
    const response = await fetch("/api/progress", { cache: "no-store" });
    if (!response.ok) return []; // 401 = ยังไม่ login · อื่นๆ = ใช้ข้อมูลในเครื่องไปก่อน
    const body = (await response.json()) as { entries?: AccountEntry[] };
    return Array.isArray(body.entries) ? body.entries : [];
  } catch {
    return [];
  }
}

export async function loadCompletedLessons(): Promise<Set<string>> {
  const done = new Set<string>();
  for (const entry of readLocalProgress()) {
    if (entry.score >= LESSON_PASS_SCORE) done.add(lessonKey(entry.stage, entry.lessonSlug));
  }
  for (const entry of await loadAccountEntries()) {
    if (entry.completedAt || (entry.bestScore ?? 0) >= LESSON_PASS_SCORE) done.add(lessonKey(entry.stage, entry.lessonSlug));
  }
  return done;
}
