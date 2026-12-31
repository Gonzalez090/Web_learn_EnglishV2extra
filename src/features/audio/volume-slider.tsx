"use client";

import { MinusIcon, PlusIcon, Volume1Icon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Button } from "@/components/ui/button";

import { audibleLevel, changeVolume, getServerVolume, readVolume, setVolumeLevel, subscribeVolume, toggleMute, VOLUME_STEP } from "./audio-volume";

/** ความดังที่ได้ยินจริง 0–100 (0 = ปิดเสียง) */
export function useVolumeLevel(): number {
  return audibleLevel(useSyncExternalStore(subscribeVolume, readVolume, getServerVolume));
}

/** ลำโพง: คลื่น 2 ขีด ≥ 50 · 1 ขีด < 50 · กากบาท = ปิดเสียง */
export function VolumeIcon({ level, className }: { level: number; className?: string }) {
  const Icon = level === 0 ? VolumeXIcon : level < 50 ? Volume1Icon : Volume2Icon;
  return <Icon className={className} aria-hidden />;
}

const stepButton = "shrink-0 rounded-full border-muted-foreground/75 bg-card";

/** ปุ่มลด + แถบเลื่อน + ปุ่มเพิ่ม (ทีละ 10) — ใช้ทั้งในกล่องของปุ่มเสียงและหน้าตั้งค่า */
export function VolumeSlider() {
  const t = useTranslations("audio.volume");
  const level = useVolumeLevel();
  return (
    <div className="flex items-center gap-2.5">
      {/* ถึงสุดแล้วใช้ aria-disabled (ไม่ใช่ disabled) — โฟกัสของคนใช้คีย์บอร์ดไม่หลุด */}
      <Button
        variant="outline"
        size="icon"
        className={stepButton}
        aria-label={t("down")}
        title={t("down")}
        aria-disabled={level === 0}
        onClick={() => changeVolume(-VOLUME_STEP)}
      >
        <MinusIcon aria-hidden />
      </Button>
      <input
        type="range"
        min={0}
        max={100}
        step={VOLUME_STEP}
        value={level}
        onChange={(event) => setVolumeLevel(Number(event.target.value))}
        aria-label={t("title")}
        aria-valuetext={level === 0 ? t("muted") : `${level}%`}
        className="h-11 min-w-0 flex-1 cursor-pointer touch-none rounded-full accent-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
      />
      <Button
        variant="outline"
        size="icon"
        className={stepButton}
        aria-label={t("up")}
        title={t("up")}
        aria-disabled={level === 100}
        onClick={() => changeVolume(VOLUME_STEP)}
      >
        <PlusIcon aria-hidden />
      </Button>
    </div>
  );
}

export function MuteButton() {
  const t = useTranslations("audio.volume");
  const level = useVolumeLevel();
  return (
    <Button variant="outline" size="lg" className="w-full rounded-xl border-muted-foreground/75 bg-card px-3" onClick={toggleMute}>
      <VolumeIcon level={level === 0 ? 100 : 0} />
      {level === 0 ? t("unmute") : t("mute")}
    </Button>
  );
}
