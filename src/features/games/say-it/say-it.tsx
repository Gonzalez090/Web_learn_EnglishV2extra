"use client";

import { MicIcon } from "lucide-react";

import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { SpeakPictureGame } from "../shared/speak-picture-game";

/**
 * เกม "say-it" (Stage 2 · spec "เกม"): ดูรูปแล้วพูดคำเดียว — ตัวเกมอยู่ใน shared/speak-picture-game.tsx
 * mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (สุ่มลำดับตอน mount)
 */
export function SayIt(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <SpeakPictureGame gameId="say-it" instructionIcon={<MicIcon aria-hidden />} {...props} />;
}
