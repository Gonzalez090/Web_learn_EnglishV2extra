"use client";

import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { isActiveNav, NAV_ITEMS } from "./navigation.constants";

const itemBase = "flex min-h-12 items-center gap-3 rounded-xl px-3 text-base font-medium";

/** รายการเมนูใน sidebar คอม (6.8.2) — เมนูที่อยู่ = พื้นฟ้าอ่อน ตัวอักษรฟ้าเข้ม (spec UI/UX "เมนู") */
export function NavLinks() {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tLayout = useTranslations("layout");

  return (
    <nav aria-label={tLayout("mainNav")}>
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const label = tNav(item.labelKey);

          if (item.comingSoon) {
            return (
              <li key={item.href}>
                <span aria-disabled="true" className={cn(itemBase, "cursor-not-allowed text-muted-foreground")}>
                  <Icon className="size-5 shrink-0" aria-hidden />
                  <span className="min-w-0 truncate">{label}</span>
                  <span className="ml-auto shrink-0 rounded-full bg-muted px-2 py-0.5 text-sm whitespace-nowrap">
                    {tLayout("comingSoon")}
                  </span>
                </span>
              </li>
            );
          }

          const isActive = isActiveNav(pathname, item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  itemBase,
                  "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "bg-primary-soft font-semibold text-secondary-foreground"
                    : "text-foreground hover:bg-muted",
                )}
              >
                <Icon className="size-5 shrink-0" aria-hidden />
                <span className="min-w-0 truncate">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
