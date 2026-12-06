"use client";

import { TargetIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Link } from "@/i18n/navigation";

import { DEFAULT_DAILY_GOAL, readDailyGoal, subscribeDailyGoal } from "./daily-goal";

/**
 * การ์ดเป้าเวลาต่อวันในหน้าหลัก (6.8.3): แสดงเป้าที่ตั้งไว้จริง + ลิงก์ไปเปลี่ยนในหน้าตั้งค่า
 * ยังไม่นับเวลาเรียน (เฟส 10.4) — บอกตรงๆ ว่าจะมาเร็วๆ นี้ ไม่แสดงตัวเลขปลอม
 */
export function DailyGoalTile() {
  const t = useTranslations("home");
  const goal = useSyncExternalStore(subscribeDailyGoal, readDailyGoal, () => DEFAULT_DAILY_GOAL);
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
