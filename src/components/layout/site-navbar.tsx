import { Link } from "@/i18n/navigation";

import { MobileNavSheet } from "./mobile-nav-sheet";
import { APP_NAME, LAYOUT_TEXT } from "./navigation.constants";
import { ThemeToggle } from "./theme-toggle";

/** แถบบนสุด: เมนู (มือถือ) + ชื่อเว็บ + ปุ่มสลับธีม (ปุ่มสลับภาษามาในขั้น 1.7) */
export function SiteNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-backdrop-filter:bg-background/70">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        {LAYOUT_TEXT.skipToContent}
      </a>
      <div className="flex h-16 items-center gap-2 px-3 md:px-5">
        <MobileNavSheet />
        <Link
          href="/"
          className="truncate rounded-lg px-1 font-heading text-base font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-lg"
        >
          {APP_NAME}
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle label={LAYOUT_TEXT.toggleTheme} />
        </div>
      </div>
    </header>
  );
}
