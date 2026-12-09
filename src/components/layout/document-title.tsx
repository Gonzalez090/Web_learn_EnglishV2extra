"use client";

import { useEffect } from "react";

/**
 * ตั้งชื่อแท็บฝั่ง client (หน้า 404 — แชททดสอบ: <title> จาก server ถูก metadata ของ layout เขียนทับหลังโหลด)
 * ตั้งตอน mount และอีกครั้งในเฟรมถัดไป (หลัง metadata ที่ stream มาทีหลัง) · ใช้เฉพาะหน้าที่ metadata ของ route ใช้ไม่ได้
 */
export function DocumentTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
    const id = window.requestAnimationFrame(() => {
      document.title = title;
    });
    return () => window.cancelAnimationFrame(id);
  }, [title]);
  return null;
}
