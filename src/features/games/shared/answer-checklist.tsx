"use client";

import { CircleCheckIcon, CircleDashedIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { AudioButton } from "@/features/audio/audio-button";
import { MAX_SPEECH_ATTEMPTS } from "@/features/speech/speech-check-state";
import { cn } from "@/lib/utils";

/** ชิ้นส่วนของเกมตอบอิสระ (Opinion Speaking 13.7.0b · Short Writing 13.7.0c) */

export type Requirement = { key: string; met: boolean | undefined; label: React.ReactNode };

/** "คำว่า dog" ในรายการที่คำตอบต้องมี */
export function WordRequirement({ word }: { word: string }) {
  const t = useTranslations("game");
  return (
    <>
      {t("opinionHasWord")}{" "}
      <span lang="en" className="font-heading font-bold text-primary">
        {word}
      </span>
    </>
  );
}

/** รายการที่คำตอบต้องมี + ผลของคำตอบล่าสุด (answer = null → ยังไม่ได้ตอบ) */
export function AnswerChecklist({
  ref,
  requirements,
  answer,
  tries,
  done,
  feedbackId,
}: {
  /** ที่รายการ ไม่ใช่ทั้งกล่อง — กล่องมีคำตอบซ้ำข้างใน ยาวกว่าจอได้ (เลื่อนแล้วรายการหลุดจอ · แชททดสอบ 13.7.0c) */
  ref?: React.Ref<HTMLUListElement>;
  requirements: readonly Requirement[];
  answer: string | null;
  tries: number;
  done: boolean;
  feedbackId: string;
}) {
  const t = useTranslations("game");
  return (
    <div className="flex flex-col gap-2 rounded-2xl border bg-card px-4 py-3">
      <p className="text-base font-semibold">{t("opinionChecklist")}</p>
      <ul ref={ref} className="flex scroll-my-4 flex-col gap-1">
        {requirements.map(({ key, met, label }) => (
          <li key={key} className="flex items-center gap-2 text-base">
            {met ? <CircleCheckIcon className="size-5 shrink-0 text-success" aria-hidden /> : <CircleDashedIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />}
            <span>{label}</span>
            {answer !== null && <span className={cn("ml-auto shrink-0 text-sm font-semibold", met ? "text-success" : "text-destructive")}>{t(met ? "opinionDone" : "opinionMissing")}</span>}
          </li>
        ))}
      </ul>
      {/* role=status อยู่ในหน้าตลอด → screen reader อ่านผลทุกครั้งที่ตอบ */}
      <div id={feedbackId} role="status" className={answer !== null ? "flex flex-col gap-1 border-t pt-2 text-base" : "sr-only"}>
        {answer !== null && (
          <>
            <p>
              {t("opinionYouSaid")}{" "}
              <span lang="en" className="font-semibold break-words whitespace-pre-line">
                {answer}
              </span>
            </p>
            {!done && <p className="font-semibold">{t("opinionTryAgain", { tries, max: MAX_SPEECH_ATTEMPTS })}</p>}
          </>
        )}
      </div>
    </div>
  );
}

/** คำตอบตัวอย่างหลังจบข้อ */
export function SampleAnswer({ sentences }: { sentences: readonly { en: string; th: string; thaiPhonetic: string; audio?: string }[] }) {
  const t = useTranslations("game");
  return (
    <div className="flex flex-col gap-2 rounded-2xl border-2 border-primary/30 bg-card px-4 py-3">
      <p className="text-sm text-muted-foreground">{t("opinionSample")}</p>
      {sentences.map((sentence, i) => (
        <div key={i} className="flex items-start gap-3">
          {sentence.audio && <AudioButton path={sentence.audio} speed="normal" label={t("opinionSample")} className="shrink-0" />}
          <div className="min-w-0">
            <p lang="en" className="text-lg font-semibold">
              {sentence.en}
            </p>
            <p className="text-sm text-muted-foreground">{sentence.thaiPhonetic}</p>
            <p className="text-base">{sentence.th}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
