/**
 * ตรวจคำตอบจากการพูดแบบ fuzzy match (spec "การพูด": ไม่สนตัวพิมพ์/เครื่องหมาย ยอมรับคำใกล้เคียง)
 * คะแนน 0–100 = ค่าสูงสุดจากทุกคู่ (สิ่งที่ระบบได้ยิน 3 ตัวเลือก × คำตอบที่ยอมรับ)
 * - ตรงกันเมื่อตัดช่องว่าง (ice cream = icecream, peek-a-boo = peekaboo) → 100
 * - คำเดียว: ความเหมือนของตัวอักษร · เสียงพ้องแคบๆ (Soundex ตรง + ต่างแค่ 1 ตัวอักษร + ตัวแรกตรง เช่น mom/mum) → 85
 *   · พูดคำเป้าหมายพร้อมคำเกินไม่เกิน 1 คำ ("my mom") → 90
 * - ประโยค: เทียบทีละคำ (weighted word edit distance) — คำเนื้อหาผิด/หายหักหนัก (1.5), คำเล็ก (the, a, is …) หักน้อย (0.3),
 *   คำใกล้เคียง (smile/smiles) หักตามความต่าง · แก้ 6.4: แบบตัวอักษรล้วนให้ "Mom lifts …" ผ่านเป็น "Dad lifts …" ได้
 * ผ่านเมื่อคะแนน ≥ SPEECH_PASS_THRESHOLD (ผู้ใช้กำหนดให้มีเกณฑ์เป็นเปอร์เซ็นต์ — 6.4 ใช้ 80)
 */

export const SPEECH_PASS_THRESHOLD = 80;
const PHONETIC_SCORE = 85;
const CONTAINS_SCORE = 90;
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

/**
 * เสียงพ้องแบบแคบ: ยาวเท่ากัน + ตัวแรกตรง + ต่างกันแค่ 1 ตัวอักษร + Soundex ตรง
 * (mom/mum/mam, tummy/tommy ได้ · man/moon/money/dead/coat ไม่ได้ · did/dad, cut/cat ยังได้ — ต่างแค่สระ)
 */
function closeHomophone(a: string, b: string): boolean {
  return a.length === b.length && a[0] === b[0] && levenshtein(a, b) <= 1 && soundex(a) === soundex(b);
}

/** คำเนื้อหาที่เหมือนกันน้อยกว่านี้ = คนละคำ หักเต็ม (cat ≠ baby) · มากกว่า = คำใกล้เคียง หักตามความต่าง (smile/smiles) */
const NEAR_WORD_SIMILARITY = 0.6;
/** คำพ้องเสียงในประโยคหัก 0.15 × น้ำหนักคำ */
const HOMOPHONE_COST = 0.15;

function singleWordScore(heard: string, target: string): number {
  const heardWords = heard.split(" ");
  let score = similarity(heard, target) * 100;
  if (heardWords.length === 1 && closeHomophone(heard, target)) score = Math.max(score, PHONETIC_SCORE);
  if (heardWords.length > 1 && heardWords.length <= 1 + MAX_EXTRA_WORDS && heardWords.includes(target)) {
    score = Math.max(score, CONTAINS_SCORE);
  }
  return score;
}

const weightOf = (word: string) => (FUNCTION_WORDS.has(word) ? FUNCTION_WEIGHT : CONTENT_WEIGHT);

function substituteCost(heardWord: string, targetWord: string): number {
  if (heardWord === targetWord) return 0;
  const weight = weightOf(targetWord);
  // เสียงพ้องผ่านได้ แต่หักเล็กน้อย — ไม่ขึ้น "ถูกต้อง 100%" ทั้งที่พูดอีกคำ (think you → thank you)
  if (closeHomophone(heardWord, targetWord)) return weight * HOMOPHONE_COST;
  const factor = weight === CONTENT_WEIGHT ? CONTENT_MISS_FACTOR : 1;
  const sim = similarity(heardWord, targetWord);
  return weight * factor * (sim >= NEAR_WORD_SIMILARITY ? 1 - sim : 1);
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
};

/**
 * heard = ข้อความที่ระบบได้ยิน (ตัวแรก = มั่นใจสุด) · accepted = คำตอบที่ยอมรับ (ตัวแรก = คำตอบหลัก)
 */
export function matchSpeech(heard: readonly string[], accepted: readonly string[], threshold = SPEECH_PASS_THRESHOLD): SpeechMatch {
  const targets = accepted.map(normalizeSpeech).filter(Boolean);
  let best: SpeechMatch = { score: 0, passed: false, heard: heard[0] ?? "" };
  for (const raw of heard) {
    const normalized = normalizeSpeech(raw);
    for (const target of targets) {
      const score = Math.round(pairScore(normalized, target));
      if (score > best.score) best = { score, passed: score >= threshold, heard: raw };
    }
  }
  return best;
}
