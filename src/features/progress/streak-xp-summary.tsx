"use client";

import { FlameIcon, ZapIcon } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { useEffect } from "react";

import { useStudyTimer } from "@/features/study-timer/study-timer-badge";
import { refreshStudyDay } from "@/features/study-timer/study-timer-store";
import { cn } from "@/lib/utils";

/**
 * streak + XP รวมด้านบนหน้าหลัก (spec UI/UX "หน้าหลัก: แสดง streak/XP ด้านบน" · 10.5.1) — ค่าจาก GET /api/study-time
 * streak = วันติดกันที่เรียนครบเป้า · วันนี้ยังไม่ครบ = ไฟสีเทา (ยังต่อได้ถ้าเรียนครบวันนี้) · ยังไม่ login = ไม่แสดง (ไม่มีข้อมูลในบัญชี)
 * โหลดใหม่ทุกครั้งที่เปิดหน้าหลัก (XP/streak เปลี่ยนจากหน้าอื่น)
 */
export function StreakXpSummary() {
  const t = useTranslations("home");
  const format = useFormatter();
  const { account, streak, xpTotal } = useStudyTimer();
  useEffect(() => refreshStudyDay(), []);

  if (account === false) return null;
  if (!streak || xpTotal === null) {
    return <div role="status" aria-busy="true" aria-label={t("summaryLoading")} className="h-11 w-48 rounded-full bg-muted motion-safe:animate-pulse" />;
  }

  const streakNote = streak.reachedToday ? t("streakToday") : streak.current > 0 ? t("streakKeep") : t("streakStart");
  return (
    <ul className="flex flex-wrap items-center gap-2">
      <li
        title={`${streakNote} · ${t("streakLongest", { count: streak.longest })}`}
        className={cn(
          "flex min-h-11 items-center gap-2 rounded-full px-4 text-base font-bold",
          streak.reachedToday ? "bg-speak-soft text-speak-foreground" : "bg-muted text-muted-foreground",
        )}
      >
        <FlameIcon className={cn("size-5", streak.reachedToday && "fill-current")} aria-hidden />
        {t("streakDays", { count: streak.current })}
        <span className="sr-only">
          {" "}
          ({streakNote} · {t("streakLongest", { count: streak.longest })})
        </span>
      </li>
      <li className="flex min-h-11 items-center gap-2 rounded-full bg-warning-soft px-4 text-base font-bold text-warning-text">
        <ZapIcon className="size-5 fill-[#ffc531]" aria-hidden />
        {t("xpTotal", { xp: format.number(xpTotal) })}
      </li>
    </ul>
  );
}
