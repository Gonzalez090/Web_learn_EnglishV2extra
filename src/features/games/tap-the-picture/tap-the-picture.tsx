"use client";

import { HandIcon } from "lucide-react";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { PictureChoiceGame } from "../shared/picture-choice-game";

/**
 * เกม "แตะรูปให้ทัน" (Stage 1 · spec "ฟังแล้วแตะรูปให้ทันเวลาแบบไม่กดดัน"): ฟังคำ → แตะรูปที่ถูกจาก 6 รูป (3×2 เด้งขึ้นทีละรูป)
 * 12 วิต่อข้อ (registry — เผื่อมากสำหรับ Stage 1–2 · หมดเวลาไม่หักคะแนน แค่ไม่ได้ XP ข้อนั้น) · ตัวเกมอยู่ใน shared/picture-choice-game.tsx
 * mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (สุ่มข้อตอน mount)
 */
export function TapThePicture(props: {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  return <PictureChoiceGame gameId="tap-the-picture" layout="six" instructionIcon={<HandIcon aria-hidden />} {...props} />;
}
