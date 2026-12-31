import { CompassIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { FontSizePicker } from "@/components/layout/font-size-picker";
import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { IconTile } from "@/components/ui/icon-tile";
import { VolumeSettings } from "@/features/audio/volume-settings";
import { DailyGoalPicker } from "@/features/study-timer/daily-goal-picker";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";
import { routing } from "@/i18n/routing";

/**
 * /settings — ตั้งค่า (spec 6.6): ความดังเสียง + ขนาดตัวอักษร (เล็ก/กลาง/ใหญ่) + เป้าเวลาเรียนต่อวัน · มีผลทันที ไม่มีปุ่มบันทึก
 * ค่าเก็บในเครื่อง (localStorage) — เป้าเวลาจะ sync ลงบัญชีในเฟส 10.4 · ปุ่ม "ดูแนะนำการใช้งานอีกครั้ง" (6.6.3)
 * static (ไม่อ่าน session) · ไม่ต้อง login · 6.8.7: การ์ด surface + ไอคอนสีหน้าหัวข้อ (ตัวอักษร = ฟ้า, เป้าเวลา = เหลือง, แนะนำ = ม่วง)
 */

/** เสียงของปุ่ม "ลองฟัง" = คำ hello (อ่าน path จากเนื้อหา — ไฟล์เปลี่ยน version แล้วไม่ต้องแก้ที่นี่) */
const VOLUME_SAMPLE = loadVocabCards("01-baby", ["hello"])[0]?.audio.word;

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
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
        <p className="text-base text-muted-foreground">{t("intro")}</p>
      </header>
      <section aria-labelledby="settings-volume" className="surface p-4 md:p-6">
        <VolumeSettings samplePath={VOLUME_SAMPLE} />
      </section>
      <section className="surface p-4 md:p-6">
        <FontSizePicker />
      </section>
      <section className="surface p-4 md:p-6">
        <DailyGoalPicker />
      </section>
      <section aria-labelledby="settings-guide" className="surface flex flex-col gap-3 p-4 md:p-6">
        <h2 id="settings-guide" className="flex items-center gap-3 font-heading text-lg font-bold">
          <IconTile tone="bg-review-soft text-review">
            <CompassIcon />
          </IconTile>
          {t("guide.title")}
        </h2>
        <p className="text-base text-muted-foreground">{t("guide.description")}</p>
        <OnboardingGuide mode="button" />
      </section>
    </div>
  );
}
