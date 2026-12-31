import { useTranslations } from "next-intl";
import { Suspense } from "react";

import { VolumeButton } from "@/features/audio/volume-button";
import { UserMenu, UserMenuFallback } from "@/features/auth/user-menu";
import { Link } from "@/i18n/navigation";

import { LanguageSwitcher } from "./language-switcher";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

/**
 * sidebar คอม (md ขึ้นไป — spec UI/UX "เมนู", 6.8.2): ชื่อเว็บ + เมนูทั้งหมด + ปุ่มภาษา/ธีม/บัญชีด้านล่าง
 * ติดกับจอตอนเลื่อน (sticky เต็มความสูง) · มือถือใช้แถบบน + แถบเมนูลอยแทน
 */
export function AppSidebar() {
  const t = useTranslations("layout");
  return (
    <aside className="sticky top-0 hidden h-dvh w-72 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-sidebar p-4 text-sidebar-foreground md:flex">
      <Link
        href="/"
        className="flex min-h-12 items-center rounded-xl px-2 font-heading text-lg leading-snug font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t("appName")}
      </Link>
      <NavLinks />
      {/* ล่างสุด แถวเดียว: ภาษา + เสียง + ธีม ซ้าย · วงกลมบัญชีชิดขวา (ผู้ใช้ขอ 2026-12-08 แบบ Gmail) · ยังไม่ login = ปุ่มเข้าสู่ระบบเต็มแถวถัดไป */}
      <div className="mt-auto -mx-2 flex flex-wrap items-center gap-1 border-t px-1 pt-4">
        <LanguageSwitcher />
        <VolumeButton placement="sidebar" />
        <ThemeToggle label={t("toggleTheme")} />
        <Suspense fallback={<UserMenuFallback />}>
          <UserMenu placement="sidebar" />
        </Suspense>
      </div>
    </aside>
  );
}
