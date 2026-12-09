"use client";

import { RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DialoguePlayer } from "@/features/dialogue/dialogue-player";
import type { DialogueLearnerResult, DialogueTurnView } from "@/features/dialogue/dialogue-view";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

/**
 * บทสนทนาตัวอย่าง (8.1 · dev-only): ยังไม่มีไฟล์ content/dialogues (บทสนทนาเริ่ม Stage 2 — เนื้อหาเฟส 13)
 * → ใช้ประโยคตัวอย่างของคำ Stage 1 ที่มีเสียงแล้ว: Emma = ประโยคเสียงหญิง · Tom = ประโยคเสียงชาย · ผู้เรียน = ประโยคเสียงหญิง
 * ภาพฉาก = ภาพของคำ · เทิร์นสุดท้ายไม่มีภาพ (ลอง placeholder) · คำอ่านไทย = คำอ่านของคำ (ตัวอย่างเท่านั้น)
 * สลับโหมดตัวหนังสือ: Stage 2–3 (ซ่อน กดดู) / Stage 4+ (แสดงเลย)
 */

function turnOf(card: VocabCardData, kind: DialogueTurnView["kind"], speaker?: DialogueTurnView["speaker"]): DialogueTurnView {
  return {
    id: `${kind}-${card.id}`,
    kind,
    speaker,
    text: card.exampleSentence.en,
    thai: card.exampleSentence.th,
    thaiPhonetic: card.thaiPhonetic,
    audio: card.audio.sentence,
    image: card.image,
    // ตัวอย่าง: พูดแค่คำหลัก = คำตอบอื่นที่ยอมรับ (ลองคำแนะนำ "ประโยคที่เป็นธรรมชาติกว่า" — 8.2)
    acceptedAnswers: kind === "learner" ? [card.word] : undefined,
  };
}

function sampleTurns(female: readonly VocabCardData[], male: readonly VocabCardData[]): DialogueTurnView[] {
  const emma = { id: "mom-emma", name: "Emma" };
  const tom = { id: "dad-tom", name: "Tom" };
  const plan: [VocabCardData | undefined, DialogueTurnView["kind"], DialogueTurnView["speaker"]?][] = [
    [female[0], "character", emma],
    [female[1], "learner"],
    [male[0], "character", tom],
    [female[2], "learner"],
    [male[1], "character", tom],
  ];
  const turns = plan.flatMap(([card, kind, speaker]) => (card ? [turnOf(card, kind, speaker)] : []));
  const lastTurn = turns.at(-1);
  if (lastTurn) turns[turns.length - 1] = { ...lastTurn, image: undefined };
  return turns;
}

export function DialoguePreview({ female, male }: { female: readonly VocabCardData[]; male: readonly VocabCardData[] }) {
  const t = useTranslations("devUiPreview");
  const [mode, setMode] = useState<VocabTextMode>("reveal");
  const [run, setRun] = useState(0);
  const [done, setDone] = useState<DialogueLearnerResult[] | null>(null);
  const turns = sampleTurns(female, male);

  function restart(next: VocabTextMode = mode) {
    setMode(next);
    setDone(null);
    setRun((value) => value + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label={t("dialogueModeLabel")} className="flex flex-wrap gap-2">
        <Button variant={mode === "reveal" ? "default" : "outline"} aria-pressed={mode === "reveal"} onClick={() => restart("reveal")}>
          {t("dialogueModeReveal")}
        </Button>
        <Button variant={mode === "always" ? "default" : "outline"} aria-pressed={mode === "always"} onClick={() => restart("always")}>
          {t("dialogueModeAlways")}
        </Button>
      </div>
      {done ? (
        <div className="surface flex flex-col items-start gap-3 p-4">
          <p role="status" className="text-base font-semibold">
            {t("dialogueDone")} · {t("dialogueSummary", { passed: done.filter((result) => result.outcome === "passed").length, total: done.length })}
          </p>
          <Button variant="outline" onClick={() => restart()}>
            <RotateCcwIcon aria-hidden />
            {t("dialogueRestart")}
          </Button>
        </div>
      ) : (
        <DialoguePlayer key={`${mode}-${run}`} turns={turns} textMode={mode} onFinish={setDone} />
      )}
    </div>
  );
}
