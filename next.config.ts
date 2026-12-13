import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { securityHeaders } from "./src/lib/security-headers";

/**
 * ไฟล์หน้า/route ที่ใช้เฉพาะตอน dev ตั้งชื่อ page.dev.tsx / route.dev.ts — production build ไม่รู้จักนามสกุลนี้ จึงไม่ build เลย
 * (ไม่มี JS ของหน้า dev ใน .next/static · path /dev/* และ /api/dev/* = ไม่มี route → 404) — spec ความปลอดภัย · 12.3.2
 */
const includeDevRoutes = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  pageExtensions: includeDevRoutes ? ["dev.tsx", "dev.ts", "tsx", "ts", "jsx", "js"] : ["tsx", "ts", "jsx", "js"],
  // ไม่ส่ง header X-Powered-By (ไม่บอกคนภายนอกว่าใช้ framework อะไร)
  poweredByHeader: false,
  // production: ตัด console.* ออกจากโค้ด (เว้น console.error ไว้ดู error จริง) — กันข้อมูลหลุดทาง console ของ browser · dev ไม่ตัด · 12.3.3
  compiler: includeDevRoutes ? {} : { removeConsole: { exclude: ["error"] } },
  // ไม่สร้าง .map ของ JS ฝั่ง browser ใน production (ค่าเริ่มต้นปิดอยู่แล้ว — ตั้งชัดกันเผลอเปิด · ไม่ให้คนภายนอกอ่านโค้ดต้นฉบับ)
  productionBrowserSourceMaps: false,
  // CSP, nosniff, Referrer/Permissions-Policy, กันถูกฝัง iframe — รายละเอียดใน src/lib/security-headers.ts
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // ไฟล์สื่อใน public/media/ ไม่เปลี่ยนเนื้อหา (แก้ไฟล์ = ตั้งชื่อใหม่ .v2) → browser จำไว้ 1 ปี ไม่โหลดซ้ำ (ประหยัดโควตา Vercel · 11.5)
      { source: "/media/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
    ];
  },
  // ภาพทั้งหมดเตรียมขนาดไว้แล้ว (webp 600px) และมาจาก R2 → ไม่ใช้ Image Optimization ของ Vercel (spec · 11.4 กันโควตาหมด)
  // ตั้งทั้งแอปกันลืมใส่ unoptimized ทีละ <Image> (ไม่มี /_next/image และไม่ต้องตั้ง remotePatterns)
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// next-intl: โหลดข้อความตาม locale จาก src/i18n/request.ts
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
