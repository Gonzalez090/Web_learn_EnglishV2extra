import { z } from "zod";

import { DAILY_GOAL_OPTIONS } from "./daily-goal";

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

/** PATCH เป้าเวลาต่อวัน 5/10/15/20 (ตาราง settings มี CHECK อยู่แล้ว) · localDate = วันนี้ของผู้ใช้ (นับ streak ถ้าถึงเป้าใหม่แล้ว) */
export const updateDailyGoalSchema = z
  .object({
    dailyGoalMinutes: z.literal(DAILY_GOAL_OPTIONS),
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .strict();

export type UpdateDailyGoalInput = z.infer<typeof updateDailyGoalSchema>;

/** นาทีที่มีแจ้งเตือนพักได้ (เป้า 5/10/15/20 + 20/30/40) — 10.5.2 */
export const BREAK_MILESTONE_MINUTES = [5, 10, 15, 20, 30, 40] as const;

/** PATCH บันทึกว่าแจ้งเตือนพักขั้นไหนไปแล้ววันนี้ (ไม่แจ้งซ้ำทุกเครื่อง) */
export const markRemindersSchema = z
  .object({
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    notified: z.array(z.literal(BREAK_MILESTONE_MINUTES)).min(1).max(BREAK_MILESTONE_MINUTES.length),
  })
  .strict();

export type MarkRemindersInput = z.infer<typeof markRemindersSchema>;
