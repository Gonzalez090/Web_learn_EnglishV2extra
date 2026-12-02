import { clientEnv } from "./env";

/**
 * Security headers ทุก response — ใช้ใน next.config.ts (headers())
 *
 * CSP แบบไม่ใช้ nonce (ตามแนวทาง "Without Nonces" ใน docs ของ Next 16):
 * nonce บังคับให้ทุกหน้า render ใหม่ทุก request และใช้กับ Partial Prerendering (cacheComponents) ไม่ได้
 * จึงต้องอนุญาต 'unsafe-inline' ให้ script (RSC payload + สคริปต์กันจอกระพริบของ next-themes)
 * ส่วนที่ปิดจริง: script จากโดเมนอื่น, plugin (object), <base>, การถูกฝังใน iframe, การส่งฟอร์มไปโดเมนแปลก
 */

const isDev = process.env.NODE_ENV === "development";

/** origin ของไฟล์สื่อบน R2 (เช่น https://media.example.com) — ยังไม่ตั้ง = ไม่เพิ่ม */
const mediaOrigin = clientEnv.NEXT_PUBLIC_MEDIA_BASE_URL
  ? new URL(clientEnv.NEXT_PUBLIC_MEDIA_BASE_URL).origin
  : null;

function sources(...values: (string | null | false)[]): string {
  return values.filter(Boolean).join(" ");
}

const contentSecurityPolicy = [
  "default-src 'self'",
  // dev: React ใช้ eval สร้าง stack trace ฝั่ง server — production ไม่ต้องใช้
  `script-src ${sources("'self'", "'unsafe-inline'", isDev && "'unsafe-eval'")}`,
  "style-src 'self' 'unsafe-inline'",
  // dev: หน้า /dev/image-picker แสดงภาพตัวอย่างจาก Pixabay — production ห้าม hotlink Pixabay (ใช้ไฟล์ที่ดาวน์โหลดแล้วเท่านั้น)
  `img-src ${sources("'self'", "data:", "blob:", mediaOrigin, isDev && "https://cdn.pixabay.com https://pixabay.com")}`,
  `media-src ${sources("'self'", "blob:", mediaOrigin)}`,
  "font-src 'self'", // next/font โหลดฟอนต์จากโดเมนเราเอง
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  // login แบบไม่มี JS: form POST → redirect ไปหน้า Google (Chrome ตรวจ form-action กับ redirect ด้วย)
  "form-action 'self' https://accounts.google.com",
  "frame-ancestors 'none'",
  // ไม่ใส่ upgrade-insecure-requests: ทุก source เป็น 'self' หรือ R2 (https) อยู่แล้ว · Vercel บังคับ https + HSTS ให้
  // และถ้าใส่ จะทำให้ทดสอบ production build ที่ http://localhost ไม่ได้ (บางเบราว์เซอร์ upgrade ไฟล์ JS/CSS เป็น https)
].join("; ");

/** ปิดทุกความสามารถที่ไม่ใช้ · ไมค์ใช้ได้เฉพาะหน้าเว็บเราเอง (ฝึกพูด) */
const permissionsPolicy = [
  "microphone=(self)",
  "camera=()",
  "geolocation=()",
  "payment=()",
  "usb=()",
  "browsing-topics=()",
].join(", ");

export const securityHeaders: { key: string; value: string }[] = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: permissionsPolicy },
  { key: "X-Frame-Options", value: "DENY" }, // เบราว์เซอร์เก่าที่ไม่รู้จัก frame-ancestors
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];
