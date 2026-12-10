import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { listLessonSummaries } from "@/features/curriculum/lessons.server";
import { HomeLessonOverview } from "@/features/curriculum/next-lesson-card";
import { DailyQuestsCard } from "@/features/daily-quests/daily-quests-card";
import { StreakXpSummary } from "@/features/progress/streak-xp-summary";
import { DailyGoalTile } from "@/features/study-timer/daily-goal-tile";
import { routing } from "@/i18n/routing";

/**
 * หน้าหลักแบบใหม่ (6.8.3 — spec UI/UX "แนวหน้าตา"): คำทักทาย + การ์ดบทถัดไป (ปุ่มเด่นปุ่มเดียว) + Stage ที่กำลังเรียน + เป้าเวลาต่อวัน
 * ภารกิจประจำวัน 3 อัน (10.3) · ทบทวนประจำวันอยู่ในเมนู (10.2) · streak + XP รวมด้านบน (10.5.1 · login เท่านั้น)
 */

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-base text-muted-foreground">{t("greeting")}</p>
          <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
        </div>
        <StreakXpSummary />
      </header>

      <HomeLessonOverview lessons={listLessonSummaries(locale)} aside={<DailyGoalTile />}>
        <DailyQuestsCard />
      </HomeLessonOverview>

      {/* เปิดครั้งแรก: แนะนำการใช้งาน (เปิดเองถ้ายังไม่เคยดูจบ/ข้าม) */}
      <OnboardingGuide mode="auto" />
    </div>
  );
}
