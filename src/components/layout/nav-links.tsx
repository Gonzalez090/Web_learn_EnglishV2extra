"use client";

import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { NAV_ITEMS } from "./navigation.constants";

const itemBase = "flex min-h-11 items-center gap-3 rounded-xl px-3 text-base font-medium";

/** รายการเมนูหลัก ใช้ทั้งใน sidebar (จอกว้าง) และลิ้นชักเมนู (มือถือ) */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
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

          const isActive = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                onClick={onNavigate}
                className={cn(
                  itemBase,
                  "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:bg-accent hover:text-accent-foreground",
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
