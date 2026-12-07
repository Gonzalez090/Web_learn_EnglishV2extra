"use client";

import { EarIcon } from "lucide-react";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { PictureChoiceGame } from "../shared/picture-choice-game";

/**
 * เกม "ฟังแล้วเลือกรูป" (Stage 1): ฟังคำ → แตะรูปที่ถูกจาก 4 รูป (2×2) · 20 วิต่อข้อ (registry) — ตัวเกมอยู่ใน shared/picture-choice-game.tsx
 * mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (สุ่มข้อตอน mount)
 */
export function ListenAndPickPicture(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <PictureChoiceGame gameId="listen-and-pick-picture" layout="four" instructionIcon={<EarIcon aria-hidden />} {...props} />;
}
