"use client";

import { ArrowRightIcon, HouseIcon, ImageIcon, PartyPopperIcon, RotateCcwIcon, SparklesIcon, StarIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { LessonConfetti } from "@/features/curriculum/lesson-confetti";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { type GameSummary, MAX_STARS } from "./game-scoring";

/**
 * หน้าผลเกม (หลักการใช้งาน ข้อ 6): ดาว + XP + ถูกครั้งแรก x จาก y + คำที่ผิด + ปุ่ม "บทถัดไป" (เด่น) / "เล่นอีกครั้ง"
 * คำที่ผิด = รูป + ปุ่มฟังปกติ/ช้า · Stage 1–3 (textMode reveal) ไม่แสดงตัวหนังสืออังกฤษ (alt/ชื่อปุ่มใช้คำแปลไทย)
 * ไม่มีบทถัดไป (บทสุดท้าย/มินิเกม) → "กลับหน้าหลัก" เป็นปุ่มเด่นแทน · confetti ตอนเปิด (ปิดเมื่อ reduced motion)
 */

export function GameResult({
  headingRef,
  summary,
  wrongCards,
  textMode,
  nextLessonHref,
  onPlayAgain,
  saveStatus,
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  summary: GameSummary;
  /** การ์ดของคำที่ผิด ตามลำดับ summary.wrongItemIds */
  wrongCards: readonly VocabCardData[];
  textMode: VocabTextMode;
  nextLessonHref: string | null;
  onPlayAgain: () => void;
  saveStatus?: "saving" | "account" | "device" | null;
}) {
  const t = useTranslations("game.result");

  return (
    <section className="flex flex-col items-center gap-5 rounded-3xl border bg-card p-6 text-center text-card-foreground shadow-sm">
      <LessonConfetti />
      <span className="flex size-20 items-center justify-center rounded-full bg-success/15 text-success">
        <PartyPopperIcon className="size-10" aria-hidden />
      </span>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="rounded-md font-heading text-3xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t("title")}
      </h1>

      {/* ดาวเต็ม = เติมสีเหลือง + ขอบเข้ม (ตัดกับพื้น ≥ 3:1) · ดาวว่าง = ขอบเทา · มีข้อความบอกจำนวนดาวด้วย (ไม่พึ่งสีอย่างเดียว) */}
      <div className="flex flex-col items-center gap-1">
        <span className="flex gap-2" aria-hidden>
          {Array.from({ length: MAX_STARS }, (_, i) => (
            <StarIcon
              key={i}
              className={cn("size-12", i < summary.stars ? "fill-warning text-warning-foreground dark:text-warning" : "fill-none text-muted-foreground")}
            />
          ))}
        </span>
        <p className="text-base font-semibold">{t("starsLabel", { stars: summary.stars, max: MAX_STARS })}</p>
      </div>

      <ul className="flex flex-wrap justify-center gap-2 text-base">
        <li className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 font-semibold text-primary">
          <SparklesIcon className="size-5" aria-hidden />
          {t("xp", { xp: summary.xp })}
        </li>
        <li className="rounded-full bg-muted px-3 py-1.5">{t("correct", { correct: summary.correct, total: summary.total })}</li>
      </ul>

      {summary.total > 0 && wrongCards.length === 0 ? (
        <p className="text-lg font-semibold text-success">{t("allCorrect")}</p>
      ) : wrongCards.length === 0 ? null : (
        <div className="flex w-full flex-col gap-3 text-left">
          <h2 className="font-heading text-lg font-bold">{t("wrongTitle", { count: wrongCards.length })}</h2>
          <p className="text-base text-muted-foreground">{t("wrongNote")}</p>
          {/* ความกว้างขั้นต่ำเป็น rem → ตัวอักษรใหญ่/จอแคบ ลดจำนวนคอลัมน์เอง (ปุ่มฟัง 2 ปุ่มไม่ยื่นออกนอกการ์ดจนทับกัน) */}
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
            {wrongCards.map((card) => (
              <WrongWord key={card.id} card={card} textMode={textMode} />
            ))}
          </ul>
        </div>
      )}

      {saveStatus && (
        <p role="status" className="text-base text-muted-foreground">
          {t(`save.${saveStatus}`)}
        </p>
      )}

      <div className="flex w-full flex-col gap-3">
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
        <Button size="lg" variant="outline" className="w-full" onClick={onPlayAgain}>
          <RotateCcwIcon aria-hidden />
          {t("playAgain")}
        </Button>
        {nextLessonHref && (
          <Link href="/" className={cn(buttonVariants({ variant: "ghost", size: "lg", className: "w-full" }))}>
            <HouseIcon aria-hidden />
            {t("home")}
          </Link>
        )}
      </div>
    </section>
  );
}

function WrongWord({ card, textMode }: { card: VocabCardData; textMode: VocabTextMode }) {
  const showText = textMode === "always";
  const src = card.image ? mediaUrl(card.image.path) : null;
  // ชื่อที่ screen reader/ปุ่มฟังใช้: Stage 1–3 = คำแปลไทย (ไม่มีตัวหนังสืออังกฤษบนจอ) · Stage 4+ = คำอังกฤษ
  const label = showText ? card.word : card.thaiMeaning;
  return (
    <li className="flex flex-col items-center gap-2 rounded-2xl border bg-background p-2">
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
