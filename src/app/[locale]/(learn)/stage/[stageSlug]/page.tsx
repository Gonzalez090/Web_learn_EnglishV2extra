import { ChevronLeftIcon } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { listLessonSlugs, listLessonSummaries, unlockContextFor } from "@/features/curriculum/lessons.server";
import { StageMap } from "@/features/curriculum/stage-map";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

import { stages } from "../../../../../../content/stages";

/**
 * /stage/<stage-slug> — แผนที่เกาะของ Stage (6.8.5 · spec UI/UX "เมนู Stage 2 ชั้น" ชั้นที่ 2)
 * static เฉพาะ stage ที่มีบทแล้ว · stage ที่ยังไม่มีบท/slug ผิด → 404 · สถานะบทคำนวณฝั่ง browser ใน StageMap
 */

type Props = PageProps<"/[locale]/stage/[stageSlug]">;

export function generateStaticParams() {
  return stages.filter((stage) => listLessonSlugs(stage.slug).length > 0).map((stage) => ({ stageSlug: stage.slug }));
}

function findStage(slug: string) {
  const stage = stages.find((item) => item.slug === slug);
  return stage && listLessonSlugs(stage.slug).length > 0 ? stage : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, stageSlug } = await params;
  const stage = findStage(stageSlug);
  if (!hasLocale(routing.locales, locale) || !stage) return {};
  const [t, tStages] = await Promise.all([getTranslations({ locale, namespace: "stageMap" }), getTranslations({ locale, namespace: "stages" })]);
  return { title: t("metaTitle", { number: stage.number, name: tStages(`${stage.slug}.name`) }) };
}

/** ไม่ครอบ <Suspense>: slug ผิดต้องได้ 404 จริง (เหมือนหน้าบทเรียน) */
export const instant = false;

export default async function StageMapPage({ params }: Props) {
  const { locale, stageSlug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const stage = findStage(stageSlug);
  if (!stage) notFound();
  const [t, tStages] = await Promise.all([getTranslations("stageMap"), getTranslations("stages")]);
  const lessons = listLessonSummaries(locale)
    .filter((lesson) => lesson.stage === stage.number)
    .map(({ number, slug, title, kind }) => ({ number, slug, title, kind }));
  const age =
    stage.ageTo === null ? tStages("agePlus", { from: stage.ageFrom }) : tStages("ageRange", { from: stage.ageFrom, to: stage.ageTo });

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-8">
      <Link
        href="/stage"
        className="inline-flex min-h-11 items-center gap-1 self-start rounded-lg pr-2 text-base font-semibold text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ChevronLeftIcon className="size-5" aria-hidden />
        {t("back")}
      </Link>
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title", { number: stage.number, name: tStages(`${stage.slug}.name`) })}</h1>
        <p className="text-base text-muted-foreground">
          {tStages(`${stage.slug}.focus`)} · {age} · {tStages(`${stage.slug}.description`)}
        </p>
      </header>
      <StageMap stage={stage.number} stageSlug={stage.slug} lessons={lessons} plannedCount={stage.lessonCount} unlock={unlockContextFor(stage.slug) ?? undefined} />
    </div>
  );
}
