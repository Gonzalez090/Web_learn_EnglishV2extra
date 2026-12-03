import { existsSync } from "node:fs";
import path from "node:path";

import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { STAGE_SLUGS } from "./features/curriculum/curriculum.constants";
import { routing } from "./i18n/routing";

// Next.js 16: "proxy" (เดิมชื่อ middleware) — เติม locale ให้ URL ที่ไม่มี เช่น / → /th
const intlMiddleware = createMiddleware(routing);

const LESSON_PATH = /^\/([a-z]{2})\/stage\/([^/]+)\/lesson\/([^/]+)\/?$/;
const LESSON_SLUG = /^\d{3}-[a-z0-9]+(?:-[a-z0-9]+)*$/;
const LESSONS_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "lessons");

/**
 * บทที่ไม่มีจริงต้องได้ HTTP 404: กับ Cache Components หน้าที่ไม่ได้ prerender ส่ง shell พร้อม 200 ก่อน notFound() ในหน้าจะทำงาน
 * (docs: loading.md "Status codes" → ให้เช็ค slug ใน Proxy) · เช็คแค่ว่ามีไฟล์บทหรือไม่ (เร็ว ไม่อ่านเนื้อหา)
 * ไม่เห็นโฟลเดอร์ content (เช่นถูกตัดออกตอน deploy) → ไม่เช็ค (หน้ายังขึ้น 404 พร้อม noindex แต่ status 200) — ไม่บล็อกบทจริง
 */
function isMissingLesson(pathname: string): boolean {
  const match = LESSON_PATH.exec(pathname);
  if (!match) return false;
  const [, , stageSlug, lessonSlug] = match;
  if (!(STAGE_SLUGS as readonly string[]).includes(stageSlug) || !LESSON_SLUG.test(lessonSlug)) return true;
  if (!existsSync(/*turbopackIgnore: true*/ LESSONS_DIR)) return false;
  return !existsSync(/*turbopackIgnore: true*/ path.join(LESSONS_DIR, stageSlug, `${lessonSlug}.json`));
}

export default function proxy(request: NextRequest) {
  if (isMissingLesson(request.nextUrl.pathname)) {
    // rewrite ไป path ที่ไม่มี route → Next ตอบหน้า not-found พร้อม status 404 (URL ในเบราว์เซอร์ไม่เปลี่ยน)
    const [, locale] = request.nextUrl.pathname.split("/");
    return NextResponse.rewrite(new URL(`/${locale}/stage/_not-found`, request.url));
  }
  return intlMiddleware(request);
}

export const config = {
  // ไม่ยุ่งกับ /api, ไฟล์ภายในของ Next/Vercel และไฟล์ที่มีนามสกุล (favicon.ico, รูป ฯลฯ)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
