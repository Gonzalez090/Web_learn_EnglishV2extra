"use client";

import { ArrowRightIcon, CheckIcon, ImageIcon, LockIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { mediaUrl } from "@/features/media/media-url";
import { lessonKey, loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { StageCardImage } from "./stage-list.server";

/**
 * รายการ Stage (6.8.4.2 — spec UI/UX "เมนู Stage 2 ชั้น" ชั้นที่ 1): ภาพตามช่วงวัย + ชื่อ ทักษะ ช่วงอายุ จำนวนบท + สถานะ
 * Stage ที่กำลังเรียน = stage ของบทถัดไป → การ์ดเด่น (คอม xl: แถบเต็มกว้าง) · Stage อื่น = แถว (มือถือ) / การ์ดภาพปก 4 คอลัมน์ (คอม)
 * ปลดล็อก: Stage 1 เสมอ · Stage ถัดไปเมื่อจบครบทุกบทของ Stage ก่อนหน้า · อ่านความคืบหน้าฝั่ง browser (หน้า static)
 * ปุ่มของการ์ดเด่น "ดูเส้นทางบท" → แผนที่เกาะ /stage/<slug> (6.8.5) · Stage อื่นที่ไม่ล็อก (จบแล้ว/เปิดแล้ว) กดทั้งการ์ดเข้าแผนที่ได้ (6.9.2)
 */

export type StageCard = {
  number: number;
  slug: string;
  lessonCount: number;
  name: string;
  focus: string;
  description: string;
  ageLabel: string;
  image?: StageCardImage;
};

type LessonRef = { stage: number; stageSlug: string; slug: string };

type Status = "current" | "done" | "open" | "locked";

export function StageList({ stages, lessons }: { stages: StageCard[]; lessons: LessonRef[] }) {
  const t = useTranslations("stageList");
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

  if (completed === null) {
    return (
      <div role="status" aria-busy="true" className="surface min-h-64">
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  const doneIn = (stage: number) => lessons.filter((l) => l.stage === stage && completed.has(lessonKey(l.stage, l.slug))).length;
  const finished = (stage: StageCard) => doneIn(stage.number) >= stage.lessonCount;
  const next = lessons.find((l) => !completed.has(lessonKey(l.stage, l.slug)));
  const currentNumber = next?.stage ?? stages.find((stage) => !finished(stage))?.number ?? stages.at(-1)?.number ?? 1;
  const statusOf = (stage: StageCard, index: number): Status => {
    if (stage.number === currentNumber) return "current";
    if (finished(stage)) return "done";
    if (index === 0 || finished(stages[index - 1])) return "open";
    return "locked";
  };

  const current = stages.find((stage) => stage.number === currentNumber) ?? stages[0];
  const others = stages.filter((stage) => stage.number !== current.number);

  return (
    <div className="flex flex-col gap-5">
      <CurrentStageCard stage={current} done={doneIn(current.number)} mapHref={lessons.some((l) => l.stage === current.number) ? `/stage/${current.slug}` : null} />
      <section aria-labelledby="stage-list-others" className="flex flex-col gap-3">
        <h2 id="stage-list-others" className="font-heading text-lg font-bold">
          {t("othersTitle")}
        </h2>
        <ul className="grid gap-3 xl:grid-cols-4">
          {others.map((stage) => (
            <StageItem
              key={stage.slug}
              stage={stage}
              status={statusOf(stage, stages.indexOf(stage))}
              previous={stage.number - 1}
              hasMap={lessons.some((l) => l.stage === stage.number)}
            />
          ))}
        </ul>
      </section>
    </div>
  );
}

/** ภาพแนวตั้ง (เช่น Stage 4) จัดให้เห็นหน้าคน ไม่ตัดหัว — แชททดสอบ 6.8.4.1 */
function objectPosition(image: StageCardImage): string {
  return image.height > image.width ? "50% 25%" : "50% 50%";
}

function StageImage({ image, className }: { image?: StageCardImage; className: string }) {
  const src = image ? mediaUrl(image.path) : null;
  if (!image || !src) {
    return (
      <span className={cn("flex items-center justify-center bg-muted text-muted-foreground", className)} aria-hidden>
        <ImageIcon className="size-1/3" />
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      width={image.width}
      height={image.height}
      unoptimized
      className={cn("object-cover", className)}
      style={{ objectPosition: objectPosition(image) }}
    />
  );
}

function CurrentStageCard({ stage, done, mapHref }: { stage: StageCard; done: number; mapHref: string | null }) {
  const t = useTranslations("stageList");
  const percent = Math.min(100, Math.round((done / stage.lessonCount) * 100));
  return (
    <section
      aria-labelledby="stage-list-current"
      className="surface flex flex-col gap-4 border-2 border-primary p-4 shadow-[0_10px_24px_rgb(29_100_216/0.12)] md:p-5 xl:flex-row xl:items-center xl:gap-6"
    >
      <div className="flex items-center gap-4 xl:flex-1">
        <StageImage image={stage.image} className="size-20 shrink-0 rounded-2xl xl:size-24" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {t("stageAge", { number: stage.number, age: stage.ageLabel })}
            <span className="rounded-full bg-primary-soft px-2 font-semibold text-secondary-foreground">{t("current")}</span>
          </p>
          <h2 id="stage-list-current" className="font-heading text-xl font-bold">
            {t("nameFocus", { name: stage.name, focus: stage.focus })}
          </h2>
          <p className="text-sm text-muted-foreground">{stage.description}</p>
          <div className="mt-1 flex items-center gap-3">
            <div
              role="progressbar"
              aria-label={t("progressLabel")}
              aria-valuemin={0}
              aria-valuemax={stage.lessonCount}
              aria-valuenow={done}
              className="h-2 flex-1 overflow-hidden rounded-full bg-muted xl:max-w-md"
            >
              <div className="h-full rounded-full bg-success" style={{ width: `${percent}%` }} />
            </div>
            <span className="shrink-0 text-sm text-muted-foreground">{t("progress", { done, total: stage.lessonCount })}</span>
          </div>
        </div>
      </div>
      {mapHref && (
        <Link
          href={mapHref}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground shadow-[0_3px_0_var(--primary-edge)] outline-none hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-0.5 active:shadow-[0_1px_0_var(--primary-edge)] xl:shrink-0"
        >
          {t("viewMap")}
          <ArrowRightIcon className="size-5" aria-hidden />
        </Link>
      )}
    </section>
  );
}

function StageItem({ stage, status, previous, hasMap }: { stage: StageCard; status: Status; previous: number; hasMap: boolean }) {
  const t = useTranslations("stageList");
  const tMap = useTranslations("stageMap");
  const linked = hasMap && status !== "locked";
  const badge =
    status === "done" ? (
      <span className="flex items-center gap-1 text-sm font-semibold text-success">
        <CheckIcon className="size-4" aria-hidden />
        {t("done")}
      </span>
    ) : status === "locked" ? (
      <span className="flex items-center gap-1 text-sm text-muted-foreground">
        <LockIcon className="size-4" aria-hidden />
        {t("locked")}
      </span>
    ) : null;
  return (
    <li
      className={cn(
        "surface relative flex items-center gap-3 p-2.5 pr-4 xl:flex-col xl:items-stretch xl:gap-3 xl:p-2.5",
        linked && "transition-colors hover:border-primary focus-within:ring-2 focus-within:ring-ring",
      )}
    >
      <StageImage
        image={stage.image}
        className={cn("size-14 shrink-0 rounded-xl xl:h-32 xl:w-full", status === "locked" && "saturate-[.75]")}
      />
      <div className="flex min-w-0 flex-1 flex-col xl:px-1.5 xl:pb-1.5">
        <p className="text-sm text-muted-foreground">{t("stageAge", { number: stage.number, age: stage.ageLabel })}</p>
        <h3 className="font-heading text-base font-bold">
          {linked ? (
            <Link
              href={`/stage/${stage.slug}`}
              aria-label={tMap("title", { number: stage.number, name: stage.name })}
              className="outline-none after:absolute after:inset-0 after:rounded-[inherit]"
            >
              {stage.name}
            </Link>
          ) : (
            stage.name
          )}
        </h3>
        <p className="text-sm text-muted-foreground">
          {stage.focus} · {t("lessons", { count: stage.lessonCount })}
        </p>
        {status === "locked" && <p className="sr-only">{t("unlockHint", { number: previous })}</p>}
        <div className="mt-1 xl:mt-2">{badge}</div>
      </div>
      {linked && <ArrowRightIcon className="size-5 shrink-0 text-primary xl:absolute xl:right-4 xl:bottom-4" aria-hidden />}
    </li>
  );
}
