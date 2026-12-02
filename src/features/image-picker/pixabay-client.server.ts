import "server-only";

import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { serverEnv } from "@/lib/env.server";
import { createRateLimiter, type RateLimiter } from "@/lib/rate-limit.server";

import {
  PIXABAY_PER_PAGE,
  pixabayResponseSchema,
  type PixabaySearchQuery,
  type PixabaySearchResult,
  toSearchResult,
} from "./pixabay.schema";

/**
 * เรียก Pixabay API ฝั่ง server เท่านั้น (key ไม่ออกไปที่ client และไม่อยู่ใน error/log/cache)
 * เงื่อนไข Pixabay: cache ผลค้น 24 ชม. (.cache/pixabay/) · ≤ 100 request/นาที · เจอ 429 ให้หยุดจนถึงเวลา reset
 */

const API_URL = "https://pixabay.com/api/";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 10_000;
const LIMITER_KEY = "pixabay";

export type PixabayErrorCode = "rate_limited" | "upstream_error" | "invalid_response";

export class PixabayError extends Error {
  constructor(
    readonly code: PixabayErrorCode,
    readonly retryAfterMs?: number,
  ) {
    // ข้อความไม่มี URL/คำค้น/key
    super(`pixabay: ${code}`);
    this.name = "PixabayError";
  }
}

type CacheFile = { savedAt: number; result: PixabaySearchResult };

export type PixabayClientDeps = {
  fetchImpl?: typeof fetch;
  cacheDir?: string;
  now?: () => number;
  limiter?: RateLimiter;
  apiKey?: () => string;
};

export type PixabayClient = {
  /** fresh = ข้าม cache แล้วเรียกใหม่ (ใช้เมื่อลิงก์ภาพใน cache หมดอายุ — Pixabay ให้ลิงก์ใช้ได้ ~24 ชม.) */
  search(query: PixabaySearchQuery, options?: { fresh?: boolean }): Promise<PixabaySearchResult & { cached: boolean }>;
};

export function createPixabayClient(deps: PixabayClientDeps = {}): PixabayClient {
  const fetchImpl = deps.fetchImpl ?? fetch;
  // turbopackIgnore: ไม่ให้ build รวมไฟล์ใน .cache/ เข้า output ของ server
  const cacheDir = deps.cacheDir ?? path.join(/*turbopackIgnore: true*/ process.cwd(), ".cache", "pixabay");
  const now = deps.now ?? Date.now;
  const limiter = deps.limiter ?? createRateLimiter({ limit: 100, windowMs: 60_000 });
  const apiKey = deps.apiKey ?? (() => serverEnv.pixabay.PIXABAY_API_KEY);

  /** พารามิเตอร์ที่ส่งไป Pixabay (ไม่รวม key) — ใช้ทำชื่อไฟล์ cache ด้วย */
  function searchParams(query: PixabaySearchQuery): Record<string, string> {
    return {
      q: query.q,
      image_type: query.imageType,
      page: String(query.page),
      per_page: String(PIXABAY_PER_PAGE),
      safesearch: "true",
      lang: "en",
    };
  }

  function cachePath(params: Record<string, string>): string {
    const hash = createHash("sha256").update(JSON.stringify(params)).digest("hex");
    return path.join(cacheDir, `${hash}.json`);
  }

  async function readCache(file: string): Promise<PixabaySearchResult | null> {
    try {
      const cached = JSON.parse(await readFile(file, "utf-8")) as CacheFile;
      if (typeof cached.savedAt !== "number" || now() - cached.savedAt >= CACHE_TTL_MS) return null;
      return cached.result;
    } catch {
      return null; // ไม่มีไฟล์ / ไฟล์เสีย → ค้นใหม่
    }
  }

  async function writeCache(file: string, result: PixabaySearchResult): Promise<void> {
    await mkdir(cacheDir, { recursive: true });
    const tmp = `${file}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify({ savedAt: now(), result } satisfies CacheFile));
    await rename(tmp, file); // เขียนไฟล์ชั่วคราวก่อน กันไฟล์ cache ครึ่งๆ กลางๆ
  }

  /** Pixabay ส่ง X-RateLimit-Reset เป็นวินาทีที่เหลือจนครบรอบ */
  function resetMs(headers: Headers): number {
    const seconds = Number(headers.get("x-ratelimit-reset"));
    return Number.isFinite(seconds) && seconds > 0 ? Math.min(seconds, 3600) * 1000 : 60_000;
  }

  return {
    async search(query, options) {
      const params = searchParams(query);
      const file = cachePath(params);

      const cached = options?.fresh ? null : await readCache(file);
      if (cached) return { ...cached, cached: true };

      const slot = limiter.tryAcquire(LIMITER_KEY, now());
      if (!slot.ok) throw new PixabayError("rate_limited", slot.retryAfterMs);

      const url = `${API_URL}?${new URLSearchParams({ key: apiKey(), ...params })}`;
      let response: Response;
      try {
        response = await fetchImpl(url, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS), cache: "no-store" });
      } catch {
        throw new PixabayError("upstream_error"); // ไม่ส่ง cause ต่อ (อาจมี URL ที่มี key)
      }

      if (response.status === 429) {
        const wait = resetMs(response.headers);
        limiter.blockUntil(LIMITER_KEY, now() + wait);
        throw new PixabayError("rate_limited", wait);
      }
      if (!response.ok) throw new PixabayError("upstream_error");
      if (response.headers.get("x-ratelimit-remaining") === "0") {
        limiter.blockUntil(LIMITER_KEY, now() + resetMs(response.headers));
      }

      let body: unknown;
      try {
        body = await response.json();
      } catch {
        throw new PixabayError("invalid_response");
      }
      const parsed = pixabayResponseSchema.safeParse(body);
      if (!parsed.success) throw new PixabayError("invalid_response");

      const result = toSearchResult(parsed.data);
      await writeCache(file, result);
      return { ...result, cached: false };
    },
  };
}

/** client ตัวเดียวของทั้ง process (ตัวนับ rate limit ต้องใช้ร่วมกัน) — เก็บใน globalThis กันถูกสร้างใหม่ตอน hot reload */
const globalForPixabay = globalThis as unknown as { pixabayClient?: PixabayClient };
export const pixabayClient = globalForPixabay.pixabayClient ?? createPixabayClient();
if (process.env.NODE_ENV !== "production") globalForPixabay.pixabayClient = pixabayClient;
