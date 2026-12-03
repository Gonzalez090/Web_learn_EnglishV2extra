"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { MicButton } from "@/features/speech/mic-button";

/** ลองปุ่มไมค์ + ดูผลที่ปุ่มส่งออกมา (onResult — 6.4 จะใช้ตรวจคำตอบ) */
export function MicPreview() {
  const t = useTranslations("devUiPreview");
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border p-4">
      <p className="text-base text-muted-foreground">{t("micHint")}</p>
      <MicButton onResult={(result) => setLast([result.transcript, ...result.alternatives.slice(1)].join(" | "))} />
      {last && <p className="text-sm">{t("lastResult", { transcript: last })}</p>}
    </div>
  );
}
