"use client";

import { TargetIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { IconTile } from "@/components/ui/icon-tile";
import { OptionGroup } from "@/components/ui/option-group";

import { DAILY_GOAL_OPTIONS, DailyGoalMinutes, DEFAULT_DAILY_GOAL, readDailyGoal, setDailyGoal, subscribeDailyGoal } from "./daily-goal";
import { saveDailyGoalToAccount } from "./study-timer-store";

/**
 * เลือกเป้าเวลาเรียนต่อวัน 5/10/15/20 นาที — ใช้ในหน้าตั้งค่า และ flow ครั้งแรก (6.6.3) · login อยู่ = บันทึกลงบัญชีด้วย (10.5.1)
 * showIcon = false ในป๊อปอัปแนะนำ (มีไอคอนประจำขั้นอยู่แล้ว)
 */
export function DailyGoalPicker({ showIcon = true }: { showIcon?: boolean }) {
  const t = useTranslations("settings.dailyGoal");
  const goal = useSyncExternalStore(subscribeDailyGoal, readDailyGoal, () => DEFAULT_DAILY_GOAL);
  return (
    <OptionGroup
      legend={t("title")}
      icon={
        showIcon && (
          <IconTile tone="bg-warning-soft text-warning-text">
            <TargetIcon />
          </IconTile>
        )
      }
      description={t("description")}
      className="grid-cols-2 sm:grid-cols-4"
      value={goal}
      onChange={(minutes: DailyGoalMinutes) => {
        setDailyGoal(minutes);
        void saveDailyGoalToAccount(minutes);
      }}
      options={DAILY_GOAL_OPTIONS.map((minutes) => ({
        value: minutes,
        label: t("minutes", { count: minutes }),
        hint: t(`hints.${minutes}`),
      }))}
    />
  );
}
