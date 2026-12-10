"use client";

import { TargetIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Link } from "@/i18n/navigation";

import { DEFAULT_DAILY_GOAL, readDailyGoal, subscribeDailyGoal } from "./daily-goal";
import { useStudyTimer } from "./study-timer-badge";

/**
 * การ์ดเป้าเวลาต่อวันในหน้าหลัก (6.8.3): เป้าที่ตั้งไว้ + เวลาเรียนวันนี้เทียบเป้า (10.4 · ยอดจาก study-timer store) + ลิงก์ไปเปลี่ยนเป้า
 * หน้าหลักไม่นับเวลา (แค่อ่านยอด) · ยังโหลดยอดไม่เสร็จ = ไม่แสดงตัวเลข (ไม่ให้เห็น 0 แล้วกระโดด)
 */
export function DailyGoalTile() {
  const t = useTranslations("home");
  const goal = useSyncExternalStore(subscribeDailyGoal, readDailyGoal, () => DEFAULT_DAILY_GOAL);
  const { seconds, loaded } = useStudyTimer();
  const minutes = Math.floor(seconds / 60);
  const reached = minutes >= goal;
  return (
    <section aria-labelledby="home-goal-title" className="surface flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-success-soft text-success">
          <TargetIcon className="size-6" aria-hidden />
        </span>
        <div className="flex min-w-0 flex-col">
          <h2 id="home-goal-title" className="text-sm text-muted-foreground">
            {t("goalTitle")}
          </h2>
          <p className="font-heading text-lg font-bold">{t("goalValue", { minutes: goal })}</p>
        </div>
      </div>
      {loaded ? (
        <div className="flex flex-col gap-2">
          <p className="text-base font-semibold">{reached ? t("goalReached") : t("goalToday", { minutes, goal })}</p>
          <div
            role="progressbar"
            aria-label={t("goalProgress")}
            aria-valuemin={0}
            aria-valuemax={goal}
            aria-valuenow={Math.min(minutes, goal)}
            aria-valuetext={t("goalToday", { minutes, goal })}
            className="h-3 overflow-hidden rounded-full bg-muted"
          >
            <div
              className="h-full rounded-full bg-success transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${Math.min(seconds / (goal * 60), 1) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        <div aria-hidden className="h-10 rounded-lg bg-muted motion-safe:animate-pulse" />
      )}
      <p className="text-sm text-muted-foreground">{t("goalNote")}</p>
      <Link
        href="/settings"
        className="inline-flex min-h-11 items-center self-start rounded-lg px-1 text-base font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
      >
        {t("goalChange")}
      </Link>
    </section>
  );
}
