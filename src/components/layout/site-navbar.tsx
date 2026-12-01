import { useTranslations } from "next-intl";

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
          className="truncate rounded-lg px-1 font-heading text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-lg"
        >
          {t("appName")}
        </Link>
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <LanguageSwitcher />
          <ThemeToggle label={t("toggleTheme")} />
        </div>
      </div>
    </header>
  );
}
