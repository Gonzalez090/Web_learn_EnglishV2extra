import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { securityHeaders } from "./src/lib/security-headers";

const nextConfig: NextConfig = {
  // ไม่ส่ง header X-Powered-By (ไม่บอกคนภายนอกว่าใช้ framework อะไร)
  poweredByHeader: false,
  // CSP, nosniff, Referrer/Permissions-Policy, กันถูกฝัง iframe — รายละเอียดใน src/lib/security-headers.ts
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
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
