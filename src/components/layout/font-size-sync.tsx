"use client";

import { useEffect } from "react";

import { applyStoredFontSize } from "./font-size";

/**
 * ตั้งขนาดตัวอักษรที่ผู้ใช้เลือกซ้ำหลังหน้าโหลด (แชททดสอบ: หน้า 404 ไม่ใช้ขนาดที่ตั้ง — <html> ถูกวาดใหม่ฝั่ง client
 * จนค่า data-font-size ที่สคริปต์ใน <head> ตั้งไว้หาย) · สคริปต์ beforeInteractive ยังเป็นตัวหลัก (ไม่กระพริบ) ตัวนี้เป็นตัวสำรอง
 * ไม่ใช้ usePathname (อยู่ใน layout นอก <Suspense> — Cache Components prerender ไม่ได้ · build ล้ม)
 */
export function FontSizeSync() {
  useEffect(() => {
    applyStoredFontSize();
  }, []);
  return null;
}
