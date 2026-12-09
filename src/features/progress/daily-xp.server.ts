import "server-only";

import type { Prisma } from "../../../prisma/generated/client/client";

/**
 * XP วันละครั้งต่อ "ขอบเขต" (มินิเกม: ต่อเกม — 7.6.2 · คุยในสถานที่: ต่อหัวข้อ — 9.4) — ใช้ใน transaction ของผู้เรียก
 * idempotencyKey "<prefix>:<วันที่ตามเครื่อง YYYY-MM-DD>:<scope>" · ON CONFLICT DO NOTHING
 * วันที่ต้องใหม่กว่าวันล่าสุดที่ขอบเขตนี้เคยได้ XP — กันส่ง เมื่อวาน/วันนี้/พรุ่งนี้ (ยอม ±1 วัน) แล้วได้ 3 ครั้งในวันจริงวันเดียว
 * (แชททดสอบ 7.6.2) → รวมไม่เกินจำนวนวันจริง + 1 · คีย์เรียงตามวันที่ได้ด้วยการเรียงตัวอักษร
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** วันที่ตามเครื่องผู้ใช้ต้องอยู่ห่างวันที่ UTC ตอนนี้ไม่เกิน 1 วัน (เขตเวลา −12 ถึง +14) — กันส่งวันอื่นมาปั๊ม XP */
export function isPlausibleLocalDate(localDate: string, now: Date): boolean {
  const date = Date.parse(`${localDate}T00:00:00Z`);
  if (Number.isNaN(date) || new Date(date).toISOString().slice(0, 10) !== localDate) return false;
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return Math.abs(date - today) <= DAY_MS;
}

/** localDate ใหม่กว่าวันในคีย์ XP ล่าสุด ("<prefix>:YYYY-MM-DD:<scope>") หรือไม่ */
export function isNewerXpDate(localDate: string, latestKey: string, prefix: string): boolean {
  const start = prefix.length + 1;
  return localDate > latestKey.slice(start, start + 10);
}

export async function awardDailyXp(
  tx: Prisma.TransactionClient,
  args: {
    userId: string;
    /** เช่น "mini" · "place" */
    prefix: string;
    /** เช่น gameId · "<place>/<topic>" (ห้ามมี ":") */
    scope: string;
    localDate: string;
    amount: number;
    source: Prisma.XpEventCreateManyInput["source"];
    sourceRef: string;
  },
): Promise<number> {
  if (args.amount <= 0) return 0;
  const latest = await tx.xpEvent.findFirst({
    where: { userId: args.userId, idempotencyKey: { startsWith: `${args.prefix}:`, endsWith: `:${args.scope}` } },
    orderBy: { idempotencyKey: "desc" },
    select: { idempotencyKey: true },
  });
  if (latest?.idempotencyKey && !isNewerXpDate(args.localDate, latest.idempotencyKey, args.prefix)) return 0;
  const created = await tx.xpEvent.createMany({
    data: [
      {
        userId: args.userId,
        amount: args.amount,
        source: args.source,
        sourceRef: args.sourceRef,
        idempotencyKey: `${args.prefix}:${args.localDate}:${args.scope}`,
      },
    ],
    skipDuplicates: true,
  });
  return created.count > 0 ? args.amount : 0;
}
