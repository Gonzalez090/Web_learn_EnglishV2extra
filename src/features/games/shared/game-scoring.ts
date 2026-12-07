import { isPlayableGame, type PlayableGameId } from "../registry";

/**
 * กติกากลางของเกมในบท (docs/spec.md "หลักการใช้งาน" ข้อ 6) — ฟังก์ชันล้วน ใช้ได้ทั้ง client และ server
 * (server ใช้คำนวณ XP/คะแนนซ้ำเองตอนบันทึก — ห้ามเชื่อค่าจาก client ตรงๆ)
 *
 * ผลต่อข้อ: correct = ถูกครั้งแรก · retried = ผิดแล้วเลือกใหม่จนถูก · missed = หมดเวลา/ข้าม
 * retried และ missed นับเป็น "ข้อที่ผิด" → แสดงในหน้าผล + เข้าทบทวนพรุ่งนี้ (เฟส 10)
 */

export type AnswerOutcome = "correct" | "retried" | "missed";

export type GameAnswer = { itemId: string; outcome: AnswerOutcome };

/** ดาว (spec ให้กำหนดใน 7.1): สัดส่วนข้อที่ถูกครั้งแรก ≥ 90% = 3 ดาว · ≥ 60% = 2 ดาว · เล่นจบ = อย่างน้อย 1 ดาว */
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
  if (total <= 0) return 0;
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

/**
 * แผนเกมของบท: เกมที่เล่นได้จริง (PLAYABLE_GAME_IDS) ตามลำดับใน lesson.games + ช่วงคำของแต่ละเกม (splitWordsForGames · ช่วงว่างข้าม)
 * ใช้ทั้งหน้าบท (สร้างเกม) และ server (ตรวจว่าคำตอบที่ส่งมา = ชุดคำของเกมนั้นครบพอดี — แชททดสอบ 7.2.4.2) → ต้องได้ผลเดียวกันเสมอ
 */
export function planGameWords<T>(games: readonly string[], words: readonly T[]): { gameId: PlayableGameId; words: T[] }[] {
  const playable = games.filter(isPlayableGame);
  if (playable.length === 0) return [];
  return splitWordsForGames(words, playable.length).flatMap((chunk, i) => (chunk.length > 0 ? [{ gameId: playable[i], words: chunk }] : []));
}
