"use client";

import { ArrowRightIcon, BookOpenIcon, PartyPopperIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { mediaUrl } from "@/features/media/media-url";
import { lessonKey, loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { stages } from "../../../content/stages";
import type { LessonSummary } from "./lessons.server";

/**
 * ส่วนบนของหน้าหลัก (6.8.3 — spec UI/UX "แนวหน้าตา" + การ์ดบทถัดไป 2026-12-04): การ์ดบทถัดไปพื้นฟ้าไล่เฉด + การ์ด Stage ที่กำลังเรียน
 * ยังไม่เคยจบบทไหน = "เริ่มบทแรก" · จบแล้วบางบท = "เรียนบทถัดไป" (บทแรกตามลำดับที่ยังไม่จบ) · จบครบ = แจ้งว่าเรียนครบแล้ว
 * อ่านความคืบหน้าฝั่ง browser ครั้งเดียว (หน้าหลักเป็น static) — ระหว่างอ่านแสดงกรอบว่าง (aria-busy)
 * วางเป็น grid เอง: จอกว้าง (xl) = ซ้ายการ์ดบทถัดไป + children · ขวา การ์ด Stage + aside · จอแคบกว่าเรียงลง: บทถัดไป → Stage/เป้า → children
 * (ข้อมูลจริงขึ้นก่อน "กำลังจะมา" — แชททดสอบ 6.8.3 · 2 คอลัมน์เริ่มที่ xl เพราะ sidebar 288px ทำให้ lg คอลัมน์ซ้ายแคบเกิน)
 */
export function HomeLessonOverview({
  lessons,
  aside,
  children,
}: {
  lessons: LessonSummary[];
  /** การ์ดในคอลัมน์ขวา ต่อจากการ์ด Stage (เช่น เป้าเวลาต่อวัน) */
  aside: React.ReactNode;
  /** เนื้อหาใต้การ์ดบทถัดไปในคอลัมน์ซ้าย */
  children: React.ReactNode;
}) {
  const t = useTranslations("nextLesson");
  const [completed, setCompleted] = useState<Set<string> | null>(null);

  useEffect(() => {
    let active = true;
    void loadCompletedLessons().then((done) => {
      if (active) setCompleted(done);
    });
    return () => {
      active = false;
    };
  }, []);

  const next = completed ? lessons.find((lesson) => !completed.has(lessonKey(lesson.stage, lesson.slug))) : undefined;
  // Stage ที่กำลังเรียน = stage ของบทถัดไป (เรียนครบแล้ว = stage ของบทสุดท้าย)
  const currentStage = next?.stage ?? lessons.at(-1)?.stage ?? 1;

  return (
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_20rem] xl:items-start">
      <div className="min-w-0 xl:col-start-1 xl:row-start-1">
        {completed === null ? (
          <div role="status" aria-busy="true" className="min-h-64 rounded-3xl bg-primary-soft">
            <span className="sr-only">{t("loading")}</span>
          </div>
        ) : next ? (
          <NextLessonHero next={next} firstTime={!lessons.some((lesson) => completed.has(lessonKey(lesson.stage, lesson.slug)))} />
        ) : (
          <section className="surface flex items-center gap-4 p-5 md:p-6">
            <PartyPopperIcon className="size-10 shrink-0 text-success" aria-hidden />
            <div className="flex flex-col gap-1">
              <h2 className="font-heading text-xl font-bold">{t("allDoneTitle")}</h2>
              <p className="text-base text-muted-foreground">{t("allDoneBody")}</p>
            </div>
          </section>
        )}
      </div>
      <div className="flex flex-col gap-5 xl:col-start-2 xl:row-span-2 xl:row-start-1">
        {completed === null ? (
          <div aria-hidden className="surface min-h-28" />
        ) : (
          <StageProgressCard stageNumber={currentStage} lessons={lessons} completed={completed} />
        )}
        {aside}
      </div>
      <div className="min-w-0 xl:col-start-1 xl:row-start-2">{children}</div>
    </div>
  );
}

/** การ์ดเด่นพื้นฟ้าไล่เฉด ตัวอักษรขาว (contrast ≥ 4.5:1 ทั้งสองปลายของสี) + ปุ่มขาว — ปุ่มเด่นปุ่มเดียวของหน้า (หลักการใช้งาน ข้อ 3) */
function NextLessonHero({ next, firstTime }: { next: LessonSummary; firstTime: boolean }) {
  const t = useTranslations("nextLesson");
  const imageSrc = next.image ? mediaUrl(next.image.path) : null;
  return (
    <section
      aria-labelledby="next-lesson-title"
      className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1d64d8,#2563eb)] p-5 text-white shadow-[0_14px_30px_rgb(29_100_216/0.28)] md:p-7 dark:bg-[linear-gradient(135deg,#1a4fb3,#1f5cd0)]"
    >
      {/* วงตกแต่งมุมล่างขวา (ไม่มีข้อความทับ) จางพอให้ตัวอักษรขาว ≥ 4.5:1 แม้ข้อความขึ้นหลายบรรทัด — แชททดสอบ 6.8.3: มุมบน 4.43 ที่จอ 320 */}
      <span aria-hidden className="pointer-events-none absolute -right-12 -bottom-16 size-48 rounded-full bg-white/5" />
      <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-5 md:gap-x-6">
        <div className="flex min-w-0 flex-col gap-1.5">
          <p className="text-sm font-semibold">
            {firstTime ? t("firstLabel") : t("nextLabel")} · {t("stageLesson", { stage: next.stage, number: next.number })}
          </p>
          <h2 id="next-lesson-title" className="font-heading text-2xl font-bold md:text-3xl">
            {next.title}
          </h2>
          <p className="text-sm font-medium">{t("meta", { minutes: next.minutes, words: next.wordCount })}</p>
        </div>
        {/* รูปบท (ตกแต่ง — ชื่อบทอยู่ในหัวข้อแล้ว) · จอแคบย่อให้ชื่อบทมีที่ */}
        <div className="size-20 shrink-0 overflow-hidden rounded-2xl border-4 border-white/40 bg-white/15 min-[360px]:size-24 md:size-36">
          {next.image && imageSrc ? (
            <Image src={imageSrc} alt="" width={next.image.width} height={next.image.height} unoptimized className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center">
              <BookOpenIcon className="size-8 md:size-10" aria-hidden />
            </div>
          )}
        </div>
        <Link
          href={`/stage/${next.stageSlug}/lesson/${next.slug}`}
          className={cn(
            "col-span-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-2 text-base font-semibold text-[#1450b0] transition-transform",
            "outline-none hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1d64d8] active:translate-y-px sm:w-auto sm:justify-self-start",
            "[&_svg]:size-5",
          )}
        >
          {firstTime ? <PlayIcon aria-hidden /> : null}
          {firstTime ? t("startFirst") : t("startNext")}
          {firstTime ? null : <ArrowRightIcon aria-hidden />}
        </Link>
      </div>
    </section>
  );
}

/** การ์ด Stage ที่กำลังเรียน: วงความคืบหน้า + "x จาก y บท" (y = จำนวนบทตามแผนของ stage ใน content/stages.ts) */
function StageProgressCard({ stageNumber, lessons, completed }: { stageNumber: number; lessons: LessonSummary[]; completed: Set<string> }) {
  const t = useTranslations("home");
  const tStages = useTranslations("stages");
  const stage = stages.find((item) => item.number === stageNumber) ?? stages[0];
  const done = lessons.filter((lesson) => lesson.stage === stage.number && completed.has(lessonKey(lesson.stage, lesson.slug))).length;
  const percent = Math.round((done / stage.lessonCount) * 100);
  return (
    <section aria-labelledby="home-stage-title" className="surface flex items-center gap-4 p-4">
      <span
        role="img"
        aria-label={t("stagePercent", { percent })}
        className="flex size-16 shrink-0 items-center justify-center rounded-full"
        style={{ background: `conic-gradient(var(--success) 0 ${percent}%, var(--muted) ${percent}% 100%)` }}
      >
        <span className="flex size-12 items-center justify-center rounded-full bg-card text-sm font-bold tabular-nums" aria-hidden>
          {percent}%
        </span>
      </span>
      <div className="flex min-w-0 flex-col">
        <p className="text-sm text-muted-foreground">{t("stageTileLabel")}</p>
        <h2 id="home-stage-title" className="font-heading text-lg font-bold">
          {t("stageName", { number: stage.number, name: tStages(`${stage.slug}.name`) })}
        </h2>
        <p className="text-sm text-muted-foreground">{t("stageProgress", { done, total: stage.lessonCount })}</p>
      </div>
    </section>
  );
}
