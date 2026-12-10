/**
 * เป้าเวลาเรียนต่อวัน (spec "เวลาเรียนและการแจ้งเตือนพัก": 5 / 10 / 15 / 20 นาที ค่าเริ่มต้น 10)
 * เก็บใน localStorage · login อยู่ = เก็บใน Settings.dailyGoalMinutes ด้วย (10.5.1 — server ใช้นับ streak · เป้าในบัญชีทับค่าในเครื่อง ดู study-timer-store)
 * (ตาราง settings มี CHECK daily_goal_minutes IN (5,10,15,20) อยู่แล้ว)
 */

export const DAILY_GOAL_OPTIONS = [5, 10, 15, 20] as const;
export type DailyGoalMinutes = (typeof DAILY_GOAL_OPTIONS)[number];
export const DEFAULT_DAILY_GOAL: DailyGoalMinutes = 10;

const STORAGE_KEY = "wle.dailyGoal.v1";
const CHANGE_EVENT = "wle:daily-goal-change";

function isDailyGoal(value: number): value is DailyGoalMinutes {
  return (DAILY_GOAL_OPTIONS as readonly number[]).includes(value);
}

export function readDailyGoal(): DailyGoalMinutes {
  try {
    const value = Number(window.localStorage.getItem(STORAGE_KEY));
    return isDailyGoal(value) ? value : DEFAULT_DAILY_GOAL;
  } catch {
    return DEFAULT_DAILY_GOAL;
  }
}

export function setDailyGoal(minutes: DailyGoalMinutes): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(minutes));
  } catch {
    // บันทึกไม่ได้ — ใช้ค่าในหน้านี้ไปก่อน
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeDailyGoal(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
