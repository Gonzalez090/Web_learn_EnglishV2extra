"use client";

import { PlayIcon, SquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { ListenAndPickPicture } from "@/features/games/listen-and-pick-picture/listen-and-pick-picture";
import { GameResult } from "@/features/games/shared/game-result";
import { type GameAnswer, summarizeAnswers } from "@/features/games/shared/game-scoring";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

/**
 * ลองเกมจริง (7.2) ด้วยคำของ Stage 1 — เลือกบท → เริ่ม → เล่นครบทุกคำของบท → หน้าผล (ไม่บันทึกผล)
 * ตัวหลอก = คำของบทที่เลือกและบทก่อนหน้า · เกมสุ่มข้อตอน mount จึง mount หลังกด "เริ่มเกม" เท่านั้น
 */

export type PreviewLesson = { slug: string; title: string; vocab: string[] };

export function RealGamePreview({ lessons, cards, textMode }: { lessons: PreviewLesson[]; cards: VocabCardData[]; textMode: VocabTextMode }) {
  const t = useTranslations("devUiPreview");
  const [lessonSlug, setLessonSlug] = useState(lessons[0]?.slug ?? "");
  const [run, setRun] = useState(0);
  const [view, setView] = useState<"idle" | "playing" | "result">("idle");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);

  const byId = new Map(cards.map((card) => [card.id, card]));
  const lessonIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.slug === lessonSlug),
  );
  const toCards = (ids: readonly string[]) => ids.flatMap((id) => byId.get(id) ?? []);
  const words = toCards(lessons[lessonIndex]?.vocab ?? []);
  const pool = toCards([...new Set(lessons.slice(0, lessonIndex + 1).flatMap((lesson) => lesson.vocab))]);

  function start() {
    setAnswers([]);
    setRun((value) => value + 1);
    setView("playing");
  }

  if (view === "result") {
    const summary = summarizeAnswers(answers);
    return (
      <div className="flex flex-col gap-3">
        <GameResult
          summary={summary}
          wrongCards={toCards(summary.wrongItemIds)}
          textMode={textMode}
          nextLessonHref={null}
          onPlayAgain={start}
          saveStatus={null}
        />
        <Button variant="outline" size="lg" onClick={() => setView("idle")}>
          {t("gameBack")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-base">
          {t("realGameLesson")}
          <select
            value={lessonSlug}
            onChange={(event) => {
              setLessonSlug(event.target.value);
              setView("idle");
            }}
            className="min-h-11 rounded-xl border border-input bg-card px-3 text-base"
          >
            {lessons.map((lesson) => (
              <option key={lesson.slug} value={lesson.slug}>
                {lesson.title}
              </option>
            ))}
          </select>
        </label>
        {view === "playing" ? (
          <Button size="lg" variant="outline" onClick={() => setView("idle")}>
            <SquareIcon aria-hidden />
            {t("realGameStop")}
          </Button>
        ) : (
          <Button size="lg" onClick={start}>
            <PlayIcon aria-hidden />
            {t("realGameStart")}
          </Button>
        )}
      </div>

      {view === "playing" && (
        <ListenAndPickPicture
          key={`${lessonSlug}-${run}`}
          words={words}
          pool={pool}
          onFinish={(result) => {
            setAnswers(result);
            setView("result");
          }}
        />
      )}
    </div>
  );
}
