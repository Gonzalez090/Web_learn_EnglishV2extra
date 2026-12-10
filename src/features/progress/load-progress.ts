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

/**
 * ใช้ผล GET /api/progress ร่วมกัน (12.1.1 · แชททดสอบ 12.1: หน้าหลักหน้าเดียวเรียกซ้ำ 4–5 ครั้ง เสี่ยงโดน rate limit 120/นาที)
 * - คำขอที่ยังไม่เสร็จ = ทุกคนรอคำขอเดียวกัน · ผลที่ได้ใช้ซ้ำ ACCOUNT_CACHE_MS
 * - บันทึกผลบท/รวมความคืบหน้าสำเร็จ → invalidateAccountProgress() ให้ครั้งถัดไปโหลดใหม่
 * - โหลดไม่สำเร็จ (401/เน็ตหลุด/429) ไม่เก็บไว้ใช้ซ้ำ
 */
const ACCOUNT_CACHE_MS = 5_000;
let shared: { promise: Promise<AccountEntry[] | null>; at: number } | null = null;

async function fetchAccountEntries(): Promise<AccountEntry[] | null> {
  try {
    const response = await fetch("/api/progress", { cache: "no-store" });
    if (!response.ok) return null; // 401 = ยังไม่ login · อื่นๆ = ใช้ข้อมูลในเครื่องไปก่อน
    const body = (await response.json()) as { entries?: AccountEntry[] };
    return Array.isArray(body.entries) ? body.entries : [];
  } catch {
    return null;
  }
}

async function loadAccountEntries(): Promise<AccountEntry[]> {
  if (!shared || Date.now() - shared.at > ACCOUNT_CACHE_MS) {
    const current = { promise: fetchAccountEntries(), at: Date.now() };
    shared = current;
    void current.promise.then((entries) => {
      if (entries === null && shared === current) shared = null; // ไม่สำเร็จ = ครั้งหน้าโหลดใหม่
    });
  }
  return (await shared.promise) ?? [];
}

/** ความคืบหน้าในบัญชีเปลี่ยน (บันทึกผลบท/รวมจากในเครื่อง) — ครั้งถัดไปโหลดจาก server ใหม่ */
export function invalidateAccountProgress(): void {
  shared = null;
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
