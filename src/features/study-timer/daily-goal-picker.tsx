"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { OptionGroup } from "@/components/ui/option-group";

import { DAILY_GOAL_OPTIONS, DEFAULT_DAILY_GOAL, readDailyGoal, setDailyGoal, subscribeDailyGoal } from "./daily-goal";

/** เลือกเป้าเวลาเรียนต่อวัน 5/10/15/20 นาที — ใช้ในหน้าตั้งค่า และ flow ครั้งแรก (6.6.3) */
export function DailyGoalPicker() {
  const t = useTranslations("settings.dailyGoal");
  const goal = useSyncExternalStore(subscribeDailyGoal, readDailyGoal, () => DEFAULT_DAILY_GOAL);
  return (
    <OptionGroup
      legend={t("title")}
      description={t("description")}
      className="grid-cols-2 sm:grid-cols-4"
      value={goal}
      onChange={setDailyGoal}
      options={DAILY_GOAL_OPTIONS.map((minutes) => ({
        value: minutes,
        label: t("minutes", { count: minutes }),
        hint: t(`hints.${minutes}`),
      }))}
    />
  );
}
