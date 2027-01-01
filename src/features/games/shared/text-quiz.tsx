"use client";

import { CheckIcon, LanguagesIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import type { LessonStory } from "@/features/curriculum/lesson.schema";
import { cn } from "@/lib/utils";

import type { GameAnswer, LISTENING_GAME_ID, READ_SITUATION_GAME_ID, STORY_QUIZ_GAME_ID } from "./game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "./game-shell";
import { shuffle } from "./picture-rounds";

/**
 * โครงคำถามเลือกตอบของเกมอ่าน (Story Quiz 13.5.0 · Read the Situation 13.6.0 · Listening Comprehension 13.7.0) — ไม่จับเวลา · ผู้เรียกวาดสิ่งที่อ่านผ่าน children
 * คำถามตามลำดับ · ตัวเลือกสลับตอน mount · ผิด → ตัวเลือกนั้นกากบาท เลือกใหม่ได้ (retried) + กล่องตัวช่วยแสดงบรรทัดที่มีคำตอบ (evidence)
 * ถูก → ไปข้อถัดไปเอง · itemId = question.word (คำของบท — ผิดแล้วคำนั้นเข้าทบทวน)
 */

export type TextQuizQuestion = LessonStory["questions"][number];

export type TextQuizView = {
  /** บรรทัดที่ต้องไฮไลต์ (หลังตอบผิด) · null = ไม่ไฮไลต์ */
  evidence: number | null;
  showTranslation: boolean;
  /** ปุ่มสลับคำแปล — วางไว้หัวของสิ่งที่อ่าน */
  translationButton: React.ReactNode;
};

const ADVANCE_MS = AUTO_ADVANCE_MS.correct;

type Option = { index: number; text: string };
type Round = { question: TextQuizQuestion; options: Option[] };

function buildRounds(questions: readonly TextQuizQuestion[]): Round[] {
  return questions.map((question) => ({ question, options: shuffle(question.options.map((text, index) => ({ index, text }))) }));
}

export function TextQuiz({
  gameId,
  icon,
  questions,
  hint,
  lineText,
  hintAction,
  keepAudio = false,
  game,
  exitHref,
  onFinish,
  children,
}: {
  gameId: typeof STORY_QUIZ_GAME_ID | typeof READ_SITUATION_GAME_ID | typeof LISTENING_GAME_ID;
  icon: React.ReactNode;
  questions: readonly TextQuizQuestion[];
  /** ข้อความนำของกล่องตัวช่วยหลังตอบผิด */
  hint: string;
  /** ข้อความอังกฤษของบรรทัด (แสดงซ้ำในกล่องตัวช่วย) */
  lineText: (index: number) => string;
  /** ปุ่มในกล่องตัวช่วย เช่น ฟังประโยคที่มีคำตอบ (Listening Comprehension) */
  hintAction?: (index: number) => React.ReactNode;
  /** true = ไปข้อถัดไปแล้วเสียงที่ฟังอยู่เล่นต่อ (ฟังเรื่องยาวไปตอบไป) · จบเกมหยุดเสมอ */
  keepAudio?: boolean;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
  children: (view: TextQuizView) => React.ReactNode;
}) {
  const t = useTranslations("game");
  const [rounds] = useState(() => buildRounds(questions));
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
      if (last || !keepAudio) stopAllAudio();
      if (last) {
        onFinishRef.current(answers);
        return;
      }
      setIndex((value) => value + 1);
      setWrong([]);
      setDone(false);
    }, ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [done, last, answers, keepAudio]);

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

  // ปุ่มสลับ: ข้อความคงที่ บอกสถานะด้วย aria-pressed + สีปุ่ม (ข้อเสนอแชททดสอบ 13.5.0a — เดิมเปลี่ยนทั้งข้อความและ aria-pressed)
  const translationButton = (
    <Button
      variant={showTranslation ? "secondary" : "outline"}
      size="sm"
      aria-pressed={showTranslation}
      onClick={() => setShowTranslation((value) => !value)}
    >
      <LanguagesIcon aria-hidden />
      {t("storyShowTranslation")}
    </Button>
  );

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${gameId}`)}
      instruction={t(`instructions.${gameId}`)}
      instructionIcon={icon}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      advance={done ? { ms: ADVANCE_MS, last } : null}
    >
      {children({ evidence, showTranslation, translationButton })}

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
            <p>{hint}</p>
            <div className="flex items-center gap-3">
              {hintAction?.(evidence)}
              <p lang="en" className="min-w-0 text-lg font-semibold">
                {lineText(evidence)}
              </p>
            </div>
          </>
        )}
      </div>
    </GameShell>
  );
}
