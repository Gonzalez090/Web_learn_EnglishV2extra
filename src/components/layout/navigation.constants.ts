import { HomeIcon, MapIcon, RotateCcwIcon, SettingsIcon, type LucideIcon } from "lucide-react";

// TODO(1.7): ย้ายข้อความทั้งหมดในไฟล์นี้ไป src/i18n/messages/{th,en}.json (ตอนนี้ยังไม่มีระบบ i18n)

export const APP_NAME = "เรียนอังกฤษแบบเจ้าของภาษา";

export const LAYOUT_TEXT = {
  mainNav: "เมนูหลัก",
  openMenu: "เปิดเมนู",
  closeMenu: "ปิดเมนู",
  toggleTheme: "สลับโหมดสว่าง/มืด",
  skipToContent: "ข้ามไปที่เนื้อหา",
  comingSoon: "เร็วๆ นี้",
  footerNote: "เว็บเรียนภาษาอังกฤษสำหรับคนไทย ฟัง → พูด → อ่าน → เขียน",
} as const;

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  /** หน้านั้นยังไม่ได้ทำ — แสดงเป็น "เร็วๆ นี้" แทนลิงก์ (กัน 404) */
  comingSoon?: boolean;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", label: "หน้าหลัก", icon: HomeIcon },
  { href: "/city", label: "แผนที่เมือง", icon: MapIcon, comingSoon: true },
  { href: "/review", label: "ทบทวนประจำวัน", icon: RotateCcwIcon, comingSoon: true },
  { href: "/settings", label: "ตั้งค่า", icon: SettingsIcon, comingSoon: true },
];
