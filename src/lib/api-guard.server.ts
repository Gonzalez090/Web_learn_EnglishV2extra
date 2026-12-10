import "server-only";

import { connection } from "next/server";

import { auth } from "./auth.server";
import type { RateLimiter } from "./rate-limit.server";

/**
 * ตัวช่วยร่วมของ API route ทุกตัวที่ใช้ข้อมูลผู้ใช้
 * - userId มาจาก session เท่านั้น (ห้ามรับจาก body/query)
 * - error ที่ส่งกลับเป็นข้อความทั่วไป ไม่มี stack/SQL/path
 * - ทุก response ตั้ง Cache-Control: no-store (ข้อมูลส่วนตัว ห้าม CDN/browser เก็บ)
 */

export type ApiErrorCode =
  | "unauthorized"
  | "forbidden"
  | "not_found"
  | "bad_request"
  | "unsupported_media_type"
  | "too_many_requests"
  | "server_error"
  | "bad_gateway";

const STATUS: Record<ApiErrorCode, number> = {
  unauthorized: 401,
  forbidden: 403,
  not_found: 404,
  bad_request: 400,
  unsupported_media_type: 415,
  too_many_requests: 429,
  server_error: 500,
  bad_gateway: 502,
};

const NO_STORE = { "Cache-Control": "private, no-store" } as const;

export function jsonOk<T>(data: T, init?: { status?: number }): Response {
  return Response.json(data, { status: init?.status ?? 200, headers: NO_STORE });
}

/** retryAfterSeconds → header Retry-After (ใช้กับ too_many_requests) */
export function jsonError(code: ApiErrorCode, init?: { retryAfterSeconds?: number }): Response {
  const headers: Record<string, string> = { ...NO_STORE };
  if (init?.retryAfterSeconds !== undefined) headers["Retry-After"] = String(Math.max(1, Math.ceil(init.retryAfterSeconds)));
  return Response.json({ error: code }, { status: STATUS[code], headers });
}

/** ใช้ 1 ครั้งจาก limiter — เกิน = Response 429 + Retry-After · ผ่าน = null (12.1) */
export function limitRequest(limiter: RateLimiter, key: string): Response | null {
  const result = limiter.tryAcquire(key);
  return result.ok ? null : jsonError("too_many_requests", { retryAfterSeconds: result.retryAfterMs / 1000 });
}

/** ผลของการตรวจ: ผ่าน = ได้ userId · ไม่ผ่าน = Response ที่ส่งกลับได้ทันที */
export type GuardResult = { ok: true; userId: string } | { ok: false; response: Response };

/** ตรวจว่ามี session — ใช้กับ GET */
export async function requireUser(): Promise<GuardResult> {
  // auth() ใช้ crypto ก่อนอ่าน cookie → บอก Next ว่า route นี้ทำงานตอนมี request เท่านั้น (cacheComponents)
  await connection();
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return { ok: false, response: jsonError("unauthorized") };
  return { ok: true, userId };
}

/**
 * ตรวจ request ที่แก้ข้อมูล (POST/PUT/PATCH/DELETE):
 * 1) Content-Type ต้องเป็น application/json — form ข้ามเว็บส่ง JSON ไม่ได้ถ้าไม่ผ่าน CORS preflight
 * 2) Origin (ถ้ามี) ต้องเป็นเว็บเดียวกัน — กัน CSRF อีกชั้น (cookie session เป็น SameSite=Lax อยู่แล้ว)
 * 3) ต้องมี session
 */
export async function requireUserForMutation(request: Request): Promise<GuardResult> {
  const rejected = rejectCrossSiteJson(request);
  if (rejected) return { ok: false, response: rejected };
  return requireUser();
}

/**
 * ข้อ 1–2 ของ requireUserForMutation (ไม่ตรวจ session) — ใช้กับ route ที่แก้ข้อมูลแต่ไม่มีผู้ใช้ เช่น /api/dev/*
 * ผ่าน = null · ไม่ผ่าน = Response ที่ส่งกลับได้ทันที
 */
export function rejectCrossSiteJson(request: Request): Response | null {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) return jsonError("unsupported_media_type");

  const origin = request.headers.get("origin");
  if (origin !== null && origin !== new URL(request.url).origin) return jsonError("forbidden");
  return null;
}

/** อ่าน JSON body แบบปลอดภัย (body เสีย/ใหญ่เกิน → null) — เช็ก Content-Length ก่อนอ่าน และนับเป็น byte */
export async function readJsonBody(request: Request, maxBytes = 10_000): Promise<unknown> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  const text = await request.text();
  if (new TextEncoder().encode(text).byteLength > maxBytes) return null;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}
