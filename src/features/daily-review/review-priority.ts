/**
 * กติกาทบทวนประจำวัน (spec "ทบทวนประจำวัน" · 10.1) — ไม่แตะฐานข้อมูล ใช้ทั้งตอนบันทึกคำตอบและตอนเลือกรายการทบทวน
 * ผิดบ่อย = เคยผิด (wrongCount > 0) และยังไม่ "จำได้แล้ว" · จำได้แล้ว = ตอบถูกติดกัน 3 ครั้งในวันต่างกัน (ผิดเมื่อไร นับใหม่ + กลับเข้ารายการ)
 * เรียงความสำคัญ: อัตราผิดสูง → ผิดล่าสุด → ไม่ได้เจอนาน · ไม่มีรายการผิด → รายการที่ไม่ได้เจอนานที่สุด
 */

export const MASTERED_STREAK_DAYS = 3;
export const REVIEW_SESSION_SIZE = 20;

export type ReviewState = {
  attempts: number;
  wrongCount: number;
  lastWrongAt: Date | null;
  lastSeenAt: Date | null;
  correctStreakDays: number;
  /** วันที่ตามเครื่อง "YYYY-MM-DD" ของครั้งล่าสุดที่ตอบถูก */
  lastCorrectDate: string | null;
  masteredAt: Date | null;
};

export const EMPTY_REVIEW_STATE: ReviewState = {
  attempts: 0,
  wrongCount: 0,
  lastWrongAt: null,
  lastSeenAt: null,
  correctStreakDays: 0,
  lastCorrectDate: null,
  masteredAt: null,
};

/** สถานะหลังตอบ 1 ครั้ง · ถูกวันเดียวกันซ้ำไม่นับวันเพิ่ม · ผิด = สตรีคเป็น 0 และกลับเข้ารายการผิดบ่อย */
export function nextReviewState(state: ReviewState, correct: boolean, localDate: string, now: Date): ReviewState {
  const seen = { ...state, attempts: state.attempts + 1, lastSeenAt: now };
  if (!correct) return { ...seen, wrongCount: state.wrongCount + 1, lastWrongAt: now, correctStreakDays: 0, masteredAt: null };
  if (state.lastCorrectDate === localDate) return seen;
  const correctStreakDays = state.correctStreakDays + 1;
  const mastered = state.wrongCount > 0 && correctStreakDays >= MASTERED_STREAK_DAYS;
  return { ...seen, correctStreakDays, lastCorrectDate: localDate, masteredAt: mastered ? (state.masteredAt ?? now) : state.masteredAt };
}

export function errorRate(state: Pick<ReviewState, "attempts" | "wrongCount">): number {
  return state.attempts > 0 ? state.wrongCount / state.attempts : 0;
}

/** รายการที่ต้องทบทวน (ผิดบ่อย) เรียงตามความสำคัญ · ไม่มีเลย = รายการที่ไม่ได้เจอนานที่สุด (spec) */
export function pickReviewItems<T extends ReviewState>(items: readonly T[], limit: number = REVIEW_SESSION_SIZE): T[] {
  const time = (date: Date | null) => date?.getTime() ?? 0;
  const wrong = items
    .filter((item) => item.wrongCount > 0 && item.masteredAt === null)
    .sort((a, b) => errorRate(b) - errorRate(a) || time(b.lastWrongAt) - time(a.lastWrongAt) || time(a.lastSeenAt) - time(b.lastSeenAt));
  if (wrong.length > 0) return wrong.slice(0, limit);
  return [...items].sort((a, b) => time(a.lastSeenAt) - time(b.lastSeenAt)).slice(0, limit);
}
