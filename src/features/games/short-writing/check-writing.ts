import { mentionsPhrase, normalizeSpelling } from "@/features/speech/fuzzy-match";

/**
 * ตรวจงานเขียนสั้น (Short Writing · 13.7.0c) — ไม่ใช้ AI: ใช้คำของบทครบ + จำนวนประโยค + ตัวใหญ่/เครื่องหมายจบประโยค
 * ไม่ตรวจไวยากรณ์หรือเนื้อหา · ประโยคที่นับ = อย่างน้อย 3 คำ
 */

export const WRITING_MIN_SENTENCES = 2;
const MIN_WORDS_PER_SENTENCE = 3;

export type WritingCheck = {
  text: string;
  /** คำที่ใช้แล้ว (จาก words ที่กำหนด) */
  used: string[];
  enoughSentences: boolean;
  /** ทุกประโยคขึ้นต้นด้วยตัวใหญ่ (หรือตัวเลข) และจบด้วย . ! ? */
  wellFormed: boolean;
  passed: boolean;
};

/** คำย่อที่จุดไม่ใช่จบประโยค แม้คำถัดไปขึ้นต้นตัวใหญ่ (Mr. Lee) */
const TITLES = /(?:^|[\s"“‘'(])(?:Mr|Mrs|Ms|Dr|St|Prof)\.$/;
/** คำย่อ/จุดไข่ปลาที่ไม่จบประโยคเมื่อคำถัดไปเป็นตัวเล็ก (etc. and · U.S. last year · 6 a.m. today · Well... we) */
const ABBREVIATIONS = /(?:(?:^|[\s"“‘'(])(?:etc|vs|approx|Jr|Sr|(?:[A-Za-z]\.)+[A-Za-z])\.|\.\.\.|…)$/i;
const CLOSING_QUOTE = /["”’')]$/;

/**
 * แบ่งประโยคหลัง . ! ? (+ เครื่องหมายปิดคำพูด) ที่ตามด้วยช่องว่าง/ขึ้นบรรทัดใหม่ หรือตัวใหญ่ติดกัน ("big.We" = ลืมเว้นวรรค ยังนับเป็น 2 ประโยค)
 * ไม่แบ่ง: 3.5 · คำนำหน้าชื่อ · คำย่อหรือคำพูดในเครื่องหมายที่ตามด้วยตัวเล็ก ("I love it!" and smiled)
 */
function splitSentences(text: string): string[] {
  const sentences: string[] = [];
  let start = 0;
  for (const match of text.matchAll(/[.!?…]+["”’')]*(?:\s+|(?<=[a-z0-9]{2}[.!?]+["”’')]*)(?=[A-Z]))/g)) {
    const end = match.index + match[0].length;
    const before = text.slice(start, end).trim();
    const nextIsLower = /^["“‘'(]*[a-z]/.test(text.slice(end));
    if (TITLES.test(before) || (nextIsLower && (CLOSING_QUOTE.test(before) || ABBREVIATIONS.test(before)))) continue;
    sentences.push(before);
    start = end;
  }
  return [...sentences, text.slice(start).trim()].filter(Boolean);
}

export function checkWriting(raw: string, words: readonly string[]): WritingCheck {
  const text = raw.trim();
  const sentences = splitSentences(text);
  const long = sentences.filter((sentence) => normalizeSpelling(sentence).split(" ").filter(Boolean).length >= MIN_WORDS_PER_SENTENCE);
  const used = words.filter((word) => mentionsPhrase(text, word));
  const enoughSentences = long.length >= WRITING_MIN_SENTENCES;
  const wellFormed = sentences.length > 0 && sentences.every((sentence) => /^["“‘'(]*[A-Z0-9]/.test(sentence) && /[.!?…]["”’')]*$/.test(sentence));
  return { text, used, enoughSentences, wellFormed, passed: used.length === words.length && enoughSentences && wellFormed };
}
