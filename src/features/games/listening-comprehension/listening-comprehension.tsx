"use client";

import { HeadphonesIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { AudioButton } from "@/features/audio/audio-button";
import type { LessonListening } from "@/features/curriculum/lesson.schema";

import { type GameAnswer, LISTENING_GAME_ID } from "../shared/game-scoring";
import { TextQuiz } from "../shared/text-quiz";
import { PassagePlayer } from "./passage-player";

/**
 * เกม "ฟังเรื่องแล้วตอบ" (Stage 7–8 · spec "Listening Comprehension" · 13.7.0) — ฟังเรื่องยาวของบท (lesson.listening 8–12 ประโยค) แล้วตอบ 4–5 ข้อ
 * ไม่จับเวลา · ตอบไปฟังไปได้ (ไปข้อถัดไปเสียงไม่หยุด) · บทพูดซ่อนไว้จนฟังจบ 1 รอบ · ผิด → เห็นและฟังประโยคที่มีคำตอบได้
 */
export function ListeningComprehension({
  listening,
  game,
  exitHref,
  onFinish,
}: {
  listening: LessonListening;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  return (
    <TextQuiz
      gameId={LISTENING_GAME_ID}
      icon={<HeadphonesIcon aria-hidden />}
      questions={listening.questions}
      hint={t("listeningHint")}
      lineText={(index) => listening.sentences[index]?.en ?? ""}
      hintAction={(index) => (
        <AudioButton path={listening.sentences[index]?.audio} speed="normal" label={t("storySentence", { n: index + 1 })} className="shrink-0" />
      )}
      keepAudio
      game={game}
      exitHref={exitHref}
      onFinish={onFinish}
    >
      {(view) => <PassagePlayer listening={listening} {...view} />}
    </TextQuiz>
  );
}
