"use client";

import { PlayIcon, TimerIcon, TrophyIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { loadSpeedTapBest, saveSpeedTapResult } from "@/features/progress/save-game-results";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { completedLessonsOf, MINI_GAME_MIN_WORDS, type MiniGameLesson, SPEED_TAP_SECONDS, SPEED_TAP_WRONG_PENALTY_SECONDS, speedTapWords } from "../mini-games";
import type { GameAnswer } from "../shared/game-scoring";
import { SpeedTap } from "./speed-tap";
import { SpeedTapResult, type SpeedTapSaveState } from "./speed-tap-result";

/**
 * /games/play?game=speed-tap (7.6.3.1): โหลดบทที่จบ → คำที่มีภาพของทุกบทที่จบ (< 4 คำ = เล่นไม่ได้) → หน้าเริ่ม (กติกา + ปุ่มเริ่ม
 * — เล่นเสียงได้หลังผู้ใช้กด) → เกม 60 วิ → หน้าผล
 * 7.6.3.2: จบรอบ → บันทึกในบัญชี (XP วันละครั้ง + สถิติดีสุด) · ยังไม่ login = ไม่บันทึก ไม่มีสถิติ (ผู้ใช้เลือก) · หน้าเริ่มแสดงสถิติดีสุด
 * ผลบันทึกของรอบก่อนที่กลับมาช้า (กดเล่นอีกครั้ง/ออกจากหน้า) ไม่ทับรอบใหม่ (roundRef)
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
  // สถิติดีสุดในบัญชี · undefined = ยังไม่ login / โหลดไม่ได้ · null = ยังไม่เคยเล่น
  const [best, setBest] = useState<number | null | undefined>(undefined);
  const [save, setSave] = useState<SpeedTapSaveState>({ kind: "guest" });
  const roundRef = useRef(0);

  useEffect(() => {
    let active = true;
    void Promise.all([loadCompletedLessons(), loadSpeedTapBest()]).then(([completed, accountBest]) => {
      if (!active) return;
      const words = speedTapWords(completedLessonsOf(lessons, completed), new Map(cards.map((card) => [card.id, card])));
      setBest(accountBest);
      setPool(words.length >= MINI_GAME_MIN_WORDS ? words : null);
    });
    return () => {
      active = false;
      roundRef.current += 1;
      setPool(undefined);
      setSave({ kind: "guest" });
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
          const token = roundRef.current;
          setAnswers(result);
          setSave(best === undefined ? { kind: "guest" } : { kind: "saving" });
          setPhase("result");
          if (best === undefined) return;
          void saveSpeedTapResult(result).then((saved) => {
            if (token !== roundRef.current) return;
            if (!saved.account) return setSave({ kind: "guest" });
            setSave({ kind: "saved", xpAwarded: saved.xpAwarded, best: saved.best, newBest: saved.newBest });
            setBest(saved.best);
          });
        }}
      />
    );
  }

  if (phase === "result") {
    return (
      <SpeedTapResult
        headingRef={headingRef}
        answers={answers}
        save={save}
        onPlayAgain={() => {
          stopAllAudio();
          roundRef.current += 1;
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
      {best === undefined ? (
        <p className="text-sm text-muted-foreground">{t("signInForBest")}</p>
      ) : (
        best !== null && (
          <p className="flex items-center gap-2 rounded-full bg-warning-soft px-4 py-2 text-base font-semibold">
            <TrophyIcon className="size-5 shrink-0 text-warning-text" aria-hidden />
            {t("bestSoFar", { best })}
          </p>
        )
      )}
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
