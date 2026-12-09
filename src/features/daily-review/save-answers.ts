import { localDateKey } from "@/features/progress/save-game-results";

import type { RecordLessonAnswersInput } from "./answers.schema";

/**
 * ส่งผลการพูดในบท (ข้อพูดของการ์ด + เทิร์นบทสนทนา) ไปบันทึกเพื่อทบทวนประจำวัน (10.1.2 · POST /api/answers)
 * ยังไม่ login (401) / ส่งไม่สำเร็จ → ไม่เก็บในเครื่อง (ทบทวนมีเฉพาะในบัญชี) — ไม่ throw · ไม่มีรายการ = ไม่ส่ง
 */
export async function saveLessonAnswers(input: Omit<RecordLessonAnswersInput, "localDate">): Promise<boolean> {
  if (input.speak.length + input.dialogue.length === 0) return false;
  try {
    const response = await fetch("/api/answers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, localDate: localDateKey() }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
