import type { DefaultSession } from "next-auth";

// session.user มาจาก callbacks.session ใน src/lib/auth.server.ts — มีแค่ id, name, email (ไม่มีรูป)
declare module "next-auth" {
  interface Session {
    user: { id: string; name?: string | null; email: string } & Omit<DefaultSession["user"], "image">;
  }
}
