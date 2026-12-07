"use client";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { SoundMemory } from "../sound-memory/sound-memory";

/**
 * เกม "จับคู่คำกับรูป" (Stage 4 · spec "Memory Cards (คำ–รูป)"): การ์ดคำภาษาอังกฤษคว่ำ (แตะ = เปิดอ่าน) + การ์ดรูปคว่ำ → จับคู่ให้ครบ
 * ไม่มีเสียง (ฝึกอ่าน) · กติกา/คะแนนเดียวกับ "จับคู่เสียงกับรูป" — ตัวเกมอยู่ใน sound-memory/sound-memory.tsx (face "word")
 */
export function MemoryCards(props: {
  words: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <SoundMemory face="word" {...props} />;
}
