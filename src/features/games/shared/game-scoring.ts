import { findGame, isPlayableGame, type GameDefinition, type PlayableGameId } from "../registry";

/**
 * กติกากลางของเกมในบท (docs/spec.md "หลักการใช้งาน" ข้อ 6) — ฟังก์ชันล้วน ใช้ได้ทั้ง client และ server
 * (server ใช้คำนวณ XP/คะแนนซ้ำเองตอนบันทึก — ห้ามเชื่อค่าจาก client ตรงๆ)
 *
 * ผลต่อข้อ: correct = ถูกครั้งแรก · retried = ผิดแล้วเลือกใหม่จนถูก · missed = หมดเวลา/ข้าม
 * retried และ missed นับเป็น "ข้อที่ผิด" → แสดงในหน้าผล + เข้าทบทวนพรุ่งนี้ (เฟส 10)
 */

export type AnswerOutcome = "correct" | "retried" | "missed";

export type GameAnswer = { itemId: string; outcome: AnswerOutcome };

/** ดาว (spec ให้กำหนดใน 7.1): สัดส่วนข้อที่ถูกครั้งแรก ≥ 90% = 3 ดาว · ≥ 60% = 2 ดาว · ถูกอย่างน้อย 1 ข้อ = 1 ดาว ·
 *  ไม่ถูกครั้งแรกเลย (ผิด/หมดเวลาทุกข้อ) = 0 ดาว (ผู้ใช้สั่ง 2026-12-08) */
export const STAR_THRESHOLDS = { three: 0.9, two: 0.6 } as const;
export const MAX_STARS = 3;

/** XP ต่อข้อ — ถูกครั้งแรกได้เต็ม · เลือกใหม่จนถูกได้ครึ่ง · หมดเวลาไม่ได้ (ไม่หักคะแนน) */
export const XP_PER_ANSWER: Record<AnswerOutcome, number> = { correct: 10, retried: 5, missed: 0 };

export type GameSummary = {
  total: number;
  /** ถูกครั้งแรก */
  correct: number;
  stars: number;
  xp: number;
  /** id ของข้อที่ผิด (retried/missed) ตามลำดับที่เล่น ไม่ซ้ำ */
  wrongItemIds: string[];
};

export function starsFor(correct: number, total: number): number {
  if (total <= 0 || correct <= 0) return 0;
  const ratio = correct / total;
  if (ratio >= STAR_THRESHOLDS.three) return 3;
  if (ratio >= STAR_THRESHOLDS.two) return 2;
  return 1;
}

export function summarizeAnswers(answers: readonly GameAnswer[]): GameSummary {
  const correct = answers.filter((answer) => answer.outcome === "correct").length;
  const wrongItemIds = [...new Set(answers.filter((answer) => answer.outcome !== "correct").map((answer) => answer.itemId))];
  return {
    total: answers.length,
    correct,
    stars: starsFor(correct, answers.length),
    xp: answers.reduce((sum, answer) => sum + XP_PER_ANSWER[answer.outcome], 0),
    wrongItemIds,
  };
}

/**
 * แบ่งคำของบทให้เกม (ผู้ใช้ตกลง 2026-12-04): ทุกคำถูกทดสอบ 1 ครั้งพอดี แบ่งตามลำดับเป็นช่วงติดกัน
 * ช่วงแรกได้ก่อนถ้าหารไม่ลงตัว (10 คำ 3 เกม = 4/3/3) · คำน้อยกว่าจำนวนเกม → เกมท้ายๆ ได้ช่วงว่าง (ผู้เรียกข้ามเกมนั้น)
 */
export function splitWordsForGames<T>(items: readonly T[], gameCount: number): T[][] {
  if (!Number.isInteger(gameCount) || gameCount < 1) throw new RangeError("gameCount ต้องเป็นจำนวนเต็ม ≥ 1");
  const base = Math.floor(items.length / gameCount);
  const extra = items.length % gameCount;
  const chunks: T[][] = [];
  let start = 0;
  for (let game = 0; game < gameCount; game++) {
    const size = base + (game < extra ? 1 : 0);
    chunks.push(items.slice(start, start + size));
    start += size;
  }
  return chunks;
}

/** Story Quiz (13.5.0) — ไม่อยู่ใน PLAYABLE_GAME_IDS (ข้อมาจาก lesson.story ไม่ใช่จากคำ) · เล่นท้ายเกมของบทเมื่อบทมี story */
export const STORY_QUIZ_GAME_ID = "story-quiz";

/** Read the Situation (13.6.0) — แบบเดียวกับ Story Quiz แต่ข้อมาจาก lesson.reading */
export const READ_SITUATION_GAME_ID = "read-the-situation";

/** Listening Comprehension (13.7.0) — แบบเดียวกับ Story Quiz แต่ข้อมาจาก lesson.listening (ฟังเรื่องยาวก่อนตอบ) */
export const LISTENING_GAME_ID = "listening-comprehension";

/** Opinion Speaking (13.7.0b) — ข้อมาจาก lesson.opinion (ตอบอิสระ พูดหรือพิมพ์) */
export const OPINION_GAME_ID = "opinion-speaking";

/** Short Writing (13.7.0c) — ข้อ = คำที่ต้องใช้ใน lesson.writing.words */
export const WRITING_GAME_ID = "short-writing";

/** itemId ที่ Story Quiz / Read the Situation / Listening Comprehension / Opinion Speaking ต้องตอบครบพอดี = คำของคำถามตามลำดับ (schema บังคับไม่ซ้ำ + อยู่ใน vocab ของบท) — server ใช้ตรวจ (13.5.0b) */
export function textQuizItemIds(text: { questions: readonly { word: string }[] }): string[] {
  return text.questions.map((question) => question.word);
}

/** จำนวนเกมที่เล่นต่อบท (ผู้ใช้เลือก 2026-12-08 — เดิม 3 เกมต่อบท): บทปกติ 1 เกม · บททบทวน 2 เกม (คำเยอะ — 40 คำ = 20/20) */
export const GAMES_PER_LESSON = { lesson: 1, review: 2 } as const;

/**
 * แผนเกมของบท: เลือกเกมจาก lesson.games (เฉพาะที่เล่นได้จริง — PLAYABLE_GAME_IDS) แบบสลับตามเลขบท + ช่วงคำของแต่ละเกม
 * บทที่ n เริ่มที่เกมลำดับ (n − 1) mod จำนวนเกม (บท 1 → เกมแรก · บท 2 → เกมที่สอง · … วนกลับ) · บททบทวนเอา 2 เกมติดกัน
 * คำของบทแบ่งให้เกมที่เลือก (splitWordsForGames — ทุกคำ 1 ครั้ง · ช่วงว่างข้าม)
 * ใช้ทั้งหน้าบท (สร้างเกม) และ server (ตรวจว่าคำตอบที่ส่งมา = ชุดคำของเกมนั้นครบพอดี — แชททดสอบ 7.2.4.2) → ต้องได้ผลเดียวกันเสมอ
 */
export function planGameWords<T>(
  games: readonly string[],
  words: readonly T[],
  lesson: { number: number; isReview: boolean },
): { gameId: PlayableGameId; words: T[] }[] {
  const playable = games.filter(isPlayableGame);
  if (playable.length === 0) return [];
  const count = Math.min(lesson.isReview ? GAMES_PER_LESSON.review : GAMES_PER_LESSON.lesson, playable.length);
  const start = (Math.max(1, lesson.number) - 1) % playable.length;
  const selected = Array.from({ length: count }, (_, i) => playable[(start + i) % playable.length]);
  return splitWordsForGames(words, selected.length).flatMap((chunk, i) => (chunk.length > 0 ? [{ gameId: selected[i], words: chunk }] : []));
}

/** ภาพ/เสียงของคำที่เกมต้องใช้ (VocabCardData มี field ตรงนี้ — server ใช้การ์ดชุดเดียวกับหน้าบท) */
export type GameWordMedia = {
  image?: unknown;
  audio: { word?: string; sentence?: string; phrase?: string };
  /** ประโยคสั้นของการ์ด Stage 3 — เกมประโยคเล่นเสียงนี้แทนประโยคตัวอย่าง (13.3.1g) */
  practiceSentence?: { audio?: string };
  /** ประโยคตัวละครของ Mini Role-play (13.3.6a) */
  rolePlay?: unknown;
  /** ตัวอักษรที่ Phonics Sound ถาม (13.4.0) */
  phonicsFocus?: string;
};

/** ไฟล์เสียงที่เกมต้องใช้จริง: เกมประโยคใช้ประโยคสั้นของการ์ด (ถ้ามี) — ตรงกับ sentencePrompt() · example = ประโยคตัวอย่างเสมอ (Dictation) */
export function neededAudio(word: GameWordMedia, kind: NonNullable<GameDefinition["needsAudio"]>): string | undefined {
  if (kind === "example") return word.audio.sentence;
  return kind === "sentence" && word.practiceSentence ? word.practiceSentence.audio : word.audio[kind];
}

/**
 * คำที่เกมนี้เล่นได้จริง (13.2.4b): เกมรูป (needsImages) ต้องมีภาพ · เกมที่ฟังก่อนตอบ (needsAudio) ต้องมีไฟล์เสียงนั้น
 * หน้าบทใช้ตัดข้อ/ข้ามเกม และ server ใช้หาชุดคำที่ต้องได้คำตอบครบ → ภาพ/เสียงขาดบางคำไม่ทำให้บันทึกผลไม่ได้อีก
 * (เดิม server คาดทุกคำของช่วง แต่เกมกรองคำไม่มีภาพทิ้ง → 400 · แชททดสอบ 13.2.2a / 13.2.4b)
 */
export function playableGameWords<T extends GameWordMedia>(gameId: string, words: readonly T[]): T[] {
  const game = findGame(gameId);
  const audio = game?.needsAudio;
  return words.filter(
    (word) =>
      (!game?.needsImages || Boolean(word.image)) &&
      (!audio || Boolean(neededAudio(word, audio))) &&
      // Mini Role-play: ต้องมีประโยคตัวละคร (การ์ดที่ยังไม่ได้เขียน = ข้าม · 13.3.6a)
      (!game?.needsRolePlay || Boolean(word.rolePlay)) &&
      // Phonics Sound: ต้องมี phonicsFocus (13.4.0)
      (!game?.needsPhonics || Boolean(word.phonicsFocus)),
  );
}
