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
  XIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { LessonConfetti } from "./lesson-confetti";
import type { SpeakSummary } from "./lesson-steps";

/**
 * หน้าจบบท (หลักการใช้งาน ข้อ 6 · แนวหน้าตา 6.8.7): การ์ดหัวฟ้าไล่เฉด (ถ้วย + หัวข้อ + ชื่อบท) + กล่องสถิติลอยทับขอบล่าง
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

      <div>
        <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1d64d8,#2563eb)] px-4 pt-3 pb-16 text-white shadow-[0_14px_30px_rgb(29_100_216/0.28)] md:px-6 dark:bg-[linear-gradient(135deg,#1a4fb3,#1f5cd0)]">
          {/* ของตกแต่ง: ข้างถ้วย (แถวที่ไม่มีข้อความ) + วงจางมุมล่าง (ใต้กล่องสถิติ) */}
          <span aria-hidden className="pointer-events-none absolute top-20 left-[12%] size-2.5 rotate-12 rounded-[3px] bg-[#ffc531]" />
          <span aria-hidden className="pointer-events-none absolute top-28 left-[22%] size-2 rounded-full bg-white/60" />
          <span aria-hidden className="pointer-events-none absolute top-[4.5rem] right-[16%] size-2 rounded-full bg-[#8fe3b4]" />
          <span aria-hidden className="pointer-events-none absolute top-28 right-[10%] h-1.5 w-3 -rotate-[30deg] rounded-[3px] bg-[#ff9c6e]" />
          <span aria-hidden className="pointer-events-none absolute -right-12 -bottom-16 size-48 rounded-full bg-white/5" />

          <div className="relative flex items-center justify-between gap-3">
            <Link
              href="/"
              aria-label={t("home")}
              title={t("home")}
              className="-ml-1 inline-flex size-11 shrink-0 items-center justify-center rounded-xl outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white [&_svg]:size-6"
            >
              <XIcon aria-hidden />
            </Link>
            {/* พื้นน้ำเงินเข้มทึบ: ขาวบน #14449a ≈ 8.6:1 (เดิม white/15 บนไล่สี 3.97–4.11 ไม่ผ่าน — แชททดสอบ 6.8.7) · ขึ้น 2 บรรทัดได้ (en + ตัวใหญ่ + 320) */}
            <span className="min-w-0 rounded-2xl bg-[#14449a] px-3 py-1 text-center text-sm font-semibold">{stageLabel}</span>
          </div>

          <div className="relative mt-2 flex flex-col items-center gap-2 text-center">
            <span aria-hidden className="flex size-20 items-center justify-center rounded-full bg-white/15 ring-4 ring-white/20">
              <TrophyIcon className="size-10 fill-[#ffc531] text-[#ffe7a0]" />
            </span>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="rounded-md font-heading text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-white md:text-3xl"
            >
              {t("title")}
            </h1>
            <p className="text-base font-medium">{lessonTitle}</p>
          </div>
        </section>

        {/* สถิติ: ตัวเลขก่อนแล้วคำอธิบาย (screen reader อ่านต่อกันเป็นประโยค เช่น "8 คำที่ฟังครบ") */}
        <ul className={cn("surface relative mx-3 -mt-12 grid gap-2 p-4 md:mx-6", spoke ? "grid-cols-3" : "grid-cols-2")}>
          <StatTile icon={<WholeWordIcon aria-hidden />} tone="bg-primary-soft text-primary" value={String(wordCount)} label={t("statWords")} />
          <StatTile
            icon={<ClockIcon aria-hidden />}
            tone="bg-warning-soft text-warning-text"
            value={formatDuration(elapsedSeconds)}
            label={t("statTime")}
          />
          {spoke && (
            <li className="flex min-w-0 flex-col items-center gap-1.5 text-center">
              <span
                aria-hidden
                className="flex size-12 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(var(--success) 0 ${speakPercent}%, var(--border) ${speakPercent}% 100%)` }}
              >
                <span className="size-9 rounded-full bg-card" />
              </span>
              <span className="font-heading text-lg leading-tight font-bold text-success">{speakPercent}%</span>
              <span className="text-sm text-muted-foreground [overflow-wrap:anywhere]">
                {t("speakPassed", { passed: speak.passed, total: speak.spoken })}
              </span>
            </li>
          )}
        </ul>
      </div>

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

function StatTile({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: string; label: string }) {
  return (
    <li className="flex min-w-0 flex-col items-center gap-1.5 text-center">
      <span className={cn("flex size-12 items-center justify-center rounded-2xl [&_svg]:size-6", tone)}>{icon}</span>
      <span className="font-heading text-lg leading-tight font-bold">{value}</span>
      <span className="text-sm text-muted-foreground [overflow-wrap:anywhere]">{label}</span>
    </li>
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
