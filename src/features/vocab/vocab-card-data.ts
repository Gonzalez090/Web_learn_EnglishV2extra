import type { z } from "zod";

import type { imageManifestSchema } from "@/features/media/media-manifest.schema";

import { stages } from "../../../content/stages";
import type { VocabEntry } from "./vocab.schema";

/**
 * ข้อมูลที่การ์ดคำศัพท์ใช้ (ส่งจาก server ไป client — เฉพาะ field ที่แสดง)
 * ภาพ: imageId ของคำ หรือ words[id] ใน image-manifest → path/ขนาดจาก manifest · ไม่มี = placeholder
 */

type ImageManifest = z.infer<typeof imageManifestSchema>;

export type VocabCardData = {
  id: string;
  word: string;
  /** ชนิดคำ — เกมประโยคเลือกคำหลอกชนิดเดียวกัน (7.4.1) */
  partOfSpeech: string;
  thaiMeaning: string;
  thaiPhonetic: string;
  exampleSentence: { en: string; th: string };
  /** คำแทนที่เจ้าของภาษาใช้ในบริบทนี้ (mom ← mommy, mother) — ข้อพูดยอมรับเป็นคำตอบ */
  substitutes: string[];
  audio: { word?: string; wordSlow?: string; sentence?: string; sentenceSlow?: string; phrase?: string; phraseSlow?: string };
  /** วลีสองคำของการ์ด (Stage 2 บท 11–40) — เกม Two-Word Talk ให้ฟังแล้วพูดวลีนี้ */
  phrase?: { en: string; th: string; thaiPhonetic: string };
  /**
   * ประโยคฝึกของการ์ด Stage 3+ (field phrase = ประโยคสั้นตามรูปประโยคของหน่วย · 13.3.1g · Stage 4 = ประโยคต่อเนื่องมีคำเชื่อม · 13.4.2a)
   * เกมประโยค (Say the Sentence, Listen & Pick Scene) ใช้แทนประโยคตัวอย่างยาว — อ่านผ่าน sentencePrompt()
   */
  practiceSentence?: { en: string; audio?: string; audioSlow?: string; /** ประโยคต่อเนื่องมีคำเชื่อม (Stage 4+) — การ์ดใช้หัวข้อ "ประโยค" แทน "ประโยคสั้น" */ linked?: boolean };
  /**
   * Mini Role-play (13.3.6a): ตัวละครพูด en ก่อน แล้วผู้เรียนตอบด้วย phrase ของการ์ด · speaker.name จาก characters.json
   * acceptedAnswers = คำตอบอื่นที่ยอมรับ · audio = เสียงตัวละคร (audioRolePlay · 13.3.5b — ยังไม่สร้าง = ไม่มี)
   */
  rolePlay?: { speaker: { id: string; name: string }; en: string; th: string; thaiPhonetic: string; acceptedAnswers: string[]; audio?: string };
  /** ตัวอักษร/กลุ่มเสียงที่เกม Phonics Sound ถาม (Stage 4 · 13.4.0) — ไม่มี = เกมนี้ข้ามคำนี้ */
  phonicsFocus?: string;
  /** tag look-alike-* ของคำ (ภาพคล้ายกัน) — เกมรูปไม่เอาคำที่มี tag เดียวกันมาเป็นตัวเลือกพร้อมกัน */
  lookAlike: string[];
  /** บทของคำ + หมวด (tag แรกที่ไม่ใช่ look-alike-* หรือ fill-clash-*) — เกมเติมคำเลือกคำหลอกบท/หมวดเดียวกันก่อน (13.5.4i) */
  lesson: string;
  topic?: string;
  /** tag fill-clash-* ของคำ (ความหมายใกล้กันจนใส่ช่องว่างเดียวกันได้ เช่น film/record) — เกมเติมคำไม่เอามาเป็นตัวเลือกพร้อมกัน · เกมรูปไม่ใช้ */
  fillClash: string[];
  image?: { path: string; width: number; height: number };
};

/**
 * ตัวหนังสือบนการ์ด: stage ที่ยังไม่มีทักษะอ่าน (Stage 1–3) ซ่อนไว้ให้กด "ดูคำ" · ตั้งแต่ Stage 4 (READ) แสดงเลย
 * ผู้ใช้เลือก 2026-12-03: ฝึกฟังแบบเด็กเจ้าของภาษา แต่ผู้ใหญ่ที่พอรู้ภาษาเปิดดูได้เมื่ออยาก
 */
export type VocabTextMode = "always" | "reveal";

const LOOK_ALIKE_PREFIX = "look-alike-";
const FILL_CLASH_PREFIX = "fill-clash-";

/**
 * วางภาพในกรอบ 4:3: ภาพแนวตั้งใช้ contain (ไม่ตัดหัว/ท้าย — ตัวเลขเทียน 1:2, ยีราฟ) · แนวนอนใช้ cover เต็มกรอบ
 * ใช้ทั้งการ์ดและเกมรูป (13.2.4b: เดิมเกมใช้ cover ทุกภาพ → ภาพแนวตั้งถูกตัดเหลือกลางภาพ)
 */
export function imageFitClass(image: { width: number; height: number }): string {
  return image.height > image.width ? "object-contain" : "object-cover";
}

export function vocabTextMode(stageNumber: number): VocabTextMode {
  const stage = stages.find((s) => s.number === stageNumber);
  return stage?.skills.includes("READ") ? "always" : "reveal";
}

/** characterNames = id → ชื่อตัวละคร (ไม่ส่ง/ไม่มีชื่อ = ใช้ id — ตัวโหลดฝั่ง server ตรวจว่าตัวละครมีจริงแล้ว) */
export function toVocabCardData(word: VocabEntry, manifest: ImageManifest, characterNames?: ReadonlyMap<string, string>): VocabCardData {
  const imageId = word.imageId ?? manifest.words[word.id];
  const image = imageId ? manifest.images.find((entry) => entry.id === imageId) : undefined;
  return {
    id: word.id,
    word: word.word,
    partOfSpeech: word.partOfSpeech,
    thaiMeaning: word.thaiMeaning,
    thaiPhonetic: word.thaiPhonetic,
    exampleSentence: word.exampleSentence,
    substitutes: word.substitutes,
    lookAlike: word.tags.filter((tag) => tag.startsWith(LOOK_ALIKE_PREFIX)),
    lesson: word.lesson,
    topic: word.tags.find((tag) => !tag.startsWith(LOOK_ALIKE_PREFIX) && !tag.startsWith(FILL_CLASH_PREFIX)),
    fillClash: word.tags.filter((tag) => tag.startsWith(FILL_CLASH_PREFIX)),
    audio: {
      word: word.audioWord,
      wordSlow: word.audioWordSlow,
      sentence: word.audioSentence,
      sentenceSlow: word.audioSentenceSlow,
      phrase: word.audioPhrase,
      phraseSlow: word.audioPhraseSlow,
    },
    ...(word.phrase ? { phrase: word.phrase } : {}),
    ...(word.phonicsFocus ? { phonicsFocus: word.phonicsFocus } : {}),
    ...(word.phrase && word.stage >= SENTENCE_PHRASE_FROM_STAGE
      ? {
          practiceSentence: {
            en: word.phrase.en,
            audio: word.audioPhrase,
            audioSlow: word.audioPhraseSlow,
            ...(word.stage >= LINKED_SENTENCE_FROM_STAGE ? { linked: true } : {}),
          },
        }
      : {}),
    ...(word.rolePlay
      ? {
          rolePlay: {
            speaker: { id: word.rolePlay.characterId, name: characterNames?.get(word.rolePlay.characterId) ?? word.rolePlay.characterId },
            en: word.rolePlay.en,
            th: word.rolePlay.th,
            thaiPhonetic: word.rolePlay.thaiPhonetic,
            acceptedAnswers: word.rolePlay.acceptedAnswers,
            ...(word.audioRolePlay ? { audio: word.audioRolePlay } : {}),
          },
        }
      : {}),
    ...(image ? { image: { path: image.path, width: image.width, height: image.height } } : {}),
  };
}

/** stage แรกที่ field phrase เป็นประโยค (spec "ข้อมูลคำศัพท์" · ผู้ใช้เลือก 2026-12-16) — Stage 2 เป็นวลีสองคำ ไม่ใช่ประโยค · Stage 4 = ประโยคต่อเนื่อง (13.4.2a) */
const SENTENCE_PHRASE_FROM_STAGE = 3;
/** stage แรกที่ phrase เป็นประโยคต่อเนื่องมีคำเชื่อม 5–10 คำ (13.4.1) */
const LINKED_SENTENCE_FROM_STAGE = 4;

/** ประโยคที่เกมประโยคใช้: ประโยคของการ์ด Stage 3+ ถ้ามี · ไม่งั้นประโยคตัวอย่าง (เดิม) */
export function sentencePrompt(card: Pick<VocabCardData, "exampleSentence" | "audio" | "practiceSentence">): {
  en: string;
  audio?: string;
  audioSlow?: string;
} {
  return card.practiceSentence ?? { en: card.exampleSentence.en, audio: card.audio.sentence, audioSlow: card.audio.sentenceSlow };
}
