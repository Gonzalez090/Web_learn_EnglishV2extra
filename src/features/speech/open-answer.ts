import { mentionsPhrase, normalizeSpelling } from "./fuzzy-match";

/**
 * ตรวจคำตอบอิสระแบบแสดงความเห็น (Opinion Speaking · 13.7.0b) — ไม่ใช้ AI: ดูรูปประโยค ไม่ตัดสินว่าความเห็นถูกหรือผิด
 * ผ่าน = มีคำบอกความเห็น + ใช้คำของบท + ยาวพอ (นับหลังขยายคำย่อ · คำซ้ำนับครั้งเดียว กันพูดคำเดิมวน)
 */

export const OPINION_MIN_WORDS = 6;

/** ตัวอย่างคำขึ้นต้นที่แสดงให้ผู้เรียน (ทุกตัวผ่าน OPINION_PHRASES) */
export const OPINION_STARTERS = ["I think", "I believe", "In my opinion,", "I agree that", "I don't think", "I'd rather"] as const;

/** คำแทรกระหว่าง I กับกริยาความเห็น (I really think / I partly agree / I do not agree) */
const FILLERS = "(?:(?:do|did|not|really|honestly|also|still|strongly|totally|completely|absolutely|definitely|partly|mostly|personally|would|just|can|always|never) )*";
const OPINION_PHRASES = new RegExp(
  `\\b(?:i ${FILLERS}(?:think|believe|feel|agree|disagree|prefer|like|love|enjoy|hate|guess|suppose|rather)|i would say|id (?:rather|say|prefer|love|like)|i am (?:not )?(?:sure|for|against)|in my (?:opinion|view)|personally|to me|for me|if you ask me)\\b`,
);

export type OpinionCheck = { text: string; hasOpinion: boolean; hasWord: boolean; enoughWords: boolean; passed: boolean };

function checkOne(text: string, word: string): OpinionCheck {
  const normalized = normalizeSpelling(text);
  const hasOpinion = OPINION_PHRASES.test(normalized);
  const hasWord = mentionsPhrase(text, word);
  const enoughWords = new Set(normalized.split(" ").filter(Boolean)).size >= OPINION_MIN_WORDS;
  return { text, hasOpinion, hasWord, enoughWords, passed: hasOpinion && hasWord && enoughWords };
}

/** heard = สิ่งที่ระบบได้ยินทุกตัวเลือก (หรือข้อความที่พิมพ์ตัวเดียว) → ตัวที่ผ่านเกณฑ์มากสุด (เท่ากัน = ตัวแรก มั่นใจสุด) */
export function checkOpinion(heard: readonly string[], word: string): OpinionCheck {
  const points = (check: OpinionCheck) => Number(check.hasOpinion) + Number(check.hasWord) + Number(check.enoughWords);
  return heard.map((text) => checkOne(text, word)).reduce((best, check) => (points(check) > points(best) ? check : best), checkOne(heard[0] ?? "", word));
}
