import { useTranslations } from "next-intl";
import { Suspense } from "react";

import { UserMenu, UserMenuFallback } from "@/features/auth/user-menu";
import { Link } from "@/i18n/navigation";

import { LanguageSwitcher } from "./language-switcher";
import { MobileNavSheet } from "./mobile-nav-sheet";
import { ThemeToggle } from "./theme-toggle";

/** แถบบนสุด: เมนู (มือถือ) + ชื่อเว็บ + ปุ่มสลับภาษา + ปุ่มสลับธีม */
export function SiteNavbar() {
  const t = useTranslations("layout");

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {t("skipToContent")}
      </a>
      <div className="flex h-16 items-center gap-2 px-3 md:px-5">
        <MobileNavSheet />
        <Link
          href="/"
          data-site-title
          className="flex min-h-11 min-w-0 items-center rounded-lg px-1 font-heading text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-lg"
        >
          {/* จอเล็กใช้ชื่อสั้น (ปุ่มด้านขวามี 3 ตัว) · screen reader อ่านชื่อเต็มเสมอ */}
          <span className="truncate sm:hidden" aria-hidden>
            {t("appNameShort")}
          </span>
          <span className="sr-only truncate sm:not-sr-only">{t("appName")}</span>
        </Link>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <LanguageSwitcher />
          {/* จอแคบกว่า 380px (รวม Android 360px ที่พบบ่อย) ย้ายปุ่มธีมไปไว้ในลิ้นชักเมนู เพื่อให้ชื่อเว็บไม่ถูกตัด */}
          <div className="hidden min-[380px]:block">
            <ThemeToggle label={t("toggleTheme")} />
          </div>
          <Suspense fallback={<UserMenuFallback />}>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
