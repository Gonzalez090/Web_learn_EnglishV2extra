"use client";

import { ArrowRightIcon, Gamepad2Icon, HouseIcon, RotateCcwIcon, TrophyIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { LessonConfetti } from "./lesson-confetti";
import type { SpeakSummary } from "./lesson-steps";

/**
 * หน้าจบบท (หลักการใช้งาน ข้อ 6): ปุ่มเด่น "เล่นเกม" + ทางข้าม (บทถัดไป / เรียนซ้ำ / หน้าหลัก)
 * เกมจริงต่อใน 7.1 — ตอนนี้ปุ่ม "เล่นเกม" กดไม่ได้ + ป้าย "เร็วๆ นี้" (aria-disabled ให้ยัง focus/อ่านได้) และ "บทถัดไป" เป็นปุ่มเด่นแทน
 * มีส่วนพูด → สรุปพูดผ่าน x จาก y + คำที่ไปทบทวนพรุ่งนี้ + ตอบแบบกดเลือก (ไมค์ใช้ไม่ได้) · confetti ตอนเปิดหน้านี้
 */

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function LessonFinish({
  headingRef,
  wordCount,
  elapsedSeconds,
  speak,
  saveStatus,
  nextLessonHref,
  onRestart,
}: {
  headingRef: React.Ref<HTMLHeadingElement>;
  wordCount: number;
  elapsedSeconds: number;
  /** null = บทนี้ไม่มีส่วนพูด */
  speak: SpeakSummary | null;
  saveStatus: "saving" | "account" | "device" | null;
  nextLessonHref: string | null;
  onRestart: () => void;
}) {
  const t = useTranslations("lesson.finished");

  return (
    <section className="flex flex-col items-center gap-5 rounded-3xl border bg-card p-6 text-center text-card-foreground shadow-sm">
      <LessonConfetti />
      <span className="flex size-20 items-center justify-center rounded-full bg-success/15 text-success">
        <TrophyIcon className="size-10" aria-hidden />
      </span>
      <h1 ref={headingRef} tabIndex={-1} className="font-heading text-3xl font-bold rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        {t("title")}
      </h1>
      <p className="text-lg">{t("summary", { count: wordCount, time: formatDuration(elapsedSeconds) })}</p>
      {speak && (
        <ul className="flex flex-col gap-1 text-base">
          {speak.spoken > 0 && <li>{t("speakPassed", { passed: speak.passed, total: speak.spoken })}</li>}
          {speak.review > 0 && <li>{t("speakReview", { count: speak.review })}</li>}
          {speak.choice > 0 && <li className="text-muted-foreground">{t("speakChoice", { count: speak.choice })}</li>}
        </ul>
      )}
      {saveStatus && (
        <p role="status" className="text-base text-muted-foreground">
          {t(`save.${saveStatus}`)}
        </p>
      )}

      {/* ระหว่างที่เกมยังไม่มา (ถึง 7.1): "บทถัดไป" เป็นปุ่มเด่น · 7.1 สลับให้ "เล่นเกม" เป็นปุ่มเด่นตาม spec */}
      {nextLessonHref && (
        <Link href={nextLessonHref} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
          {t("nextLesson")}
          <ArrowRightIcon aria-hidden />
        </Link>
      )}

      <div className="flex w-full flex-col gap-2">
        <Button
          size="lg"
          variant="outline"
          className="w-full cursor-not-allowed text-muted-foreground"
          aria-disabled="true"
          aria-describedby="lesson-games-soon"
          onClick={(event) => event.preventDefault()}
        >
          <Gamepad2Icon aria-hidden />
          {t("playGames")}
          <span className="rounded-full bg-muted px-2 py-0.5 text-sm">{t("gamesSoon")}</span>
        </Button>
        <p id="lesson-games-soon" className="text-sm text-muted-foreground">
          {t("gamesSoonNote")}
        </p>
      </div>

      <div className="flex w-full flex-col gap-3">
        <Button size="lg" variant="ghost" className="w-full" onClick={onRestart}>
          <RotateCcwIcon aria-hidden />
          {t("restart")}
        </Button>
        <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "w-full" }))}>
          <HouseIcon aria-hidden />
          {t("home")}
        </Link>
      </div>
    </section>
  );
}
