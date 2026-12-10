import { invalidateAccountProgress } from "./load-progress";
import { recordLocalResult } from "./local-progress-store";
import type { RecordLessonResultInput } from "./progress.schema";

/**
 * บันทึกผลบทเรียนจาก browser: login แล้ว → POST /api/progress · ยังไม่ login (401) หรือส่งไม่สำเร็จ → localStorage
 * (MergeLocalProgress ส่งของใน localStorage ไปรวมใน DB ตอนโหลดหน้าครั้งถัดไปที่ login อยู่) — ไม่ throw ให้บทเรียนพัง
 */

export type SaveLessonResultOutcome = "account" | "device";

/** where = เก็บที่ไหน · xpAwarded = XP ที่บัญชีได้จริงจาก server (ได้แล้ว/ในเครื่อง = 0) */
export type SaveLessonResult = { where: SaveLessonResultOutcome; xpAwarded: number };

export async function saveLessonResult(input: RecordLessonResultInput): Promise<SaveLessonResult> {
  try {
    const response = await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (response.ok) {
      invalidateAccountProgress();
      return { where: "account", xpAwarded: await readXpAwarded(response) };
    }
  } catch {
    // เน็ตหลุด → เก็บในเครื่อง
  }
  recordLocalResult(input);
  return { where: "device", xpAwarded: 0 };
}

/** อ่าน xpAwarded จากคำตอบ (ไม่ใช่ตัวเลข/อ่านไม่ได้ = 0 — บันทึกสำเร็จแล้ว ไม่ต้องเก็บซ้ำในเครื่อง) */
async function readXpAwarded(response: Response): Promise<number> {
  try {
    const body: unknown = await response.json();
    const xp = typeof body === "object" && body !== null ? (body as { xpAwarded?: unknown }).xpAwarded : undefined;
    return typeof xp === "number" && Number.isFinite(xp) && xp > 0 ? xp : 0;
  } catch {
    return 0;
  }
}
