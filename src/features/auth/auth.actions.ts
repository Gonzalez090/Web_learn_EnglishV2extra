"use server";

import { z } from "zod";

import { signIn, signOut } from "@/lib/auth.server";

/**
 * กลับมาหน้าเดิมหลัง login/logout — รับเฉพาะ path ภายในเว็บ (ขึ้นต้นด้วย "/" ตัวเดียว)
 * กัน open redirect เช่น "//evil.com" หรือ "/\evil.com" → ถ้าไม่ผ่านจะกลับหน้าแรก
 */
const redirectPathSchema = z
  .string()
  .max(512)
  .regex(/^\/(?![/\\])[^\s]*$/);

function safeRedirectPath(value: FormDataEntryValue | null): string {
  const parsed = redirectPathSchema.safeParse(value);
  return parsed.success ? parsed.data : "/";
}

export async function signInWithGoogle(formData: FormData): Promise<void> {
  await signIn("google", { redirectTo: safeRedirectPath(formData.get("redirectTo")) });
}

export async function signOutUser(formData: FormData): Promise<void> {
  await signOut({ redirectTo: safeRedirectPath(formData.get("redirectTo")) });
}
