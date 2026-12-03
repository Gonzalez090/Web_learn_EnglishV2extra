"use client";

import { SquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { useAudioPlayer } from "@/features/audio/use-audio-player";

/** ปุ่มหยุดทุกเสียง (จำลองสิ่งที่ปุ่มไมค์จะเรียกก่อนเปิดไมค์ใน 6.3) + แสดงสถานะตัวเล่น */
export function StopAllButton() {
  const t = useTranslations("devAudioCheck");
  const { state } = useAudioPlayer();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="lg" variant="outline" onClick={() => stopAllAudio()}>
        <SquareIcon aria-hidden />
        {t("stopAll")}
      </Button>
      <p role="status" className="text-base text-muted-foreground">
        {t("status", { status: state.status })}
      </p>
    </div>
  );
}
