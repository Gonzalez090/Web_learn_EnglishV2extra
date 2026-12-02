import "server-only";

import { PrismaAdapter } from "@auth/prisma-adapter";
import NextAuth, { type NextAuthConfig } from "next-auth";
import type { Adapter, AdapterAccount } from "next-auth/adapters";
import Google from "next-auth/providers/google";

import { db } from "./db.server";
import { serverEnv } from "./env.server";

/**
 * Auth.js (NextAuth v5) — login ด้วย Google เท่านั้น, session เก็บในฐานข้อมูล (ตาราง sessions)
 *
 * - สร้าง config แบบ lazy (ตอนมี request แรก) → build ไม่ต้องมี AUTH_* และขาด key จะได้ EnvError บอกชื่อ key
 * - PDPA: ใช้ Google แค่ยืนยันตัวตน → ไม่เก็บ access/refresh/id token และไม่เก็บรูปโปรไฟล์ (เก็บแค่ชื่อ + อีเมล)
 * - cookie ของ session เป็น httpOnly + sameSite=lax + secure (บน https) ตามค่าเริ่มต้นของ Auth.js — ห้ามปิด
 * - trustHost: Auth.js เปิดให้เองตอน dev และบน Vercel · ถ้ารัน `next start` เองต้องตั้ง AUTH_TRUST_HOST=true
 */

/** ครอบ adapter ให้ตัด token ของ Google ทิ้งก่อนบันทึกลงตาราง accounts */
function withoutProviderTokens(adapter: Adapter): Adapter {
  return {
    ...adapter,
    linkAccount: (account: AdapterAccount) =>
      adapter.linkAccount?.({
        userId: account.userId,
        type: account.type,
        provider: account.provider,
        providerAccountId: account.providerAccountId,
      }),
  };
}

function createAuthConfig(): NextAuthConfig {
  const env = serverEnv.auth;

  return {
    secret: env.AUTH_SECRET,
    // PrismaAdapter รับ PrismaClient แบบมาตรฐาน — client ของเราถูก generate ไป prisma/generated จึงต้อง cast
    adapter: withoutProviderTokens(PrismaAdapter(db() as unknown as Parameters<typeof PrismaAdapter>[0])),
    session: { strategy: "database" },
    providers: [
      Google({
        clientId: env.AUTH_GOOGLE_ID,
        clientSecret: env.AUTH_GOOGLE_SECRET,
        // เก็บเฉพาะข้อมูลที่ใช้: ชื่อ (ทักทาย) + อีเมล (ระบุตัวตน) — ไม่เก็บรูป
        profile(profile) {
          return { id: profile.sub, name: profile.name, email: profile.email, image: null };
        },
      }),
    ],
    callbacks: {
      // ส่งไป client แค่ id + ชื่อ + อีเมลของตัวเอง — สร้าง object ใหม่ (database session จะใส่แถว user ทั้งแถวมาให้
      // ถ้าแค่เพิ่ม id ลงไป field อื่นเช่น emailVerified/createdAt และคอลัมน์ที่เพิ่มภายหลังจะหลุดไป client ด้วย)
      session({ session, user }) {
        return {
          expires: session.expires,
          user: { id: user.id, name: user.name ?? null, email: user.email },
        };
      },
    },
  };
}

export const { handlers, auth, signIn, signOut } = NextAuth(() => createAuthConfig());
