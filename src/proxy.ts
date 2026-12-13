import { existsSync, readdirSync } from "node:fs";
import path from "node:path";

import { type NextRequest, NextResponse } from "next/server";
import { hasLocale } from "next-intl";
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

const STAGE_PATH = /^\/([a-z]{2})\/stage\/([^/]+)\/?$/;

/**
 * แผนที่ Stage ที่ไม่มีจริง (slug ผิด หรือ Stage ที่ยังไม่มีบท — เหมือน findStage ในหน้า) ต้องได้ 404 เหมือนบท (12.3.4)
 * เช็คแค่ว่าโฟลเดอร์ของ Stage มีไฟล์บท .json อย่างน้อย 1 ไฟล์ · ไม่เห็นโฟลเดอร์ content → ไม่เช็ค (เหมือน isMissingLesson)
 */
function isMissingStage(pathname: string): boolean {
  const match = STAGE_PATH.exec(pathname);
  if (!match) return false;
  const stageSlug = match[2];
  if (!(STAGE_SLUGS as readonly string[]).includes(stageSlug)) return true;
  if (!existsSync(/*turbopackIgnore: true*/ LESSONS_DIR)) return false;
  try {
    return !readdirSync(/*turbopackIgnore: true*/ path.join(LESSONS_DIR, stageSlug)).some((file) => file.endsWith(".json"));
  } catch {
    return true;
  }
}

/** หน้า/API dev (/<locale>/dev/…, /api/dev/…) — production ตอบ 404 ที่ proxy อีกชั้น (ไฟล์ .dev.* ไม่ถูก build อยู่แล้ว · spec: เช็กทั้ง middleware และ route · 12.3.2) */
const DEV_PAGE_PATH = /^\/[a-z]{2}\/dev(?:\/|$)/;
const DEV_API_PATH = /^\/api\/dev(?:\/|$)/;

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (DEV_API_PATH.test(pathname)) {
    // dev: ปล่อยผ่านไป route ตามปกติ (ห้ามเข้า next-intl — จะ redirect ไป /th/api/…)
    if (process.env.NODE_ENV === "development") return NextResponse.next();
    return NextResponse.json({ error: "not_found" }, { status: 404, headers: { "Cache-Control": "no-store" } });
  }
  if (process.env.NODE_ENV !== "development") {
    // ตอบ 404 ตรงๆ (ไม่ rewrite ไปหน้า not-found — คำขอแรกหลัง build ใหม่เคยได้ 200 ก่อนหน้า not-found ถูกสร้าง · predeploy 12.3.2)
    if (DEV_PAGE_PATH.test(pathname)) {
      return new NextResponse("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
  }
  const [, locale] = pathname.split("/");
  if (hasLocale(routing.locales, locale) && (isMissingLesson(pathname) || isMissingStage(pathname))) {
    // rewrite ไป path ที่ตกลง [locale]/[...rest] (notFound() ตอน prerender → 404 แน่นอนตั้งแต่คำขอแรก + หน้า 404 ของเว็บ · URL ในเบราว์เซอร์ไม่เปลี่ยน)
    // เดิม rewrite ไป /stage/_not-found = หน้า Stage ที่ render ตอนมีคำขอ → shell ส่ง 200 ก่อน notFound() (คำขอแรกหลัง build ได้ 200 · 12.3.4)
    // locale ผิด → ปล่อยให้ next-intl จัดการ · clone nextUrl: origin ตรงกับเซิร์ฟเวอร์เสมอ → rewrite ภายใน ไม่ proxy ออกนอก
    const target = request.nextUrl.clone();
    target.pathname = `/${locale}/_not-found`;
    return NextResponse.rewrite(target);
  }
  return intlMiddleware(request);
}

export const config = {
  // ไม่ยุ่งกับ /api, ไฟล์ภายในของ Next/Vercel และไฟล์ที่มีนามสกุล (favicon.ico, รูป ฯลฯ)
  // + /api/dev/* เพื่อตอบ 404 ใน production (12.3.2)
  matcher: ["/((?!api|trpc|_next|_vercel|.*\\..*).*)", "/api/dev/:path*"],
};
