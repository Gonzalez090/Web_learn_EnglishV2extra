import { notFound } from "next/navigation";

/**
 * URL ที่ไม่ตรง route ไหนเลยใต้ /<locale>/ (เช่น /th/abc) → หน้า 404 ของเว็บ ([locale]/not-found.tsx) แทนหน้า default ภาษาอังกฤษของ Next
 * (ผู้ใช้สั่ง 2026-12-09 "แก้ตามข้อเสนอทั้งหมด") · route ที่มีจริงมีลำดับก่อน catch-all เสมอ
 */
/** เหมือนหน้าบท/สถานที่: ปิดการตรวจ instant ของ dev (แชททดสอบ: "Could not validate instant…" ทุกครั้งที่เปิด URL ที่ไม่มีจริง) */
export const instant = false;

export default function CatchAllNotFound() {
  notFound();
}
