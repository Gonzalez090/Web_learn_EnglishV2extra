"use client";

import { usePathname } from "@/i18n/navigation";

import { isFocusRoute } from "./navigation.constants";

/** ซ่อนส่วนที่ครอบไว้ (เมนู/แถบบน/ส่วนท้าย) เมื่ออยู่หน้าโหมดเต็มจอ เช่น บทเรียน — spec UI/UX "เมนู" (6.8.2) */
export function HideInFocus({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return isFocusRoute(pathname) ? null : children;
}

/** เว้นที่ด้านล่างให้แถบเมนูลอยของมือถือ (ไม่ให้บังเนื้อหาท้ายหน้า) — หน้าโหมดเต็มจอไม่ต้องเว้น */
export function DockSpacer() {
  const pathname = usePathname();
  return isFocusRoute(pathname) ? null : <div aria-hidden className="h-24 md:hidden" />;
}
