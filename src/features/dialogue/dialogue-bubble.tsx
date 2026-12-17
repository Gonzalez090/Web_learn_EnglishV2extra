"use client";

import { CircleCheckIcon, CircleMinusIcon, EyeIcon, EyeOffIcon, ImageIcon, LanguagesIcon, SpeechIcon, UserRoundIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabTextMode } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import { DIALOGUE_SLOW_RATE, type DialogueLearnerResult, type DialogueTurnView } from "./dialogue-view";

/**
 * 1 เทิร์นของบทสนทนา (spec "บทสนทนา" · 8.1): ภาพฉาก (ทุกเทิร์น — ยังไม่มีภาพ = placeholder) + chat bubble
 * ตัวละคร = ซ้าย (วงกลมอักษรแรกของชื่อ) · ผู้เรียน = ขวา ("คุณ") · ปุ่มทุกเทิร์น: ฟังซ้ำ / ฟังช้า (rate 0.85) / ดูคำแปล / ดูคำอ่านไทย
 * textMode "reveal" (Stage 2–3 — ผู้ใช้เลือก 2026-12-09): ซ่อนประโยคอังกฤษ กด "ดูประโยค" เปิดได้ · "always" (Stage 4+): แสดงเลย
 * ชื่อปุ่มฟังตอนซ่อนประโยค = "ประโยคนี้" (ไม่เฉลยตัวหนังสือ) · active = เทิร์นล่าสุด (กรอบเน้น)
 * alt ภาพฉาก = "ภาพฉากประกอบ" (ไม่ใช้คำแปล — ไม่เฉลยก่อนกด "ดูคำแปล" · แชททดสอบ 8.1) — ถ้าเนื้อหามีคำบรรยายฉากค่อยใช้ใน 8.3
 */
export function DialogueBubble({
  turn,
  textMode,
  alwaysShowThai = false,
  active,
  result,
  showScene = true,
  retried = false,
}: {
  turn: DialogueTurnView;
  textMode: VocabTextMode;
  /** สถานที่สถานะ listen: คำแปลไทยแสดงตลอด (ไม่มีปุ่มซ่อน — spec "แผนที่เมือง") */
  alwaysShowThai?: boolean;
  active: boolean;
  /** เทิร์นผู้เรียนที่พูดแล้ว (8.2) → ป้ายผลใต้ bubble */
  result?: DialogueLearnerResult;
  /** false = ไม่แสดงกรอบภาพฉาก (เกม Mini Role-play: bubble ผู้เรียน / โหมดกดเลือกรูป — 13.3.6b) */
  showScene?: boolean;
  /** ผ่านหลังพูดผิดก่อน (เกม Mini Role-play) → ป้าย "ลองใหม่แล้วผ่าน" แยกจากผ่านครั้งแรก */
  retried?: boolean;
}) {
  const t = useTranslations("dialogue");
  const textId = useId();
  const [revealed, setRevealed] = useState(false);
  const [showThai, setShowThai] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(false);
  const learner = turn.kind === "learner";
  const showText = textMode === "always" || revealed;
  const label = showText ? turn.text : t("thisLine");
  const src = turn.image ? mediaUrl(turn.image.path) : null;
  const name = learner ? t("you") : (turn.speaker?.name ?? "");

  return (
    // scroll-mb: แถบ "ต่อไป" ลอยติดล่างจอ — เลื่อนเทิร์นใหม่เข้ามาแล้วไม่ให้แถบบังปุ่มของเทิร์น
    <li className={cn("flex scroll-mb-40 flex-col gap-2", learner ? "items-end" : "items-start")}>
      {showScene && (
        <div className="w-full max-w-sm overflow-hidden rounded-2xl border bg-muted">
          {src && turn.image ? (
            <Image
              src={src}
              alt={t("scene")}
              width={turn.image.width}
              height={turn.image.height}
              unoptimized
              className="aspect-[4/3] w-full object-cover"
            />
          ) : (
            // ไม่มีภาพ → แถบเล็ก (ไม่กินที่ 4:3 ทุกเทิร์น — แชททดสอบ 13.2.3a)
            <span role="img" aria-label={t("noScene")} className="flex h-11 w-full items-center justify-center gap-2 text-muted-foreground">
              <ImageIcon className="size-5" aria-hidden />
              <span aria-hidden className="text-sm">
                {t("noScene")}
              </span>
            </span>
          )}
        </div>
      )}

      <div className={cn("flex max-w-full items-end gap-2", learner && "flex-row-reverse")}>
        <span
          aria-hidden
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full font-heading text-base font-bold",
            learner ? "bg-primary text-primary-foreground" : "bg-speak-soft text-foreground",
          )}
        >
          {learner ? <UserRoundIcon className="size-5" /> : name.slice(0, 1)}
        </span>
        <div
          className={cn(
            "flex min-w-0 flex-col gap-1 rounded-3xl px-4 py-3 shadow-sm",
            learner ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md border bg-card",
            active && "ring-2 ring-ring ring-offset-2 ring-offset-background",
          )}
        >
          <span className={cn("text-sm font-semibold", learner ? "text-primary-foreground/90" : "text-muted-foreground")}>{name}</span>
          <p id={textId} lang={showText ? "en" : undefined} className={cn("[overflow-wrap:anywhere]", showText ? "text-lg font-semibold" : "text-base italic")}>
            {showText ? turn.text : t("textHidden")}
          </p>
          {showPhonetic && <p className="text-base">{turn.thaiPhonetic}</p>}
          {(showThai || alwaysShowThai) && <p className="text-base">{turn.thai}</p>}
        </div>
      </div>

      {result && (
        <p
          className={cn(
            "flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold",
            result.outcome === "passed" ? "bg-success-soft text-success" : "bg-muted text-muted-foreground",
          )}
        >
          {result.outcome === "passed" ? <CircleCheckIcon className="size-4" aria-hidden /> : <CircleMinusIcon className="size-4" aria-hidden />}
          {result.outcome === "passed"
            ? t(retried ? "resultPassedRetry" : "resultPassed", { score: result.score ?? 0 })
            : result.outcome === "failed"
              ? t("resultFailed")
              : t("resultUnavailable")}
        </p>
      )}

      <div role="group" aria-label={learner ? t("toolsLabelYou") : t("toolsLabel", { name })} className={cn("flex flex-wrap gap-2", learner ? "justify-end" : "justify-start")}>
        <AudioButton path={turn.audio} speed="normal" label={label} />
        <AudioButton path={turn.audio} speed="slow" rate={DIALOGUE_SLOW_RATE} label={label} />
        {textMode === "reveal" && (
          <Button variant="outline" aria-expanded={revealed} aria-controls={textId} onClick={() => setRevealed((value) => !value)}>
            {revealed ? <EyeOffIcon aria-hidden /> : <EyeIcon aria-hidden />}
            {revealed ? t("hideText") : t("showText")}
          </Button>
        )}
        {!alwaysShowThai && (
          <Button variant="outline" aria-pressed={showThai} onClick={() => setShowThai((value) => !value)}>
            <LanguagesIcon aria-hidden />
            {t("translation")}
          </Button>
        )}
        <Button variant="outline" aria-pressed={showPhonetic} onClick={() => setShowPhonetic((value) => !value)}>
          <SpeechIcon aria-hidden />
          {t("phonetic")}
        </Button>
      </div>
    </li>
  );
}
