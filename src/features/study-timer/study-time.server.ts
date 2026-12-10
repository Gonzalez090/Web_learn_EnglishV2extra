import "server-only";

import { isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { db } from "@/lib/db.server";

import type { RecordStudyTimeInput } from "./study-time.schema";

/**
 * เวลาเรียนรวมต่อวันในตาราง study_time (10.4) — ไม่เชื่อจำนวนวินาทีจาก client ตรงๆ:
 * รับได้ไม่เกินเวลาจริงที่ผ่านไปนับจากการส่งครั้งก่อน (lastSyncAt ล่าสุดของผู้ใช้ ทุกวัน) + เผื่อ 1 วิ (เฉพาะเมื่อห่างครั้งก่อน ≥ 1 วิ
 * — ส่งรัวไม่ได้เผื่อ · แชททดสอบ 10.4) · ไม่เคยส่งเลย = รับไม่เกิน 60 วิ (ตัวนับส่งทุก 30 วิ)
 * → เปิดหลายแท็บ/ส่งซ้ำ/ส่งพร้อมกัน ยอดรวมก็ไม่เกินเวลาจริง · advisory lock ต่อผู้ใช้ กันส่งพร้อมกันอ่านค่าเก่า
 */

const SYNC_GRACE_SECONDS = 1;
const FIRST_SYNC_MAX_SECONDS = 60;

export class StudyTimeDateError extends Error {
  override name = "StudyTimeDateError";
}

function toDbDate(localDate: string): Date {
  return new Date(`${localDate}T00:00:00Z`);
}

export async function recordStudyTime(
  userId: string,
  input: RecordStudyTimeInput,
  now: Date = new Date(),
): Promise<{ seconds: number; accepted: number }> {
  if (!isPlausibleLocalDate(input.localDate, now)) throw new StudyTimeDateError();
  return db().$transaction(async (tx) => {
    await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${`study-time:${userId}`}))`;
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
    return { seconds: row.activeSeconds, accepted };
  });
}

export async function getStudyTime(userId: string, localDate: string): Promise<number> {
  const row = await db().studyTime.findUnique({
    where: { userId_date: { userId, date: toDbDate(localDate) } },
    select: { activeSeconds: true },
  });
  return row?.activeSeconds ?? 0;
}
