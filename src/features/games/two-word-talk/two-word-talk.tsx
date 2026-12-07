"use client";

import { MessageCircleIcon } from "lucide-react";

import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { SpeakPictureGame } from "../shared/speak-picture-game";

/**
 * เกม "two-word-talk" (Stage 2 · spec "เกม"): ดูรูปแล้วพูดวลีสองคำ (ช่วงสองคำของ Stage 2) — ตัวเกมอยู่ใน shared/speak-picture-game.tsx
 * mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (สุ่มลำดับตอน mount)
 */
export function TwoWordTalk(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <SpeakPictureGame gameId="two-word-talk" instructionIcon={<MessageCircleIcon aria-hidden />} {...props} />;
}
