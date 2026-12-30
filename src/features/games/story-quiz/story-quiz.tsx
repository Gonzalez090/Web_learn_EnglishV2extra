"use client";

import { BookOpenTextIcon, CheckIcon, LanguagesIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { stopAllAudio } from "@/features/audio/audio-player";
import type { LessonStory } from "@/features/curriculum/lesson.schema";
import { cn } from "@/lib/utils";

import { type GameAnswer, STORY_QUIZ_GAME_ID } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";

/**
 * เกม "อ่านเรื่องแล้วตอบ" (Stage 5 · spec "Story Quiz" · 13.5.0) — ไม่จับเวลา
 * เรื่องสั้นของบท (lesson.story 4–6 ประโยค) แสดงตลอดเกม · ฟังทีละประโยคได้ (ไฟล์เดียวต่อประโยค) · คำแปล/คำอ่านไทยซ่อนไว้ กดดูได้
 * คำถาม 3 ข้อตามลำดับในเรื่อง · ตัวเลือกสลับตอน mount · ผิด → ตัวเลือกนั้นกากบาท เลือกใหม่ได้ (retried) + ไฮไลต์ประโยคที่มีคำตอบ (evidence)
 * ถูก → ไปข้อถัดไปเอง · itemId = question.word (คำของบท — ผิดแล้วคำนั้นเข้าทบทวน)
 */

const GAME_ID = STORY_QUIZ_GAME_ID;
const ADVANCE_MS = AUTO_ADVANCE_MS.correct;

type Option = { index: number; text: string };
type Round = { question: LessonStory["questions"][number]; options: Option[] };

function buildRounds(story: LessonStory): Round[] {
  return story.questions.map((question) => ({ question, options: shuffle(question.options.map((text, index) => ({ index, text }))) }));
}

export function StoryQuiz({
  story,
  game,
  exitHref,
  onFinish,
}: {
  story: LessonStory;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const storyTitleId = useId();
  const [rounds] = useState(() => buildRounds(story));
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [showTranslation, setShowTranslation] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const round = rounds[index];
  const last = index === rounds.length - 1;

  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  useEffect(() => {
    if (!done) return;
    const id = window.setTimeout(() => {
      stopAllAudio();
      if (last) {
        onFinishRef.current(answers);
        return;
      }
      setIndex((value) => value + 1);
      setWrong([]);
      setDone(false);
    }, ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [done, last, answers]);

  // ตอบผิด → เลื่อนให้เห็นกล่องตัวช่วยใต้ตัวเลือก (เห็นอยู่แล้ว = ไม่เลื่อน)
  useEffect(() => {
    if (wrong.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    hintRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }, [wrong.length]);

  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const { question } = round;
  // ตัวช่วยหลังตอบผิด (และค้างไว้ตอนถูกให้เห็นว่าคำตอบอยู่ประโยคไหน)
  const evidence = wrong.length > 0 ? question.evidence : null;

  function pick(option: Option) {
    if (done || wrong.includes(option.index)) return;
    if (option.index === question.answer) {
      setAnswers((list) => [...list, { itemId: question.word, outcome: wrong.length > 0 ? "retried" : "correct" }]);
      setDone(true);
    } else {
      setWrong((list) => [...list, option.index]);
    }
  }

  const feedback: GameFeedback = done ? "correct" : wrong.length > 0 ? "wrong" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<BookOpenTextIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      advance={done ? { ms: ADVANCE_MS, last } : null}
    >
      <section aria-labelledby={storyTitleId} className="surface flex flex-col gap-3 px-4 py-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{t("storyLabel")}</p>
            <h3 id={storyTitleId} lang="en" className="font-heading text-xl font-bold">
              {story.title.en}
            </h3>
            {showTranslation && <p className="text-base text-muted-foreground">{story.title.th}</p>}
          </div>
          {/* ปุ่มสลับ: ข้อความคงที่ บอกสถานะด้วย aria-pressed + สีปุ่ม (ข้อเสนอแชททดสอบ 13.5.0a — เดิมเปลี่ยนทั้งข้อความและ aria-pressed) */}
          <Button
            variant={showTranslation ? "secondary" : "outline"}
            size="sm"
            aria-pressed={showTranslation}
            onClick={() => setShowTranslation((value) => !value)}
          >
            <LanguagesIcon aria-hidden />
            {t("storyShowTranslation")}
          </Button>
        </div>
        <ol className="flex flex-col gap-2">
          {story.sentences.map((sentence, i) => {
            const marked = evidence === i;
            return (
              <li
                key={i}
                className={cn(
                  "flex items-start gap-3 rounded-xl border-2 px-2 py-1.5 transition-colors motion-reduce:transition-none",
                  marked ? "border-warning bg-warning-soft" : "border-transparent",
                )}
              >
                <AudioButton path={sentence.audio} speed="normal" label={t("storySentence", { n: i + 1 })} className="shrink-0" />
                <div className="min-w-0 pt-2">
                  {marked && <span className="sr-only">{t("storyEvidence")}: </span>}
                  <p lang="en" className="text-lg leading-relaxed">
                    {sentence.en}
                  </p>
                  {showTranslation && (
                    <>
                      <p className="text-sm text-muted-foreground">{sentence.thaiPhonetic}</p>
                      <p className="text-base">{sentence.th}</p>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="flex flex-col gap-1 rounded-2xl border-2 border-primary/30 bg-card px-4 py-3">
        <p className="text-sm text-muted-foreground">{t("storyQuestion", { n: index + 1 })}</p>
        <p lang="en" className="font-heading text-xl font-bold">
          {question.question.en}
        </p>
        <p className="text-base text-muted-foreground">{question.question.th}</p>
      </div>

      <ul aria-label={t("storyOptionsLabel")} className="grid grid-cols-1 gap-3 sm:grid-cols-2" lang="en">
        {round.options.map((option) => {
          const isAnswer = option.index === question.answer;
          const isWrong = wrong.includes(option.index);
          const showAnswer = done && isAnswer;
          return (
            <li key={option.index}>
              <button
                type="button"
                aria-disabled={done || isWrong ? true : undefined}
                aria-label={isWrong ? t("storyChoiceWrong", { option: option.text }) : undefined}
                onClick={() => pick(option)}
                className={cn(
                  "relative flex min-h-14 w-full items-center justify-center rounded-2xl border-2 px-3 py-2 text-center font-heading text-lg font-bold break-normal [overflow-wrap:break-word] outline-none transition-colors motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  showAnswer && "border-success bg-success-soft text-success",
                  isWrong && "border-destructive bg-card text-muted-foreground line-through",
                  !showAnswer && !isWrong && (done ? "border-border bg-card opacity-60" : "border-primary/40 bg-card text-primary hover:border-primary"),
                  (done || isWrong) && "cursor-default",
                )}
              >
                {option.text}
                {showAnswer && <CheckIcon className="ml-2 size-5 shrink-0" strokeWidth={3} aria-hidden />}
                {isWrong && <XIcon className="ml-2 size-5 shrink-0 text-destructive" strokeWidth={3} aria-hidden />}
              </button>
            </li>
          );
        })}
      </ul>

      {/* role=status อยู่ในหน้าตลอด → screen reader อ่านตัวช่วยเองเมื่อผิด (แบบเดียวกับเติมคำในช่องว่าง)
          แสดงประโยคที่มีคำตอบซ้ำในกล่องนี้ — จอมือถือประโยคที่ไฮไลต์อาจอยู่เหนือจอ (ข้อเสนอแชททดสอบ 13.5.0a)
          อยู่ใต้ตัวเลือก: ตอบผิดแล้วตัวเลือกไม่ขยับ · เลื่อนให้เห็นกล่องเหนือแถบผลที่ลอยติดล่างจอ (scroll-mb) · ค้างไว้ตอนถูก กันหน้าหดแล้วกระโดด (13.5.4i) */}
      <div
        ref={hintRef}
        role="status"
        className={cn(evidence !== null ? "flex scroll-mb-28 sm:scroll-mb-36 flex-col gap-1 rounded-xl border-2 border-warning bg-warning-soft px-4 py-2 text-base" : "sr-only")}
      >
        {evidence !== null && (
          <>
            <p>{t("storyHint")}</p>
            <p lang="en" className="text-lg font-semibold">
              {story.sentences[evidence]?.en}
            </p>
          </>
        )}
      </div>
    </GameShell>
  );
}
