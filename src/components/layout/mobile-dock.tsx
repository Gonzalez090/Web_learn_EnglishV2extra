"use client";

import { LockIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { isActiveNav, NAV_ITEMS } from "./navigation.constants";

const itemBase = "flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl px-0";
/** ป้ายเมนู: ล็อก 14px ไม่โตตามการตั้งค่าขนาดตัวอักษร (ผู้ใช้สั่ง 2026-12-09 — ตัวใหญ่บนจอแคบเคยถูกตัด "…") · ข้อความรอง ≥ 14px ตาม spec ·
 *  ยาวเกินช่อง → ขึ้นบรรทัดที่ 2 ตรงช่องว่าง/ขอบคำ · คำเดียวยาวเกิน → ตัดพร้อมขีด (hyphens ตาม lang ของหน้า) ก่อน ค่อยหักคำเป็นทางสุดท้าย
 *  (แชททดสอบ: overflow-wrap anywhere + ช่องแคบ 38–49px หัก "Setting/s") */
const labelClass = "line-clamp-2 w-full text-center text-[14px] leading-tight hyphens-auto [overflow-wrap:break-word]";

/**
 * แถบเมนูลอยด้านล่างของมือถือ (ต่ำกว่า md) — 5 ปุ่ม ไอคอน + ข้อความ (spec UI/UX "เมนู", 6.8.2)
 * ปุ่มที่กดได้ = ตัวอักษรเข้ม · เมนูที่ยังไม่มีหน้า = สีเทา + กุญแจเล็กที่ไอคอน กดไม่ได้ ชื่อบอก "เร็วๆ นี้" · ป้าย 14px คงที่ ยาวเกิน = 2 บรรทัด
 */
export function MobileDock() {
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tLayout = useTranslations("layout");

  return (
    <nav
      aria-label={tLayout("mainNav")}
      // ระยะขอบ/ช่องไฟเป็น px คงที่ (ไม่โตตามขนาดตัวอักษร) — ให้ช่องป้ายกว้างพอ: 320 ≈ 55px ("Settings" 14px ≈ 54px · แชททดสอบรอบ 2: ขอบ 12px + gap 2px ได้แค่ 52px)
      className="fixed inset-x-[8px] bottom-[12px] z-40 rounded-3xl border bg-card/95 p-[6px] shadow-float backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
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
                  <span className={labelClass}>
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
                  // ring-inset: ปุ่มติดกัน (gap 0) — กรอบโฟกัสอยู่ในปุ่ม ไม่ถูกพื้นของปุ่มข้างๆ ทับ (แชททดสอบรอบ 3)
                  "transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                  isActive ? "bg-primary-soft font-semibold text-secondary-foreground" : "text-foreground hover:bg-muted",
                )}
              >
                <Icon className="size-6 shrink-0" aria-hidden />
                <span className={labelClass}>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
