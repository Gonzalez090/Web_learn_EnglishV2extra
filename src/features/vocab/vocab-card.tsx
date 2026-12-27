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

import { imageFitClass, type VocabCardData, type VocabTextMode } from "./vocab-card-data";

/**
 * การ์ดคำศัพท์ (spec "UI/UX" + "หลักการภาพ"): ภาพใหญ่เป็นจุดเด่น → ปุ่มฟังคำ (ลำโพง/เต่า) → คำ/คำอ่าน/คำแปล
 * → ประโยคสั้น/วลีสองคำ (ถ้ามี · 13.3.2c) → ประโยคตัวอย่าง + ปุ่มฟัง → ช่อง actions (ปุ่มไมค์ 6.3)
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
  // Stage 4+ = ประโยคต่อเนื่อง · Stage 3 = ประโยคสั้น (practiceSentence) · Stage 2 = วลีสองคำ
  const phraseTitle = card.practiceSentence?.linked ? t("linkedSentence") : card.practiceSentence ? t("shortSentence") : t("twoWordPhrase");
  const phraseLabel = showText && card.phrase ? card.phrase.en : phraseTitle;

  return (
    <article aria-label={t("cardLabel")} className={cn("flex w-full max-w-xl flex-col gap-4", className)}>
      {/* 6.8.6: ภาพใหญ่เต็มการ์ด + แถบ "ดูคำ" ลอยบนภาพ (โหมดซ่อน) — spec UI/UX "แนวหน้าตา" */}
      <figure className="relative overflow-hidden rounded-3xl bg-muted shadow-[0_16px_34px_rgb(16_24_40/0.14)]">
        {card.image && imageSrc ? (
          <Image
            src={imageSrc}
            alt={showText ? card.word : t("hiddenImageAlt")}
            width={card.image.width}
            height={card.image.height}
            unoptimized
            priority
            className={cn("aspect-[4/3] w-full", imageFitClass(card.image))}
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
        {textMode === "reveal" && (
          // จอแคบ (< sm): แถบอยู่ใต้ภาพ ไม่ลอยทับ (แชททดสอบ 6.8.6: บังภาพ 44–57%) · sm ขึ้นไปลอยบนขอบล่างของภาพ
          <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-card py-2 pr-2 pl-4 text-card-foreground sm:absolute sm:inset-x-3 sm:bottom-3 sm:rounded-2xl sm:bg-card/90 sm:shadow-card sm:backdrop-blur">
            <span className="text-base">{t("guessHint")}</span>
            <Button
              size="lg"
              className="bg-foreground text-background shadow-none hover:bg-foreground/90"
              aria-expanded={revealed}
              aria-controls={textId}
              onClick={() => setRevealed((value) => !value)}
            >
              {revealed ? <EyeOffIcon aria-hidden /> : <EyeIcon aria-hidden />}
              {revealed ? t("hideText") : t("showText")}
            </Button>
          </figcaption>
        )}
      </figure>

      {/* ปุ่มฟังคำ: ปุ่มใหญ่มีคำกำกับ — ฟัง (เด่น) + ฟังช้า */}
      <div role="group" aria-label={t("listenWord")} className="grid grid-cols-[1.4fr_1fr] gap-3">
        <AudioButton path={card.audio.word} speed="normal" label={wordLabel} variant="labeled" />
        <AudioButton path={card.audio.wordSlow} speed="slow" label={wordLabel} variant="labeled" />
      </div>

      <div id={textId} hidden={!showText} className="surface flex flex-col items-center gap-1 p-4 text-center">
        <p lang="en" className="font-heading text-4xl font-bold">
          {card.word}
        </p>
        <p className="text-lg text-muted-foreground">{card.thaiPhonetic}</p>
        <p className="text-xl">{card.thaiMeaning}</p>
      </div>

      {card.phrase && (
        // 13.3.2c: ประโยคสั้น (Stage 3) / วลีสองคำ (Stage 2) ที่เกมใช้ — ฟังได้ก่อน · ตัวหนังสือซ่อนจนกด "ดูคำ" เหมือนส่วนอื่น
        <section aria-labelledby={`${textId}-phrase`} className="surface flex flex-col gap-3 p-4">
          <h3 id={`${textId}-phrase`} className="text-base font-semibold">
            {phraseTitle}
          </h3>
          <div className="flex gap-4">
            <AudioButton path={card.audio.phrase} speed="normal" label={phraseLabel} />
            <AudioButton path={card.audio.phraseSlow} speed="slow" label={phraseLabel} />
          </div>
          {showText && (
            <div className="flex flex-col gap-1">
              <p lang="en" className="text-lg">
                {card.phrase.en}
              </p>
              <p className="text-base text-muted-foreground">{card.phrase.thaiPhonetic}</p>
              <p className="text-base text-muted-foreground">{card.phrase.th}</p>
            </div>
          )}
        </section>
      )}

      <section aria-labelledby={`${textId}-sentence`} className="surface flex flex-col gap-3 p-4">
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
