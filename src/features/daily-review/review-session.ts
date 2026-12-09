import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { ReviewCandidate } from "./answers.schema";

/**
 * ชุดทบทวนประจำวัน (spec "ทบทวนประจำวัน" · 10.2): เกมสั้นสลับชนิดตามชนิดรายการ + stage ของคำ
 * WORD → ฟังแล้วเลือกรูป (Stage 1–3) / อ่านคำแล้วเลือกรูป (Stage 4+) · ไม่มีภาพ = เติมคำในช่องว่าง (Stage 5+)
 * PRONUNCIATION → พูดคำ (say-it — ต้องมีภาพ · ไม่ใช้คำ passive) · SENTENCE → ฟังประโยคเลือกรูป (Stage ≤ 4) / เติมคำในช่องว่าง (Stage 5+)
 * DIALOGUE_LINE ยังไม่มีบทสนทนาในเนื้อหา → ข้าม (เพิ่มเมื่อมีเนื้อหา) · stage ของคำมาจากบทแรกที่มีคำนั้น (ข้อเสนอแชททดสอบ 10.1.2: stage ใน DB อาจว่าง)
 */

export type ReviewWord = VocabCardData & { stage: number; passive: boolean };
export type ReviewPlanEntry = { gameId: string; itemType: ReviewCandidate["itemType"]; words: VocabCardData[] };

function gameFor(itemType: ReviewCandidate["itemType"], word: ReviewWord): string | null {
  if (itemType === "PRONUNCIATION") return word.image && !word.passive ? "say-it" : null;
  if (itemType === "SENTENCE") return word.stage <= 4 ? (word.image ? "listen-and-pick-scene" : null) : "fill-in-the-blank";
  if (itemType === "WORD") {
    if (word.image) return word.stage <= 3 ? "listen-and-pick-picture" : "read-and-pick-picture";
    return word.stage >= 5 ? "fill-in-the-blank" : null;
  }
  return null;
}

/** รายการทบทวน → แผนเกม (กลุ่มละเกม เรียง WORD → PRONUNCIATION → SENTENCE) · รายการที่เล่นไม่ได้ถูกข้าม */
export function planReviewSession(candidates: readonly ReviewCandidate[], words: ReadonlyMap<string, ReviewWord>): ReviewPlanEntry[] {
  const groups = new Map<string, ReviewPlanEntry>();
  for (const candidate of candidates) {
    const word = words.get(candidate.itemId);
    if (!word) continue;
    const gameId = gameFor(candidate.itemType, word);
    if (!gameId) continue;
    const key = `${candidate.itemType}:${gameId}`;
    const entry = groups.get(key) ?? { gameId, itemType: candidate.itemType, words: [] };
    if (!entry.words.some((item) => item.id === word.id)) entry.words.push(word);
    groups.set(key, entry);
  }
  const order: ReviewCandidate["itemType"][] = ["WORD", "PRONUNCIATION", "SENTENCE"];
  return [...groups.values()].sort((a, b) => order.indexOf(a.itemType) - order.indexOf(b.itemType));
}
