import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { FontSizePicker } from "@/components/layout/font-size-picker";
import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { DailyGoalPicker } from "@/features/study-timer/daily-goal-picker";
import { routing } from "@/i18n/routing";

/**
 * /settings — ตั้งค่า (spec 6.6): ขนาดตัวอักษร (เล็ก/กลาง/ใหญ่) + เป้าเวลาเรียนต่อวัน · มีผลทันที ไม่มีปุ่มบันทึก
 * ค่าเก็บในเครื่อง (localStorage) — เป้าเวลาจะ sync ลงบัญชีในเฟส 10.4 · ปุ่ม "ดูแนะนำการใช้งานอีกครั้ง" (6.6.3)
 * static (ไม่อ่าน session) · ไม่ต้อง login
 */

export async function generateMetadata({ params }: PageProps<"/[locale]/settings">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "settings" });
  return { title: t("metaTitle") };
}

export default async function SettingsPage({ params }: PageProps<"/[locale]/settings">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("settings");

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold">{t("title")}</h1>
        <p className="text-base text-muted-foreground">{t("intro")}</p>
      </header>
      <section className="rounded-3xl border bg-card p-4 text-card-foreground shadow-sm md:p-6">
        <FontSizePicker />
      </section>
      <section className="rounded-3xl border bg-card p-4 text-card-foreground shadow-sm md:p-6">
        <DailyGoalPicker />
      </section>
      <section aria-labelledby="settings-guide" className="flex flex-col gap-3 rounded-3xl border bg-card p-4 text-card-foreground shadow-sm md:p-6">
        <h2 id="settings-guide" className="font-heading text-lg font-bold">
          {t("guide.title")}
        </h2>
        <p className="text-base text-muted-foreground">{t("guide.description")}</p>
        <OnboardingGuide mode="button" />
      </section>
    </div>
  );
}
