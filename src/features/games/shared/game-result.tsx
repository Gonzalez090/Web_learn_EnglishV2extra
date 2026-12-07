"use client";

import {
  ArrowRightIcon,
  CloudCheckIcon,
  HouseIcon,
  ImageIcon,
  LoaderCircleIcon,
  PartyPopperIcon,
  RotateCcwIcon,
  SmartphoneIcon,
  StarIcon,
  ZapIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { ResultHero, RingStatTile, StatTile } from "@/components/ui/result-hero";
import { AudioButton } from "@/features/audio/audio-button";
import { LessonConfetti } from "@/features/curriculum/lesson-confetti";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { type GameSummary, MAX_STARS } from "./game-scoring";

/**
 * หน้าผลเกม (หลักการใช้งาน ข้อ 6 · แนวหน้าตา 6.8.8): ResultHero (ดาว 3 ดวง + หัวข้อ + "ได้ x จาก 3 ดาว") + กล่องสถิติ
 * (วงเขียว % ถูกตั้งแต่ครั้งแรก / +XP) + "ถูกทุกข้อ" หรือ คำที่ผิด + ปุ่ม "บทถัดไป" (เด่น) / "เล่นอีกครั้ง" / "กลับหน้าหลัก"
 * คำที่ผิด = รูป + ปุ่มฟังปกติ/ช้า · Stage 1–3 (textMode reveal) ไม่แสดงตัวหนังสืออังกฤษ (alt/ชื่อปุ่มใช้คำแปลไทย)
 * ไม่มีบทถัดไป (บทสุดท้าย/มินิเกม) → "กลับหน้าหลัก" เป็นปุ่มเด่นแทน · confetti ตอนเปิด (ปิดเมื่อ reduced motion)
 */

const SAVE_ICON = { saving: LoaderCircleIcon, account: CloudCheckIcon, device: SmartphoneIcon } as const;

export function GameResult({
  headingRef,
  summary,
  wrongCards,
  textMode,
  nextLessonHref,
  onPlayAgain,
  saveStatus,
  xpAwarded,
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  summary: GameSummary;
  /** การ์ดของคำที่ผิด ตามลำดับ summary.wrongItemIds */
  wrongCards: readonly VocabCardData[];
  textMode: VocabTextMode;
  nextLessonHref: string | null;
  onPlayAgain: () => void;
  saveStatus?: "saving" | "account" | "device" | null;
  /** XP ที่บัญชีได้จริงจาก server (เล่นซ้ำ = 0) · "pending" = กำลังบันทึก (แสดง "…" ไม่ให้ตัวเลขกระโดด) · ไม่ใส่/null = XP ตามกติกา (ยังไม่ login / หน้า dev) */
  xpAwarded?: number | "pending" | null;
}) {
  const t = useTranslations("game.result");
  const percent = summary.total > 0 ? Math.round((summary.correct / summary.total) * 100) : 0;
  const SaveIcon = saveStatus ? SAVE_ICON[saveStatus] : null;

  return (
    <div className="flex flex-col gap-5">
      <LessonConfetti />

      <ResultHero
        exitLabel={t("home")}
        headingRef={headingRef}
        title={t("title")}
        subtitle={t("starsLabel", { stars: summary.stars, max: MAX_STARS })}
        visual={<Stars stars={summary.stars} />}
        statCount={2}
        stats={
          <>
            <RingStatTile percent={percent} label={t("correct", { correct: summary.correct, total: summary.total })} />
            <StatTile icon={<ZapIcon className="fill-[#ffc531]" />} tone="bg-warning-soft text-warning-text" value={xpAwarded === "pending" ? "…" : `+${xpAwarded ?? summary.xp}`} label={t("statXp")} />
          </>
        }
      />

      {summary.total > 0 && wrongCards.length === 0 ? (
        <p className="flex items-center gap-3 rounded-2xl bg-success-soft px-4 py-3 text-base font-semibold">
          <PartyPopperIcon className="size-5 shrink-0 text-success" aria-hidden />
          {t("allCorrect")}
        </p>
      ) : wrongCards.length === 0 ? null : (
        <section aria-labelledby="game-wrong-title" className="surface flex flex-col gap-3 p-4">
          <h2 id="game-wrong-title" className="font-heading text-lg font-bold">
            {t("wrongTitle", { count: wrongCards.length })}
          </h2>
          <p className="text-base text-muted-foreground">{t("wrongNote")}</p>
          {/* ความกว้างขั้นต่ำเป็น rem → ตัวอักษรใหญ่/จอแคบ ลดจำนวนคอลัมน์เอง (ปุ่มฟัง 2 ปุ่มไม่ยื่นออกนอกการ์ดจนทับกัน) */}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
            {wrongCards.map((card) => (
              <WrongWord key={card.id} card={card} textMode={textMode} />
            ))}
          </ul>
        </section>
      )}

      {SaveIcon && saveStatus && (
        <p role="status" className="flex items-center gap-2 px-1 text-sm text-muted-foreground">
          <SaveIcon className={cn("size-4 shrink-0", saveStatus === "saving" && "motion-safe:animate-spin")} aria-hidden />
          {t(`save.${saveStatus}`)}
        </p>
      )}

      <div className="flex flex-col gap-3">
        {nextLessonHref ? (
          <Link href={nextLessonHref} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
            {t("nextLesson")}
            <ArrowRightIcon aria-hidden />
          </Link>
        ) : (
          <Link href="/" className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
            <HouseIcon aria-hidden />
            {t("home")}
          </Link>
        )}
        <div className={cn("grid gap-3", nextLessonHref && "sm:grid-cols-2")}>
          <Button size="lg" variant="outline" className="h-auto min-h-12 w-full py-2 whitespace-normal" onClick={onPlayAgain}>
            <RotateCcwIcon aria-hidden />
            {t("playAgain")}
          </Button>
          {nextLessonHref && (
            <Link
              href="/"
              className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "h-auto min-h-12 w-full py-2 whitespace-normal" }))}
            >
              <HouseIcon aria-hidden />
              {t("home")}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

/** ดาว 3 ดวง (ดวงกลางใหญ่ยกขึ้น) — ตกแต่ง: จำนวนดาวบอกเป็นข้อความใน subtitle แล้ว · ดาวว่าง = ขาวจาง + ขอบขาว */
function Stars({ stars }: { stars: number }) {
  return (
    <span aria-hidden className="flex items-end gap-1">
      {Array.from({ length: MAX_STARS }, (_, i) => (
        <StarIcon
          key={i}
          strokeWidth={1.5}
          className={cn(
            i === 1 ? "mb-2 size-14" : "size-10",
            i < stars ? "fill-[#ffc531] text-[#ffe7a0]" : "fill-white/20 text-white/60",
          )}
        />
      ))}
    </span>
  );
}

function WrongWord({ card, textMode }: { card: VocabCardData; textMode: VocabTextMode }) {
  const showText = textMode === "always";
  const src = card.image ? mediaUrl(card.image.path) : null;
  // ชื่อที่ screen reader/ปุ่มฟังใช้: Stage 1–3 = คำแปลไทย (ไม่มีตัวหนังสืออังกฤษบนจอ) · Stage 4+ = คำอังกฤษ
  const label = showText ? card.word : card.thaiMeaning;
  return (
    <li className="flex flex-col items-center gap-2 rounded-2xl border bg-background p-2 shadow-sm">
      {src && card.image ? (
        <Image
          src={src}
          alt={label}
          width={card.image.width}
          height={card.image.height}
          unoptimized
          className="aspect-[4/3] w-full rounded-xl object-cover"
        />
      ) : (
        <span className="flex aspect-[4/3] w-full items-center justify-center rounded-xl bg-muted text-muted-foreground" role="img" aria-label={label}>
          <ImageIcon className="size-10" aria-hidden />
        </span>
      )}
      {showText && (
        <span lang="en" className="font-heading text-lg font-bold">
          {card.word}
        </span>
      )}
      <span className="flex flex-wrap justify-center gap-3">
        <AudioButton path={card.audio.word} speed="normal" label={label} />
        <AudioButton path={card.audio.wordSlow} speed="slow" label={label} />
      </span>
    </li>
  );
}
