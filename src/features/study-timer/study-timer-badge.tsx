"use client";

import { PauseIcon, TimerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

import {
  activateStudyTimer,
  getStudyTimerServerSnapshot,
  getStudyTimerSnapshot,
  markStudyBusy,
  type StudyTimerSnapshot,
  subscribeStudyTimer,
} from "./study-timer-store";

/** ยอดเวลาเรียนวันนี้ (ตัวเลขเปลี่ยนทุกวินาที) */
export function useStudyTimer(): StudyTimerSnapshot {
  return useSyncExternalStore(subscribeStudyTimer, getStudyTimerSnapshot, getStudyTimerServerSnapshot);
}

/** ชั่วโมง:นาที:วินาที (ไม่ถึงชั่วโมง = นาที:วินาที) */
export function formatStudyTime(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, "0")}:${seconds}` : `${minutes}:${seconds}`;
}

/** active = กำลังทำข้ออยู่ (ข้อที่ยังไม่จบ/ไมค์ฟังอยู่) — แจ้งเตือนพักรอจนจบก่อน (spec · 10.5.2) */
export function useStudyBusy(active: boolean): void {
  useEffect(() => (active ? markStudyBusy() : undefined), [active]);
}

/** ใส่ในหน้าเรียนที่ไม่แสดงป้ายเวลา (เช่น ตอนเล่นเกม/หน้าเริ่มบท) — นับเวลาอย่างเดียว ไม่แสดงอะไร */
export function StudyTimerActive() {
  useEffect(() => activateStudyTimer(), []);
  return null;
}

/**
 * ป้ายเวลาเรียนวันนี้ที่หัวหน้าเรียน (spec: ตัวจับเวลาเล็กๆ ที่ header + ไอคอนหยุด "หยุดนับชั่วคราว" เมื่อหยุดนับ) — mount = เริ่มนับ
 * compact = จอแคบ (< sm) ตอนหยุดแสดงแค่ไอคอนหยุด + เวลา คำเต็มอยู่ใน sr-only/title — ใช้ในแถบบนของบท ไม่ให้ดันแถบความคืบหน้า (แชททดสอบ 10.4)
 */
export function StudyTimerBadge({ className, compact = false }: { className?: string; compact?: boolean }) {
  const t = useTranslations("studyTimer");
  useEffect(() => activateStudyTimer(), []);
  const { seconds, status } = useStudyTimer();
  const paused = status === "paused";
  const Icon = paused ? PauseIcon : TimerIcon;
  return (
    <p
      title={paused ? t("pausedHint") : t("label")}
      className={cn(
        "flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-base tabular-nums",
        paused ? "bg-warning-soft text-warning-text" : "text-muted-foreground",
        className,
      )}
    >
      <Icon className="size-5" aria-hidden />
      <span className="sr-only">{t("label")}</span>
      {formatStudyTime(seconds)}
      {paused && <span className={cn("text-sm font-semibold", compact && "sr-only sm:not-sr-only")}>{t("paused")}</span>}
    </p>
  );
}
