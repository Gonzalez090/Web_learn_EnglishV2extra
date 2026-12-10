import "server-only";

import type { Prisma } from "../../../prisma/generated/client/client";

/**
 * streak = จำนวนวันติดกันที่เรียนถึงเป้าเวลาต่อวัน (spec "เวลาเรียน…": ถึงเป้าวันนี้ = นับเป็น streak · 10.5.1)
 * วันที่ = วันตามเครื่องผู้ใช้ (YYYY-MM-DD ที่ server ตรวจแล้วว่าห่างวันนี้ไม่เกิน 1 วัน)
 * - วันนี้นับไปแล้ว / วันที่เก่ากว่าวันล่าสุดที่นับ → ไม่เปลี่ยน (ส่งวันเก่ามาทีหลังไม่ทำให้ streak เพี้ยน)
 * - วันล่าสุด = เมื่อวาน → +1 · อื่นๆ (ขาดไป/ไม่เคย) → เริ่ม 1 · longest = ค่าสูงสุดที่เคยได้
 * เรียกใน transaction ที่ล็อกผู้ใช้ไว้แล้ว (advisory lock ของ study-time)
 */

const DAY_MS = 24 * 60 * 60 * 1000;

export type StreakView = { current: number; longest: number; reachedToday: boolean };

function dateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function previousDay(localDate: string): string {
  return dateKey(new Date(Date.parse(`${localDate}T00:00:00Z`) - DAY_MS));
}

export async function markGoalReached(tx: Prisma.TransactionClient, userId: string, localDate: string): Promise<void> {
  const streak = await tx.streak.findUnique({ where: { userId } });
  const last = streak?.lastActiveDate ? dateKey(streak.lastActiveDate) : null;
  if (last !== null && last >= localDate) return;
  const current = last === previousDay(localDate) && streak ? streak.currentDays + 1 : 1;
  const longest = Math.max(current, streak?.longestDays ?? 0);
  const lastActiveDate = new Date(`${localDate}T00:00:00Z`);
  await tx.streak.upsert({
    where: { userId },
    create: { userId, currentDays: current, longestDays: longest, lastActiveDate },
    update: { currentDays: current, longestDays: longest, lastActiveDate },
  });
}

/** streak ที่ยังไม่ขาด = วันล่าสุดที่ถึงเป้าคือวันนี้หรือเมื่อวาน (เมื่อวาน = วันนี้ยังต่อได้) · ขาดแล้ว = 0 */
export function toStreakView(
  streak: { currentDays: number; longestDays: number; lastActiveDate: Date | null } | null,
  localDate: string,
): StreakView {
  const last = streak?.lastActiveDate ? dateKey(streak.lastActiveDate) : null;
  const alive = last === localDate || last === previousDay(localDate);
  return {
    current: streak && alive ? streak.currentDays : 0,
    longest: streak?.longestDays ?? 0,
    reachedToday: last === localDate,
  };
}
