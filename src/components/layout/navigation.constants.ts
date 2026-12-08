import { Gamepad2Icon, HomeIcon, MapIcon, RotateCcwIcon, RouteIcon, SettingsIcon, type LucideIcon } from "lucide-react";

/** เมนูหลัก — ข้อความอยู่ใน src/i18n/messages/*.json หัวข้อ "nav" (ใช้ labelKey) */
export type NavItem = {
  href: string;
  labelKey: "home" | "stage" | "city" | "games" | "review" | "settings";
  icon: LucideIcon;
  /** หน้านั้นยังไม่ได้ทำ — แสดงเป็น "เร็วๆ นี้" แทนลิงก์ (กัน 404) */
  comingSoon?: boolean;
  /** แสดงในแถบเมนูลอยด้านล่างของมือถือ (5 ปุ่ม — spec UI/UX "เมนู") · sidebar คอมแสดงทุกรายการ */
  inDock: boolean;
};

/** spec UI/UX "เมนู" (ผู้ใช้กำหนด 2026-12-06) — Stage เปิดแล้ว (6.8.4.2) · มินิเกม เปิดแล้ว (7.6.1) · เมือง เฟส 9 · ทบทวน เฟส 10 */
export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", labelKey: "home", icon: HomeIcon, inDock: true },
  { href: "/stage", labelKey: "stage", icon: RouteIcon, inDock: true },
  { href: "/city", labelKey: "city", icon: MapIcon, comingSoon: true, inDock: true },
  { href: "/games", labelKey: "games", icon: Gamepad2Icon, inDock: true },
  { href: "/review", labelKey: "review", icon: RotateCcwIcon, comingSoon: true, inDock: false },
  { href: "/settings", labelKey: "settings", icon: SettingsIcon, inDock: true },
];

/** หน้าโหมดเต็มจอ (ไม่มีเมนู/แถบบน/ส่วนท้าย): บทเรียน + เกมในบท + เล่นมินิเกม (/games/play — 7.6.1) — spec UI/UX "เมนู" */
export function isFocusRoute(pathname: string): boolean {
  return /^\/stage\/[^/]+\/lesson\/[^/]+/.test(pathname) || /^\/games\/play\/?$/.test(pathname);
}

/** เมนูไหน "อยู่หน้านี้" — หน้าหลักต้องตรงทั้งหมด · อื่นๆ รวมหน้าย่อย (เช่น /stage/01-baby อยู่ใต้ Stage) */
export function isActiveNav(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
