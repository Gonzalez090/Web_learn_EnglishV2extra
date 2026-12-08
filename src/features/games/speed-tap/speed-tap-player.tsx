"use client";

import { PlayIcon, TimerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { completedLessonsOf, MINI_GAME_MIN_WORDS, type MiniGameLesson, SPEED_TAP_SECONDS, SPEED_TAP_WRONG_PENALTY_SECONDS, speedTapWords } from "../mini-games";
import type { GameAnswer } from "../shared/game-scoring";
import { SpeedTap } from "./speed-tap";
import { SpeedTapResult } from "./speed-tap-result";

/**
 * /games/play?game=speed-tap (7.6.3.1): โหลดบทที่จบ → คำที่มีภาพของทุกบทที่จบ (< 4 คำ = เล่นไม่ได้) → หน้าเริ่ม (กติกา + ปุ่มเริ่ม
 * — เล่นเสียงได้หลังผู้ใช้กด) → เกม 60 วิ → หน้าผล · ยังไม่บันทึกผล (7.6.3.2)
 * cacheComponents (Activity) เก็บ state ไว้ตอนออกจากหน้า → cleanup ล้างกลับเป็นหน้าเริ่ม (บั๊กเดียวกับ 7.6.1)
 */

type Phase = "intro" | "playing" | "result";

export function SpeedTapPlayer({ lessons, cards }: { lessons: readonly MiniGameLesson[]; cards: readonly VocabCardData[] }) {
  const t = useTranslations("miniGames.speed");
  const tPlayer = useTranslations("miniGames.player");
  const headingRef = useRef<HTMLHeadingElement>(null);
  // undefined = กำลังโหลด · null = เล่นไม่ได้
  const [pool, setPool] = useState<VocabCardData[] | null | undefined>(undefined);
  const [phase, setPhase] = useState<Phase>("intro");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [run, setRun] = useState(0);

  useEffect(() => {
    let active = true;
    void loadCompletedLessons().then((completed) => {
      if (!active) return;
      const words = speedTapWords(completedLessonsOf(lessons, completed), new Map(cards.map((card) => [card.id, card])));
      setPool(words.length >= MINI_GAME_MIN_WORDS ? words : null);
    });
    return () => {
      active = false;
      setPool(undefined);
      setPhase("intro");
      setAnswers([]);
      setRun((value) => value + 1);
    };
  }, [lessons, cards]);

  useEffect(() => {
    if (phase !== "playing") headingRef.current?.focus();
  }, [phase, pool]);

  if (pool === undefined) {
    return (
      <div role="status" aria-busy="true" className="surface min-h-64">
        <span className="sr-only">{tPlayer("loading")}</span>
      </div>
    );
  }

  if (pool === null) {
    return (
      <section className="surface flex flex-col items-start gap-3 p-6">
        <h1 ref={headingRef} tabIndex={-1} className="rounded-md font-heading text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {tPlayer("unavailableTitle")}
        </h1>
        <p className="text-base text-muted-foreground">{t("unavailableBody")}</p>
        <Link href="/games" className={cn(buttonVariants({ size: "lg" }))}>
          {tPlayer("back")}
        </Link>
      </section>
    );
  }

  if (phase === "playing") {
    return (
      <SpeedTap
        key={run}
        pool={pool}
        exitHref="/games"
        onFinish={(result) => {
          setAnswers(result);
          setPhase("result");
        }}
      />
    );
  }

  if (phase === "result") {
    return (
      <SpeedTapResult
        headingRef={headingRef}
        answers={answers}
        onPlayAgain={() => {
          stopAllAudio();
          setAnswers([]);
          setRun((value) => value + 1);
          setPhase("playing");
        }}
      />
    );
  }

  return (
    <section className="surface flex flex-col items-center gap-4 p-6 text-center">
      <span aria-hidden className="flex size-16 items-center justify-center rounded-3xl bg-primary-soft text-primary [&_svg]:size-8">
        <TimerIcon />
      </span>
      <h1 ref={headingRef} tabIndex={-1} className="rounded-md font-heading text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {t("gameTitle")}
      </h1>
      <ul className="flex max-w-md flex-col gap-1 text-base text-muted-foreground">
        <li>{t("introRule", { seconds: SPEED_TAP_SECONDS })}</li>
        <li>{t("introPenalty", { seconds: SPEED_TAP_WRONG_PENALTY_SECONDS })}</li>
      </ul>
      <div className="flex w-full max-w-md flex-col gap-3">
        <Button
          size="lg"
          className="w-full"
          onClick={() => {
            setRun((value) => value + 1);
            setPhase("playing");
          }}
        >
          <PlayIcon aria-hidden />
          {t("start")}
        </Button>
        <Link href="/games" className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "w-full" }))}>
          {tPlayer("back")}
        </Link>
      </div>
    </section>
  );
}
