import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { LessonPlayer } from "@/features/curriculum/lesson-player";
import { listLessonRoutes, listVocabUpToLesson, loadLesson, unlockContextFor } from "@/features/curriculum/lessons.server";
import { loadLessonDialogue } from "@/features/dialogue/dialogue.server";
import { StudyTimerActive } from "@/features/study-timer/study-timer-badge";
import { vocabTextMode } from "@/features/vocab/vocab-card-data";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";
import { routing } from "@/i18n/routing";

/**
 * /stage/<stage-slug>/lesson/<lesson-slug> — หน้าบทเรียน (spec เฟส 6.5)
 * static ทุกบท (อ่าน content ตอน build) · slug ที่ไม่มีจริง → 404 (Cache Components ใช้ dynamicParams ไม่ได้ จึงเช็คเอง)
 * ยังไม่บังคับ login: ผลของคนที่ยังไม่ login เก็บใน localStorage แล้วรวมเข้าบัญชีตอน login (features/progress)
 * 7.2.4: เกมของบท (lesson.games) + คำของบทนี้และบทก่อนหน้า (ตัวหลอกของเกมรูป)
 * 8.3: บทสนทนาของบท (content/dialogues — ไม่มีไฟล์ = ข้ามไปเกม)
 * 13.5.0b: เรื่องสั้นของบท (lesson.story) → Story Quiz ท้ายเกมของบท · 13.6.0: lesson.reading → Read the Situation · 13.7.0: lesson.listening → Listening Comprehension
 */

type Props = PageProps<"/[locale]/stage/[stageSlug]/lesson/[lessonSlug]">;

export function generateStaticParams() {
  return listLessonRoutes();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, stageSlug, lessonSlug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const loaded = loadLesson(stageSlug, lessonSlug);
  if (!loaded) return {};
  const t = await getTranslations({ locale, namespace: "lesson" });
  return { title: t("metaTitle", { title: loaded.lesson.title[locale], number: loaded.lesson.number }) };
}

/**
 * ไม่ใช้ <Suspense> ครอบการอ่าน params: ถ้าครอบ หน้าจะส่ง shell พร้อม HTTP 200 ก่อน notFound() ทำงาน (slug ผิดได้ 200 — แชททดสอบเจอ)
 * บทจริงทุกบท prerender ไว้แล้ว (เปิดได้ทันที) · instant = false ปิดคำเตือน instant-shell-url-data ของ dev สำหรับ slug ที่ไม่ได้ prerender
 */
export const instant = false;

export default async function LessonPage({ params }: Props) {
  const { locale, stageSlug, lessonSlug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const loaded = loadLesson(stageSlug, lessonSlug);
  if (!loaded) notFound();
  const { lesson, nextLessonSlug } = loaded;
  const t = await getTranslations("lesson");

  return (
    <>
      {/* นับเวลาเรียนทุกช่วงของบท (ป้ายเวลาแสดงที่แถบบนตอนเรียนคำ) — 10.4 */}
      <StudyTimerActive />
      <LessonPlayer
      stage={lesson.stage}
      lessonSlug={lesson.slug}
      stageLabel={t("stageLesson", { stage: lesson.stage, number: lesson.number })}
      title={lesson.title[locale]}
      situation={lesson.situation[locale]}
      isReview={lesson.kind === "review"}
      minutes={lesson.minutes}
      skills={lesson.skills}
      cards={loadVocabCards(stageSlug, lesson.vocab)}
      textMode={vocabTextMode(lesson.stage)}
      nextLessonHref={nextLessonSlug ? `/stage/${stageSlug}/lesson/${nextLessonSlug}` : null}
      games={lesson.games}
      lessonNumber={lesson.number}
      gamePool={loadVocabCards(stageSlug, listVocabUpToLesson(stageSlug, lessonSlug))}
      story={lesson.story}
      reading={lesson.reading}
      listening={lesson.listening}
      opinion={lesson.opinion}
      writing={lesson.writing}
      dialogue={loadLessonDialogue(stageSlug, lessonSlug) ?? undefined}
      unlock={unlockContextFor(stageSlug) ?? undefined}
      mapHref={`/stage/${stageSlug}`}
      />
    </>
  );
}
