import { recordLocalResult } from "./local-progress-store";
import type { RecordLessonResultInput } from "./progress.schema";

/**
 * บันทึกผลบทเรียนจาก browser: login แล้ว → POST /api/progress · ยังไม่ login (401) หรือส่งไม่สำเร็จ → localStorage
 * (MergeLocalProgress ส่งของใน localStorage ไปรวมใน DB ตอนโหลดหน้าครั้งถัดไปที่ login อยู่) — ไม่ throw ให้บทเรียนพัง
 */

export type SaveLessonResultOutcome = "account" | "device";

export async function saveLessonResult(input: RecordLessonResultInput): Promise<SaveLessonResultOutcome> {
  try {
    const response = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (response.ok) return "account";
  } catch {
    // เน็ตหลุด → เก็บในเครื่อง
  }
  recordLocalResult(input);
  return "device";
}
