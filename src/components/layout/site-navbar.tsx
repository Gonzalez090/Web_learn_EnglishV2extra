import { useTranslations } from "next-intl";
import { Suspense } from "react";

import { UserMenu, UserMenuFallback } from "@/features/auth/user-menu";
import { Link } from "@/i18n/navigation";

import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

/** แถบบนของมือถือ (ต่ำกว่า md — 6.8.2): ชื่อเว็บ + ปุ่มภาษา/ธีม/บัญชี · เมนูหลักอยู่ที่แถบลอยด้านล่าง · คอมใช้ sidebar */
export function SiteNavbar() {
  const t = useTranslations("layout");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70 md:hidden">
      <div className="flex h-16 items-center gap-2 px-3">
        <Link
          href="/"
          data-site-title
          className="flex min-h-11 min-w-0 items-center rounded-lg px-1 font-heading text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {/* จอเล็กใช้ชื่อสั้น · screen reader อ่านชื่อเต็มเสมอ */}
          <span className="truncate sm:hidden" aria-hidden>
            {t("appNameShort")}
          </span>
          <span className="sr-only truncate sm:not-sr-only">{t("appName")}</span>
        </Link>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeToggle label={t("toggleTheme")} />
          <Suspense fallback={<UserMenuFallback />}>
            <UserMenu placement="navbar" />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
