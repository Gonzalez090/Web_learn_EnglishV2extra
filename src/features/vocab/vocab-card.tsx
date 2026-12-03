"use client";

import { EyeIcon, EyeOffIcon, ImageIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { mediaUrl } from "@/features/media/media-url";
import { SpeechCheck } from "@/features/speech/speech-check";
import { cn } from "@/lib/utils";

import type { VocabCardData, VocabTextMode } from "./vocab-card-data";

/**
 * การ์ดคำศัพท์ (spec "UI/UX" + "หลักการภาพ"): ภาพใหญ่เป็นจุดเด่น → ปุ่มฟังคำ (ลำโพง/เต่า) → คำ/คำอ่าน/คำแปล
 * → ประโยคตัวอย่าง + ปุ่มฟัง → ช่อง actions (ปุ่มไมค์ 6.3)
 * textMode "reveal" (Stage 1–3): ซ่อนตัวหนังสือไว้ กด "ดูคำ" เพื่อเปิด · "always" (Stage 4+): แสดงเลย
 * ยังไม่มีภาพ → placeholder (ไอคอนรูปภาพ + คำ) ตาม spec · เปลี่ยนคำ → ใส่ key={card.id} ให้สถานะ "ดูคำ" เริ่มใหม่
 */
export function VocabCard({
  card,
  textMode,
  speak = false,
  onSpeakDone,
  actions,
  className,
}: {
  card: VocabCardData;
  textMode: VocabTextMode;
  /** มีข้อพูดคำนี้ (โหมดตรวจ) — โหมดซ่อนจะไม่เฉลยคำในกล่อง feedback จนกว่าจะกด "ดูคำ" */
  speak?: boolean;
  onSpeakDone?: React.ComponentProps<typeof SpeechCheck>["onDone"];
  /** ปุ่มไมค์พูดตาม (6.3) หรือปุ่มอื่นของบทเรียน */
  actions?: React.ReactNode;
  className?: string;
}) {
  const t = useTranslations("vocab");
  const [revealed, setRevealed] = useState(false);
  const textId = useId();
  const showText = textMode === "always" || revealed;
  const imageSrc = card.image ? mediaUrl(card.image.path) : null;
  // โหมดซ่อน: ชื่อปุ่มฟัง (aria-label + tooltip) และ alt ของภาพต้องไม่เฉลยคำ/ประโยค
  const wordLabel = showText ? card.word : t("hiddenWord");
  const sentenceLabel = showText ? card.exampleSentence.en : t("exampleSentence");

  return (
    <article aria-label={t("cardLabel")} className={cn("flex w-full max-w-xl flex-col gap-5 rounded-3xl border bg-card p-4 text-card-foreground shadow-sm md:p-6", className)}>
      <figure className="overflow-hidden rounded-2xl bg-muted">
        {card.image && imageSrc ? (
          <Image
            src={imageSrc}
            alt={showText ? card.word : t("hiddenImageAlt")}
            width={card.image.width}
            height={card.image.height}
            unoptimized
            priority
            className="aspect-[4/3] w-full object-contain"
          />
        ) : (
          <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 text-muted-foreground">
            <ImageIcon className="size-16" aria-hidden />
            {/* spec: placeholder = ไอคอน + คำ · โหมดซ่อน (Stage 1–3) ไม่โชว์คำจนกว่าจะกด "ดูคำ" (ผู้ใช้เลือก) */}
            {showText && (
              <span lang="en" className="font-heading text-2xl font-bold text-foreground">
                {card.word}
              </span>
            )}
            <span className="text-sm">{t("noImage")}</span>
          </div>
        )}
      </figure>

      <div className="flex flex-col items-center gap-2">
        <p className="text-base font-semibold">{t("listenWord")}</p>
        <div className="flex gap-4">
          <AudioButton path={card.audio.word} speed="normal" label={wordLabel} />
          <AudioButton path={card.audio.wordSlow} speed="slow" label={wordLabel} />
        </div>
      </div>

      {textMode === "reveal" && (
        <Button
          size="lg"
          variant="outline"
          className="self-center"
          aria-expanded={revealed}
          aria-controls={textId}
          onClick={() => setRevealed((value) => !value)}
        >
          {revealed ? <EyeOffIcon aria-hidden /> : <EyeIcon aria-hidden />}
          {revealed ? t("hideText") : t("showText")}
        </Button>
      )}

      <div id={textId} hidden={!showText} className="flex flex-col items-center gap-1 text-center">
        <p lang="en" className="font-heading text-4xl font-bold">
          {card.word}
        </p>
        <p className="text-lg text-muted-foreground">{card.thaiPhonetic}</p>
        <p className="text-xl">{card.thaiMeaning}</p>
      </div>

      <section aria-labelledby={`${textId}-sentence`} className="flex flex-col gap-3 rounded-2xl bg-muted/50 p-4">
        <h3 id={`${textId}-sentence`} className="text-base font-semibold">
          {t("exampleSentence")}
        </h3>
        <div className="flex gap-4">
          <AudioButton path={card.audio.sentence} speed="normal" label={sentenceLabel} />
          <AudioButton path={card.audio.sentenceSlow} speed="slow" label={sentenceLabel} />
        </div>
        {showText && (
          <div className="flex flex-col gap-1">
            <p lang="en" className="text-lg">
              {card.exampleSentence.en}
            </p>
            <p className="text-base text-muted-foreground">{card.exampleSentence.th}</p>
          </div>
        )}
      </section>

      {speak && (
        <SpeechCheck
          expected={card.word}
          accepted={card.substitutes}
          audioPath={card.audio.word}
          audioSlowPath={card.audio.wordSlow}
          revealAnswer={showText}
          onDone={onSpeakDone}
        />
      )}
      {actions && <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>}
    </article>
  );
}
