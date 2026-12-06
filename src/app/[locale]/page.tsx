import { FlameIcon, ListChecksIcon, RotateCcwIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { listLessonSummaries } from "@/features/curriculum/lessons.server";
import { HomeLessonOverview } from "@/features/curriculum/next-lesson-card";
import { DailyGoalTile } from "@/features/study-timer/daily-goal-tile";
import { routing } from "@/i18n/routing";

/**
 * หน้าหลักแบบใหม่ (6.8.3 — spec UI/UX "แนวหน้าตา"): คำทักทาย + การ์ดบทถัดไป (ปุ่มเด่นปุ่มเดียว) + Stage ที่กำลังเรียน + เป้าเวลาต่อวัน
 * ภารกิจ 3 อัน / เรียนต่อเนื่อง + XP / ทบทวนประจำวัน ยังไม่มีระบบ (เฟส 10) — แสดงเป็น "กำลังจะมา" ไม่ใส่ตัวเลขปลอม
 */

const UPCOMING = [
  { key: "upcomingQuests", icon: ListChecksIcon, tone: "bg-primary-soft text-secondary-foreground" },
  { key: "upcomingStreak", icon: FlameIcon, tone: "bg-speak-soft text-speak-foreground" },
  { key: "upcomingReview", icon: RotateCcwIcon, tone: "bg-review-soft text-review" },
] as const;

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, tLayout] = await Promise.all([getTranslations("home"), getTranslations("layout")]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-col gap-0.5">
        <p className="text-base text-muted-foreground">{t("greeting")}</p>
        <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
      </header>

      <HomeLessonOverview lessons={listLessonSummaries(locale)} aside={<DailyGoalTile />}>
        <section aria-labelledby="home-upcoming-title" className="@container flex flex-col gap-3">
          <h2 id="home-upcoming-title" className="font-heading text-lg font-bold">
            {t("upcomingTitle")}
          </h2>
          {/* 3 ช่องเมื่อกล่องกว้างพอ (container ≥ 36rem) ไม่ใช่ตามจอ — กันช่องแคบเกินตอนมี sidebar (แชททดสอบ 6.8.3) */}
          <ul className="surface grid divide-y p-0 @xl:grid-cols-3 @xl:divide-x @xl:divide-y-0">
            {UPCOMING.map(({ key, icon: Icon, tone }) => (
              <li key={key} className="flex items-center gap-3 p-4">
                <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-base font-semibold">{t(key)}</span>
                  <span className="text-sm text-muted-foreground">{tLayout("comingSoon")}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </HomeLessonOverview>

      {/* เปิดครั้งแรก: แนะนำการใช้งาน (เปิดเองถ้ายังไม่เคยดูจบ/ข้าม) */}
      <OnboardingGuide mode="auto" />
    </div>
  );
}
