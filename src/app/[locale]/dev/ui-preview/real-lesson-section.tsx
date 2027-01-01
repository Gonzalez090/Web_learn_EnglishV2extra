import { getTranslations } from "next-intl/server";

import { buttonVariants } from "@/components/ui/button";
import { LessonPlayer } from "@/features/curriculum/lesson-player";
import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { listLessonSlugs, listVocabUpToLesson, loadLesson } from "@/features/curriculum/lessons.server";
import { loadLessonDialogue } from "@/features/dialogue/dialogue.server";
import { vocabTextMode } from "@/features/vocab/vocab-card-data";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * บทเรียนจริงทุก Stage ทุกบท (13.3.4a · ผู้ใช้ขอให้แชททดสอบดูได้ทุกบท) — dev-only ผ่านหน้า /dev/ui-preview
 * ?lesson=<stage-slug>/<lesson-slug> → หน้าบทจริง (การ์ด บทสนทนา เกม) ไม่เช็คล็อก + ไม่บันทึกผล (saveResults=false · ไม่ส่ง unlock)
 * ?lessons=<stage-slug> → รายการบทของ stage นั้น · ไม่มีค่า = ลิงก์ทุก stage ที่มีบท
 * ไม่แตะหน้าบทจริงหรือกติกาล็อกของบัญชี (server ยังปฏิเสธผลบทที่ล็อก — 13.3.2b)
 */

const PREVIEW_PATH = "/dev/ui-preview";
const lessonHref = (stageSlug: string, lessonSlug: string) => `${PREVIEW_PATH}?lesson=${stageSlug}/${lessonSlug}#preview-real-lesson`;
const stageHref = (stageSlug: string) => `${PREVIEW_PATH}?lessons=${stageSlug}#preview-real-lesson`;

function single(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

const isStageSlug = (value: string) => (STAGE_SLUGS as readonly string[]).includes(value);

export async function RealLessonSection({
  searchParams,
  locale,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
  locale: "th" | "en";
}) {
  const t = await getTranslations("devUiPreview");
  const lessonT = await getTranslations("lesson");
  const sp = await searchParams;
  const [stageSlug = "", lessonSlug = ""] = single(sp.lesson).split("/");
  const loaded = isStageSlug(stageSlug) && lessonSlug ? loadLesson(stageSlug, lessonSlug) : null;
  const listStage = loaded ? stageSlug : single(sp.lessons);
  const stagesWithLessons = STAGE_SLUGS.filter((slug) => listLessonSlugs(slug).length > 0);

  return (
    <>
      <h2 id="preview-real-lesson" className="font-heading text-xl font-bold">
        {loaded ? t("realLessonTitle", { slug: `${stageSlug}/${lessonSlug}` }) : t("realLessonListTitle")}
      </h2>
      <p className="text-base text-muted-foreground">{t("realLessonNote")}</p>

      <nav aria-label={t("realLessonStages")} className="flex flex-wrap gap-2">
        {stagesWithLessons.map((slug) => (
          <Link
            key={slug}
            href={stageHref(slug)}
            aria-current={slug === listStage ? "page" : undefined}
            className={cn(buttonVariants({ variant: slug === listStage ? "default" : "outline", size: "sm" }))}
          >
            {slug}
          </Link>
        ))}
      </nav>

      {!loaded && isStageSlug(listStage) && (
        <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2" aria-label={t("realLessonLessons", { stage: listStage })}>
          {listLessonSlugs(listStage).map((slug) => {
            const lesson = loadLesson(listStage, slug)?.lesson;
            if (!lesson) return null;
            return (
              <li key={slug}>
                <Link href={lessonHref(listStage, slug)} className="inline-flex min-h-11 items-center underline underline-offset-4">
                  {lesson.number}. {lesson.title[locale]}
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {loaded && (
        <LessonPlayer
          key={`${stageSlug}/${lessonSlug}`}
          stage={loaded.lesson.stage}
          lessonSlug={loaded.lesson.slug}
          stageLabel={lessonT("stageLesson", { stage: loaded.lesson.stage, number: loaded.lesson.number })}
          title={loaded.lesson.title[locale]}
          situation={loaded.lesson.situation[locale]}
          isReview={loaded.lesson.kind === "review"}
          minutes={loaded.lesson.minutes}
          skills={loaded.lesson.skills}
          cards={loadVocabCards(stageSlug, loaded.lesson.vocab)}
          textMode={vocabTextMode(loaded.lesson.stage)}
          nextLessonHref={loaded.nextLessonSlug ? lessonHref(stageSlug, loaded.nextLessonSlug) : null}
          saveResults={false}
          games={loaded.lesson.games}
          lessonNumber={loaded.lesson.number}
          gamePool={loadVocabCards(stageSlug, listVocabUpToLesson(stageSlug, lessonSlug))}
          story={loaded.lesson.story}
          reading={loaded.lesson.reading}
          listening={loaded.lesson.listening}
          opinion={loaded.lesson.opinion}
          writing={loaded.lesson.writing}
          dialogue={loadLessonDialogue(stageSlug, lessonSlug) ?? undefined}
          mapHref={stageHref(stageSlug)}
          exitHref={stageHref(stageSlug)}
        />
      )}
    </>
  );
}
