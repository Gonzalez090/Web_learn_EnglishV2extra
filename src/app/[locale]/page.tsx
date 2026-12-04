import { HandIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { listLessonSummaries } from "@/features/curriculum/lessons.server";
import { NextLessonCard } from "@/features/curriculum/next-lesson-card";
import { routing } from "@/i18n/routing";

// หน้าหลักแบบแรก (6.7): การ์ดบทถัดไป · แผนที่ stage / ภารกิจ / เวลาเรียน / ทบทวน เติมในเฟส 10 (ดู spec UI/UX)

export default async function HomePlaceholderPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, tNav] = await Promise.all([getTranslations("homePlaceholder"), getTranslations("nav")]);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-8">
      <h1 className="sr-only">{tNav("home")}</h1>
      {/* ปุ่มเด่นปุ่มเดียวของหน้า: เริ่มบทแรก / เรียนบทถัดไป (หลักการใช้งาน ข้อ 3) */}
      <NextLessonCard lessons={listLessonSummaries(locale)} />
      <section className="flex flex-col gap-2 rounded-2xl border bg-card p-6 text-card-foreground">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <HandIcon className="size-6" aria-hidden />
        </span>
        <h2 className="font-heading text-xl font-bold">{t("title")}</h2>
        <p className="text-muted-foreground">{t("intro")}</p>
        <p className="text-sm text-muted-foreground">{t("comingSoon")}</p>
      </section>
      {/* เปิดครั้งแรก: แนะนำการใช้งาน (เปิดเองถ้ายังไม่เคยดูจบ/ข้าม) */}
      <OnboardingGuide mode="auto" />
    </div>
  );
}
