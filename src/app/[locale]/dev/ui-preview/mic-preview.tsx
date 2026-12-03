"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { SpeechCheck } from "@/features/speech/speech-check";

/** ลองข้อพูด (6.4): โหมดตรวจ + โหมดพูดตาม และดูผลที่ส่งออกมา (onDone — บทเรียน 6.5 จะใช้) */
export function MicPreview({ sentence, audioPath, audioSlowPath }: { sentence: string; audioPath?: string; audioSlowPath?: string }) {
  const t = useTranslations("devUiPreview");
  const [log, setLog] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col items-center gap-3 rounded-2xl border p-4">
        <p className="text-base text-muted-foreground">{t("checkHint")}</p>
        <p lang="en" className="text-center text-lg font-semibold">
          {sentence}
        </p>
        <SpeechCheck
          key={round}
          expected={sentence}
          audioPath={audioPath}
          audioSlowPath={audioSlowPath}
          onDone={(result) => {
            setLog(JSON.stringify(result));
            setRound((value) => value + 1); // "ไปต่อ" = เริ่มข้อใหม่
          }}
        />
        {log && <p className="text-sm">{t("doneLog", { result: log })}</p>}
      </div>
      <div className="flex flex-col items-center gap-3 rounded-2xl border p-4">
        <p className="text-base text-muted-foreground">{t("repeatHint")}</p>
        <SpeechCheck expected={sentence} mode="repeat" onDone={(result) => setLog(JSON.stringify(result))} />
      </div>
    </div>
  );
}
