"use client";

import { CircleAlertIcon, LoaderCircleIcon, TurtleIcon, Volume2Icon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import { mediaUrl } from "@/features/media/media-url";
import { cn } from "@/lib/utils";

import { useAudioPlayer } from "./use-audio-player";

/**
 * ปุ่มฟังเสียง: ลำโพง = ปกติ · เต่า = ช้า (spec "เสียง (TTS)") — ปุ่มไอคอนอย่างเดียวที่ spec อนุญาต (มี aria-label + tooltip)
 * ขนาด 48px (หลักการใช้งาน: ≥ 44px · เกม Stage 1–2 ≥ 48px) · กดซ้ำ = เล่นใหม่ตั้งแต่ต้น · เสียงอื่นหยุดก่อนเสมอ
 * path = path ใน media/ (audioWord/audioWordSlow/…) · ไม่มีไฟล์/ไม่มีที่เก็บไฟล์ → ปุ่มกดไม่ได้
 */
export function AudioButton({
  path,
  speed,
  label,
  rate,
  className,
}: {
  path: string | undefined;
  speed: "normal" | "slow";
  /** สิ่งที่จะได้ยิน เช่น คำ "mom" — ใส่ใน aria-label/tooltip */
  label: string;
  /** บทสนทนาใช้ 0.85 (ไฟล์เดียวเล่นช้า) — คำ/ประโยคไม่ต้องใส่ (มีไฟล์ slow แยก) */
  rate?: number;
  className?: string;
}) {
  const t = useTranslations("audio");
  const { state, play } = useAudioPlayer();
  const id = useId();
  const src = mediaUrl(path);
  const mine = state.id === id ? state : null;
  const loading = mine?.status === "loading";
  const playing = mine?.status === "playing";
  const error = mine?.status === "error" ? mine.error : null;
  // ไม่มีไฟล์ → บอกใน aria-label เลย (title ของปุ่ม disabled มักไม่ถูกอ่าน/ไม่แสดง)
  const name = src ? t(speed === "slow" ? "playSlow" : "play", { label }) : t("unavailableLabel", { label });
  const Icon = speed === "slow" ? TurtleIcon : Volume2Icon;

  return (
    <span className={cn("inline-flex flex-col items-center gap-1", className)}>
      <button
        type="button"
        aria-label={name}
        title={name}
        disabled={!src}
        onClick={() => src && void play(src, { id, rate })}
        className={cn(
          "inline-flex size-12 items-center justify-center rounded-full border-2 transition-colors outline-none",
          "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:cursor-not-allowed disabled:opacity-40",
          playing
            ? "border-primary bg-primary text-primary-foreground"
            : "border-primary/40 bg-background text-primary hover:bg-primary/10",
          error && "border-destructive text-destructive",
        )}
      >
        {loading ? (
          <LoaderCircleIcon className="size-6 animate-spin motion-reduce:animate-none" aria-hidden />
        ) : error ? (
          <CircleAlertIcon className="size-6" aria-hidden />
        ) : (
          <Icon className="size-6" aria-hidden />
        )}
      </button>
      {error && (
        <span role="alert" className="max-w-40 text-center text-sm text-destructive">
          {t(`errors.${error}`)}
        </span>
      )}
    </span>
  );
}
