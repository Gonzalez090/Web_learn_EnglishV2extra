import { LogInIcon } from "lucide-react";
import { connection } from "next/server";
import { getLocale, getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MergeLocalProgress } from "@/features/progress/merge-local-progress";
import { auth } from "@/lib/auth.server";

import { signInWithGoogle } from "./auth.actions";
import { AccountMenu } from "./account-menu";

/**
 * บัญชีใน sidebar/แถบบน (อ่าน session ฝั่ง server — ต้องอยู่ใน <Suspense> เพราะอ่าน cookie)
 * login แล้ว = วงกลมบัญชีแบบ Gmail (AccountMenu: ชี้ดูชื่อ · กดเปิดเมนูออกจากระบบ) ชิดขวาของแถว
 * ยังไม่ login: sidebar = ปุ่ม "เข้าสู่ระบบ" เต็มแถว (เด่น) · แถบบนมือถือ = ปุ่มไอคอน (มี aria-label)
 * render เป็นลูกของแถว flex-wrap โดยตรง (ใช้ ml-auto / basis-full จัดตำแหน่ง)
 */
export async function UserMenu({ placement }: { placement: "sidebar" | "navbar" }) {
  // บอก Next ว่าส่วนนี้ render ตอนมี request จริงเท่านั้น — auth() ใช้ crypto ก่อนอ่าน cookie
  // (ไม่งั้น cacheComponents จะ error "crypto.getRandomValues() while prerendering" ทุก request)
  await connection();
  const [session, locale, t] = await Promise.all([auth(), getLocale(), getTranslations("auth")]);
  const homePath = `/${locale}`;

  if (!session?.user) {
    return (
      <form action={signInWithGoogle} className={cn(placement === "sidebar" && "basis-full")}>
        <input type="hidden" name="redirectTo" value={homePath} />
        {placement === "sidebar" ? (
          <Button type="submit" size="lg" className="w-full" aria-label={t("signInWithGoogle")}>
            <LogInIcon aria-hidden />
            {t("signIn")}
          </Button>
        ) : (
          <Button type="submit" size="icon" className="size-11" aria-label={t("signInWithGoogle")} title={t("signInWithGoogle")}>
            <LogInIcon aria-hidden />
          </Button>
        )}
      </form>
    );
  }

  return (
    <div className="ml-auto flex shrink-0">
      {/* login แล้ว → รวมความคืบหน้าที่เก็บในเครื่องตอนยังไม่ login เข้า DB (ไม่มี UI) */}
      <MergeLocalProgress />
      {/* ออกจากระบบอยู่ในเมนูของวงกลม และต้องยืนยันก่อน (หลักการใช้งาน ข้อ 5) */}
      <AccountMenu name={session.user.name ?? ""} email={session.user.email ?? ""} redirectTo={homePath} placement={placement} />
    </div>
  );
}

/** ที่ว่างขนาดเท่าปุ่ม ระหว่างรอ session (กัน layout กระโดด) */
export function UserMenuFallback() {
  return <div className="ml-auto size-11 shrink-0" aria-hidden />;
}
