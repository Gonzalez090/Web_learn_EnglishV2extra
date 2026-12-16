"use client";

import { MessageSquareTextIcon } from "lucide-react";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { PictureChoiceGame } from "../shared/picture-choice-game";

/**
 * เกม "ฟังประโยคแล้วเลือกรูป" (Stage 3 · spec "Listen & Pick Scene"): ฟังประโยคของคำ (เล่นเองตอนเริ่มข้อ + ปุ่มฟัง/ฟังช้า)
 * Stage 3 ใช้ประโยคสั้นของการ์ด (sentencePrompt · 13.3.1g) · stage อื่นใช้ประโยคตัวอย่าง
 * → แตะรูปของคำในประโยคจาก 4 รูป (2×2) · 25 วิต่อข้อ (registry — ประโยคยาวกว่าคำ) · กติกาเดียวกับ "ฟังแล้วเลือกรูป"
 * ยังไม่มีภาพฉากแยก — ใช้ภาพของคำ (ประโยคพูดถึงคำนั้น) · ตัวเกมอยู่ใน shared/picture-choice-game.tsx
 * mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (สุ่มข้อตอน mount)
 */
export function ListenAndPickScene(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return (
    <PictureChoiceGame gameId="listen-and-pick-scene" layout="four" prompt="sentence" instructionIcon={<MessageSquareTextIcon aria-hidden />} {...props} />
  );
}
