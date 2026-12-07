"use client";

import { BookOpenTextIcon } from "lucide-react";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { PictureChoiceGame } from "../shared/picture-choice-game";

/**
 * เกม "อ่านคำแล้วเลือกรูป" (Stage 4 · spec "Read & Pick Picture"): อ่านคำภาษาอังกฤษบนจอ (ไม่มีเสียง) → แตะรูปที่ตรงจาก 4 รูป
 * ไม่จับเวลา (registry) · ถูก → ไปข้อถัดไปเอง · ผิด → เลือกใหม่ได้ · ตัวเกมอยู่ใน shared/picture-choice-game.tsx (prompt "text")
 */
export function ReadAndPickPicture(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <PictureChoiceGame gameId="read-and-pick-picture" layout="four" prompt="text" instructionIcon={<BookOpenTextIcon aria-hidden />} {...props} />;
}
