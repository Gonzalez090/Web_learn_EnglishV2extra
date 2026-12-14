"use client";

import { ArrowLeftIcon, CircleCheckIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { DialoguePlayer } from "@/features/dialogue/dialogue-player";
import type { DialogueLearnerResult, DialogueTurnView } from "@/features/dialogue/dialogue-view";
import { localDateKey } from "@/features/progress/save-game-results";
import type { VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { RelationshipLevel } from "./place-status";

/**
 * คุย 1 หัวข้อในสถานที่ (spec "แผนที่เมือง" · 13.2.3f) — ใช้ตัวเล่นบทสนทนาเดียวกับบทเรียน
 * listen: คำแปลไทยแสดงตลอด + ไมค์โหมด repeat ไม่ตรวจ ไม่นับคะแนน ไม่ส่งผล
 * speak: ไมค์โหมด check · จบ → POST /api/city/relationships (server ตรวจสิทธิ์/เทิร์น/เกณฑ์ 60%/วันละครั้ง) → แสดงผล + onRecorded (โหลดความสนิทใหม่)
 */

export type ConversationOutcome = {
  counted: boolean;
  xpAwarded: number;
  residentId: string;
  level: RelationshipLevel;
  conversationsCompleted: number;
  leveledUp: boolean;
};

type Saved = { state: "saving" } | { state: "saved"; result: ConversationOutcome } | { state: "failed" } | null;

async function recordConversation(placeSlug: string, topicSlug: string, results: DialogueLearnerResult[]): Promise<ConversationOutcome | null> {
  try {
    const response = await fetch("/api/city/relationships", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        placeSlug,
        topicSlug,
        localDate: localDateKey(),
        turns: results.map(({ turnId, outcome }) => ({ turnId, outcome })),
      }),
    });
    if (!response.ok) return null;
    return (await response.json()) as ConversationOutcome;
  } catch {
    return null;
  }
}

export function PlaceConversation({
  placeSlug,
  topic,
  turns,
  mode,
  textMode,
  speakStage,
  residentName,
  levelName,
  onClose,
  onRecorded,
}: {
  placeSlug: string;
  topic: { slug: string; title: string };
  turns: readonly DialogueTurnView[];
  mode: "listen" | "speak";
  textMode: VocabTextMode;
  speakStage: number;
  /** ชื่อคนประจำที่ (จาก residentId ที่ server ส่งกลับ) */
  residentName: (residentId: string) => string;
  levelName: (level: RelationshipLevel) => string;
  onClose: () => void;
  onRecorded: () => void;
}) {
  const t = useTranslations("place");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [round, setRound] = useState(0);
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState<Saved>(null);

  // เปิดหัวข้อ/คุยใหม่ → focus ที่หัวข้อบทสนทนา · จบ → focus ที่กล่องผล
  useEffect(() => {
    headingRef.current?.focus();
  }, [round]);
  useEffect(() => {
    if (finished) doneRef.current?.focus();
  }, [finished, saved]);

  async function finish(results: DialogueLearnerResult[]) {
    setFinished(true);
    if (mode !== "speak") return;
    setSaved({ state: "saving" });
    const result = await recordConversation(placeSlug, topic.slug, results);
    setSaved(result ? { state: "saved", result } : { state: "failed" });
    if (result) onRecorded();
  }

  function again() {
    setFinished(false);
    setSaved(null);
    setRound((value) => value + 1);
  }

  return (
    <section aria-label={topic.title} className="flex flex-col gap-4">
      <Button variant="ghost" size="lg" className="self-start" onClick={onClose}>
        <ArrowLeftIcon aria-hidden />
        {t("topicBack")}
      </Button>
      <div className="surface flex flex-col gap-1 p-4">
        <p className="font-heading text-lg font-bold">{topic.title}</p>
        <p className="text-base text-muted-foreground">{t(mode === "speak" ? "talkSpeakNote" : "talkListenNote")}</p>
      </div>

      {!finished ? (
        <DialoguePlayer
          key={round}
          headingRef={headingRef}
          turns={turns}
          textMode={textMode}
          practice={mode === "listen"}
          onFinish={(results) => void finish(results)}
        />
      ) : (
        <div ref={doneRef} tabIndex={-1} role="status" className="surface flex flex-col items-center gap-3 p-5 text-center outline-none">
          <CircleCheckIcon className="size-10 text-success" aria-hidden />
          <p className="text-lg font-semibold">
            {mode === "listen"
              ? t("talkDoneListen", { stage: speakStage })
              : saved?.state === "saving"
                ? t("talkSaving")
                : saved?.state === "saved"
                  ? saved.result.counted
                    ? t("talkCounted", { xp: saved.result.xpAwarded, name: residentName(saved.result.residentId) })
                    : t("talkNotCounted")
                  : t("talkNotSaved")}
          </p>
          {saved?.state === "saved" && saved.result.leveledUp && (
            <p className="text-base font-semibold text-primary">
              {t("talkLeveledUp", { name: residentName(saved.result.residentId), level: levelName(saved.result.level) })}
            </p>
          )}
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" size="lg" onClick={again} disabled={saved?.state === "saving"}>
              <RotateCcwIcon aria-hidden />
              {t("talkAgain")}
            </Button>
            <Button size="lg" onClick={onClose} disabled={saved?.state === "saving"}>
              <ArrowLeftIcon aria-hidden />
              {t("topicBack")}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
