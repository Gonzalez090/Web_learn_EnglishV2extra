"use client";

import { EarIcon, LockIcon, MessageCircleIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";

import type { PlaceStatus } from "./place-status";

/**
 * ป้ายสถานะสถานที่ (spec "แผนที่เมือง" · 9.1 — ใช้ในการ์ดแผนที่ 9.2 / หน้าสถานที่ 9.3)
 * locked = กุญแจ "เปิดเมื่อจบ Stage {unlockStage − 1}" · listen = หู "ฟังได้ · พูดได้ตั้งแต่ Stage {speakStage}" · speak = ฟองคำพูด "พูดได้แล้ว"
 * สี + ไอคอน + ข้อความ (ไม่ใช้สีอย่างเดียว) · ไอคอนตกแต่ง (aria-hidden)
 */
const STATUS_ICON = { locked: LockIcon, listen: EarIcon, speak: MessageCircleIcon } as const;
const STATUS_TONE = {
  locked: "bg-muted text-muted-foreground",
  listen: "bg-primary-soft text-primary",
  speak: "bg-success-soft text-success",
} as const;

export function PlaceStatusBadge({ status, unlockStage, speakStage }: { status: PlaceStatus; unlockStage: number; speakStage: number }) {
  const t = useTranslations("cityMap.status");
  const Icon = STATUS_ICON[status];
  const text =
    status === "locked" ? t("locked", { stage: unlockStage - 1 }) : status === "listen" ? t("listen", { stage: speakStage }) : t("speak");
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold", STATUS_TONE[status])}>
      <Icon className="size-4 shrink-0" aria-hidden />
      {text}
    </span>
  );
}

/** ค่าของสถานที่ทั้ง 2 ค่า: "[หู] Stage 3 · [พูด] Stage 5" (spec: การ์ดแสดงทั้ง 2 ค่าให้เห็นชัด) */
export function PlaceStages({ unlockStage, speakStage }: { unlockStage: number; speakStage: number }) {
  const t = useTranslations("cityMap.status");
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
      <span className="inline-flex items-center gap-1">
        <EarIcon className="size-4 shrink-0" aria-hidden />
        {t("listenFrom", { stage: unlockStage })}
      </span>
      <span aria-hidden>·</span>
      <span className="inline-flex items-center gap-1">
        <MessageCircleIcon className="size-4 shrink-0" aria-hidden />
        {t("speakFrom", { stage: speakStage })}
      </span>
    </span>
  );
}
