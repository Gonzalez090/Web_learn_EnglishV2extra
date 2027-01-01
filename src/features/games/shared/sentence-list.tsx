"use client";

import { useTranslations } from "next-intl";

import { AudioButton } from "@/features/audio/audio-button";
import type { LessonStory } from "@/features/curriculum/lesson.schema";
import { cn } from "@/lib/utils";

/**
 * ประโยคของเรื่อง + ปุ่มฟังทีละประโยค (Story Quiz · บทพูดของ Listening Comprehension)
 * evidence = ประโยคที่มีคำตอบ (แถบเหลืองหลังตอบผิด) · current = ประโยคที่กำลังเล่นทั้งเรื่อง (กรอบสีหลัก)
 */
export function SentenceList({
  sentences,
  evidence,
  current = null,
  showTranslation,
}: {
  sentences: LessonStory["sentences"];
  evidence: number | null;
  current?: number | null;
  showTranslation: boolean;
}) {
  const t = useTranslations("game");
  return (
    <ol className="flex flex-col gap-2">
      {sentences.map((sentence, i) => {
        const marked = evidence === i;
        return (
          <li
            key={i}
            aria-current={current === i ? "true" : undefined}
            className={cn(
              "flex items-start gap-3 rounded-xl border-2 px-2 py-1.5 transition-colors motion-reduce:transition-none",
              marked ? "border-warning bg-warning-soft" : current === i ? "border-primary/60 bg-primary-soft" : "border-transparent",
            )}
          >
            <AudioButton path={sentence.audio} speed="normal" label={t("storySentence", { n: i + 1 })} className="shrink-0" />
            <div className="min-w-0 pt-2">
              {marked && <span className="sr-only">{t("storyEvidence")}: </span>}
              <p lang="en" className="text-lg leading-relaxed">
                {sentence.en}
              </p>
              {showTranslation && (
                <>
                  <p className="text-sm text-muted-foreground">{sentence.thaiPhonetic}</p>
                  <p className="text-base">{sentence.th}</p>
                </>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
