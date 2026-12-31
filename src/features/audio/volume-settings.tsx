"use client";

import { Volume2Icon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/icon-tile";
import { mediaUrl } from "@/features/media/media-url";

import { useAudioPlayer } from "./use-audio-player";
import { MuteButton, useVolumeLevel, VolumeIcon, VolumeSlider } from "./volume-slider";

const SAMPLE_ID = "volume-sample";

/** ความดังเสียงในหน้าตั้งค่า + ปุ่มลองฟัง (samplePath = เสียงคำจากเนื้อหาจริง) */
export function VolumeSettings({ samplePath }: { samplePath: string | undefined }) {
  const t = useTranslations("audio");
  const level = useVolumeLevel();
  const { state, play } = useAudioPlayer();
  const src = mediaUrl(samplePath);
  const error = state.status === "error" && state.id === SAMPLE_ID ? state.error : null;
  return (
    <div className="flex flex-col gap-3">
      <h2 id="settings-volume" className="flex items-center gap-3 font-heading text-lg font-bold">
        <IconTile tone="bg-primary-soft text-primary">
          <VolumeIcon level={level} />
        </IconTile>
        {t("volume.title")}
        <span className="ml-auto text-secondary-foreground tabular-nums">{level}%</span>
      </h2>
      <p className="text-base text-muted-foreground">{t("volume.description")}</p>
      <VolumeSlider />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] gap-3">
        <MuteButton />
        <Button
          variant="outline"
          size="lg"
          className="w-full rounded-xl border-primary/60 bg-card px-3 text-primary hover:text-primary"
          disabled={!src || level === 0}
          onClick={() => src && void play(src, { id: SAMPLE_ID })}
        >
          <Volume2Icon aria-hidden />
          {t("volume.test")}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {t(`errors.${error}`)}
        </p>
      )}
    </div>
  );
}
