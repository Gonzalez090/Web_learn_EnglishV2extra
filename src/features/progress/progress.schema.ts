import { z } from "zod";

import { lessonSlugSchema, type Skill, skillSchema, stageNumberSchema } from "@/features/curriculum/content.schema";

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
