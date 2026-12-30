import type { SpeechMatch } from "./fuzzy-match";
import type { MicErrorCode } from "./mic-state";

/**
 * กติกาข้อพูด (โหมด check) — spec "หลักการใช้งาน" ข้อ 4 (ผู้ใช้กำหนด 2026-12-03):
 * - ต้องพูดอย่างน้อย 1 ครั้งก่อน ปุ่ม "ข้าม" จึงจะแสดง
 * - คะแนนถึงเกณฑ์ = ผ่าน (พูดได้หลายครั้ง)
 * - ไม่ผ่าน = (ก) พูดแล้วไม่ถึงเกณฑ์แล้วกดข้าม หรือ (ข) พูดครบ 3 ครั้งยังไม่ถึงเกณฑ์ → ทบทวนพรุ่งนี้
 *   ครบ 3 ครั้งแล้วยังพูดซ้ำฝึกได้ แต่ผลของข้อนั้นไม่เปลี่ยน
 * - ยกเว้น: ไม่รองรับ/ไม่อนุญาต/ไม่มีไมค์/ไมค์ถูกใช้อยู่ → ข้ามได้ทันที (unavailable → บทเรียนไปโหมดกดเลือก)
 * - ไม่ได้ยินเสียง/เน็ตหลุด ไม่นับเป็นครั้งที่ผิด (หลักการ: ไมค์หมดเวลาไม่นับเป็นผิด)
 */

export const MAX_SPEECH_ATTEMPTS = 3;

export type SpeechOutcome = "passed" | "failed" | "unavailable";

export type SpeechCheckState = {
  /** ครั้งที่ผิดมาก่อนด้วยวิธีอื่นในข้อเดียวกัน (พิมพ์ผิด — เกมตอบคำถาม 13.6.0b) — นับรวมในเพดาน 3 ครั้ง · ปกติ 0 */
  prior: number;
  /** จำนวนครั้งที่พูดแล้วได้ผล (ไม่นับ error) */
  attempts: number;
  /** ผลล่าสุด (ไว้แสดง feedback) */
  last: SpeechMatch | null;
  /** คะแนนสูงสุดก่อนตัดสินผล (หยุดนับเมื่อจบ — ฝึกต่อหลังจบไม่เปลี่ยน) → ส่งให้ AnswerLog */
  bestScore: number | null;
  /** ผลของข้อนี้ (null = ยังไม่จบ) */
  outcome: SpeechOutcome | null;
  /** จบเพราะกดข้าม */
  skipped: boolean;
  /** ไมค์ใช้ไม่ได้ → ข้ามได้ทันที */
  micUnavailable: boolean;
};

export type SpeechCheckEvent =
  | { type: "ATTEMPT"; match: SpeechMatch }
  | { type: "MIC_ERROR"; error: MicErrorCode }
  | { type: "SKIP" }
  | { type: "RESET" };

export const SPEECH_CHECK_INITIAL: SpeechCheckState = {
  prior: 0,
  attempts: 0,
  last: null,
  bestScore: null,
  outcome: null,
  skipped: false,
  micUnavailable: false,
};

const UNAVAILABLE_ERRORS: ReadonlySet<MicErrorCode> = new Set(["unsupported", "not_allowed", "no_mic", "mic_busy"]);

export function canSkip(state: SpeechCheckState): boolean {
  return state.outcome === null && (state.attempts >= 1 || state.micUnavailable);
}

export function speechCheckReducer(state: SpeechCheckState, event: SpeechCheckEvent): SpeechCheckState {
  switch (event.type) {
    case "ATTEMPT": {
      const attempts = state.attempts + 1;
      if (state.outcome !== null) return { ...state, attempts, last: event.match }; // ฝึกต่อหลังจบ — ผลไม่เปลี่ยน
      const outcome = event.match.passed ? "passed" : state.prior + attempts >= MAX_SPEECH_ATTEMPTS ? "failed" : null;
      const bestScore = Math.max(state.bestScore ?? 0, event.match.score);
      return { ...state, attempts, last: event.match, bestScore, outcome, micUnavailable: false };
    }
    case "MIC_ERROR":
      return UNAVAILABLE_ERRORS.has(event.error) ? { ...state, micUnavailable: true } : state;
    case "SKIP":
      if (!canSkip(state)) return state;
      return { ...state, outcome: state.attempts >= 1 ? "failed" : "unavailable", skipped: true };
    case "RESET":
      return { ...SPEECH_CHECK_INITIAL, prior: state.prior };
  }
}
