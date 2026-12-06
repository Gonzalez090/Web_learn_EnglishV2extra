"use client";

import {
  ArrowRightIcon,
  CalendarClockIcon,
  ClockIcon,
  CloudCheckIcon,
  Gamepad2Icon,
  HouseIcon,
  LoaderCircleIcon,
  MousePointerClickIcon,
  RotateCcwIcon,
  SmartphoneIcon,
  TrophyIcon,
  WholeWordIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { ResultHero, RingStatTile, StatTile } from "@/components/ui/result-hero";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { LessonConfetti } from "./lesson-confetti";
import type { SpeakSummary } from "./lesson-steps";

/**
 * หน้าจบบท (หลักการใช้งาน ข้อ 6 · แนวหน้าตา 6.8.7): ResultHero (ถ้วย + หัวข้อ + ชื่อบท) + กล่องสถิติลอยทับขอบล่าง
 * (คำที่ฟัง / เวลา / พูดผ่าน %) + หมายเหตุ (ทบทวนพรุ่งนี้ / ตอบแบบกดเลือก / สถานะบันทึก) + ปุ่ม
 * โหมดเต็มจอ: ปุ่มกากบาทมุมซ้ายบน = กลับหน้าหลัก · ปุ่มเด่น "บทถัดไป" · "เล่นเกม" ยังกดไม่ได้ + ป้าย "เร็วๆ นี้" (ต่อเกมจริงใน 7.2)
 * ตัวอักษรขาวบนฟ้า #1d64d8–#2563eb ≥ 4.5:1 · ของตกแต่งอยู่ข้างถ้วยเท่านั้น (ไม่ทับข้อความ) · confetti ตอนเปิดหน้านี้
 */

export function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

const SAVE_ICON = { saving: LoaderCircleIcon, account: CloudCheckIcon, device: SmartphoneIcon } as const;

export function LessonFinish({
  headingRef,
  stageLabel,
  lessonTitle,
  wordCount,
  elapsedSeconds,
  speak,
  saveStatus,
  nextLessonHref,
  onRestart,
}: {
  headingRef: React.Ref<HTMLHeadingElement>;
  /** "Stage 1 · บทที่ 3" */
  stageLabel: string;
  lessonTitle: string;
  wordCount: number;
  elapsedSeconds: number;
  /** null = บทนี้ไม่มีส่วนพูด */
  speak: SpeakSummary | null;
  saveStatus: "saving" | "account" | "device" | null;
  nextLessonHref: string | null;
  onRestart: () => void;
}) {
  const t = useTranslations("lesson.finished");
  const spoke = speak !== null && speak.spoken > 0;
  const speakPercent = spoke ? Math.round((speak.passed / speak.spoken) * 100) : 0;
  const SaveIcon = saveStatus ? SAVE_ICON[saveStatus] : null;
  const hasNotes = (speak !== null && (speak.review > 0 || speak.choice > 0)) || saveStatus !== null;

  return (
    <div className="flex flex-col gap-5">
      <LessonConfetti />

      <ResultHero
        exitLabel={t("home")}
        badge={stageLabel}
        headingRef={headingRef}
        title={t("title")}
        subtitle={lessonTitle}
        visual={
          <span aria-hidden className="flex size-20 items-center justify-center rounded-full bg-white/15 ring-4 ring-white/20">
            <TrophyIcon className="size-10 fill-[#ffc531] text-[#ffe7a0]" />
          </span>
        }
        statCount={spoke ? 3 : 2}
        stats={
          <>
            <StatTile icon={<WholeWordIcon />} tone="bg-primary-soft text-primary" value={String(wordCount)} label={t("statWords")} />
            <StatTile icon={<ClockIcon />} tone="bg-warning-soft text-warning-text" value={formatDuration(elapsedSeconds)} label={t("statTime")} />
            {spoke && <RingStatTile percent={speakPercent} label={t("speakPassed", { passed: speak.passed, total: speak.spoken })} />}
          </>
        }
      />

      {hasNotes && (
        <ul className="flex flex-col gap-2">
          {speak && speak.review > 0 && (
            <Note icon={<CalendarClockIcon aria-hidden />} className="bg-review-soft font-semibold [&>svg]:text-review">
              {t("speakReview", { count: speak.review })}
            </Note>
          )}
          {speak && speak.choice > 0 && (
            <Note icon={<MousePointerClickIcon aria-hidden />} className="bg-muted text-muted-foreground">
              {t("speakChoice", { count: speak.choice })}
            </Note>
          )}
          {SaveIcon && saveStatus && (
            <li role="status" className="flex items-center gap-2 px-1 text-sm text-muted-foreground">
              <SaveIcon className={cn("size-4 shrink-0", saveStatus === "saving" && "motion-safe:animate-spin")} aria-hidden />
              {t(`save.${saveStatus}`)}
            </li>
          )}
        </ul>
      )}

      <div className="flex flex-col gap-3">
        {/* ระหว่างที่เกมยังไม่มา (ถึง 7.2): "บทถัดไป" เป็นปุ่มเด่น · 7.2 สลับให้ "เล่นเกม" เป็นปุ่มเด่นตาม spec */}
        {nextLessonHref && (
          <Link href={nextLessonHref} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
            {t("nextLesson")}
            <ArrowRightIcon aria-hidden />
          </Link>
        )}

        <div className="flex flex-col gap-1.5">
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
          <p id="lesson-games-soon" className="text-center text-sm text-muted-foreground">
            {t("gamesSoonNote")}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button size="lg" variant="outline" className="h-auto min-h-12 w-full py-2 whitespace-normal" onClick={onRestart}>
            <RotateCcwIcon aria-hidden />
            {t("restart")}
          </Button>
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "h-auto min-h-12 w-full py-2 whitespace-normal" }))}
          >
            <HouseIcon aria-hidden />
            {t("home")}
          </Link>
        </div>
      </div>
    </div>
  );
}

function Note({ icon, className, children }: { icon: React.ReactNode; className: string; children: React.ReactNode }) {
  return (
    <li className={cn("flex items-center gap-3 rounded-2xl px-4 py-3 text-base [&>svg]:size-5 [&>svg]:shrink-0", className)}>
      {icon}
      <span>{children}</span>
    </li>
  );
}
