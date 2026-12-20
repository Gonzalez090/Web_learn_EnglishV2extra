"use client";

import {
  ArrowRightIcon,
  CloudCheckIcon,
  Gamepad2Icon,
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
import { ResultHero, RingStatTile, StatGrid, StatTile } from "@/components/ui/result-hero";
import { AudioButton } from "@/features/audio/audio-button";
import { LessonConfetti } from "@/features/curriculum/lesson-confetti";
import { hasSpeakNotes, LessonStatTiles, LessonTrophy, SpeakNoteItems, speakStatShown } from "@/features/curriculum/lesson-finish";
import type { SpeakSummary } from "@/features/curriculum/lesson-steps";
import { mediaUrl } from "@/features/media/media-url";
import { imageFitClass, type VocabCardData, type VocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { type GameSummary, MAX_STARS } from "./game-scoring";

/**
 * หน้าผลเกม (หลักการใช้งาน ข้อ 6 · แนวหน้าตา 6.8.8): ResultHero (ดาว 3 ดวง + หัวข้อ + "ได้ x จาก 3 ดาว") + กล่องสถิติ
 * (วงเขียว % ถูกตั้งแต่ครั้งแรก / +XP) + "ถูกทุกข้อ" หรือ คำที่ผิด + ปุ่ม "บทถัดไป" (เด่น) / "เล่นอีกครั้ง" / "กลับหน้าหลัก"
 * คำที่ผิด = รูป + ปุ่มฟังปกติ/ช้า · Stage 1–3 (textMode reveal) ไม่แสดงตัวหนังสืออังกฤษ (alt/ชื่อปุ่มใช้คำแปลไทย)
 * ไม่มีบทถัดไป (บทสุดท้าย/มินิเกม) → "กลับหน้าหลัก" เป็นปุ่มเด่นแทน · confetti ตอนเปิด (ปิดเมื่อ reduced motion)
 * ต่อจากการเรียน (prop lesson — ผู้ใช้ขอ 2026-12-08): หน้าสรุปรวมหน้าเดียว — การ์ดฟ้า = จบบท + สถิติการเรียน
 * (คำที่ฟังครบ / เวลาเรียน / พูดผ่าน %) + หมายเหตุการพูด แล้วตามด้วยกล่อง "ผลเกม" (ดาว + % ถูก + XP)
 */

/** สถิติการเรียนของบท (ส่งมาเมื่อเล่นเกมต่อจากการเรียน) */
export type LessonRecap = {
  /** "Stage 1 · บทที่ 3" */
  stageLabel: string;
  lessonTitle: string;
  wordCount: number;
  elapsedSeconds: number;
  /** null = บทนี้ไม่มีส่วนพูด */
  speak: SpeakSummary | null;
};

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
  lesson,
  lessonXp = 0,
  mini = false,
  xpUsedToday = false,
  homeHref = "/",
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  summary: GameSummary;
  /** การ์ดของคำที่ผิด ตามลำดับ summary.wrongItemIds */
  wrongCards: readonly VocabCardData[];
  textMode: VocabTextMode;
  nextLessonHref: string | null;
  onPlayAgain: () => void;
  saveStatus?: "saving" | "account" | "device" | null;
  /** XP ที่บัญชีได้จริงจาก server (เล่นซ้ำ = ส่วนต่างเมื่อดีกว่าเดิม ไม่ดีกว่า = 0) · "pending" = กำลังบันทึก (แสดง "…" ไม่ให้ตัวเลขกระโดด) · ไม่ใส่/null = XP ตามกติกา (ยังไม่ login / หน้า dev) */
  xpAwarded?: number | "pending" | null;
  /** มี = หน้าสรุปรวมจบบท (สถิติการเรียน + ผลเกม) · ไม่มี = ผลเกมอย่างเดียว (เล่นเกมอีกครั้ง / มินิเกม) */
  lesson?: LessonRecap;
  /** XP จบบทที่บัญชีได้จริง (หน้าสรุปรวม → รวมกับ XP เกมในช่อง XP) · "pending" = กำลังบันทึก */
  lessonXp?: number | "pending";
  /** มินิเกม (7.6.1): กากบาท/ปุ่มกลับ → หน้ามินิเกม · ข้อความคำผิดไม่บอกว่าจะกลับมาให้ทบทวน (ทบทวนประจำวันทำเฟส 10) */
  mini?: boolean;
  /** มินิเกม (7.6.2): วันนี้ได้ XP เกมนี้ไปแล้ว (บัญชีได้ 0) → บอกใต้ผลว่าพรุ่งนี้ได้อีก */
  xpUsedToday?: boolean;
  /** ปุ่มกลับหน้าหลัก (ค่าเริ่ม "/") — หน้า dev ui-preview ส่งรายการบทแทน (13.3.4a2) */
  homeHref?: string;
}) {
  const t = useTranslations("game.result");
  const tLesson = useTranslations("lesson.finished");
  const percent = summary.total > 0 ? Math.round((summary.correct / summary.total) * 100) : 0;
  const SaveIcon = saveStatus ? SAVE_ICON[saveStatus] : null;
  const back = mini ? { href: "/games", label: t("backToGames") } : { href: homeHref, label: t("home") };
  const pending = xpAwarded === "pending" || lessonXp === "pending";
  // หน้าสรุปรวม: ช่อง XP = XP เกม + XP จบบท (ตรงกับที่บัญชีได้จริง) · บอกส่วนของจบบทใต้กล่อง
  const totalXp = pending ? 0 : (xpAwarded ?? summary.xp) + lessonXp;
  const gameStats = (
    <>
      <RingStatTile percent={percent} label={t("correct", { correct: summary.correct, total: summary.total })} />
      <StatTile icon={<ZapIcon className="fill-[#ffc531]" />} tone="bg-warning-soft text-warning-text" value={pending ? "…" : `+${totalXp}`} label={t("statXp")} />
    </>
  );

  return (
    <div className="flex flex-col gap-5">
      <LessonConfetti />

      {lesson ? (
        <>
          <ResultHero
            exitLabel={t("home")}
            exitHref={homeHref}
            badge={lesson.stageLabel}
            headingRef={headingRef}
            title={tLesson("title")}
            subtitle={lesson.lessonTitle}
            visual={<LessonTrophy />}
            statCount={speakStatShown(lesson.speak) ? 3 : 2}
            stats={<LessonStatTiles wordCount={lesson.wordCount} elapsedSeconds={lesson.elapsedSeconds} speak={lesson.speak} />}
          />
          {hasSpeakNotes(lesson.speak) && (
            <ul className="flex flex-col gap-2">
              <SpeakNoteItems speak={lesson.speak} />
            </ul>
          )}
          <section aria-labelledby="game-score-title" className="surface flex flex-col items-center gap-3 p-4">
            <h2 id="game-score-title" className="font-heading text-lg font-bold">
              {t("gameSection")}
            </h2>
            <Stars stars={summary.stars} onCard />
            <p className="text-base font-medium">{t("starsLabel", { stars: summary.stars, max: MAX_STARS })}</p>
            <StatGrid count={2} className="w-full">
              {gameStats}
            </StatGrid>
            {!pending && lessonXp > 0 && <p className="text-center text-sm text-muted-foreground">{t("lessonXpNote", { xp: lessonXp })}</p>}
          </section>
        </>
      ) : (
        <ResultHero
          exitLabel={back.label}
          exitHref={back.href}
          headingRef={headingRef}
          title={t("title")}
          subtitle={t("starsLabel", { stars: summary.stars, max: MAX_STARS })}
          visual={<Stars stars={summary.stars} />}
          statCount={2}
          stats={gameStats}
        />
      )}

      {xpUsedToday && !pending && (
        <p className="flex items-center gap-3 rounded-2xl bg-warning-soft px-4 py-3 text-base">
          <ZapIcon className="size-5 shrink-0 text-warning-text" aria-hidden />
          {t("xpUsedToday")}
        </p>
      )}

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
          <p className="text-base text-muted-foreground">{mini ? t("wrongNoteMini") : t("wrongNote")}</p>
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
          <Link href={back.href} className={cn(buttonVariants({ size: "lg", className: "w-full" }))}>
            {mini ? <Gamepad2Icon aria-hidden /> : <HouseIcon aria-hidden />}
            {back.label}
          </Link>
        )}
        <div className={cn("grid gap-3", nextLessonHref && "sm:grid-cols-2")}>
          <Button size="lg" variant="outline" className="h-auto min-h-12 w-full py-2 whitespace-normal" onClick={onPlayAgain}>
            <RotateCcwIcon aria-hidden />
            {t("playAgain")}
          </Button>
          {nextLessonHref && (
            <Link
              href={homeHref}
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

/** ดาว 3 ดวง (ดวงกลางใหญ่ยกขึ้น) — ตกแต่ง: จำนวนดาวบอกเป็นข้อความข้างใต้แล้ว
 *  บนการ์ดฟ้า: ดาวว่าง = ขาวจาง + ขอบขาว · onCard (กล่อง "ผลเกม"): ดาวว่าง = พื้นเทาจาง + ขอบสี muted-foreground
 *  (เห็นชัดทั้งสว่าง/มืด — แชททดสอบ: โหมดมืดเดิมใช้สี muted/border แทบมองไม่เห็น) */
function Stars({ stars, onCard = false }: { stars: number; onCard?: boolean }) {
  return (
    <span aria-hidden className="flex items-end gap-1">
      {Array.from({ length: MAX_STARS }, (_, i) => (
        <StarIcon
          key={i}
          strokeWidth={1.5}
          className={cn(
            i === 1 ? "mb-2 size-14" : "size-10",
            i < stars
              ? cn("fill-[#ffc531]", onCard ? "text-[#e0a800]" : "text-[#ffe7a0]")
              : onCard
                ? "fill-muted-foreground/20 text-muted-foreground"
                : "fill-white/20 text-white/60",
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
          className={cn("aspect-[4/3] w-full rounded-xl", imageFitClass(card.image))}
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
