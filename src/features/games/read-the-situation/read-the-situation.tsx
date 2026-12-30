"use client";

import { ScanTextIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import type { LessonReading } from "@/features/curriculum/lesson.schema";

import { type GameAnswer, READ_SITUATION_GAME_ID } from "../shared/game-scoring";
import { TextQuiz } from "../shared/text-quiz";
import { ReadingItem } from "./reading-item";

/**
 * เกม "อ่านสถานการณ์" (Stage 6 · spec "Read the Situation" · 13.6.0) — อ่านป้าย/เมนู/ตั๋ว/แชทของบท (lesson.reading) แล้วตอบ 3 ข้อ
 * อ่านล้วน ไม่มีเสียง · คำแปล/คำอ่านไทยซ่อนไว้ กดดูได้ · คำถามและตัวช่วยอยู่ใน shared/text-quiz.tsx
 */
export function ReadTheSituation({
  reading,
  game,
  exitHref,
  onFinish,
}: {
  reading: LessonReading;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  return (
    <TextQuiz
      gameId={READ_SITUATION_GAME_ID}
      icon={<ScanTextIcon aria-hidden />}
      questions={reading.questions}
      hint={t("readingHint")}
      lineText={(index) => {
        const line = reading.lines[index];
        return [line?.from && `${line.from}:`, line?.en, line?.detail && `— ${line.detail}`].filter(Boolean).join(" ");
      }}
      game={game}
      exitHref={exitHref}
      onFinish={onFinish}
    >
      {(view) => <ReadingItem reading={reading} {...view} />}
    </TextQuiz>
  );
}
