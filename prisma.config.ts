import { loadEnvConfig } from "@next/env";
import { defineConfig } from "prisma/config";

// Prisma 7 ไม่โหลด .env เอง — ใช้ตัวโหลดของ Next.js ให้อ่าน .env.local แบบเดียวกับตอนรันเว็บ
loadEnvConfig(process.cwd());

// CLI (migrate/introspect) ใช้ DIRECT_URL = Supabase Session pooler (port 5432)
// ตัวเว็บตอนรันจริงใช้ DATABASE_URL (Transaction pooler, port 6543) ผ่าน src/lib/db.server.ts
// ใส่ datasource เฉพาะเมื่อมี DIRECT_URL: `prisma generate` (ตอน build บน Vercel) ไม่ต้องใช้ URL
// ส่วน `prisma migrate` ถ้าไม่มี DIRECT_URL จะ error เองว่าไม่มี datasource url
const directUrl = process.env.DIRECT_URL?.trim();

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  ...(directUrl ? { datasource: { url: directUrl } } : {}),
});
