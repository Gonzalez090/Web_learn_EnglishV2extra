"use client";

import { LockIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { isActiveNav, NAV_ITEMS } from "./navigation.constants";

const itemBase = "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 text-sm";

/**
 * แถบเมนูลอยด้านล่างของมือถือ (ต่ำกว่า md) — 5 ปุ่ม ไอคอน + ข้อความ (spec UI/UX "เมนู", 6.8.2)
 * ปุ่มที่กดได้ = ตัวอักษรเข้ม · เมนูที่ยังไม่มีหน้า = สีเทา + กุญแจเล็กที่ไอคอน กดไม่ได้ ชื่อบอก "เร็วๆ นี้" · ข้อความยาวตัดด้วย … (ตัวอักษรใหญ่บนจอแคบ)
 */
export function MobileDock() {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tLayout = useTranslations("layout");

  return (
    <nav
      aria-label={tLayout("mainNav")}
      className="fixed inset-x-3 bottom-3 z-40 rounded-3xl border bg-card/95 p-1.5 shadow-float backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5 gap-1">
        {NAV_ITEMS.filter((item) => item.inDock).map((item) => {
          const Icon = item.icon;
          const label = tNav(item.labelKey);
          if (item.comingSoon) {
            return (
              <li key={item.href}>
                {/* ไม่ลด opacity (แชททดสอบ 6.8.2: จาง 3.04:1 อ่านไม่ออก) — สีเทาเดียวกับ sidebar ≥ 4.5:1 · role=link + aria-disabled
                    ชื่อจากข้อความข้างใน (ไม่ใช้ aria-label บน span ธรรมดา ซึ่ง screen reader บางตัวไม่อ่าน) */}
                <span
                  role="link"
                  aria-disabled="true"
                  className={cn(itemBase, "cursor-not-allowed text-muted-foreground")}
                >
                  {/* กุญแจเล็กที่มุมไอคอน: บอกว่ายังกดไม่ได้โดยไม่พึ่งสีอย่างเดียว (แชททดสอบ 6.8.2 รอบ 2) */}
                  <span className="relative" aria-hidden>
                    <Icon className="size-6 shrink-0" />
                    <span className="absolute -top-1 -right-2 flex size-4 items-center justify-center rounded-full bg-muted ring-2 ring-card">
                      <LockIcon className="size-2.5" />
                    </span>
                  </span>
                  <span className="w-full truncate text-center">
                    {label}
                    <span className="sr-only"> ({tLayout("comingSoon")})</span>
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
                  "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive ? "bg-primary-soft font-semibold text-secondary-foreground" : "text-foreground hover:bg-muted",
                )}
              >
                <Icon className="size-6 shrink-0" aria-hidden />
                <span className="w-full truncate text-center">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
