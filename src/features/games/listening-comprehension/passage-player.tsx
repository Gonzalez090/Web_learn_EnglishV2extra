"use client";

import { FileTextIcon, PauseIcon, PlayIcon, SkipBackIcon, SkipForwardIcon, TurtleIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import type { LessonListening } from "@/features/curriculum/lesson.schema";
import { mediaUrl } from "@/features/media/media-url";

import { SentenceList } from "../shared/sentence-list";
import type { TextQuizView } from "../shared/text-quiz";
import { usePassagePlayer } from "./use-passage-player";

/** สุดทางแล้ว: aria-disabled ไม่ใช่ disabled — ปุ่ม disabled ทำโฟกัสคีย์บอร์ดหลุดไป <body> (แชททดสอบ 13.7.0a) */
const EDGE_BUTTON = "aria-disabled:cursor-not-allowed aria-disabled:opacity-40";

/** กล่องฟังเรื่อง: เล่น/หยุด · ย้อน/ข้าม 1 ประโยค · ฟังช้า · บทพูด (เปิดได้เมื่อฟังครบทุกประโยค หรือเสียงมีไม่ครบ/เล่นไม่ได้) */
export function PassagePlayer({ listening, evidence, showTranslation, translationButton }: { listening: LessonListening } & TextQuizView) {
  const t = useTranslations("game");
  const tAudio = useTranslations("audio");
  const titleId = useId();
  const [showTranscript, setShowTranscript] = useState(false);
  const { sentences, title } = listening;
  const player = usePassagePlayer(sentences.map((sentence) => sentence.audio));
  const complete = sentences.every((sentence) => mediaUrl(sentence.audio));
  const canRead = player.heard || !complete || player.error !== null || showTranscript;
  const playLabel = player.active ? "listeningPause" : player.started ? "listeningResume" : player.heard ? "listeningAgain" : "listeningPlay";

  return (
    <section aria-labelledby={titleId} className="surface flex flex-col gap-4 px-4 py-4">
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">{t("listeningLabel")}</p>
        <h3 id={titleId} lang="en" className="font-heading text-xl font-bold">
          {title.en}
        </h3>
        <p className="text-base text-muted-foreground">{title.th}</p>
      </div>

      {complete ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-center gap-3">
            <Button variant="outline" size="icon" aria-label={t("listeningPrevious")} title={t("listeningPrevious")} aria-disabled={player.position === 0} className={EDGE_BUTTON} onClick={() => player.move(-1)}>
              <SkipBackIcon aria-hidden />
            </Button>
            <Button size="lg" className="min-w-40" onClick={player.toggle}>
              {player.active ? <PauseIcon aria-hidden /> : <PlayIcon aria-hidden />}
              {t(playLabel)}
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label={t("listeningNext")}
              title={t("listeningNext")}
              aria-disabled={player.position === sentences.length - 1}
              className={EDGE_BUTTON}
              onClick={() => player.move(1)}
            >
              <SkipForwardIcon aria-hidden />
            </Button>
          </div>
          <div className="flex gap-1" aria-hidden>
            {sentences.map((_, i) => (
              <span key={i} className={i <= player.position && player.started ? "h-2 flex-1 rounded-full bg-primary" : "h-2 flex-1 rounded-full bg-muted-foreground/50"} />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted-foreground">{t("listeningProgress", { current: player.position + 1, total: sentences.length })}</p>
            <Button variant={player.slow ? "secondary" : "outline"} size="sm" aria-pressed={player.slow} onClick={player.toggleSlow}>
              <TurtleIcon aria-hidden />
              {t("listeningSlow")}
            </Button>
          </div>
          {player.error && (
            <p role="alert" className="text-sm text-destructive">
              {tAudio(`errors.${player.error}`)}
            </p>
          )}
        </div>
      ) : (
        <p className="text-base">{t("listeningNoAudio")}</p>
      )}

      {canRead ? (
        <div className="flex flex-wrap gap-2">
          <Button variant={showTranscript ? "secondary" : "outline"} size="sm" aria-pressed={showTranscript} onClick={() => setShowTranscript((value) => !value)}>
            <FileTextIcon aria-hidden />
            {t("listeningTranscript")}
          </Button>
          {showTranscript && translationButton}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{t("listeningTranscriptLocked")}</p>
      )}
      {showTranscript && (
        <SentenceList sentences={sentences} evidence={evidence} current={player.active ? player.position : null} showTranslation={showTranslation} />
      )}
    </section>
  );
}
