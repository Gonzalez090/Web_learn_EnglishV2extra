"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { LAYOUT_TEXT, NAV_ITEMS } from "./navigation.constants";

const itemBase = "flex h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium";

/** รายการเมนูหลัก ใช้ทั้งใน sidebar (จอกว้าง) และลิ้นชักเมนู (มือถือ) */
export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label={LAYOUT_TEXT.mainNav}>
      <ul className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;

          if (item.comingSoon) {
            return (
              <li key={item.href}>
                <span aria-disabled="true" className={cn(itemBase, "cursor-not-allowed text-muted-foreground")}>
                  <Icon className="size-5" aria-hidden />
                  {item.label}
                  <span className="ml-auto rounded-full bg-muted px-2 py-0.5 text-xs">{LAYOUT_TEXT.comingSoon}</span>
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
                <Icon className="size-5" aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
