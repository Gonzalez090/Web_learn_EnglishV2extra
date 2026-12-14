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
  /** tag look-alike-* ของคำ (ภาพคล้ายกัน) — เกมรูปไม่เอาคำที่มี tag เดียวกันมาเป็นตัวเลือกพร้อมกัน */
  lookAlike: string[];
  image?: { path: string; width: number; height: number };
};

/**
 * ตัวหนังสือบนการ์ด: stage ที่ยังไม่มีทักษะอ่าน (Stage 1–3) ซ่อนไว้ให้กด "ดูคำ" · ตั้งแต่ Stage 4 (READ) แสดงเลย
 * ผู้ใช้เลือก 2026-12-03: ฝึกฟังแบบเด็กเจ้าของภาษา แต่ผู้ใหญ่ที่พอรู้ภาษาเปิดดูได้เมื่ออยาก
 */
export type VocabTextMode = "always" | "reveal";

const LOOK_ALIKE_PREFIX = "look-alike-";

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

export function toVocabCardData(word: VocabEntry, manifest: ImageManifest): VocabCardData {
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
    audio: {
      word: word.audioWord,
      wordSlow: word.audioWordSlow,
      sentence: word.audioSentence,
      sentenceSlow: word.audioSentenceSlow,
      phrase: word.audioPhrase,
      phraseSlow: word.audioPhraseSlow,
    },
    ...(word.phrase ? { phrase: word.phrase } : {}),
    ...(image ? { image: { path: image.path, width: image.width, height: image.height } } : {}),
  };
}
