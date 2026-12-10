import "server-only";

import { isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { markGoalReached, type StreakView, toStreakView } from "@/features/progress/streak.server";
import { db } from "@/lib/db.server";

import type { Prisma } from "../../../prisma/generated/client/client";

import { DEFAULT_DAILY_GOAL } from "./daily-goal";
import type { MarkRemindersInput, RecordStudyTimeInput, UpdateDailyGoalInput } from "./study-time.schema";

/**
 * เวลาเรียนรวมต่อวันในตาราง study_time (10.4) — ไม่เชื่อจำนวนวินาทีจาก client ตรงๆ:
 * รับได้ไม่เกินเวลาจริงที่ผ่านไปนับจากการส่งครั้งก่อน (lastSyncAt ล่าสุดของผู้ใช้ ทุกวัน) + เผื่อ 1 วิ (เฉพาะเมื่อห่างครั้งก่อน ≥ 1 วิ
 * — ส่งรัวไม่ได้เผื่อ · แชททดสอบ 10.4) · ไม่เคยส่งเลย = รับไม่เกิน 60 วิ (ตัวนับส่งทุก 30 วิ)
 * → เปิดหลายแท็บ/ส่งซ้ำ/ส่งพร้อมกัน ยอดรวมก็ไม่เกินเวลาจริง · advisory lock ต่อผู้ใช้ กันส่งพร้อมกันอ่านค่าเก่า
 * 10.5.1: ยอดวันนี้ถึงเป้า (Settings.dailyGoalMinutes · ไม่มีแถว = 10) → นับ streak · เปลี่ยนเป้า (ลดลงจนถึงแล้ว) ก็นับทันที
 */

const SYNC_GRACE_SECONDS = 1;
const FIRST_SYNC_MAX_SECONDS = 60;

export class StudyTimeDateError extends Error {
  override name = "StudyTimeDateError";
}

function toDbDate(localDate: string): Date {
  return new Date(`${localDate}T00:00:00Z`);
}

async function lockUser(tx: Prisma.TransactionClient, userId: string): Promise<void> {
  await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`study-time:${userId}`}))`;
}

async function goalMinutesOf(tx: Prisma.TransactionClient, userId: string): Promise<number> {
  const settings = await tx.settings.findUnique({ where: { userId }, select: { dailyGoalMinutes: true } });
  return settings?.dailyGoalMinutes ?? DEFAULT_DAILY_GOAL;
}

async function streakAfter(tx: Prisma.TransactionClient, userId: string, localDate: string, seconds: number): Promise<StreakView> {
  if (seconds >= (await goalMinutesOf(tx, userId)) * 60) await markGoalReached(tx, userId, localDate);
  return toStreakView(await tx.streak.findUnique({ where: { userId } }), localDate);
}

export async function recordStudyTime(
  userId: string,
  input: RecordStudyTimeInput,
  now: Date = new Date(),
): Promise<{ seconds: number; accepted: number; streak: StreakView }> {
  if (!isPlausibleLocalDate(input.localDate, now)) throw new StudyTimeDateError();
  return db().$transaction(async (tx) => {
    await lockUser(tx, userId);
    const last = await tx.studyTime.findFirst({
      where: { userId, lastSyncAt: { not: null } },
      orderBy: { lastSyncAt: "desc" },
      select: { lastSyncAt: true },
    });
    const elapsed = last?.lastSyncAt ? Math.floor((now.getTime() - last.lastSyncAt.getTime()) / 1000) : null;
    const allowed = elapsed === null ? FIRST_SYNC_MAX_SECONDS : elapsed >= 1 ? elapsed + SYNC_GRACE_SECONDS : 0;
    const accepted = Math.max(0, Math.min(input.seconds, allowed));
    const date = toDbDate(input.localDate);
    const row = await tx.studyTime.upsert({
      where: { userId_date: { userId, date } },
      create: { userId, date, activeSeconds: accepted, lastSyncAt: now },
      update: { activeSeconds: { increment: accepted }, lastSyncAt: now },
      select: { activeSeconds: true },
    });
    return { seconds: row.activeSeconds, accepted, streak: await streakAfter(tx, userId, input.localDate, row.activeSeconds) };
  });
}

/** ตั้งเป้าเวลาต่อวันในบัญชี (Settings) — ยอดวันนี้ถึงเป้าใหม่แล้ว = นับ streak วันนี้ */
export async function updateDailyGoal(userId: string, input: UpdateDailyGoalInput, now: Date = new Date()): Promise<{ streak: StreakView }> {
  if (!isPlausibleLocalDate(input.localDate, now)) throw new StudyTimeDateError();
  return db().$transaction(async (tx) => {
    await lockUser(tx, userId);
    await tx.settings.upsert({
      where: { userId },
      create: { userId, dailyGoalMinutes: input.dailyGoalMinutes },
      update: { dailyGoalMinutes: input.dailyGoalMinutes },
    });
    const today = await tx.studyTime.findUnique({
      where: { userId_date: { userId, date: toDbDate(input.localDate) } },
      select: { activeSeconds: true },
    });
    return { streak: await streakAfter(tx, userId, input.localDate, today?.activeSeconds ?? 0) };
  });
}

/** จำว่าแจ้งเตือนพักขั้นไหนไปแล้ววันนี้ (study_time.notified_milestones · รวมกับของเดิม ไม่ซ้ำ) — 10.5.2 */
export async function markReminders(userId: string, input: MarkRemindersInput, now: Date = new Date()): Promise<{ notifiedMilestones: number[] }> {
  if (!isPlausibleLocalDate(input.localDate, now)) throw new StudyTimeDateError();
  return db().$transaction(async (tx) => {
    await lockUser(tx, userId);
    const date = toDbDate(input.localDate);
    const row = await tx.studyTime.findUnique({ where: { userId_date: { userId, date } }, select: { notifiedMilestones: true } });
    const merged = [...new Set([...(row?.notifiedMilestones ?? []), ...input.notified])].sort((a, b) => a - b);
    await tx.studyTime.upsert({
      where: { userId_date: { userId, date } },
      create: { userId, date, notifiedMilestones: merged },
      update: { notifiedMilestones: merged },
    });
    return { notifiedMilestones: merged };
  });
}

export type StudyDay = {
  seconds: number;
  /** null = ยังไม่เคยตั้งในบัญชี (browser ส่งเป้าที่ตั้งไว้ในเครื่องขึ้นมาแทน) */
  goalMinutes: number | null;
  streak: StreakView;
  xpTotal: number;
  notifiedMilestones: number[];
};

/** ยอดของวัน + เป้า + streak + XP รวม (การ์ดหน้าหลัก/ป้ายเวลา) */
export async function getStudyDay(userId: string, localDate: string): Promise<StudyDay> {
  const [row, settings, streak, xp] = await Promise.all([
    db().studyTime.findUnique({
      where: { userId_date: { userId, date: toDbDate(localDate) } },
      select: { activeSeconds: true, notifiedMilestones: true },
    }),
    db().settings.findUnique({ where: { userId }, select: { dailyGoalMinutes: true } }),
    db().streak.findUnique({ where: { userId } }),
    db().xpEvent.aggregate({ where: { userId }, _sum: { amount: true } }),
  ]);
  return {
    seconds: row?.activeSeconds ?? 0,
    goalMinutes: settings?.dailyGoalMinutes ?? null,
    streak: toStreakView(streak, localDate),
    xpTotal: xp._sum.amount ?? 0,
    notifiedMilestones: row?.notifiedMilestones ?? [],
  };
}
