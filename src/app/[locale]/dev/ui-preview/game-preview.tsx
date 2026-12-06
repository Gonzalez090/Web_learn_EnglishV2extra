"use client";

import { ArrowRightIcon, EarIcon, FlagIcon, ImageIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { GameResult } from "@/features/games/shared/game-result";
import { type GameAnswer, summarizeAnswers } from "@/features/games/shared/game-scoring";
import { type GameFeedback, GameShell } from "@/features/games/shared/game-shell";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

/**
 * ลอง GameShell + GameResult (7.1.2) — กระดานจำลอง ไม่ใช่เกมจริง (เกมจริงทำใน 7.2)
 * ข้อที่ n: คำตอบ = การ์ดที่ n (วนตามจำนวนการ์ด) · ผิดก่อนแล้วถูก = retried · หมดเวลา = missed
 */

const TIMED_SECONDS = 8;
const MOCK_ROUNDS = 5;

export function GamePreview({ cards, textMode }: { cards: VocabCardData[]; textMode: VocabTextMode }) {
  const t = useTranslations("devUiPreview");
  const tGame = useTranslations("game");
  const [view, setView] = useState<"board" | "result">("board");
  const [round, setRound] = useState(0);
  const [timed, setTimed] = useState(false);
  const [feedback, setFeedback] = useState<GameFeedback>(null);
  const [wrongThisRound, setWrongThisRound] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [forceAllCorrect, setForceAllCorrect] = useState(false);

  if (cards.length === 0) return null;
  const target = cards[round % cards.length];
  const done = feedback === "correct" || feedback === "timeout";

  function record(outcome: GameAnswer["outcome"]) {
    setAnswers((list) => [...list, { itemId: target.id, outcome }]);
  }

  function pick(card: VocabCardData) {
    if (done) return;
    if (card.id === target.id) {
      setFeedback("correct");
      record(wrongThisRound ? "retried" : "correct");
    } else {
      setFeedback("wrong");
      setWrongThisRound(true);
    }
  }

  function nextRound() {
    stopAllAudio();
    setRound((value) => value + 1);
    setFeedback(null);
    setWrongThisRound(false);
  }

  function reset() {
    stopAllAudio();
    setView("board");
    setRound(0);
    setFeedback(null);
    setWrongThisRound(false);
    setAnswers([]);
    setForceAllCorrect(false);
  }

  if (view === "result") {
    const shown = forceAllCorrect ? cards.map((card): GameAnswer => ({ itemId: card.id, outcome: "correct" })) : answers;
    const summary = summarizeAnswers(shown);
    const wrongCards = summary.wrongItemIds.flatMap((id) => cards.find((card) => card.id === id) ?? []);
    return (
      <div className="flex flex-col gap-3">
        <GameResult summary={summary} wrongCards={wrongCards} textMode={textMode} nextLessonHref={null} onPlayAgain={reset} saveStatus="device" />
        <Button variant="outline" size="lg" onClick={reset}>
          {t("gameBack")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <label className="flex min-h-11 items-center gap-2 text-base">
        <input type="checkbox" className="size-5" checked={timed} onChange={(event) => setTimed(event.target.checked)} />
        {t("gameTimed")}
      </label>
      <GameShell
        exitHref="/"
        title={tGame("names.listen-and-pick-picture")}
        instruction={t("gameInstruction")}
        instructionIcon={<EarIcon aria-hidden />}
        round={{ current: (round % MOCK_ROUNDS) + 1, total: MOCK_ROUNDS }}
        game={{ current: 1, total: 3 }}
        timer={
          timed
            ? {
                totalSeconds: TIMED_SECONDS,
                running: !done,
                resetKey: round,
                onTimeout: () => {
                  setFeedback("timeout");
                  record("missed");
                },
              }
            : undefined
        }
        feedback={feedback}
        footer={
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="h-auto min-h-12 flex-1 whitespace-normal" disabled={!done} onClick={nextRound}>
              {t("gameNextRound")}
              <ArrowRightIcon aria-hidden />
            </Button>
            <Button size="lg" variant="outline" className="h-auto min-h-12 flex-1 whitespace-normal" onClick={() => setView("result")}>
              <FlagIcon aria-hidden />
              {t("gameFinish")}
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="h-auto min-h-12 flex-1 whitespace-normal"
              onClick={() => {
                setForceAllCorrect(true);
                setView("result");
              }}
            >
              {t("gameResultAll")}
            </Button>
          </div>
        }
      >
        <div className="flex justify-center gap-4">
          <AudioButton path={target.audio.word} speed="normal" label={target.thaiMeaning} />
          <AudioButton path={target.audio.wordSlow} speed="slow" label={target.thaiMeaning} />
        </div>
        <ul className="grid grid-cols-3 gap-3">
          {cards.map((card) => {
            const src = card.image ? mediaUrl(card.image.path) : null;
            return (
              <li key={card.id}>
                <button
                  type="button"
                  aria-label={card.thaiMeaning}
                  onClick={() => pick(card)}
                  className={cn(
                    "block min-h-12 w-full overflow-hidden rounded-2xl border-2 bg-background outline-none",
                    "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    done && card.id === target.id ? "border-success" : "border-border hover:border-primary",
                  )}
                >
                  {src && card.image ? (
                    <Image src={src} alt="" width={card.image.width} height={card.image.height} unoptimized className="aspect-square w-full object-cover" />
                  ) : (
                    <span className="flex aspect-square w-full items-center justify-center text-muted-foreground">
                      <ImageIcon className="size-10" aria-hidden />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </GameShell>
    </div>
  );
}
