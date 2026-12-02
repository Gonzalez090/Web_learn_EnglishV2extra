import { z } from "zod";

import {
  contentIdSchema,
  findDuplicates,
  gameIdSchema,
  lessonSlugSchema,
  localizedTextSchema,
  skillSchema,
  stageNumberSchema,
} from "./content.schema";
import {
  LESSON_MINUTES_MAX,
  LESSON_MINUTES_MIN,
  MIN_GAMES_PER_LESSON,
  REVIEW_LESSON_INTERVAL,
} from "./curriculum.constants";

/**
 * 1 บทเรียน: content/lessons/<stage-slug>/<lesson-slug>.json
 * ตรวจข้ามไฟล์ (ทำใน loader/check script): stage ตรงโฟลเดอร์, คำใน vocab มีจริง, skills อยู่ในทักษะของ stage,
 * เกมมีใน registry, situation ไม่ซ้ำบทอื่น · บทสนทนาของบทอยู่ที่ content/dialogues/<stage-slug>/<lesson-slug>.json
 */
export const lessonSchema = z
  .strictObject({
    slug: lessonSlugSchema,
    stage: stageNumberSchema,
    /** เลขบทใน stage (ตรงกับ 3 หลักแรกของ slug) */
    number: z.number().int().min(1).max(200),
    /** review = บททบทวน (ทุกบทที่ 5, 10, 15, …) */
    kind: z.enum(["lesson", "review"]),
    title: localizedTextSchema,
    /** สถานการณ์ของบท — แต่ละบทต้องไม่ซ้ำกัน */
    situation: localizedTextSchema,
    minutes: z.number().int().min(LESSON_MINUTES_MIN).max(LESSON_MINUTES_MAX),
    skills: z.array(skillSchema).min(1),
    /** id คำใน content/vocab/<stage-slug>.json (บททบทวนใช้คำของบทที่ทบทวน) */
    vocab: z.array(contentIdSchema).max(40),
    /** บทที่บททบทวนนี้ทบทวน (เฉพาะ kind = review) */
    reviewOf: z.array(lessonSlugSchema).min(1).max(REVIEW_LESSON_INTERVAL).optional(),
    games: z.array(gameIdSchema).min(MIN_GAMES_PER_LESSON),
  })
  .superRefine((lesson, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });

    if (Number.parseInt(lesson.slug.slice(0, 3), 10) !== lesson.number) {
      issue("number", "number ต้องตรงกับเลข 3 หลักแรกของ slug");
    }
    const shouldBeReview = lesson.number % REVIEW_LESSON_INTERVAL === 0;
    if (shouldBeReview !== (lesson.kind === "review")) {
      issue("kind", `บทที่หารด้วย ${REVIEW_LESSON_INTERVAL} ลงตัวต้องเป็นบททบทวน (และบทอื่นห้ามเป็น)`);
    }
    if (lesson.kind === "review" && !lesson.reviewOf) issue("reviewOf", "บททบทวนต้องระบุ reviewOf");
    if (lesson.kind === "lesson" && lesson.reviewOf) issue("reviewOf", "reviewOf ใช้ได้เฉพาะบททบทวน");
    // บททบทวนทบทวนบทก่อนหน้าในช่วงเดียวกัน เช่น บท 10 ทบทวนบท 6–9
    const firstReviewable = lesson.number - REVIEW_LESSON_INTERVAL + 1;
    for (const slug of lesson.reviewOf ?? []) {
      const reviewed = Number.parseInt(slug.slice(0, 3), 10);
      if (reviewed < firstReviewable || reviewed >= lesson.number) {
        issue("reviewOf", `ทบทวนได้เฉพาะบทที่ ${firstReviewable}–${lesson.number - 1}: ${slug}`);
      }
    }
    if (lesson.kind === "lesson" && lesson.vocab.length === 0) issue("vocab", "บทเรียนต้องมีคำศัพท์อย่างน้อย 1 คำ");

    for (const [path, values] of [
      ["skills", lesson.skills],
      ["vocab", lesson.vocab],
      ["games", lesson.games],
      ["reviewOf", lesson.reviewOf ?? []],
    ] as const) {
      const duplicates = findDuplicates(values);
      if (duplicates.length > 0) issue(path, `ห้ามซ้ำ: ${duplicates.join(", ")}`);
    }
  });

export type Lesson = z.infer<typeof lessonSchema>;
