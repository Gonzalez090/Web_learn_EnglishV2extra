import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { MiniGamePlayer } from "@/features/games/mini-game-player";
import { loadMiniGameCards, loadMiniGameLessons } from "@/features/games/mini-games.server";
import { StudyTimerActive } from "@/features/study-timer/study-timer-badge";
import { routing } from "@/i18n/routing";

/**
 * /games/play?game=<id>&from=<all | stage/lessonSlug> — เล่นมินิเกมเต็มจอ (โหมดเต็มจอเหมือนเกมในบท · ผู้ใช้เลือก 2026-12-08)
 * static (บท + คำทั้งหมดจาก content) · อ่าน query ฝั่ง browser (useSearchParams → ต้องอยู่ใน <Suspense>)
 */

export async function generateMetadata({ params }: PageProps<"/[locale]/games/play">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "miniGames" });
  return { title: t("metaTitle") };
}

export default async function MiniGamePlayPage({ params }: PageProps<"/[locale]/games/play">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const { cards, passiveIds } = loadMiniGameCards();
  const fallback = <div role="status" aria-busy="true" className="surface min-h-64" />;

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4 md:p-8">
      {/* โหมดเต็มจอ (มีเวลาของเกมเอง) — นับเวลาเรียนแต่ไม่แสดงป้าย · 10.4 */}
      <StudyTimerActive />
      <Suspense fallback={fallback}>
        <MiniGamePlayer lessons={loadMiniGameLessons(locale)} cards={cards} passiveIds={passiveIds} />
      </Suspense>
    </div>
  );
}
