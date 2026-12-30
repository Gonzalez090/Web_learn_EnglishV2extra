/**
 * เครื่องมือเกมประโยค (Stage 5–6 · 7.4): หาคำในประโยคตัวอย่าง (รวมรูปเติมท้าย s/es/'s/ing/ed/d และ y → ies) + เลือกคำหลอก
 * ฟังก์ชันล้วน (ส่ง random เข้ามาได้)
 */

import { type PictureItem, picturesClash, sentenceMentions, shuffle } from "./picture-rounds";

export type WordMatch = { start: number; end: number; text: string };

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** ตำแหน่งแรกของคำ (หรือรูปเติมท้าย) ในประโยค แบบทั้งคำ ไม่สนตัวพิมพ์ · ไม่เจอ = null */
export function findWordInSentence(sentence: string, word: string): WordMatch | null {
  const base = word.toLowerCase();
  const forms = [`${escapeRegExp(base)}(?:s|es|'s|ing|ed|d)?`];
  if (/[^aeiou]y$/.test(base)) forms.push(`${escapeRegExp(base.slice(0, -1))}ies`);
  const match = new RegExp(`(^|[^a-z0-9])((?:${forms.join("|")}))(?=$|[^a-z0-9])`, "i").exec(sentence);
  if (!match) return null;
  const start = match.index + match[1].length;
  return { start, end: start + match[2].length, text: sentence.slice(start, start + match[2].length) };
}

export type SentenceItem = PictureItem & { word: string; partOfSpeech: string; substitutes: readonly string[]; exampleSentence: { en: string; th: string }; lesson: string; topic?: string; fillClash: readonly string[] };

/**
 * คำหลอกสำหรับช่องว่างในประโยคของ target (เรียงจากเหมาะสุด): ไม่ใช่คำเดียวกัน/ความหมายเดียวกัน/ตัวสะกดเดียวกัน/รูปคล้าย ·
 * ไม่เป็นคำที่ประโยคเอ่ยถึงอยู่แล้ว (จะสับสน) · ไม่ซ้ำกันเอง · ชนิดคำเดียวกับคำตอบมาก่อน (นามกับนาม กริยากับกริยา — แชททดสอบ 7.4.1)
 * ในชนิดคำเดียวกัน: บทเดียวกันหรือหมวดเดียวกันมาก่อน (คนละหมวดเดาง่ายไป — แชททดสอบ 13.5.2b · 13.5.4i)
 */
export function pickWordDistractors<T extends SentenceItem>(target: T, pool: readonly T[], count: number, random: () => number = Math.random): T[] {
  const related = (item: T) => item.lesson === target.lesson || (item.topic !== undefined && item.topic === target.topic);
  const rank = (item: T) => (item.partOfSpeech === target.partOfSpeech ? 0 : 2) + (related(item) ? 0 : 1);
  const chosen: T[] = [];
  // sort คงลำดับสุ่มในกลุ่มที่ rank เท่ากัน
  for (const candidate of shuffle(pool, random).sort((a, b) => rank(a) - rank(b))) {
    if (chosen.length >= count) break;
    if (candidate.id === target.id || candidate.thaiMeaning === target.thaiMeaning) continue;
    // รูปคล้าย/รูปเดียวกับคำตอบ — เกมแสดงรูปของคำตอบ ตัวหลอกต้องไม่เข้ากับรูปนั้น (แชททดสอบ 7.4.1)
    if (picturesClash(candidate, target)) continue;
    // ใส่ช่องว่างแล้วถูกได้ทั้งคู่ (film/record, buffet/salad bar) — tag fill-clash-* เดียวกัน (แชททดสอบ 13.5.4i)
    if (candidate.fillClash.some((tag) => target.fillClash.includes(tag))) continue;
    if (candidate.word.toLowerCase() === target.word.toLowerCase()) continue;
    if (sentenceMentions(target.exampleSentence.en, [candidate.word, ...candidate.substitutes])) continue;
    if (chosen.some((other) => other.word.toLowerCase() === candidate.word.toLowerCase())) continue;
    chosen.push(candidate);
  }
  return chosen;
}

/** คำนามนับไม่ได้ที่พบบ่อย — ไม่ผันเป็นพหูพจน์ (ไม่ใช้เป็นตัวหลอกในข้อพหูพจน์ — แชททดสอบ 7.4.1: "waters", "milks") */
const UNCOUNTABLE = new Set([
  "water", "milk", "juice", "rice", "bread", "food", "soap", "sand", "hair", "money", "music", "tea", "coffee", "sugar", "salt",
  "homework", "weather", "love", "fun", "sleep", "air", "ice", "toothpaste", "shampoo", "cereal", "cheese", "meat", "mud", "snow",
  "rain", "grass", "furniture", "information", "news", "luggage", "paper", "soup", "candy",
  "bird-watching", "permission", "satay", "firewood", "pollution", "compost", "moss", "bamboo", "quicksand", "luggage", "porridge", "coral", "countryside", "karate", "badminton",
  "hockey", "archery", "skiing", "photography", "calligraphy", "pottery", "karaoke", "chess", "ping-pong", "halftime", "mars", "north", "south", "west",
]);

/** พหูพจน์ไม่ปกติที่พบบ่อยในคำเด็ก */
const IRREGULAR_PLURALS: Record<string, string> = {
  foot: "feet",
  tooth: "teeth",
  sheep: "sheep",
  fish: "fish",
  mouse: "mice",
  child: "children",
  man: "men",
  woman: "women",
  person: "people",
  goose: "geese",
  deer: "deer",
  reindeer: "reindeer",
  moose: "moose",
  wolf: "wolves",
  oasis: "oases",
  cactus: "cacti",
  volcano: "volcanoes",
};

/** ส่วนเติมท้ายที่ประโยคใช้กับคำ (เช่น arms → "s", babies → "ies", smiles → "s", running → "ing") · ไม่เติม = "" */
export function suffixOf(match: WordMatch, word: string): string {
  const text = match.text.toLowerCase();
  const base = word.toLowerCase();
  if (text === base) return "";
  if (text.startsWith(base)) return text.slice(base.length);
  if (base.endsWith("y") && text === `${base.slice(0, -1)}ies`) return "ies";
  return "";
}

/**
 * ผันคำหลอกให้มีรูปเดียวกับคำตอบ (ไม่ให้เดาจากรูปเติมท้าย — แชททดสอบ 7.4.1: "arms" กับ "hand" เดาได้ทันที)
 * s/es/ies → พหูพจน์/กริยาเอกพจน์ · 's · ing (ตัด e ท้าย) · ed/d (e → d · y → ied) · วลีหลายคำ = ผันไม่ได้ (null — ไม่ใช้เป็นตัวหลอก)
 */
export function inflectLike(word: string, suffix: string): string | null {
  if (suffix === "") return word;
  if (word.includes(" ")) return null;
  const lower = word.toLowerCase();
  const consonantY = /[^aeiou]y$/.test(lower);
  switch (suffix) {
    case "s":
    case "es":
    case "ies":
      if (UNCOUNTABLE.has(lower)) return null;
      // ลงท้าย s อยู่แล้ว (shoes, pants, socks) = พหูพจน์อยู่แล้ว → ไม่ใช้ (ยกเว้น -ss/-us/-is เช่น glass, bus ที่เติม es ได้)
      if (/[^su]s$/.test(lower) && !/is$/.test(lower)) return null;
      if (IRREGULAR_PLURALS[lower]) return IRREGULAR_PLURALS[lower];
      if (Object.values(IRREGULAR_PLURALS).includes(lower)) return word; // พหูพจน์อยู่แล้ว (teeth, feet)
      if (consonantY) return `${word.slice(0, -1)}ies`;
      return /(s|x|z|ch|sh)$/.test(lower) ? `${word}es` : `${word}s`;
    case "'s":
      return `${word}'s`;
    case "ing":
      return /[^e]e$/.test(lower) ? `${word.slice(0, -1)}ing` : `${word}ing`;
    case "ed":
    case "d":
      if (lower.endsWith("e")) return `${word}d`;
      return consonantY ? `${word.slice(0, -1)}ied` : `${word}ed`;
    default:
      return null;
  }
}
