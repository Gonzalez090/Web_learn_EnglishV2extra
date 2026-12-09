import { z } from "zod";

import { contentIdSchema, gameIdSchema, lessonSlugSchema, type Skill, skillSchema, stageNumberSchema } from "@/features/curriculum/content.schema";

/**
 * body ของ POST /api/progress — ผลการเรียน 1 ครั้งของ 1 ทักษะในบท (userId มาจาก session เท่านั้น)
 * TODO(เฟส 3): ตรวจว่ามีบทนี้อยู่ใน content จริง และ stage ตรงกับบท
 */
export const recordLessonResultSchema = z
  .object({
    stage: stageNumberSchema,
    lessonSlug: lessonSlugSchema,
    skill: skillSchema,
    score: z.number().int().min(0).max(100),
  })
  .strict();

export type RecordLessonResultInput = z.infer<typeof recordLessonResultSchema>;

/** จำนวนสูงสุดต่อการ merge = 600 บท × 4 ทักษะ */
export const MERGE_MAX_ENTRIES = 2400;

/**
 * body ของ POST /api/progress/merge — ผลที่เก็บใน localStorage ตอนยังไม่ login
 * รับแค่คะแนนดีสุดต่อบท/ทักษะ — เวลาผ่านและ XP server คำนวณเอง (ไม่เชื่อค่าจากเครื่องผู้ใช้)
 */
export const mergeLocalProgressSchema = z
  .object({
    entries: z.array(recordLessonResultSchema).min(1).max(MERGE_MAX_ENTRIES),
  })
  .strict();

export type MergeLocalProgressInput = z.infer<typeof mergeLocalProgressSchema>;

/** ข้อมูลความคืบหน้าที่ส่งให้ client (เฉพาะ field ที่หน้าเว็บใช้ — ไม่มี id ภายใน/userId) */
export type ProgressEntry = {
  stage: number;
  lessonSlug: string;
  skill: Skill;
  attempts: number;
  bestScore: number | null;
  completedAt: string | null;
};

export type ProgressSummary = {
  entries: ProgressEntry[];
  xpTotal: number;
};

/** คำตอบต่อข้อในเกมได้สูงสุดเท่านี้ต่อครั้ง (บทใหญ่สุด 40 คำ — เผื่อ) */
export const GAME_ANSWERS_MAX = 60;

/**
 * body ของ POST /api/progress/games — ผลเกม 1 เกมของบท (userId มาจาก session เท่านั้น)
 * ส่งแค่ผลต่อข้อ — คะแนน/ดาว/XP server คำนวณเองจาก answers (ไม่เชื่อค่าจาก client) และตรวจว่าเกม/คำอยู่ในบทจริง
 */
const gameAnswerSchema = z.object({ itemId: contentIdSchema, outcome: z.enum(["correct", "retried", "missed"]) }).strict();

export const recordGameResultSchema = z
  .object({
    stage: stageNumberSchema,
    lessonSlug: lessonSlugSchema,
    gameId: gameIdSchema,
    answers: z.array(gameAnswerSchema).min(1).max(GAME_ANSWERS_MAX),
    /** วันที่ตามเครื่อง (10.1 — นับ "ถูกต่างวัน" ของรายการทบทวน) · ไม่ส่ง/ไม่สมเหตุสมผล = ใช้วันที่ UTC */
    localDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .optional(),
  })
  .strict();

export type RecordGameResultInput = z.infer<typeof recordGameResultSchema>;

/**
 * body ของ POST /api/progress/games แบบมินิเกม (mode "mini" · 7.6.2)
 * from = "all" หรือ "<stage>/<lessonSlug>" (server ตรวจว่าเป็นบทที่จบแล้ว) · localDate = วันที่ตามเครื่องผู้ใช้ (XP วันละครั้งต่อเกม)
 */
export const recordMiniGameResultSchema = z
  .object({
    mode: z.literal("mini"),
    gameId: gameIdSchema,
    from: z.string().regex(/^[a-z0-9/-]{1,80}$/),
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    answers: z.array(gameAnswerSchema).min(1).max(GAME_ANSWERS_MAX),
  })
  .strict();

export type RecordMiniGameResultInput = z.infer<typeof recordMiniGameResultSchema>;

/** คำตอบ Speed Tap ได้สูงสุดเท่านี้ (= SPEED_TAP_MAX_ANSWERS ใน features/games/mini-games — server ตรวจซ้ำ) */
const SPEED_TAP_ANSWERS_MAX = 120;

/**
 * body ของ POST /api/progress/games แบบ Speed Tap (mode "speed" · 7.6.3.2) — 60 วิ ผลต่อการแตะตามลำดับ (ถูก = correct · ผิด = missed)
 * คำวนซ้ำได้ · ว่างได้ (ไม่แตะเลย = 0 คะแนน) · localDate = วันที่ตามเครื่อง (XP วันละครั้ง)
 */
export const recordSpeedTapResultSchema = z
  .object({
    mode: z.literal("speed"),
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    answers: z
      .array(z.object({ itemId: contentIdSchema, outcome: z.enum(["correct", "missed"]) }).strict())
      .max(SPEED_TAP_ANSWERS_MAX),
  })
  .strict();

export type RecordSpeedTapResultInput = z.infer<typeof recordSpeedTapResultSchema>;

/** ผล Speed Tap ที่ส่งกลับ: best = สถิติดีสุดรวมรอบนี้ · newBest = รอบนี้ทำลายสถิติเดิม (รอบแรก = true ถ้าคะแนน > 0) */
export type SpeedTapSaveResult = { xpAwarded: number; best: number; newBest: boolean };
