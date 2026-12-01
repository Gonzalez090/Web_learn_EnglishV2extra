import { HomeIcon, MapIcon, RotateCcwIcon, SettingsIcon, type LucideIcon } from "lucide-react";

/** เมนูหลัก — ข้อความอยู่ใน src/i18n/messages/*.json หัวข้อ "nav" (ใช้ labelKey) */
export type NavItem = {
  href: string;
  labelKey: "home" | "city" | "review" | "settings";
  icon: LucideIcon;
  /** หน้านั้นยังไม่ได้ทำ — แสดงเป็น "เร็วๆ นี้" แทนลิงก์ (กัน 404) */
  comingSoon?: boolean;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", labelKey: "home", icon: HomeIcon },
  { href: "/city", labelKey: "city", icon: MapIcon, comingSoon: true },
  { href: "/review", labelKey: "review", icon: RotateCcwIcon, comingSoon: true },
  { href: "/settings", labelKey: "settings", icon: SettingsIcon, comingSoon: true },
];
