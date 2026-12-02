import { z } from "zod";

import { MERGE_MAX_ENTRIES, recordLessonResultSchema, type RecordLessonResultInput } from "./progress.schema";

/**
 * ความคืบหน้าตอนยังไม่ login — เก็บใน localStorage (ฝั่ง browser เท่านั้น)
 * เก็บแค่ { stage, lessonSlug, skill, score สูงสุด } ไม่มีข้อมูลส่วนตัว/token (ตาม spec ความปลอดภัย)
 * อ่านทุกครั้งผ่าน zod — ข้อมูลเสียหรือถูกแก้จะถูกทิ้ง ไม่ทำให้หน้าเว็บพัง
 * หลัง login → features/progress/merge-local-progress.tsx ส่งไปรวมใน DB แล้วล้าง
 */

const STORAGE_KEY = "wle.progress.v1";

/** โครงทั้งก้อน — ตรวจรายการแยกทีละตัว (รายการเสีย 1 ตัวไม่ทำให้รายการดีทั้งหมดหาย) */
const storedSchema = z.object({
  version: z.literal(1),
  entries: z.array(z.unknown()),
});

function hasStorage(): boolean {
  try {
    return typeof window !== "undefined" && !!window.localStorage;
  } catch {
    return false; // บางเบราว์เซอร์ (โหมดส่วนตัว) โยน error ตอนเข้าถึง localStorage
  }
}

export function readLocalProgress(): RecordLessonResultInput[] {
  if (!hasStorage()) return [];
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return [];
  }
  if (!raw) return [];

  let parsed: z.infer<typeof storedSchema>;
  try {
    const result = storedSchema.safeParse(JSON.parse(raw));
    if (!result.success) throw new Error("invalid");
    parsed = result.data;
  } catch {
    clearLocalProgress(); // โครงทั้งก้อนเสีย (JSON เสีย/version อื่น) — ใช้ไม่ได้แน่นอน ล้างทิ้ง
    return [];
  }

  const valid: RecordLessonResultInput[] = [];
  for (const entry of parsed.entries) {
    const result = recordLessonResultSchema.safeParse(entry);
    if (result.success) valid.push(result.data);
    if (valid.length >= MERGE_MAX_ENTRIES) break;
  }
  // มีรายการถูกทิ้ง → เขียนกลับเฉพาะที่ใช้ได้ (ไม่ให้ขยะค้างในเครื่อง) · ไม่เหลือเลย → ล้าง key
  if (valid.length === 0) clearLocalProgress();
  else if (valid.length < parsed.entries.length) writeLocalProgress(valid);
  return valid;
}

/** เขียนทับทั้งชุด (ใช้ตอนคืนข้อมูลหลังส่งไม่สำเร็จ) */
export function writeLocalProgress(entries: RecordLessonResultInput[]): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ version: 1, entries: entries.slice(0, MERGE_MAX_ENTRIES) }),
    );
  } catch {
    // ignore
  }
}

/** บันทึกผล 1 ครั้งตอนยังไม่ login — เก็บคะแนนสูงสุดต่อบท/ทักษะ */
export function recordLocalResult(input: RecordLessonResultInput): void {
  if (!hasStorage() || !recordLessonResultSchema.safeParse(input).success) return;
  const entries = readLocalProgress();
  const index = entries.findIndex(
    (e) => e.stage === input.stage && e.lessonSlug === input.lessonSlug && e.skill === input.skill,
  );
  if (index === -1) {
    if (entries.length >= MERGE_MAX_ENTRIES) return;
    entries.push(input);
  } else if (input.score > entries[index].score) {
    entries[index] = input;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, entries }));
  } catch {
    // พื้นที่เต็ม/ถูกปิด — ไม่บันทึก แต่ไม่ทำให้บทเรียนพัง
  }
}

export function clearLocalProgress(): void {
  if (!hasStorage()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}
