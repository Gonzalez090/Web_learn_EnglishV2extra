import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { listLessonSummaries } from "@/features/curriculum/lessons.server";
import { type StageCard, StageList } from "@/features/curriculum/stage-list";
import { loadStageCards } from "@/features/curriculum/stage-list.server";
import { routing } from "@/i18n/routing";

import { stages } from "../../../../../content/stages";

/**
 * /stage — รายการ Stage ทั้ง 8 (6.8.4.2 · spec UI/UX "เมนู Stage 2 ชั้น" ชั้นที่ 1) · static (ข้อความจาก i18n + ภาพจาก manifest ตอน build)
 * ความคืบหน้า/สถานะล็อกคำนวณฝั่ง browser ใน StageList
 */

type Props = PageProps<"/[locale]/stage">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "stageList" });
  return { title: t("metaTitle") };
}

export default async function StageListPage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const [t, tStages] = await Promise.all([getTranslations("stageList"), getTranslations("stages")]);

  const cards: StageCard[] = loadStageCards().map((card) => {
    const stage = stages.find((item) => item.number === card.number)!;
    const key = stage.slug as (typeof stages)[number]["slug"];
    return {
      ...card,
      name: tStages(`${key}.name`),
      focus: tStages(`${key}.focus`),
      description: tStages(`${key}.description`),
      ageLabel: stage.ageTo === null ? tStages("agePlus", { from: stage.ageFrom }) : tStages("ageRange", { from: stage.ageFrom, to: stage.ageTo }),
    };
  });
  const lessons = listLessonSummaries(locale).map(({ stage, stageSlug, slug }) => ({ stage, stageSlug, slug }));

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
        <p className="text-base text-muted-foreground">{t("intro")}</p>
      </header>
      <StageList stages={cards} lessons={lessons} />
    </div>
  );
}
