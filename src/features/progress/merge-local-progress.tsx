"use client";

import { useEffect, useRef } from "react";

import { invalidateAccountProgress } from "./load-progress";
import {
  clearLocalProgress,
  readLocalProgress,
  recordLocalResult,
  writeLocalProgress,
} from "./local-progress-store";

/**
 * แสดงเฉพาะตอน login แล้ว (ใส่ไว้ใน UserMenu) — ไม่มี UI
 * ถ้ามีความคืบหน้าใน localStorage → "จอง" (ย้ายออกจาก localStorage ทันที) → ส่งไปรวมใน DB
 * - จองก่อนส่ง: แท็บอื่นที่เปิดพร้อมกันจะไม่เห็นข้อมูลชุดเดียวกัน (กัน merge ซ้ำ)
 * - 400 (ข้อมูลใช้ไม่ได้แน่นอน) → ไม่คืน ไม่งั้นจะส่งซ้ำทุกครั้งที่โหลดหน้า
 * - เน็ตหลุด/server error → คืนกลับ (รวมกับผลใหม่ที่อาจถูกบันทึกระหว่างนั้น) ลองใหม่ครั้งหน้า
 */
export function MergeLocalProgress() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return; // กัน effect รันซ้ำ (React StrictMode ตอน dev)
    started.current = true;

    const entries = readLocalProgress();
    if (entries.length === 0) return;
    clearLocalProgress();

    const restore = () => {
      const newer = readLocalProgress();
      writeLocalProgress(entries);
      for (const entry of newer) recordLocalResult(entry);
    };

    fetch("/api/progress/merge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entries }),
    })
      .then((response) => {
        if (response.ok) invalidateAccountProgress(); // บทที่รวมเข้าบัญชีแล้ว → หน้าอื่นโหลดใหม่
        else if (response.status !== 400) restore();
      })
      .catch(restore);
  }, []);

  return null;
}
