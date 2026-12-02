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
