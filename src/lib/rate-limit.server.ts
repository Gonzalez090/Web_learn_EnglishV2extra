import "server-only";

/**
 * จำกัดจำนวนครั้งแบบ sliding window ในหน่วยความจำ (ต่อ 1 process)
 * ใช้: const limiter = createRateLimiter({ limit: 100, windowMs: 60_000 }); limiter.tryAcquire("pixabay")
 * ข้อจำกัด: หลาย instance (เช่น serverless หลายตัว) นับแยกกัน — ถ้าต้องนับรวมให้เปลี่ยนไปใช้ที่เก็บกลาง (เฟส 12.1)
 */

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

  return {
    tryAcquire(key, now = Date.now()) {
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
