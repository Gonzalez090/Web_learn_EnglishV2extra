"use client";

import { SpeechIcon } from "lucide-react";

import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { SpeakPictureGame } from "../shared/speak-picture-game";

/**
 * เกม "พูดประโยค" (Stage 3 · spec "Say the Sentence"): ฟังประโยคของคำ (เล่นเอง + ปุ่มฟัง/ฟังช้า) แล้วกดไมค์พูดตาม
 * Stage 3 ใช้ประโยคสั้นของการ์ด (sentencePrompt · 13.3.1g) · stage อื่นใช้ประโยคตัวอย่าง
 * ตัวเกมอยู่ใน shared/speak-picture-game.tsx (prompt "sentence") · mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น
 */
export function SayTheSentence(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <SpeakPictureGame gameId="say-the-sentence" prompt="sentence" instructionIcon={<SpeechIcon aria-hidden />} {...props} />;
}
