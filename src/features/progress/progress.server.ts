import "server-only";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { loadLesson } from "@/features/curriculum/lessons.server";
import { applyQuestEvent } from "@/features/daily-quests/quests.server";
import { db } from "@/lib/db.server";

import { LESSON_PASS_SCORE, LESSON_SKILL_XP } from "./progress.constants";
import type {
  MergeLocalProgressInput,
  ProgressEntry,
  ProgressSummary,
  RecordLessonResultInput,
} from "./progress.schema";

const entrySelect = {
  stage: true,
  lessonSlug: true,
  skill: true,
  attempts: true,
  bestScore: true,
  completedAt: true,
} as const;

function toEntry(row: {
  stage: number;
  lessonSlug: string;
  skill: ProgressEntry["skill"];
  attempts: number;
  bestScore: number | null;
  completedAt: Date | null;
}): ProgressEntry {
  return { ...row, completedAt: row.completedAt?.toISOString() ?? null };
}

/** ความคืบหน้าทั้งหมด + XP รวม ของผู้ใช้คนนี้เท่านั้น */
export async function getProgressSummary(userId: string): Promise<ProgressSummary> {
  const [rows, xp] = await Promise.all([
    db().progress.findMany({
      where: { userId },
      select: entrySelect,
      orderBy: [{ stage: "asc" }, { lessonSlug: "asc" }, { skill: "asc" }],
    }),
    db().xpEvent.aggregate({ where: { userId }, _sum: { amount: true } }),
  ]);
  return { entries: rows.map(toEntry), xpTotal: xp._sum.amount ?? 0 };
}

type ProgressRow = Parameters<typeof toEntry>[0];

/**
 * บันทึกผล 1 ครั้ง: attempts +1, bestScore = ค่ามากสุด, completedAt = ครั้งแรกที่ผ่าน (ไม่เปลี่ยนภายหลัง)
 * ทำใน SQL คำสั่งเดียว (INSERT … ON CONFLICT DO UPDATE) ให้ฐานข้อมูลคำนวณ GREATEST/COALESCE เอง
 * → ส่งพร้อมกันหลายครั้งก็ไม่เขียนทับกัน (เดิมอ่านค่าเก่าแล้วเขียนทีหลัง ทำให้ bestScore ผิดเมื่อส่งพร้อมกัน)
 * XP ให้ครั้งเดียวต่อบทต่อทักษะ — idempotencyKey + skipDuplicates (ON CONFLICT DO NOTHING) กันการให้ซ้ำแม้ส่งพร้อมกัน
 * server คำนวณ XP เอง ไม่เชื่อค่าจาก client · ทุกค่าใน SQL เป็น parameter (กัน SQL injection)
 */
export async function recordLessonResult(
  userId: string,
  input: RecordLessonResultInput,
): Promise<{ entry: ProgressEntry; xpAwarded: number }> {
  const passed = input.score >= LESSON_PASS_SCORE;
  const completedAt = passed ? new Date() : null;

  return db().$transaction(async (tx) => {
    const rows = await tx.$queryRaw<ProgressRow[]>`
      INSERT INTO "progress"
        ("id", "user_id", "stage", "lesson_slug", "skill", "attempts", "best_score", "completed_at", "updated_at")
      VALUES
        (${crypto.randomUUID()}, ${userId}, ${input.stage}, ${input.lessonSlug}, ${input.skill}::"Skill",
         1, ${input.score}, ${completedAt}::timestamp(3), now())
      ON CONFLICT ("user_id", "stage", "lesson_slug", "skill") DO UPDATE SET
        "attempts" = "progress"."attempts" + 1,
        "best_score" = GREATEST("progress"."best_score", EXCLUDED."best_score"),
        "completed_at" = COALESCE("progress"."completed_at", EXCLUDED."completed_at"),
        "updated_at" = now()
      RETURNING "stage", "lesson_slug" AS "lessonSlug", "skill"::text AS "skill", "attempts",
                "best_score" AS "bestScore", "completed_at" AS "completedAt"`;
    const row = rows[0];

    let xpAwarded = 0;
    if (passed) {
      const created = await tx.xpEvent.createMany({
        data: [
          {
            userId,
            amount: LESSON_SKILL_XP,
            source: "LESSON",
            sourceRef: `${input.stage}:${input.lessonSlug}:${input.skill}`,
            idempotencyKey: `lesson:${input.stage}:${input.lessonSlug}:${input.skill}`,
          },
        ],
        skipDuplicates: true,
      });
      xpAwarded = created.count > 0 ? LESSON_SKILL_XP : 0;
      // 10.3.2 ภารกิจ "เรียนคำใหม่": จบบทครั้งแรก (XP ทักษะฟังเพิ่งได้ = ครั้งแรก · ทุกบทมีทักษะฟัง → นับบทละครั้ง) = +จำนวนคำของบท
      if (xpAwarded > 0 && input.skill === "LISTEN") {
        const stageSlug = STAGE_SLUGS[input.stage - 1];
        const words = stageSlug ? (loadLesson(stageSlug, input.lessonSlug)?.lesson.vocab.length ?? 0) : 0;
        await applyQuestEvent(tx, userId, { type: "LEARN_NEW_WORDS", words });
      }
    }

    return { entry: toEntry(row), xpAwarded };
  });
}

/**
 * รวมผลจาก localStorage เข้า DB ตอน login (ครั้งเดียวต่อชุด) — SQL คำสั่งเดียวด้วย unnest + ON CONFLICT
 * - รวมรายการซ้ำ (บท/ทักษะเดียวกัน) เป็นคะแนนสูงสุดก่อน — Postgres ไม่ยอมให้ ON CONFLICT แก้แถวเดียวซ้ำในคำสั่งเดียว
 * - completed_at = เวลา server ตอน merge (ไม่เชื่อเวลาจากเครื่องผู้ใช้) · ค่าเดิมใน DB ไม่ถูกทับ (COALESCE)
 * - XP: ให้ครั้งเดียวต่อบท/ทักษะ ด้วย idempotencyKey เดียวกับ recordLessonResult (เคยได้แล้วจะไม่ได้ซ้ำ)
 */
export async function mergeLessonResults(
  userId: string,
  input: MergeLocalProgressInput,
): Promise<{ merged: number; xpAwarded: number }> {
  const best = new Map<string, RecordLessonResultInput>();
  for (const entry of input.entries) {
    const k = `${entry.stage}:${entry.lessonSlug}:${entry.skill}`;
    const prev = best.get(k);
    if (!prev || entry.score > prev.score) best.set(k, entry);
  }
  const items = [...best.values()];

  return db().$transaction(async (tx) => {
    await tx.$executeRaw`
      INSERT INTO "progress"
        ("id", "user_id", "stage", "lesson_slug", "skill", "attempts", "best_score", "completed_at", "updated_at")
      SELECT gen_random_uuid()::text, ${userId}, s.stage, s.slug, s.skill::"Skill", 1, s.score,
             CASE WHEN s.score >= ${LESSON_PASS_SCORE} THEN now() ELSE NULL END, now()
      FROM unnest(
        ${items.map((i) => i.stage)}::int[],
        ${items.map((i) => i.lessonSlug)}::text[],
        ${items.map((i) => i.skill)}::text[],
        ${items.map((i) => i.score)}::int[]
      ) AS s(stage, slug, skill, score)
      ON CONFLICT ("user_id", "stage", "lesson_slug", "skill") DO UPDATE SET
        "attempts" = "progress"."attempts" + 1,
        "best_score" = GREATEST("progress"."best_score", EXCLUDED."best_score"),
        "completed_at" = COALESCE("progress"."completed_at", EXCLUDED."completed_at"),
        "updated_at" = now()`;

    const passed = items.filter((i) => i.score >= LESSON_PASS_SCORE);
    let xpAwarded = 0;
    if (passed.length > 0) {
      const created = await tx.xpEvent.createMany({
        data: passed.map((i) => ({
          userId,
          amount: LESSON_SKILL_XP,
          source: "LESSON" as const,
          sourceRef: `${i.stage}:${i.lessonSlug}:${i.skill}`,
          idempotencyKey: `lesson:${i.stage}:${i.lessonSlug}:${i.skill}`,
        })),
        skipDuplicates: true,
      });
      xpAwarded = created.count * LESSON_SKILL_XP;
    }

    return { merged: items.length, xpAwarded };
  });
}
