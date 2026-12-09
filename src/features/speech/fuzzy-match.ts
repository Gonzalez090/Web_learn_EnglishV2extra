/**
 * ตรวจคำตอบจากการพูดแบบ fuzzy match (spec "การพูด": ไม่สนตัวพิมพ์/เครื่องหมาย ยอมรับคำใกล้เคียง)
 * คะแนน 0–100 = ค่าสูงสุดจากทุกคู่ (สิ่งที่ระบบได้ยิน 3 ตัวเลือก × คำตอบที่ยอมรับ)
 * - ตรงกันเมื่อตัดช่องว่าง (ice cream = icecream, peek-a-boo = peekaboo) → 100
 * ตรวจแบบเจ้าของภาษา (ผู้ใช้เลือก 2026-12-03): เสียงต้องเป็นคำนั้นจริง — ออกเสียงเป็นคำอื่นไม่ผ่าน
 *   (did ≠ dad, cut ≠ cat, tree ≠ three, mum ≠ mom) · ยอมรับรูปคำที่เจ้าของภาษาใช้ (s/es/ed/ing/'s) และคำแทนใน accepted
 * - คำเดียว: ตรงกัน / รูปคำ (smiles ← smile) → 90 / คำเป้าหมาย + คำเกินไม่เกิน 1 คำ ("my mom") → 90
 *   · อย่างอื่นได้คะแนนตามความเหมือนของตัวอักษร แต่ไม่เกิน 70 (ไม่ผ่าน — คะแนนไว้บอกว่าใกล้แค่ไหน)
 * - ประโยค: เทียบทีละคำ (weighted word edit distance) — คำเนื้อหาผิด/หาย หัก 1.5, คำเล็ก (the, a, is …) 0.3,
 *   รูปคำ (lift/lifts) หัก 0.15 × น้ำหนัก · คำเกิน 0.5 (คำเล็ก 0.3)
 * ผ่านเมื่อคะแนน ≥ SPEECH_PASS_THRESHOLD (ผู้ใช้กำหนดให้มีเกณฑ์เป็นเปอร์เซ็นต์ — 6.4 ใช้ 80)
 */

export const SPEECH_PASS_THRESHOLD = 80;
const CONTAINS_SCORE = 90;
const INFLECTION_SCORE = 90;
/** คำเดี่ยวที่ไม่ใช่คำนั้น (แม้ตัวอักษรคล้าย) ได้ไม่เกินนี้ = ไม่ผ่าน */
const NOT_SAME_WORD_MAX = 70;
/** พูดคำเดียวพร้อมคำเกินได้ไม่เกินเท่านี้ ("my mom" ได้ · "hello mom how are you" ไม่ได้) */
const MAX_EXTRA_WORDS = 1;

/** คำเล็กที่พูดผิด/ตกหล่นแล้วหักน้อย */
const FUNCTION_WORDS = new Set([
  "a", "an", "the", "is", "are", "am", "was", "were", "be", "to", "of", "and", "or", "in", "on", "at", "for", "with",
  "up", "it", "its", "this", "that", "do", "does", "my", "your", "his", "her", "our", "their",
]);
const FUNCTION_WEIGHT = 0.3;
const CONTENT_WEIGHT = 1;
/** คำเนื้อหาผิดทั้งคำ = หัก 1.5 เท่าของน้ำหนัก → ผิด 1 คำในประโยค ~6 คำก็ไม่ผ่าน 80 */
const CONTENT_MISS_FACTOR = 1.5;
const INSERT_CONTENT_COST = 0.5;

const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

/** ตัวพิมพ์เล็ก · ตัด ' ’ และเครื่องหมาย · ตัวเลข 0–20 → คำ · ช่องว่างเดียว */
export function normalizeSpeech(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b\d+\b/g, (digits) => NUMBER_WORDS[Number(digits)] ?? digits)
    .replace(/\bok\b/g, "okay")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

const SOUNDEX_CODES: Record<string, string> = {
  b: "1", f: "1", p: "1", v: "1",
  c: "2", g: "2", j: "2", k: "2", q: "2", s: "2", x: "2", z: "2",
  d: "3", t: "3", l: "4", m: "5", n: "5", r: "6",
};

/** American Soundex (ตัวอักษรแรก + เลข 3 หลัก) — ใช้จับคำที่ออกเสียงใกล้กัน */
export function soundex(word: string): string {
  const letters = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!letters) return "";
  let code = letters[0].toUpperCase();
  let last = SOUNDEX_CODES[letters[0]] ?? "";
  for (const letter of letters.slice(1)) {
    const digit = SOUNDEX_CODES[letter] ?? "";
    if (digit && digit !== last) code += digit;
    // h/w ไม่ตัดเลขซ้ำ · สระตัดเลขซ้ำ
    if (letter !== "h" && letter !== "w") last = digit;
    if (code.length === 4) break;
  }
  return code.padEnd(4, "0");
}

const similarity = (a: string, b: string) => (a || b ? 1 - levenshtein(a, b) / Math.max(a.length, b.length) : 1);

/** รูปคำเดียวกันที่เจ้าของภาษาใช้: เติม s/es/ed/d/ing/'s (หลัง normalize ' ถูกตัด → "moms") */
const INFLECTIONS = ["s", "es", "ed", "d", "ing"];
function isInflection(a: string, b: string): boolean {
  if (a === b) return false;
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  const last = short.at(-1) ?? "";
  return INFLECTIONS.some(
    (ending) =>
      long === short + ending ||
      // dance → danced/dancing
      (last === "e" && long === short.slice(0, -1) + ending) ||
      // run → running, hug → hugged (พยัญชนะซ้ำ)
      (/[bcdfgklmnprstvz]/.test(last) && long === short + last + ending) ||
      // cry → cries/cried, baby → babies
      (last === "y" && (long === short.slice(0, -1) + "ies" || long === short.slice(0, -1) + "ied")),
  );
}
/** รูปคำในประโยคหัก 0.15 × น้ำหนักคำ */
const INFLECTION_COST = 0.15;

function singleWordScore(heard: string, target: string): number {
  const heardWords = heard.split(" ");
  if (heardWords.length === 1 && isInflection(heard, target)) return INFLECTION_SCORE;
  // คำเกินต้องเป็นคำเล็ก ("my mom" ได้ · "mom dad" = พูดเดาหลายคำ ไม่ได้)
  const extra = heardWords.filter((word) => word !== target);
  if (heardWords.length > 1 && extra.length <= MAX_EXTRA_WORDS && heardWords.includes(target) && extra.every((word) => FUNCTION_WORDS.has(word))) {
    return CONTAINS_SCORE;
  }
  // คนละคำ (แม้สะกดคล้าย เช่น tree/three, bandana/banana) — บอกความใกล้ได้ แต่ไม่ผ่าน
  return Math.min(NOT_SAME_WORD_MAX, similarity(heard, target) * 100);
}

const weightOf = (word: string) => (FUNCTION_WORDS.has(word) ? FUNCTION_WEIGHT : CONTENT_WEIGHT);

function substituteCost(heardWord: string, targetWord: string): number {
  if (heardWord === targetWord) return 0;
  const weight = weightOf(targetWord);
  if (isInflection(heardWord, targetWord)) return weight * INFLECTION_COST;
  // คนละคำ = ผิดทั้งคำ (คำเนื้อหาหักหนัก)
  return weight * (weight === CONTENT_WEIGHT ? CONTENT_MISS_FACTOR : 1);
}

/** ประโยค: weighted edit distance ระดับคำ → 1 − ค่าเสียหาย / น้ำหนักรวมของคำตอบ */
function sentenceScore(heard: string, target: string): number {
  const h = heard ? heard.split(" ") : [];
  const t = target.split(" ");
  const total = t.reduce((sum, word) => sum + weightOf(word), 0);
  const deleteCost = (word: string) => weightOf(word) * (weightOf(word) === CONTENT_WEIGHT ? CONTENT_MISS_FACTOR : 1);
  const insertCost = (word: string) => (FUNCTION_WORDS.has(word) ? FUNCTION_WEIGHT : INSERT_CONTENT_COST);
  let previous = [0];
  for (let j = 1; j <= t.length; j++) previous[j] = previous[j - 1] + deleteCost(t[j - 1]);
  for (let i = 1; i <= h.length; i++) {
    const current = [previous[0] + insertCost(h[i - 1])];
    for (let j = 1; j <= t.length; j++) {
      current[j] = Math.min(
        previous[j] + insertCost(h[i - 1]),
        current[j - 1] + deleteCost(t[j - 1]),
        previous[j - 1] + substituteCost(h[i - 1], t[j - 1]),
      );
    }
    previous = current;
  }
  return Math.max(0, 1 - previous[t.length] / total) * 100;
}

function pairScore(heard: string, target: string): number {
  if (!heard || !target) return 0;
  if (heard.replace(/ /g, "") === target.replace(/ /g, "")) return 100;
  return target.includes(" ") ? sentenceScore(heard, target) : singleWordScore(heard, target);
}

export type SpeechMatch = {
  /** 0–100 (ปัดเป็นจำนวนเต็ม) */
  score: number;
  passed: boolean;
  /** ตัวเลือกที่ได้คะแนนสูงสุด (ไว้แสดง "ได้ยินว่า …") */
  heard: string;
  /** ลำดับใน accepted ที่ได้คะแนนสูงสุด (0 = คำตอบหลัก · −1 = ไม่ตรงอะไรเลย) — บทสนทนาใช้แนะนำคำตอบที่เป็นธรรมชาติกว่า (8.2) */
  matchedIndex: number;
};

/**
 * heard = ข้อความที่ระบบได้ยิน (ตัวแรก = มั่นใจสุด) · accepted = คำตอบที่ยอมรับ (ตัวแรก = คำตอบหลัก)
 */
export function matchSpeech(heard: readonly string[], accepted: readonly string[], threshold = SPEECH_PASS_THRESHOLD): SpeechMatch {
  const targets = accepted.map((text, index) => ({ text: normalizeSpeech(text), index })).filter((target) => target.text);
  let best: SpeechMatch = { score: 0, passed: false, heard: heard[0] ?? "", matchedIndex: -1 };
  for (const raw of heard) {
    const normalized = normalizeSpeech(raw);
    for (const target of targets) {
      const score = Math.round(pairScore(normalized, target.text));
      if (score > best.score) best = { score, passed: score >= threshold, heard: raw, matchedIndex: target.index };
    }
  }
  return best;
}
