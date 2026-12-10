import "server-only";

/**
 * จำกัดจำนวนครั้งแบบ sliding window ในหน่วยความจำ (ต่อ 1 process)
 * ใช้: const limiter = createRateLimiter({ limit: 100, windowMs: 60_000 }); limiter.tryAcquire("pixabay")
 * ข้อจำกัด: หลาย instance (เช่น serverless หลายตัว) นับแยกกัน — 12.1 ตัดสินใช้ในหน่วยความจำต่อ (ผู้ใช้คนเดียว · Vercel Fluid ใช้ instance ซ้ำ ·
 * ที่เก็บกลางต้องเพิ่มตาราง/บริการ) ถ้าผู้ใช้เยอะขึ้นค่อยย้ายไป Postgres/Redis · key ที่ไม่มีการใช้ในช่วงเวลานั้นถูกล้างเป็นระยะ (กันหน่วยความจำโต)
 */

/** ล้าง key ที่หมดช่วงเวลาแล้วทุก ๆ เท่านี้ครั้งที่เรียก tryAcquire */
const SWEEP_EVERY = 500;

export type RateLimitResult = { ok: true; remaining: number } | { ok: false; retryAfterMs: number };

export type RateLimiter = {
  /** ขอใช้ 1 ครั้ง — ไม่ผ่าน = ยังไม่ครบเวลา ให้รอ retryAfterMs */
  tryAcquire(key: string, now?: number): RateLimitResult;
  /** ห้ามใช้ key นี้จนถึงเวลา until (เช่น ปลายทางตอบ 429) */
  blockUntil(key: string, until: number): void;
};

export function createRateLimiter(options: { limit: number; windowMs: number }): RateLimiter {
  const { limit, windowMs } = options;
  if (!Number.isInteger(limit) || limit < 1 || windowMs <= 0) throw new Error("rate limiter: ค่า limit/windowMs ไม่ถูกต้อง");

  const hits = new Map<string, number[]>();
  const blocked = new Map<string, number>();
  let calls = 0;

  function sweep(now: number): void {
    for (const [key, times] of hits) if (times.every((time) => time <= now - windowMs)) hits.delete(key);
    for (const [key, until] of blocked) if (until <= now) blocked.delete(key);
  }

  return {
    tryAcquire(key, now = Date.now()) {
      calls += 1;
      if (calls % SWEEP_EVERY === 0) sweep(now);
      const blockedUntil = blocked.get(key);
      if (blockedUntil !== undefined) {
        if (now < blockedUntil) return { ok: false, retryAfterMs: blockedUntil - now };
        blocked.delete(key);
      }

      const recent = (hits.get(key) ?? []).filter((time) => time > now - windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        return { ok: false, retryAfterMs: recent[0] + windowMs - now };
      }
      recent.push(now);
      hits.set(key, recent);
      return { ok: true, remaining: limit - recent.length };
    },

    blockUntil(key, until) {
      blocked.set(key, Math.max(until, blocked.get(key) ?? 0));
    },
  };
}

/**
 * จำกัดการอ่าน (GET) ของ API ที่ต้อง login — ใช้ร่วมทุก route (key = "<route>:<userId>") · 120 ครั้ง/นาที/route/ผู้ใช้ (12.1)
 * หน้าเว็บปกติเรียกไม่กี่ครั้งต่อหน้า · กันสคริปต์ยิงรัวจนฐานข้อมูลทำงานหนัก
 */
export const apiReadLimiter = createRateLimiter({ limit: 120, windowMs: 60_000 });
