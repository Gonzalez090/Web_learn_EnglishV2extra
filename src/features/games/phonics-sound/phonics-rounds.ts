import { shuffle } from "../shared/picture-rounds";

/**
 * ข้อของเกม Phonics Sound (Stage 4 · 13.4.0): ฟังเสียงคำ → เลือก phonicsFocus ของคำจาก 4 ตัวเลือก (ฟังก์ชันล้วน · ส่ง random ได้ ไว้ทดสอบ)
 * ตัวหลอก: ชนิดเดียวกับคำตอบ (ตัวอักษรเดี่ยว · สองตัว เช่น sh/ee · สามตัว · แบบ a_e) — เอาจาก phonicsFocus ของคำอื่นใน pool ก่อน แล้วเติมจากชุดมาตรฐาน
 * ห้ามเป็นตัวหลอก: ซ้ำกับคำตอบ · อยู่ในคำนั้นด้วย (map: ตัวหลอก "a" หรือ "p" ก็ถูกเหมือนกัน → ตอบได้สองแบบ)
 */

export const PHONICS_OPTION_COUNT = 4;

export type PhonicsItem = { id: string; word: string; phonicsFocus?: string };
export type PhonicsRound<T extends PhonicsItem> = { target: T; answer: string; options: string[] };

type PhonicsKind = "single" | "double" | "triple" | "magicE";

const STANDARD: Record<PhonicsKind, readonly string[]> = {
  single: "abcdefghijklmnopqrstuvwxyz".split(""),
  double: ["sh", "ch", "th", "wh", "ck", "ng", "ee", "ea", "ai", "ay", "oa", "oo", "ar", "or", "er", "ir", "ur", "bl", "st", "fr", "tr", "sn"],
  triple: ["igh", "str", "spr", "scr", "thr", "squ", "air", "ear", "ure"],
  magicE: ["a_e", "i_e", "o_e", "u_e", "e_e"],
};

export function phonicsKind(focus: string): PhonicsKind {
  if (focus.includes("_")) return "magicE";
  return focus.length === 1 ? "single" : focus.length === 2 ? "double" : "triple";
}

/**
 * กลุ่มที่ออกเสียงเดียวกัน (แชททดสอบ 13.4.0: เกมตอบจากเสียง → cat ห้ามมีตัวหลอก k · bird ห้ามมี er/ur) — ห้ามเป็นตัวหลอกของกันและกัน
 * (ข้ามชนิดได้ เช่น ee/e_e แต่ตัวหลอกเป็นชนิดเดียวกับคำตอบอยู่แล้ว จึงใส่ไว้ครบกลุ่มให้ตรงความหมาย)
 */
const SAME_SOUND: readonly (readonly string[])[] = [
  ["c", "k", "q", "ck"],
  ["s", "c"],
  ["j", "g"],
  ["f", "ph"],
  ["w", "wh"],
  ["ee", "ea", "e_e"],
  ["ai", "ay", "a_e"],
  ["oa", "ow", "o_e"],
  ["igh", "ie", "i_e"],
  ["er", "ir", "ur"],
  ["oo", "ew", "u_e"],
  ["or", "aw", "au"],
  ["oi", "oy"],
  ["ou", "ow"],
];

function soundsAlike(a: string, b: string): boolean {
  return SAME_SOUND.some((group) => group.includes(a) && group.includes(b));
}

/** ตัวเลือกนี้ "อยู่ในคำ" แล้วหรือยัง (ตอบได้หลายแบบ = ห้ามเป็นตัวหลอก) — กติกาเดียวกับ phonicsFocusInWord ใน vocab.schema */
function appearsIn(option: string, word: string): boolean {
  const lower = word.toLowerCase();
  if (option.includes("_")) return new RegExp(`${option[0]}[b-df-hj-np-tv-z]e(?:s|d)?(?![a-z])`).test(lower);
  return lower.includes(option);
}

export function pickPhonicsDistractors(answer: string, word: string, poolFocuses: readonly string[], random: () => number = Math.random): string[] {
  const kind = phonicsKind(answer);
  const usable = (option: string) => option !== answer && phonicsKind(option) === kind && !appearsIn(option, word) && !soundsAlike(option, answer);
  const fromPool = shuffle([...new Set(poolFocuses.filter(usable))], random);
  const fromStandard = shuffle(
    STANDARD[kind].filter((option) => usable(option) && !fromPool.includes(option)),
    random,
  );
  return [...fromPool, ...fromStandard].slice(0, PHONICS_OPTION_COUNT - 1);
}

/** 1 คำ = 1 ข้อ (เฉพาะคำที่มี phonicsFocus) · ลำดับข้อสุ่ม · ตำแหน่งคำตอบสุ่ม */
export function buildPhonicsRounds<T extends PhonicsItem>(words: readonly T[], pool: readonly PhonicsItem[], random: () => number = Math.random): PhonicsRound<T>[] {
  const poolFocuses = pool.flatMap((item) => (item.phonicsFocus ? [item.phonicsFocus] : []));
  return shuffle(
    words.filter((word) => word.phonicsFocus),
    random,
  ).map((target) => {
    const answer = target.phonicsFocus as string;
    return { target, answer, options: shuffle([answer, ...pickPhonicsDistractors(answer, target.word, poolFocuses, random)], random) };
  });
}
