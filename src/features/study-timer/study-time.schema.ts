import { z } from "zod";

/**
 * เวลาเรียนต่อวัน (spec "เวลาเรียนและการแจ้งเตือนพัก" · 10.4) — ค่าที่ใช้ทั้ง browser และ server
 */

/** ไม่มีการกระทำ (แตะ/กด/พิมพ์) นานเท่านี้ = หยุดนับชั่วคราว */
export const STUDY_IDLE_MS = 60_000;
/** ส่งยอดลง DB ทุกเท่านี้ (และตอนออกจากหน้า/สลับแท็บ) */
export const STUDY_SYNC_INTERVAL_MS = 30_000;
/** ส่งได้ไม่เกินเท่านี้ต่อครั้ง (ส่งไม่สำเร็จหลายรอบ → ส่งที่เหลือรอบถัดไป) */
export const STUDY_SYNC_MAX_SECONDS = 300;

export const recordStudyTimeSchema = z
  .object({
    /** วันที่ตามเครื่องผู้ใช้ YYYY-MM-DD (server ตรวจว่าไม่ห่างวันนี้เกิน 1 วัน) */
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    seconds: z.number().int().min(1).max(STUDY_SYNC_MAX_SECONDS),
  })
  .strict();

export type RecordStudyTimeInput = z.infer<typeof recordStudyTimeSchema>;
