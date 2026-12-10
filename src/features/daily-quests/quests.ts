/**
 * ภารกิจประจำวัน (spec "ภารกิจประจำวัน" · 10.3) — ใช้ทั้ง server (สร้าง/นับ) และ browser (แสดง)
 * วันละ 3 อัน ชนิดไม่ซ้ำ · สุ่มจากชนิดที่ทำได้จริงตอนนี้ (บทที่เรียน/กำลังเรียน · ไม่ดึงของที่ยังล็อก) · XP 20 ต่ออัน + โบนัส 30 เมื่อครบ 3 (ผู้ใช้เลือก 2026-12-09)
 * ชนิดที่ยังไม่มีเนื้อหา (FINISH_DIALOGUE, PLACE_CONVERSATION) ไม่ถูกสุ่มจนกว่าจะมีบทสนทนา (เฟส 13)
 */

export const QUESTS_PER_DAY = 3;
export const QUEST_XP = 20;
export const QUEST_BONUS_XP = 30;

export type QuestType = "LEARN_NEW_WORDS" | "GAME_SCORE" | "FINISH_DIALOGUE" | "PRONOUNCE_WORDS" | "REVIEW_MISTAKES" | "PLACE_CONVERSATION";

/** ภารกิจที่เลือกได้วันนี้: ชนิด + เป้า + จุดที่ deep link ไป (targetRef = key บท "<stage>/<slug>" หรือ "review") */
export type QuestCandidate = { type: QuestType; goal: number; targetRef: string };

export type QuestView = QuestCandidate & {
  slot: number;
  progress: number;
  completed: boolean;
  href: string;
  /** ภารกิจที่ชี้ไปบท: เลข + ชื่อบท (แสดงต่อท้าย) */
  lesson?: { number: number; title: string };
};

/** เกณฑ์ภารกิจเกม: เล่นเกมของบทให้ได้ ≥ 80% */
export const GAME_SCORE_PERCENT = 80;
export const LEARN_WORDS_GOAL = 10;
export const PRONOUNCE_GOAL = 5;

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j] as T, result[i] as T];
  }
  return result;
}

/** สุ่มสูงสุด 3 อัน ชนิดไม่ซ้ำ (ผู้เรียกส่งมาชนิดละ 1 อันอยู่แล้ว) */
export function chooseQuests(candidates: readonly QuestCandidate[], random: () => number = Math.random): QuestCandidate[] {
  const unique = [...new Map(candidates.map((candidate) => [candidate.type, candidate])).values()];
  return shuffle(unique, random).slice(0, QUESTS_PER_DAY);
}
