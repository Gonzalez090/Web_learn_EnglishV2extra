"use client";

import { ArrowRightIcon, CircleCheckIcon, CircleXIcon, ImageIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { picturesClash, shuffle } from "@/features/games/shared/picture-rounds";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

/**
 * โหมดกดเลือกแทนข้อพูด (spec "การพูด": เบราว์เซอร์ไม่รองรับ/ไม่อนุญาต/ไม่มีไมค์ → ข้ามไปกดเลือกคำตอบ ไม่ให้ค้าง)
 * ฟังคำ → เลือกความหมาย (ภาพ + คำไทย — ไม่มีตัวหนังสืออังกฤษ ใช้ได้ทุก stage) · ตอบได้ครั้งเดียว · ถูก/ผิดบอกด้วยสี + ไอคอน + ข้อความ
 * ไม่ไปข้อถัดไปเอง — กด "ไปต่อ" → onDone
 */
export function SpeakChoice({
  card,
  lessonCards,
  reason,
  onDone,
}: {
  card: VocabCardData;
  /** คำทั้งหมดในบท (สุ่มตัวเลือกจากนี้) */
  lessonCards: readonly VocabCardData[];
  /** ทำไมเป็นโหมดกดเลือก: เบราว์เซอร์ไม่รองรับ (แนะนำ Chrome/Edge) หรือไมค์ใช้ไม่ได้ */
  reason: "unsupported" | "mic";
  onDone: (correct: boolean) => void;
}) {
  const t = useTranslations("lesson.choice");
  // สุ่มครั้งเดียวต่อข้อ (ผู้เรียกใส่ key ตามคำ) — render ซ้ำแล้วตัวเลือกไม่สลับที่
  const [options] = useState(() => pickChoiceOptions(card, lessonCards));
  const [picked, setPicked] = useState<string | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const correct = picked === card.id;

  useEffect(() => {
    if (picked !== null) continueRef.current?.focus();
  }, [picked]);

  return (
    <section aria-label={t("prompt")} className="flex w-full flex-col gap-4 rounded-3xl border bg-card p-4 text-card-foreground shadow-sm md:p-6">
      <p className="rounded-2xl bg-muted p-3 text-base">{t(reason === "unsupported" ? "browserUnsupported" : "micUnavailable")}</p>
      <div className="flex justify-center gap-4">
        <AudioButton path={card.audio.word} speed="normal" label={t("thisWord")} />
        <AudioButton path={card.audio.wordSlow} speed="slow" label={t("thisWord")} />
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {options.map((option) => {
          const isAnswer = option.id === card.id;
          const state = picked === null ? "idle" : isAnswer ? "answer" : option.id === picked ? "wrong" : "other";
          const imageSrc = option.image ? mediaUrl(option.image.path) : null;
          return (
            <li key={option.id}>
              <button
                type="button"
                aria-disabled={picked !== null}
                onClick={() => picked === null && setPicked(option.id)}
                className={cn(
                  "flex h-full min-h-14 w-full flex-col items-center gap-2 rounded-2xl border-2 p-3 text-lg font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none",
                  state === "idle" && "hover:border-primary hover:bg-muted",
                  state === "answer" && "border-emerald-700 bg-emerald-50 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100",
                  state === "wrong" && "border-destructive bg-destructive/5",
                  state === "other" && "opacity-60",
                )}
              >
                {option.image && imageSrc ? (
                  <Image src={imageSrc} alt="" width={option.image.width} height={option.image.height} unoptimized className="aspect-[4/3] w-full rounded-xl object-contain" />
                ) : (
                  <ImageIcon className="size-8 text-muted-foreground" aria-hidden />
                )}
                <span className="flex items-center gap-1.5">
                  {state === "answer" && <CircleCheckIcon className="size-5" aria-hidden />}
                  {state === "wrong" && <CircleXIcon className="size-5 text-destructive" aria-hidden />}
                  {option.thaiMeaning}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {picked !== null && (
        <>
          <p role={correct ? "status" : "alert"} className="flex items-center justify-center gap-2 text-center text-lg font-bold">
            {correct ? <CircleCheckIcon className="size-6 text-emerald-700 dark:text-emerald-400" aria-hidden /> : <CircleXIcon className="size-6 text-destructive" aria-hidden />}
            {correct ? t("correct") : t("wrong", { answer: card.thaiMeaning })}
          </p>
          {!correct && <p className="text-center text-base font-semibold">{t("review")}</p>}
          <Button ref={continueRef} size="lg" className="self-center" onClick={() => onDone(correct)}>
            {t("continue")}
            <ArrowRightIcon aria-hidden />
          </Button>
        </>
      )}
    </section>
  );
}

/**
 * ตัวเลือก: คำที่ถูก + คำอื่นในบท (ความหมายไม่ซ้ำกัน) สูงสุด 2 คำ · สลับตำแหน่ง (เรียกครั้งเดียวต่อข้อ)
 * ตัวเลือกมีภาพ → ใช้กฎเกมรูป (picturesClash: tag look-alike-* เดียวกัน/ภาพไฟล์เดียวกัน ห้ามอยู่ข้อเดียวกัน — แชททดสอบ 13.2.6b)
 * คำในบทชนกันมากจนได้ไม่ครบ 2 → เติมด้วยคำที่ความหมายไม่ซ้ำ (เหมือนเดิม) ดีกว่าตัวเลือกน้อยลง
 */
export function pickChoiceOptions(card: VocabCardData, cards: readonly VocabCardData[], random: () => number = Math.random): VocabCardData[] {
  const pool = shuffle(
    cards.filter((other) => other.id !== card.id && other.thaiMeaning !== card.thaiMeaning),
    random,
  );
  const distractors: VocabCardData[] = [];
  for (const strict of [true, false]) {
    for (const candidate of pool) {
      if (distractors.length >= 2) break;
      if (distractors.some((d) => d.id === candidate.id || d.thaiMeaning === candidate.thaiMeaning)) continue;
      if (strict && (picturesClash(candidate, card) || distractors.some((d) => picturesClash(d, candidate)))) continue;
      distractors.push(candidate);
    }
  }
  return shuffle([card, ...distractors], random);
}
