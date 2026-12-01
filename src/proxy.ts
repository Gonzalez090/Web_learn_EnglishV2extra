import createMiddleware from "next-intl/middleware";

import { routing } from "./i18n/routing";

// Next.js 16: "proxy" (เดิมชื่อ middleware) — เติม locale ให้ URL ที่ไม่มี เช่น / → /th
export default createMiddleware(routing);

export const config = {
  // ไม่ยุ่งกับ /api, ไฟล์ภายในของ Next/Vercel และไฟล์ที่มีนามสกุล (favicon.ico, รูป ฯลฯ)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
