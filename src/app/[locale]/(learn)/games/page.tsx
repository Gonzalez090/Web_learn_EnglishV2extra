import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { MiniGamesHub } from "@/features/games/mini-games-hub";
import { loadMiniGameLessons } from "@/features/games/mini-games.server";
import { StudyTimerBadge } from "@/features/study-timer/study-timer-badge";
import { routing } from "@/i18n/routing";

/**
 * /games — มินิเกม (spec "มินิเกม" · 7.6.1) · static (บท/เกมจาก content ตอน build) · บทที่จบแล้วอ่านฝั่ง browser ใน MiniGamesHub
 * ไม่ต้อง login (เหมือนหน้าบท: ยังไม่ login ใช้ความคืบหน้าในเครื่อง)
 */

export async function generateMetadata({ params }: PageProps<"/[locale]/games">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "miniGames" });
  return { title: t("metaTitle") };
}

export default async function MiniGamesPage({ params }: PageProps<"/[locale]/games">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("miniGames");

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
          <p className="text-base text-muted-foreground">{t("intro")}</p>
        </div>
        <StudyTimerBadge />
      </header>
      <MiniGamesHub lessons={loadMiniGameLessons(locale)} />
    </div>
  );
}
