import { HandIcon, PlayIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { OnboardingGuide } from "@/components/layout/onboarding-guide";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

// หน้าแรกชั่วคราว — หน้าหลักจริง (แผนที่ stage, ภารกิจ, เวลาเรียน) มาในเฟสถัดไป

export default async function HomePlaceholderPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("homePlaceholder");

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-8">
      <section className="flex flex-col gap-2 rounded-2xl border bg-card p-6 text-card-foreground">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <HandIcon className="size-6" aria-hidden />
        </span>
        <h1 className="font-heading text-2xl font-bold">{t("title")}</h1>
        <p className="text-muted-foreground">{t("intro")}</p>
        <p className="text-sm text-muted-foreground">{t("comingSoon")}</p>
        {/* ชั่วคราวจนกว่าจะมีหน้าหลักจริง (ปุ่ม "เรียนบทถัดไป") */}
        <Link
          href="/stage/01-baby/lesson/001-meet-the-family"
          className={cn(buttonVariants({ size: "lg", className: "mt-2 self-start" }))}
        >
          <PlayIcon aria-hidden />
          {t("startFirstLesson")}
        </Link>
      </section>
      {/* เปิดครั้งแรก: แนะนำการใช้งาน (เปิดเองถ้ายังไม่เคยดูจบ/ข้าม) */}
      <OnboardingGuide mode="auto" />
    </div>
  );
}
