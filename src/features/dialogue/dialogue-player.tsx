"use client";

import { ArrowRightIcon, CheckIcon, MessagesSquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabTextMode } from "@/features/vocab/vocab-card-data";

import { DialogueBubble } from "./dialogue-bubble";
import type { DialogueTurnView } from "./dialogue-view";

/**
 * ตัวเล่นบทสนทนา (spec "บทสนทนา" · 8.1): แสดงทีละเทิร์นแบบแชท (เทิร์นก่อนหน้ายังอยู่ เลื่อนดูได้)
 * เทิร์นตัวละคร → เล่นเสียงเองตอนขึ้น (เบราว์เซอร์ไม่ให้เล่น = กดปุ่มฟังเอง) · เทิร์นผู้เรียน → ไม่เล่นเอง (ไม่เฉลย) + คำแนะนำ "ตาคุณ"
 * 8.1: ทุกเทิร์นกด "ต่อไป" · เทิร์นสุดท้าย "จบบทสนทนา" → onFinish — 8.2 เปลี่ยนเทิร์นผู้เรียนเป็นปุ่มไมค์ตรวจคำตอบ
 * รายการเป็น role="log" (screen reader อ่านเทิร์นที่เพิ่ม) · โฟกัสอยู่ที่ปุ่ม "ต่อไป" (ไม่ย้าย) · เทิร์นใหม่เลื่อนเข้ามาในจอ
 */

const PROMPT_AUDIO_ID = "dialogue-turn";

export function DialoguePlayer({
  turns,
  textMode,
  onFinish,
}: {
  turns: readonly DialogueTurnView[];
  textMode: VocabTextMode;
  onFinish: () => void;
}) {
  const t = useTranslations("dialogue");
  const [count, setCount] = useState(1);
  const logRef = useRef<HTMLOListElement>(null);
  const current = turns[count - 1];
  const last = count >= turns.length;
  const autoSrc = current?.kind === "character" ? mediaUrl(current.audio) : null;

  // เทิร์นใหม่: เลื่อนเข้ามาในจอ + เล่นเสียงตัวละคร
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    logRef.current?.lastElementChild?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    if (autoSrc) void getAudioPlayer().play(autoSrc, { id: PROMPT_AUDIO_ID });
  }, [count, autoSrc]);

  useEffect(() => () => stopAllAudio(), []);

  if (!current) return null;

  return (
    <section aria-labelledby="dialogue-title" className="flex flex-col gap-4">
      <h2 id="dialogue-title" className="flex items-center gap-2 font-heading text-xl font-bold">
        <MessagesSquareIcon className="size-6 text-primary" aria-hidden />
        {t("title")}
      </h2>

      {/* scroll-mb ที่ปุ่มทุกตัว: กด Tab แล้วเบราว์เซอร์เลื่อนตามปุ่ม — เว้นที่ให้แถบ "ต่อไป" ที่ลอยติดล่างจอ ไม่บังปุ่มที่โฟกัส
          (แชททดสอบ 8.1: WCAG 2.4.11 — scroll-mb ที่ li ช่วยแค่ตอนเลื่อนเทิร์นใหม่) */}
      <ol ref={logRef} role="log" aria-label={t("title")} className="flex flex-col gap-6 [&_a]:scroll-mb-40 [&_button]:scroll-mb-40">
        {turns.slice(0, count).map((turn, index) => (
          <DialogueBubble key={turn.id} turn={turn} textMode={textMode} active={index === count - 1} />
        ))}
      </ol>

      <div className="sticky bottom-0 z-10 -mx-1 flex flex-col gap-2 bg-background/95 px-1 py-3 backdrop-blur">
        {current.kind === "learner" && <p className="text-center text-base font-medium">{t("learnerHint")}</p>}
        <div className="flex items-center gap-3">
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{t("progress", { current: count, total: turns.length })}</span>
          <Button
            size="lg"
            className="flex-1"
            onClick={() => {
              stopAllAudio();
              if (last) onFinish();
              else setCount((value) => value + 1);
            }}
          >
            {last ? <CheckIcon aria-hidden /> : <ArrowRightIcon aria-hidden />}
            {last ? t("finish") : t("next")}
          </Button>
        </div>
      </div>
    </section>
  );
}
