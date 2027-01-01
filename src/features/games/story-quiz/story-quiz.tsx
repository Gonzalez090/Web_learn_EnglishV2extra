"use client";

import { BookOpenTextIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import type { LessonStory } from "@/features/curriculum/lesson.schema";

import { type GameAnswer, STORY_QUIZ_GAME_ID } from "../shared/game-scoring";
import { SentenceList } from "../shared/sentence-list";
import { TextQuiz } from "../shared/text-quiz";

/**
 * เกม "อ่านเรื่องแล้วตอบ" (Stage 5 · spec "Story Quiz" · 13.5.0) — ไม่จับเวลา · คำถามและตัวช่วยอยู่ใน shared/text-quiz.tsx
 * เรื่องสั้นของบท (lesson.story 4–6 ประโยค) แสดงตลอดเกม · ฟังทีละประโยคได้ (ไฟล์เดียวต่อประโยค) · คำแปล/คำอ่านไทยซ่อนไว้ กดดูได้
 */
export function StoryQuiz({
  story,
  game,
  exitHref,
  onFinish,
}: {
  story: LessonStory;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const storyTitleId = useId();

  return (
    <TextQuiz
      gameId={STORY_QUIZ_GAME_ID}
      icon={<BookOpenTextIcon aria-hidden />}
      questions={story.questions}
      hint={t("storyHint")}
      lineText={(index) => story.sentences[index]?.en ?? ""}
      game={game}
      exitHref={exitHref}
      onFinish={onFinish}
    >
      {({ evidence, showTranslation, translationButton }) => (
        <section aria-labelledby={storyTitleId} className="surface flex flex-col gap-3 px-4 py-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{t("storyLabel")}</p>
              <h3 id={storyTitleId} lang="en" className="font-heading text-xl font-bold">
                {story.title.en}
              </h3>
              {showTranslation && <p className="text-base text-muted-foreground">{story.title.th}</p>}
            </div>
            {translationButton}
          </div>
          <SentenceList sentences={story.sentences} evidence={evidence} showTranslation={showTranslation} />
        </section>
      )}
    </TextQuiz>
  );
}
