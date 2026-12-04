import { LogInIcon, LogOutIcon } from "lucide-react";
import { connection } from "next/server";
import { getLocale, getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { MergeLocalProgress } from "@/features/progress/merge-local-progress";
import { auth } from "@/lib/auth.server";

import { signInWithGoogle, signOutUser } from "./auth.actions";

/**
 * ปุ่ม login/logout ใน navbar (อ่าน session ฝั่ง server — ต้องอยู่ใน <Suspense> เพราะอ่าน cookie)
 * มือถือแสดงแค่ไอคอน (มี aria-label) · จอกว้างแสดงข้อความ/ชื่อ
 */
export async function UserMenu() {
  // บอก Next ว่าส่วนนี้ render ตอนมี request จริงเท่านั้น — auth() ใช้ crypto ก่อนอ่าน cookie
  // (ไม่งั้น cacheComponents จะ error "crypto.getRandomValues() while prerendering" ทุก request)
  await connection();
  const [session, locale, t] = await Promise.all([auth(), getLocale(), getTranslations("auth")]);
  const homePath = `/${locale}`;

  if (!session?.user) {
    return (
      <form action={signInWithGoogle}>
        <input type="hidden" name="redirectTo" value={homePath} />
        <Button type="submit" size="sm" className="min-w-11 md:px-3" aria-label={t("signInWithGoogle")}>
          <LogInIcon aria-hidden />
          <span className="hidden md:inline">{t("signIn")}</span>
        </Button>
      </form>
    );
  }

  const name = session.user.name ?? session.user.email ?? "";

  return (
    <form action={signOutUser} className="flex items-center gap-2">
      {/* login แล้ว → รวมความคืบหน้าที่เก็บในเครื่องตอนยังไม่ login เข้า DB (ไม่มี UI) */}
      <MergeLocalProgress />
      <span className="hidden max-w-40 truncate text-sm text-muted-foreground lg:inline" title={name}>
        {t("signedInAs", { name })}
      </span>
      <input type="hidden" name="redirectTo" value={homePath} />
      <Button type="submit" variant="ghost" size="icon" aria-label={t("signOut")} title={t("signOut")}>
        <LogOutIcon />
      </Button>
    </form>
  );
}

/** ที่ว่างขนาดเท่าปุ่ม ระหว่างรอ session (กัน layout กระโดด) */
export function UserMenuFallback() {
  return <div className="size-11" aria-hidden />;
}
