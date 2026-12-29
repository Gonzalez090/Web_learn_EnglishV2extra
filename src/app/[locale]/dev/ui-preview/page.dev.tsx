import { readFileSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { Suspense } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AudioButton } from "@/features/audio/audio-button";
import { loadPlaces } from "@/features/city-map/city-map.server";
import { type PlacePhrase, PlacePhrases } from "@/features/city-map/place-phrases";
import { LessonPlayer } from "@/features/curriculum/lesson-player";
import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { listLessonSlugs, loadLesson } from "@/features/curriculum/lessons.server";
import { loadPlaceDialogue } from "@/features/city-map/relationships.server";
import { loadDialogueTurnViews, loadLessonDialogue } from "@/features/dialogue/dialogue.server";
import { vocabFileSchema } from "@/features/vocab/vocab.schema";
import { VocabCard } from "@/features/vocab/vocab-card";
import { type VocabCardData, vocabTextMode } from "@/features/vocab/vocab-card-data";
import { loadVocabCards } from "@/features/vocab/vocab-cards.server";
import { routing } from "@/i18n/routing";

import { DialoguePreview } from "./dialogue-preview";
import { GamePreview } from "./game-preview";
import { MicPreview } from "./mic-preview";
import { PlaceStatusPreview } from "./place-status-preview";
import { type PreviewLesson, RealGamePreview } from "./real-game-preview";
import { RealLessonSection } from "./real-lesson-section";
import { sampleDialogueTurns } from "./sample-dialogue";
import { SAMPLE_STORY } from "./sample-story";
import { StopAllButton } from "./stop-all-button";
import { TokensPreview } from "./tokens-preview";

/**
 * /dev/ui-preview — ลองชิ้นส่วนหน้าบทเรียน (ปุ่มฟัง 6.1, การ์ดคำศัพท์ 6.2, ปุ่มไมค์ 6.3–6.4, บทจำลองฟัง+พูด 6.5.2) (dev-only: production ตอบ 404)
 * บทจำลอง: Stage 1 มีแต่ทักษะฟัง จึงใช้คำของ Stage 1 ลองส่วนพูด + โหมดกดเลือก (ไม่บันทึกผล)
 * ไฟล์เสียงมาจาก public/media/ (URL /media/…) · คำตัวอย่างจาก content/vocab/01-baby.json (คำที่มีไฟล์เสียงแล้ว)
 */

export const metadata: Metadata = { robots: { index: false, follow: false } };

const SAMPLE_SIZE = 8;

function loadSampleWords() {
  // readFileSync: Cache Components prerender ได้ (เหมือน /credits)
  const file = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "vocab", "01-baby.json");
  const words = vocabFileSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8"))).words;
  const withAudio = words.filter((word) => word.audioWord);
  // ผสมเสียงหญิง/ชาย ให้ลองฟังทั้งสองแบบ
  const female = withAudio.filter((word) => word.voice === "female").slice(0, SAMPLE_SIZE / 2);
  const male = withAudio.filter((word) => word.voice === "male").slice(0, SAMPLE_SIZE / 2);
  return [...female, ...male];
}

/** ชนิด props เขียนเอง (ไม่ใช้ PageProps<"/…/dev/…">) — production ไม่ build ไฟล์ .dev.tsx จึงไม่มี type ของ route นี้ (12.3.2) */
type DevPageProps = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

/**
 * 13.3.3: ?dialogue=<stage-slug>/<lesson-slug> → เล่นบทสนทนาจริงของบทนั้น (ทดสอบบทที่บัญชียังล็อกได้)
 * · 13.3.3k: ?dialogue=place/<place-slug>/<topic-slug> → บทสนทนาของสถานที่ (ไม่บันทึกผล ไม่นับความสนิท)
 */
function realDialogueOf(value: string | string[] | undefined) {
  const parts = (typeof value === "string" ? value : "").split("/");
  if (parts[0] === "place") {
    const [, placeSlug, topicSlug] = parts;
    const dialogue = placeSlug && topicSlug ? loadPlaceDialogue(placeSlug, topicSlug) : null;
    return dialogue ? { slug: `place/${placeSlug}/${topicSlug}`, turns: loadDialogueTurnViews(dialogue, `${placeSlug}/${topicSlug}`) } : null;
  }
  const [stageSlug, lessonSlug] = parts;
  if (!stageSlug || !lessonSlug || !(STAGE_SLUGS as readonly string[]).includes(stageSlug)) return null;
  const turns = loadLessonDialogue(stageSlug, lessonSlug);
  return turns ? { slug: `${stageSlug}/${lessonSlug}`, turns } : null;
}

async function DialogueSection({
  searchParams,
  female,
  male,
}: Pick<DevPageProps, "searchParams"> & { female: VocabCardData[]; male: VocabCardData[] }) {
  const t = await getTranslations("devUiPreview");
  const realDialogue = realDialogueOf((await searchParams).dialogue);
  return (
    <>
      <h2 id="preview-dialogue" className="font-heading text-xl font-bold">
        {realDialogue ? t("realDialogueTitle", { slug: realDialogue.slug }) : t("dialogueTitle")}
      </h2>
      <p className="text-base text-muted-foreground">{realDialogue ? t("realDialogueNote") : t("dialogueNote")}</p>
      <DialoguePreview female={female} male={male} turns={realDialogue?.turns} />
    </>
  );
}

export default async function UiPreviewPage({ params, searchParams }: DevPageProps) {
  if (process.env.NODE_ENV !== "development") notFound();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("devUiPreview");
  const words = loadSampleWords();
  const dialogue = words[0];
  // การ์ดตัวอย่าง: mom (Stage 1 = ซ่อนตัวหนังสือ) + dad (แสดงแบบ Stage 4+)
  const [revealCard, alwaysCard] = loadVocabCards("01-baby", ["mom", "dad"]);
  // 13.3.2c: การ์ดที่มีวลีสองคำ (Stage 2) / ประโยคสั้น (Stage 3)
  const [phraseCard] = loadVocabCards("02-toddler", ["yogurt"]);
  const [sentenceCard] = loadVocabCards("03-preschool", ["alarm"]);
  const mockLessonCards = loadVocabCards("01-baby", ["mom", "dad", "baby"]);
  // เกมจริง (7.2): ทุกบทของ Stage 1 + การ์ดทุกคำของ Stage 1 (ตัวหลอกมาจากบทก่อนหน้าได้)
  const stageOneLessons: PreviewLesson[] = listLessonSlugs("01-baby").flatMap((slug) => {
    const lesson = loadLesson("01-baby", slug)?.lesson;
    return lesson ? [{ slug, title: `${lesson.number}. ${lesson.title[locale]}`, vocab: lesson.vocab }] : [];
  });
  const stageOneCards = loadVocabCards("01-baby");
  // บทสนทนาตัวอย่าง (8.1): ประโยคตัวอย่างที่มีเสียงแล้ว แยกเสียงหญิง/ชาย (Emma / Tom)
  const sentenceIds = (voice: "female" | "male") => words.filter((word) => word.voice === voice && word.audioSentence).map((word) => word.id);
  const dialogueFemale = loadVocabCards("01-baby", sentenceIds("female"));
  const dialogueMale = loadVocabCards("01-baby", sentenceIds("male"));
  // วลีของสถานที่ตัวอย่าง (9.3): places.json ยังไม่มีวลี → ประโยคตัวอย่าง Stage 1 · 2 วลีเปิด + 1 ติด stage + 1 ติดความสนิท
  const samplePhrases: PlacePhrase[] = dialogueFemale.slice(0, 4).map((card, index) => ({
    id: `sample-${card.id}`,
    text: card.exampleSentence.en,
    thai: card.exampleSentence.th,
    thaiPhonetic: card.thaiPhonetic,
    audio: card.audio.sentence,
    ...(index === 2 ? { minStage: 5 } : {}),
    ...(index === 3 ? { minRelationship: "FRIEND" as const } : {}),
  }));

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-4 md:p-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-2xl font-bold">{t("title")}</h1>
        <p className="text-base text-muted-foreground">{t("devOnly")}</p>
      </header>

      <StopAllButton />

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-real-lesson">
        {/* 13.3.4a: บทจริงทุก stage (?lesson= / ?lessons=) — searchParams อ่านใน <Suspense> */}
        <Suspense fallback={<p className="text-base text-muted-foreground">{t("realLessonLoading")}</p>}>
          <RealLessonSection searchParams={searchParams} locale={locale} />
        </Suspense>
      </section>

      <TokensPreview />

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-phrases">
        <h2 id="preview-phrases" className="font-heading text-xl font-bold">
          {t("phrasesTitle")}
        </h2>
        <p className="text-base text-muted-foreground">{t("phrasesNote")}</p>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{t("phrasesListen")}</h3>
            <PlacePhrases phrases={samplePhrases} status="listen" unlockStage={2} stage={2} level="STRANGER" />
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold">{t("phrasesSpeak")}</h3>
            <PlacePhrases phrases={samplePhrases} status="speak" unlockStage={2} stage={2} level="STRANGER" />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-places">
        <h2 id="preview-places" className="font-heading text-xl font-bold">
          {t("placeStatusTitle")}
        </h2>
        <p className="text-base text-muted-foreground">{t("placeStatusNote")}</p>
        <PlaceStatusPreview places={loadPlaces()} />
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-dialogue">
        {/* searchParams อ่านใน <Suspense> เท่านั้น (Cache Components · docs migrating-to-cache-components "searchParams") */}
        <Suspense fallback={<p className="text-base text-muted-foreground">{t("dialogueLoading")}</p>}>
          <DialogueSection searchParams={searchParams} female={dialogueFemale} male={dialogueMale} />
        </Suspense>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-real-game">
        <h2 id="preview-real-game" className="font-heading text-xl font-bold">
          {t("realGameTitle")}
        </h2>
        <p className="text-base text-muted-foreground">{t("realGameNote")}</p>
        <RealGamePreview lessons={stageOneLessons} cards={stageOneCards} textMode={vocabTextMode(1)} />
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-game">
        <h2 id="preview-game" className="font-heading text-xl font-bold">
          {t("gameTitle")}
        </h2>
        <p className="text-base text-muted-foreground">{t("gameNote")}</p>
        <GamePreview cards={mockLessonCards} textMode={vocabTextMode(1)} />
      </section>

      <section className="flex flex-col gap-2 rounded-2xl border border-dashed" aria-labelledby="preview-lesson">
        <h2 id="preview-lesson" className="px-4 pt-4 font-heading text-xl font-bold">
          {t("lessonTitle")}
        </h2>
        <p className="px-4 text-base text-muted-foreground">{t("lessonNote")}</p>
        <LessonPlayer
          stage={2}
          lessonSlug="001-preview"
          stageLabel={t("lessonLabel")}
          title={t("lessonTitle")}
          situation={t("lessonNote")}
          isReview={false}
          minutes={5}
          skills={["LISTEN", "SPEAK"]}
          cards={mockLessonCards}
          textMode={vocabTextMode(2)}
          nextLessonHref={null}
          saveResults={false}
          // 8.3: ลอง flow เต็ม เรียนคำ → บทสนทนาตัวอย่าง → เกม (ฟังแล้วเลือกรูป · ตัวหลอกจากคำ Stage 1) → หน้าสรุปรวม
          dialogue={sampleDialogueTurns(dialogueFemale, dialogueMale)}
          games={["listen-and-pick-picture"]}
          lessonNumber={1}
          gamePool={stageOneCards}
          // 13.5.0b: บทมีเรื่องสั้น → Story Quiz เป็นเกมสุดท้าย (เกม 2/2) แล้วหน้าสรุปรวมคำตอบทุกเกม
          story={SAMPLE_STORY}
        />
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="preview-cards">
        <h2 id="preview-cards" className="font-heading text-xl font-bold">
          {t("cardsTitle")}
        </h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {revealCard && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold">{t("cardReveal")}</p>
              <VocabCard key={revealCard.id} card={revealCard} textMode={vocabTextMode(1)} speak />
            </div>
          )}
          {alwaysCard && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold">{t("cardAlways")}</p>
              <VocabCard key={alwaysCard.id} card={alwaysCard} textMode={vocabTextMode(4)} />
            </div>
          )}
          {phraseCard && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold">{t("cardPhrase")}</p>
              <VocabCard key={phraseCard.id} card={phraseCard} textMode={vocabTextMode(2)} />
            </div>
          )}
          {sentenceCard && (
            <div className="flex flex-col gap-2">
              <p className="text-sm font-semibold">{t("cardSentence")}</p>
              <VocabCard key={sentenceCard.id} card={sentenceCard} textMode={vocabTextMode(3)} />
            </div>
          )}
        </div>
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="preview-mic">
        <h2 id="preview-mic" className="font-heading text-xl font-bold">
          {t("checkTitle")}
        </h2>
        {alwaysCard && (
          <MicPreview
            sentence={alwaysCard.exampleSentence.en}
            audioPath={alwaysCard.audio.sentence}
            audioSlowPath={alwaysCard.audio.sentenceSlow}
          />
        )}
      </section>

      <h2 className="font-heading text-xl font-bold">{t("audioTitle")}</h2>

      {words.length === 0 && <p className="text-base">{t("noAudio")}</p>}

      <ul className="flex flex-col gap-3">
        {words.map((word) => (
          <li key={word.id} className="flex flex-col gap-3 rounded-2xl border bg-card p-4 text-card-foreground">
            <div>
              <p className="font-heading text-2xl font-bold">
                {word.word} <span className="text-base font-normal text-muted-foreground">· {word.thaiMeaning}</span>
              </p>
              <p className="text-base text-muted-foreground">{word.exampleSentence.en}</p>
              <p className="text-sm text-muted-foreground">{t(word.voice === "male" ? "voiceMale" : "voiceFemale")}</p>
            </div>
            <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
              <Group label={t("word")}>
                <AudioButton path={word.audioWord} speed="normal" label={word.word} />
                <AudioButton path={word.audioWordSlow} speed="slow" label={word.word} />
              </Group>
              <Group label={t("sentence")}>
                <AudioButton path={word.audioSentence} speed="normal" label={word.exampleSentence.en} />
                <AudioButton path={word.audioSentenceSlow} speed="slow" label={word.exampleSentence.en} />
              </Group>
            </div>
          </li>
        ))}
      </ul>

      <section className="flex flex-col gap-3 rounded-2xl border border-dashed p-4" aria-labelledby="preview-audio-extra">
        <h2 id="preview-audio-extra" className="font-heading text-xl font-bold">
          {t("extraTitle")}
        </h2>
        {dialogue && (
          <Group label={t("dialogueRate")}>
            <AudioButton path={dialogue.audioSentence} speed="normal" label={dialogue.exampleSentence.en} />
            <AudioButton path={dialogue.audioSentence} speed="slow" rate={0.85} label={dialogue.exampleSentence.en} />
          </Group>
        )}
        <Group label={t("missingFile")}>
          <AudioButton path="audio/words/normal/no-such-word.mp3" speed="normal" label="no-such-word" />
        </Group>
        <Group label={t("noPath")}>
          <AudioButton path={undefined} speed="normal" label="—" />
        </Group>
      </section>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm font-semibold">{label}</p>
      <div className="flex items-start gap-3">{children}</div>
    </div>
  );
}
