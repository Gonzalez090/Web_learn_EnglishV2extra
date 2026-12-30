import { z } from "zod";

import {
  audioPathSchema,
  contentIdSchema,
  findDuplicates,
  gameIdSchema,
  lessonSlugSchema,
  localizedTextSchema,
  skillSchema,
  stageNumberSchema,
} from "./content.schema";
import {
  STORY_MIN_STAGE,
  LESSON_MINUTES_MAX,
  LESSON_MINUTES_MIN,
  MIN_GAMES_PER_LESSON,
  REVIEW_LESSON_INTERVAL,
} from "./curriculum.constants";

/** ประโยคของเรื่องสั้น (Story Quiz · 13.5.0) — คำอ่านไทยตามเสียงอเมริกัน (spec "ข้อมูลคำศัพท์") */
const storySentenceSchema = z.strictObject({
  en: z.string().min(1),
  th: z.string().min(1),
  thaiPhonetic: z.string().min(1),
  /** เสียงอ่านประโยค (path ใต้ public/media เช่น audio/stories/<stage-slug>/<lesson-slug>/1.mp3) — ใส่ตอนสร้างเสียง (13.5.5) */
  audio: audioPathSchema.optional(),
});

const storyQuestionSchema = z.strictObject({
  /** คำของบท (lesson.vocab) ที่ข้อนี้ทดสอบ = itemId ของผลเกม (ตอบผิด → คำนี้เข้าทบทวนพรุ่งนี้) · ไม่ซ้ำกันในเรื่องเดียว */
  word: contentIdSchema,
  question: localizedTextSchema,
  /** ตัวเลือกภาษาอังกฤษ 3–4 ตัว (ไม่ซ้ำ) */
  options: z.array(z.string().min(1)).min(3).max(4),
  /** ลำดับตัวเลือกที่ถูก (เริ่ม 0) */
  answer: z.number().int().min(0),
  /** ลำดับประโยค (เริ่ม 0) ที่มีคำตอบ — ตอบผิดแล้วไฮไลต์ประโยคนี้เป็นตัวช่วย */
  evidence: z.number().int().min(0),
});

/** เรื่องสั้นของบทสอน Stage 5 (ผู้ใช้เลือก 2026-12-29): 4–6 ประโยค ใช้คำของบท + คำถามเลือกตอบ 3 ข้อ → เกม Story Quiz */
export const lessonStorySchema = z.strictObject({
  title: localizedTextSchema,
  sentences: z.array(storySentenceSchema).min(4).max(6),
  questions: z.array(storyQuestionSchema).length(3),
});

export type LessonStory = z.infer<typeof lessonStorySchema>;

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
    /** เรื่องสั้น + คำถาม (เฉพาะบทสอน Stage 5+ · เกม Story Quiz เล่นต่อจากเกมของบทเมื่อมี story) */
    story: lessonStorySchema.optional(),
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

    if (lesson.story) {
      const { story } = lesson;
      if (lesson.kind !== "lesson") issue("story", "story ใช้ได้เฉพาะบทสอน (kind = lesson)");
      if (lesson.stage < STORY_MIN_STAGE) issue("story", `story ใช้ได้ตั้งแต่ Stage ${STORY_MIN_STAGE}`);
      const questionWords = story.questions.map((question) => question.word);
      const repeated = findDuplicates(questionWords);
      if (repeated.length > 0) issue("story", `คำของคำถามห้ามซ้ำ: ${repeated.join(", ")}`);
      // เสียงอ่านต้องเป็นไฟล์ของบทนี้และเลขประโยคนี้ (กันสลับประโยค/สลับบท)
      story.sentences.forEach((sentence, i) => {
        if (!sentence.audio) return;
        const [, folder, , lessonSlug, file, ...rest] = sentence.audio.split("/");
        const ok = folder === "stories" && lessonSlug === lesson.slug && rest.length === 0 && file?.split(".")[0] === String(i + 1);
        if (!ok) issue("story", `ประโยค ${i + 1}: audio ต้องเป็น audio/stories/<stage-slug>/${lesson.slug}/${i + 1}.mp3`);
      });
      story.questions.forEach((question, i) => {
        if (!lesson.vocab.includes(question.word)) issue("story", `คำถามข้อ ${i + 1}: "${question.word}" ไม่อยู่ใน vocab ของบท`);
        if (question.answer >= question.options.length) issue("story", `คำถามข้อ ${i + 1}: answer เกินจำนวนตัวเลือก`);
        if (question.evidence >= story.sentences.length) issue("story", `คำถามข้อ ${i + 1}: evidence เกินจำนวนประโยค`);
        const sameOptions = findDuplicates(question.options.map((option) => option.trim().toLowerCase()));
        if (sameOptions.length > 0) issue("story", `คำถามข้อ ${i + 1}: ตัวเลือกซ้ำ ${sameOptions.join(", ")}`);
      });
    }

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
