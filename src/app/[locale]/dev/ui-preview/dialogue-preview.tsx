"use client";

import { RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { DialoguePlayer } from "@/features/dialogue/dialogue-player";
import type { DialogueLearnerResult, DialogueTurnView } from "@/features/dialogue/dialogue-view";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import { sampleDialogueTurns } from "./sample-dialogue";

/**
 * บทสนทนาตัวอย่าง (8.1 · dev-only) — ข้อมูลจาก sample-dialogue.ts (ใช้ร่วมกับบทจำลองใน 8.3)
 * สลับโหมดตัวหนังสือ: Stage 2–3 (ซ่อน กดดู) / Stage 4+ (แสดงเลย)
 */

export function DialoguePreview({
  female,
  male,
  turns: realTurns,
}: {
  female: readonly VocabCardData[];
  male: readonly VocabCardData[];
  /** บทสนทนาจริงจาก ?dialogue= (13.3.3) — ไม่มี = ใช้บทสนทนาตัวอย่าง */
  turns?: readonly DialogueTurnView[];
}) {
  const t = useTranslations("devUiPreview");
  const [mode, setMode] = useState<VocabTextMode>("reveal");
  const [run, setRun] = useState(0);
  const [done, setDone] = useState<DialogueLearnerResult[] | null>(null);
  const turns = realTurns ?? sampleDialogueTurns(female, male);

  function restart(next: VocabTextMode = mode) {
    setMode(next);
    setDone(null);
    setRun((value) => value + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label={t("dialogueModeLabel")} className="flex flex-wrap gap-2">
        <Button variant={mode === "reveal" ? "default" : "outline"} aria-pressed={mode === "reveal"} onClick={() => restart("reveal")} className="h-auto min-h-11 max-w-full min-w-0 shrink py-2 whitespace-normal">
          {t("dialogueModeReveal")}
        </Button>
        <Button variant={mode === "always" ? "default" : "outline"} aria-pressed={mode === "always"} onClick={() => restart("always")} className="h-auto min-h-11 max-w-full min-w-0 shrink py-2 whitespace-normal">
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
