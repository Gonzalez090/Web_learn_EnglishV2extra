import type { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";

import type en from "./messages/en.json";
import type th from "./messages/th.json";
import type { routing } from "./routing";

/**
 * ให้ TypeScript รู้จัก key ของข้อความ (พิมพ์ key ผิด → typecheck error) โดยใช้ th.json เป็นต้นแบบ
 * และบังคับให้ th.json กับ en.json มี key ตรงกันทั้งสองทาง (ขาด key ฝั่งไหน → typecheck error)
 * ไฟล์นี้ใช้ตอน typecheck เท่านั้น ไม่ถูก import จากโค้ดที่รันจริง
 */
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof th;
  }
}

type DeepKeys<T> = T extends object
  ? { [K in keyof T & string]: K | `${K}.${DeepKeys<T[K]>}` }[keyof T & string]
  : never;

type MissingIn<A, B> = Exclude<DeepKeys<A>, DeepKeys<B>>;

/** ถ้ามี key ที่ขาด ชื่อ key จะโผล่ใน error ของ typecheck */
type AssertNever<T extends never> = T;
export type MissingInEnglish = AssertNever<MissingIn<typeof th, typeof en>>;
export type MissingInThai = AssertNever<MissingIn<typeof en, typeof th>>;

/** ทุก stage ต้องมีชื่อใน stages.<slug> (เพิ่ม stage แล้วลืมใส่ชื่อ → typecheck error) */
export type MissingStageNames = AssertNever<Exclude<(typeof STAGE_SLUGS)[number], keyof typeof th.stages>>;
