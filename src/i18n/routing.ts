import { defineRouting } from "next-intl/routing";

/**
 * ภาษา UI: ไทยเป็นค่าเริ่มต้น, อังกฤษเป็นตัวเลือก
 * URL มี locale นำหน้าเสมอ (/th/..., /en/...) — เข้า / จะถูกพาไป /th
 * localeDetection ปิด: ไม่เดาภาษาจากเบราว์เซอร์ (คนไทยหลายคนตั้ง Chrome เป็นอังกฤษ แต่ผู้เรียนมือใหม่ต้องเห็น UI ไทย)
 * ผู้ใช้เปลี่ยนภาษาเองด้วยปุ่มสลับภาษา (และค่าตั้งค่าในเฟส 2)
 * localeCookie ปิด: ไม่ได้ใช้เดาภาษาอยู่แล้ว และ Set-Cookie ทำให้ CDN ไม่ cache หน้า static
 */
export const routing = defineRouting({
  locales: ["th", "en"],
  defaultLocale: "th",
  localePrefix: "always",
  localeDetection: false,
  localeCookie: false,
});

export type AppLocale = (typeof routing.locales)[number];
