import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../../prisma/generated/client/client";

import { serverEnv } from "./env.server";
import { EnvError } from "./env-validation";
import { SUPABASE_ROOT_CA_2021 } from "./supabase-ca.constants";

/**
 * Prisma Client ของเว็บ — ต่อ Supabase ผ่าน DATABASE_URL (Transaction pooler, port 6543)
 *
 * - SSL ตรวจ certificate เต็มรูปแบบด้วย Supabase Root CA (กันการดักกลางทาง)
 * - สร้างเมื่อถูกเรียกครั้งแรก (lazy): ถ้ายังไม่ตั้ง DATABASE_URL จะ error เฉพาะตอนใช้ DB ไม่ทำให้ทั้งเว็บพัง
 * - เก็บไว้ใน globalThis: dev กัน hot reload สร้าง connection pool ซ้ำ, production = 1 client ต่อ instance
 * - ไม่ log query/parameter (อาจมีข้อมูลส่วนตัว) — log แค่ error/warn
 *
 * ใช้: `const users = await db().user.count()`
 * ข้อควรระวัง: id ที่เป็น BigInt (XpEvent, AnswerLog) ห้ามส่งไป client ตรงๆ — JSON แปลง BigInt ไม่ได้
 */

/** แปลง URL โดยไม่ให้ค่าเดิม (มีรหัสผ่าน) ติดไปกับ error — TypeError ของ new URL() เก็บ input ทั้งเส้นไว้ */
function parseDatabaseUrl(raw: string): URL {
  try {
    return new URL(raw);
  } catch {
    throw new EnvError('[env] ฟีเจอร์ "database": DATABASE_URL รูปแบบ URL ไม่ถูกต้อง (ดู docs/api-keys.md ข้อ 1)');
  }
}

function createPrismaClient(): PrismaClient {
  const url = parseDatabaseUrl(serverEnv.database.DATABASE_URL);
  // pgbouncer=true เป็น flag ของ Prisma engine แบบเดิม — driver pg ไม่ใช้
  url.searchParams.delete("pgbouncer");
  // sslmode ใน URL จะ override ค่า ssl ด้านล่าง — ตัดออกให้ใช้การตั้งค่าที่ตรวจ CA เสมอ
  url.searchParams.delete("sslmode");

  const adapter = new PrismaPg({
    connectionString: url.toString(),
    ssl: { ca: SUPABASE_ROOT_CA_2021, rejectUnauthorized: true },
    // serverless: แต่ละ instance ใช้ connection น้อยๆ (pooler ของ Supabase รับได้ 200 client)
    max: 5,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  });

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function db(): PrismaClient {
  globalForPrisma.prisma ??= createPrismaClient();
  return globalForPrisma.prisma;
}
