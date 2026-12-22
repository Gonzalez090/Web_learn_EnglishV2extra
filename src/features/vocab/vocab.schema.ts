import { z } from "zod";

import {
  audioInFolder,
  contentIdSchema,
  contentText,
  findDuplicates,
  lessonSlugSchema,
  stageNumberSchema,
} from "@/features/curriculum/content.schema";

/**
 * คำศัพท์: content/vocab/<stage-slug>.json (docs/spec.md "ข้อมูลคำศัพท์")
 * ตรวจข้ามไฟล์ (loader/check script): ห้ามคำซ้ำข้าม stage, lesson มีจริง, imageId มีใน image-manifest
 */

export const partOfSpeechSchema = z.enum([
  "noun",
  "verb",
  "adjective",
  "adverb",
  "pronoun",
  "preposition",
  "conjunction",
  "determiner",
  "interjection",
  "number",
  "phrase",
  "phrasal-verb",
]);

/** คำ/วลีภาษาอังกฤษ: ตัวอักษร ตัวเลข ช่องว่าง ' - . , ! ? (เช่น "ice cream", "o'clock", "more milk") */
const englishWordSchema = contentText(60).regex(/^[A-Za-z0-9][A-Za-z0-9' .,!?-]*$/, {
  error: "word ต้องเป็นภาษาอังกฤษ",
});

export const vocabEntrySchema = z.strictObject({
  id: contentIdSchema,
  word: englishWordSchema,
  partOfSpeech: partOfSpeechSchema,
  thaiMeaning: contentText(120),
  /** คำอ่านภาษาไทย */
  thaiPhonetic: contentText(120),
  ipa: contentText(120),
  /** ประโยคยาวที่มีบริบท + คำแปล */
  exampleSentence: z.strictObject({ en: contentText(300), th: contentText(300) }),
  /** คำที่ใช้แทนได้ในบริบทนั้น */
  substitutes: z.array(contentText(60)).max(10),
  /**
   * วลีสองคำแบบเด็กเจ้าของภาษา (Stage 2 บท 11–40 · ผู้ใช้เลือก 2026-12-13) เช่น yogurt → "more yogurt"
   * เกม Two-Word Talk ให้ฟังแล้วพูดวลีนี้ · บทสนทนาใช้วลีเดียวกัน · ไม่มี = เกมพูดคำของการ์ดแทน
   */
  phrase: z
    .strictObject({
      en: englishWordSchema.refine((text) => text.trim().split(/\s+/).length >= 2, { error: "phrase ต้องมีอย่างน้อย 2 คำ" }),
      th: contentText(120),
      thaiPhonetic: contentText(120),
    })
    .optional(),
  /**
   * Mini Role-play (Stage 3 · ผู้ใช้เลือก 2026-12-17): ตัวละครพูดประโยคนี้ก่อน แล้วผู้เรียนตอบด้วย phrase ของการ์ด
   * characterId อ้าง content/characters.json (ตรวจตอนโหลดการ์ด) · acceptedAnswers = คำตอบอื่นที่ยอมรับ (มีคำการ์ด — หลักเดียวกับบทสนทนา)
   * · ต้องมี phrase · ไม่มี = เกม mini-role-play ข้ามการ์ดนี้
   */
  rolePlay: z
    .strictObject({
      characterId: contentIdSchema,
      en: contentText(200),
      th: contentText(200),
      thaiPhonetic: contentText(300),
      acceptedAnswers: z.array(contentText(80)).max(10),
    })
    .optional(),
  /**
   * Phonics Sound (Stage 4 · 13.4.0 · ผู้ใช้เลือก 2026-12-22): ตัวอักษร/กลุ่มเสียงที่เกมถามจากเสียงคำนี้ — ตัวพิมพ์เล็ก 1–3 ตัว (b, sh, ee, igh)
   * หรือสระเสียงยาวแบบมี e ท้าย (a_e, i_e, o_e, u_e, e_e) · ต้องปรากฏในคำ (ตรวจใน vocabFileSchema)
   */
  phonicsFocus: z
    .string()
    .regex(/^(?:[a-z]{1,3}|[aeiou]_e)$/, "phonicsFocus ต้องเป็นตัวพิมพ์เล็ก 1–3 ตัว หรือรูป a_e")
    .optional(),
  /** passive = ฝึกด้วยเกมฟัง/อ่าน ไม่บังคับพูด */
  usage: z.enum(["active", "passive"]),
  /** เสียงที่ตรงกับความหมายของคำหรือภาพ */
  voice: z.enum(["male", "female"]),
  /** ยังไม่มีภาพ = ไม่ใส่ (หน้าเว็บแสดง placeholder) */
  imageId: contentIdSchema.optional(),
  /** คำค้นภาพ ถ้าต่างจาก word */
  searchQuery: contentText(100).optional(),
  /** path ไฟล์เสียงใน media/ — ใส่หลังสร้างด้วย scripts/generate-audio.ts */
  audioWord: audioInFolder("audio/words/normal").optional(),
  audioWordSlow: audioInFolder("audio/words/slow").optional(),
  audioSentence: audioInFolder("audio/sentences/normal").optional(),
  audioSentenceSlow: audioInFolder("audio/sentences/slow").optional(),
  /** เสียงวลีสองคำ (มีเฉพาะคำที่มี phrase) */
  audioPhrase: audioInFolder("audio/phrases/normal").optional(),
  audioPhraseSlow: audioInFolder("audio/phrases/slow").optional(),
  /** เสียงประโยคตัวละครของ rolePlay (เสียงตัวละครตาม characters.json · ความเร็วปกติ — ฟังช้าใช้ playbackRate · 13.3.5b) */
  audioRolePlay: audioInFolder("audio/roleplay").optional(),
  stage: stageNumberSchema,
  /** บทที่สอนคำนี้ครั้งแรก */
  lesson: lessonSlugSchema,
  tags: z.array(contentIdSchema).max(10),
});

export type VocabEntry = z.infer<typeof vocabEntrySchema>;

/**
 * phonicsFocus อยู่ในคำจริง: a_e = สระ + พยัญชนะ 1 ตัว + e ท้ายคำ (cake, bikes, baked — ไม่นับ careful, over · แชททดสอบ 13.4.0)
 * อื่นๆ = มีตัวอักษรชุดนั้นในคำ (ไม่สนตัวพิมพ์)
 */
export function phonicsFocusInWord(focus: string, word: string): boolean {
  const lower = word.toLowerCase();
  if (focus.includes("_")) return new RegExp(`${focus[0]}[b-df-hj-np-tv-z]e(?:s|d)?(?![a-z])`).test(lower);
  return lower.includes(focus);
}

/** ไฟล์คำศัพท์ทั้ง stage */
export const vocabFileSchema = z
  .strictObject({
    stage: stageNumberSchema,
    words: z.array(vocabEntrySchema).max(2000),
  })
  .superRefine((file, ctx) => {
    const ids = findDuplicates(file.words.map((w) => w.id));
    if (ids.length > 0) ctx.addIssue({ code: "custom", path: ["words"], message: `id ซ้ำ: ${ids.join(", ")}` });

    const words = findDuplicates(file.words.map((w) => `${w.word.toLowerCase()} (${w.partOfSpeech})`));
    if (words.length > 0) ctx.addIssue({ code: "custom", path: ["words"], message: `คำซ้ำ: ${words.join(", ")}` });

    file.words.forEach((word, index) => {
      if (word.stage !== file.stage) {
        ctx.addIssue({ code: "custom", path: ["words", index, "stage"], message: `stage ต้องเป็น ${file.stage} ตามไฟล์` });
      }
      if (!word.phrase && (word.audioPhrase || word.audioPhraseSlow)) {
        ctx.addIssue({ code: "custom", path: ["words", index, "audioPhrase"], message: "มีเสียงวลีแต่ไม่มี phrase" });
      }
      if (word.phonicsFocus && !phonicsFocusInWord(word.phonicsFocus, word.word)) {
        ctx.addIssue({ code: "custom", path: ["words", index, "phonicsFocus"], message: `phonicsFocus "${word.phonicsFocus}" ไม่อยู่ในคำ "${word.word}"` });
      }
      if (!word.rolePlay && word.audioRolePlay) {
        ctx.addIssue({ code: "custom", path: ["words", index, "audioRolePlay"], message: "มีเสียง rolePlay แต่ไม่มี rolePlay" });
      }
      if (word.rolePlay && !word.phrase) {
        ctx.addIssue({ code: "custom", path: ["words", index, "rolePlay"], message: "มี rolePlay แต่ไม่มี phrase (ผู้เรียนตอบด้วย phrase)" });
      }
    });
  });

export type VocabFile = z.infer<typeof vocabFileSchema>;
