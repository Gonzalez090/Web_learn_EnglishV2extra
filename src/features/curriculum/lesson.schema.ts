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
  LISTENING_MIN_STAGE,
  OPINION_MIN_STAGE,
  READING_MIN_STAGE,
  STORY_MIN_STAGE,
  LESSON_MINUTES_MAX,
  LESSON_MINUTES_MIN,
  MIN_GAMES_PER_LESSON,
  REVIEW_LESSON_INTERVAL,
  STAGE_SLUGS,
  WRITING_MIN_STAGE,
} from "./curriculum.constants";

/** ประโยคของเรื่องสั้น (Story Quiz · 13.5.0) — คำอ่านไทยตามเสียงอเมริกัน (spec "ข้อมูลคำศัพท์") */
const storySentenceSchema = z.strictObject({
  en: z.string().min(1),
  th: z.string().min(1),
  thaiPhonetic: z.string().min(1),
  /** เสียงอ่านประโยค (path ใต้ public/media เช่น audio/stories/<stage-slug>/<lesson-slug>/1.mp3) — ใส่ตอนสร้างเสียง (13.5.5) */
  audio: audioPathSchema.optional(),
});

/** คำถามเลือกตอบของ story / reading / listening */
const textQuestionSchema = z.strictObject({
  /** คำของบท (lesson.vocab) ที่ข้อนี้ทดสอบ = itemId ของผลเกม (ตอบผิด → คำนี้เข้าทบทวนพรุ่งนี้) · ไม่ซ้ำกันในบทเดียว */
  word: contentIdSchema,
  question: localizedTextSchema,
  /** ตัวเลือกภาษาอังกฤษ 3–4 ตัว (ไม่ซ้ำ) */
  options: z.array(z.string().min(1)).min(3).max(4),
  /** ลำดับตัวเลือกที่ถูก (เริ่ม 0) */
  answer: z.number().int().min(0),
  /** ลำดับประโยค/บรรทัด (เริ่ม 0) ที่มีคำตอบ — ตอบผิดแล้วไฮไลต์เป็นตัวช่วย */
  evidence: z.number().int().min(0),
});

/** เรื่องสั้นของบทสอน Stage 5 (ผู้ใช้เลือก 2026-12-29): 4–6 ประโยค ใช้คำของบท + คำถามเลือกตอบ 3 ข้อ → เกม Story Quiz */
export const lessonStorySchema = z.strictObject({
  title: localizedTextSchema,
  sentences: z.array(storySentenceSchema).min(4).max(6),
  questions: z.array(textQuestionSchema).length(3),
});

export type LessonStory = z.infer<typeof lessonStorySchema>;

/** ชนิดของสิ่งที่อ่าน = หน้าตาที่แสดงในเกม (ป้าย เมนู ตั๋ว แชท ประกาศ ฉลาก ตารางเวลา แบบฟอร์ม ข้อความ/อีเมล) */
export const READING_KINDS = ["sign", "menu", "ticket", "chat", "notice", "label", "schedule", "form", "note"] as const;

const readingLineSchema = z.strictObject({
  en: z.string().min(1),
  th: z.string().min(1),
  /** ไม่มีไฟล์เสียง (เกมอ่านล้วน) → คำอ่านไทยเป็นตัวช่วยออกเสียงอย่างเดียว */
  thaiPhonetic: z.string().min(1),
  /** ค่าทางขวาของบรรทัด: ราคา เวลา ขนาด หรือคำที่กรอกในแบบฟอร์ม เช่น "$4.50" "9:15" (ใช้ใน chat ไม่ได้) */
  detail: z.string().min(1).max(24).optional(),
  /** ชื่อคนส่ง (chat เท่านั้น — ต้องมีทุกบรรทัด) */
  from: z.string().min(1).max(24).optional(),
  /** ข้อความฝั่งเจ้าของโทรศัพท์ (chat เท่านั้น — ฟองทางขวา) */
  mine: z.boolean().optional(),
});

/** สิ่งที่อ่านจริงของบทสอน Stage 6 (ผู้ใช้เลือก 2026-12-30): 1 ชิ้น 4–8 บรรทัด + คำถามเลือกตอบ 3 ข้อ → เกม Read the Situation */
export const lessonReadingSchema = z.strictObject({
  kind: z.enum(READING_KINDS),
  title: localizedTextSchema,
  lines: z.array(readingLineSchema).min(4).max(8),
  questions: z.array(textQuestionSchema).length(3),
});

export type LessonReading = z.infer<typeof lessonReadingSchema>;

/** เรื่องฟังยาวของบทสอน Stage 7–8 (ผู้ใช้เลือก 2027-01-01): 8–12 ประโยค + คำถามเลือกตอบ 4–5 ข้อ → เกม Listening Comprehension (ฟังก่อน ตัวหนังสือเปิดดูทีหลัง) */
export const lessonListeningSchema = z.strictObject({
  title: localizedTextSchema,
  sentences: z.array(storySentenceSchema).min(8).max(12),
  questions: z.array(textQuestionSchema).min(4).max(5),
});

export type LessonListening = z.infer<typeof lessonListeningSchema>;

/**
 * คำถามความเห็นของบท Stage 7–8 (13.7.0b): ผู้เรียนตอบเองอย่างอิสระ → เกม Opinion Speaking
 * ตรวจจากรูปประโยค ไม่ใช้ AI: มีคำบอกความเห็น (I think …) + ใช้คำ word + ยาวพอ (features/speech/open-answer.ts) · ไม่ตรวจว่าเห็นด้วยหรือไม่
 */
export const lessonOpinionSchema = z.strictObject({
  questions: z
    .array(
      z.strictObject({
        /** คำของบทที่ต้องใช้ในคำตอบ = itemId ของผลเกม */
        word: contentIdSchema,
        question: localizedTextSchema,
        /** คำตอบตัวอย่าง (เปิดดูได้หลังตอบ) — ต้องผ่านเกณฑ์ตรวจเอง */
        sample: storySentenceSchema,
      }),
    )
    .min(2)
    .max(3),
});

export type LessonOpinion = z.infer<typeof lessonOpinionSchema>;

/**
 * หัวข้อเขียนสั้นของบท Stage 7–8 (13.7.0c): เขียนอย่างน้อย 2 ประโยคโดยใช้คำที่กำหนด → เกม Short Writing
 * ตรวจจากคำ + จำนวนประโยค + ตัวใหญ่/จบประโยค ไม่ใช้ AI (games/short-writing/check-writing.ts) · ไม่มีไฟล์เสียง
 */
export const lessonWritingSchema = z.strictObject({
  prompt: localizedTextSchema,
  /** คำของบทที่ต้องใช้ = itemId ของผลเกม */
  words: z.array(contentIdSchema).min(2).max(3),
  /** คำตอบตัวอย่าง ทีละประโยค (เปิดดูได้หลังส่ง) — ต้องผ่านเกณฑ์ตรวจเอง */
  sample: z.array(storySentenceSchema.omit({ audio: true })).min(2).max(4),
});

export type LessonWriting = z.infer<typeof lessonWritingSchema>;

/** เสียงอ่านต้องเป็นไฟล์ของ stage/บทนี้และเลขประโยคนี้ (กันสลับประโยค/สลับบท) — story / listening = audio/stories · opinion = audio/opinions */
function sentenceAudioProblems(sentences: readonly { audio?: string }[], lesson: { stage: number; slug: string }, folder: "stories" | "opinions" = "stories"): string[] {
  const base = `audio/${folder}/${STAGE_SLUGS[lesson.stage - 1]}/${lesson.slug}`;
  return sentences.flatMap(({ audio }, i) => {
    const ok = !audio || audio.replace(/(?:\.v\d+)?\.mp3$/, "") === `${base}/${i + 1}`;
    return ok ? [] : [`ประโยค ${i + 1}: audio ต้องเป็น ${base}/${i + 1}.mp3`];
  });
}

/** ปัญหาของคำถาม (ใช้ร่วม story / reading / listening) — lineCount = จำนวนประโยค/บรรทัดที่ evidence ชี้ได้ */
function textQuestionProblems(questions: readonly z.infer<typeof textQuestionSchema>[], vocab: readonly string[], lineCount: number): string[] {
  const problems: string[] = [];
  const repeated = findDuplicates(questions.map((question) => question.word));
  if (repeated.length > 0) problems.push(`คำของคำถามห้ามซ้ำ: ${repeated.join(", ")}`);
  questions.forEach((question, i) => {
    if (!vocab.includes(question.word)) problems.push(`คำถามข้อ ${i + 1}: "${question.word}" ไม่อยู่ใน vocab ของบท`);
    if (question.answer >= question.options.length) problems.push(`คำถามข้อ ${i + 1}: answer เกินจำนวนตัวเลือก`);
    if (question.evidence >= lineCount) problems.push(`คำถามข้อ ${i + 1}: evidence เกินจำนวนประโยค`);
    const sameOptions = findDuplicates(question.options.map((option) => option.trim().toLowerCase()));
    if (sameOptions.length > 0) problems.push(`คำถามข้อ ${i + 1}: ตัวเลือกซ้ำ ${sameOptions.join(", ")}`);
  });
  return problems;
}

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
    /** สิ่งที่อ่านจริง + คำถาม (เฉพาะบทสอน Stage 6+ · ใช้แทน story · เกม Read the Situation เล่นต่อจากเกมของบท) */
    reading: lessonReadingSchema.optional(),
    /** เรื่องฟังยาว + คำถาม (เฉพาะบทสอน Stage 7+ · ใช้แทน story/reading · เกม Listening Comprehension เล่นต่อจากเกมของบท) */
    listening: lessonListeningSchema.optional(),
    /** คำถามความเห็น (เฉพาะบทสอน Stage 7+ ที่มีทักษะพูด · มีพร้อม listening ได้ · เกม Opinion Speaking เล่นท้ายสุด) */
    opinion: lessonOpinionSchema.optional(),
    /** หัวข้อเขียนสั้น (เฉพาะบทสอน Stage 7+ ที่มีทักษะเขียน · มีพร้อม listening/opinion ได้ · เกม Short Writing เล่นท้ายสุด) */
    writing: lessonWritingSchema.optional(),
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
      for (const problem of sentenceAudioProblems(story.sentences, lesson)) issue("story", problem);
      for (const problem of textQuestionProblems(story.questions, lesson.vocab, story.sentences.length)) issue("story", problem);
    }

    if (lesson.reading) {
      const { reading } = lesson;
      if (lesson.kind !== "lesson") issue("reading", "reading ใช้ได้เฉพาะบทสอน (kind = lesson)");
      if (lesson.stage < READING_MIN_STAGE) issue("reading", `reading ใช้ได้ตั้งแต่ Stage ${READING_MIN_STAGE}`);
      if (lesson.story) issue("reading", "บทเดียวมีได้อย่างเดียว: story หรือ reading");
      if (reading.kind === "chat" && !reading.lines.some((line) => line.mine)) issue("reading", "chat ต้องมี mine อย่างน้อย 1 บรรทัด (ฟองฝั่งเจ้าของโทรศัพท์)");
      reading.lines.forEach((line, i) => {
        if (reading.kind === "chat") {
          if (!line.from) issue("reading", `บรรทัด ${i + 1}: chat ต้องมี from (ชื่อคนส่ง)`);
          if (line.detail) issue("reading", `บรรทัด ${i + 1}: chat ใช้ detail ไม่ได้`);
        } else if (line.from || line.mine !== undefined) {
          issue("reading", `บรรทัด ${i + 1}: from/mine ใช้ได้เฉพาะ chat`);
        }
      });
      for (const problem of textQuestionProblems(reading.questions, lesson.vocab, reading.lines.length)) issue("reading", problem);
    }

    if (lesson.listening) {
      const { listening } = lesson;
      if (lesson.kind !== "lesson") issue("listening", "listening ใช้ได้เฉพาะบทสอน (kind = lesson)");
      if (lesson.stage < LISTENING_MIN_STAGE) issue("listening", `listening ใช้ได้ตั้งแต่ Stage ${LISTENING_MIN_STAGE}`);
      if (lesson.story || lesson.reading) issue("listening", "บทเดียวมีได้อย่างเดียว: story, reading หรือ listening");
      for (const problem of sentenceAudioProblems(listening.sentences, lesson)) issue("listening", problem);
      for (const problem of textQuestionProblems(listening.questions, lesson.vocab, listening.sentences.length)) issue("listening", problem);
    }

    if (lesson.opinion) {
      const { questions } = lesson.opinion;
      if (lesson.kind !== "lesson") issue("opinion", "opinion ใช้ได้เฉพาะบทสอน (kind = lesson)");
      if (lesson.stage < OPINION_MIN_STAGE) issue("opinion", `opinion ใช้ได้ตั้งแต่ Stage ${OPINION_MIN_STAGE}`);
      if (!lesson.skills.includes("SPEAK")) issue("opinion", "opinion ใช้ได้เฉพาะบทที่มีทักษะ SPEAK");
      const repeated = findDuplicates(questions.map((question) => question.word));
      if (repeated.length > 0) issue("opinion", `คำของคำถามห้ามซ้ำ: ${repeated.join(", ")}`);
      for (const { word } of questions) if (!lesson.vocab.includes(word)) issue("opinion", `"${word}" ไม่อยู่ใน vocab ของบท`);
      for (const problem of sentenceAudioProblems(questions.map((question) => question.sample), lesson, "opinions")) issue("opinion", problem);
    }

    if (lesson.writing) {
      const { words } = lesson.writing;
      if (lesson.kind !== "lesson") issue("writing", "writing ใช้ได้เฉพาะบทสอน (kind = lesson)");
      if (lesson.stage < WRITING_MIN_STAGE) issue("writing", `writing ใช้ได้ตั้งแต่ Stage ${WRITING_MIN_STAGE}`);
      if (!lesson.skills.includes("WRITE")) issue("writing", "writing ใช้ได้เฉพาะบทที่มีทักษะ WRITE");
      const repeated = findDuplicates(words);
      if (repeated.length > 0) issue("writing", `คำที่ต้องใช้ห้ามซ้ำ: ${repeated.join(", ")}`);
      for (const word of words) if (!lesson.vocab.includes(word)) issue("writing", `"${word}" ไม่อยู่ใน vocab ของบท`);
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
