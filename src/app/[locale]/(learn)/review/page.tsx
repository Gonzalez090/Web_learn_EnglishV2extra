import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import type { ReviewWord } from "@/features/daily-review/review-session";
import { ReviewView } from "@/features/daily-review/review-view";
import { loadMiniGameCards, loadMiniGameLessons } from "@/features/games/mini-games.server";
import { StudyTimerBadge } from "@/features/study-timer/study-timer-badge";
import { routing } from "@/i18n/routing";

/**
 * /review — ทบทวนประจำวัน (spec · 10.2) · static: คำทุกคำของบทที่มี + stage ของคำ (บทแรกที่มีคำนั้น) + คำ passive
 * รายการที่ต้องทบทวนโหลดฝั่ง browser (GET /api/answers — ต้อง login)
 */

export async function generateMetadata({ params }: PageProps<"/[locale]/review">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "review" });
  return { title: t("metaTitle") };
}

export default async function ReviewPage({ params }: PageProps<"/[locale]/review">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("review");

  const stageOf = new Map<string, number>();
  const lessons = loadMiniGameLessons(locale);
  for (const lesson of lessons) {
    for (const id of lesson.vocab) if (!stageOf.has(id)) stageOf.set(id, lesson.stage);
  }
  const { cards, passiveIds } = loadMiniGameCards();
  const passive = new Set(passiveIds);
  const words: ReviewWord[] = cards.map((card) => ({ ...card, stage: stageOf.get(card.id) ?? 1, passive: passive.has(card.id) }));

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
          <p className="text-base text-muted-foreground">{t("intro.lead")}</p>
        </div>
        <StudyTimerBadge />
      </header>
      <ReviewView words={words} pool={cards} lessons={lessons.map(({ key, vocab }) => ({ key, vocab }))} />
    </div>
  );
}
