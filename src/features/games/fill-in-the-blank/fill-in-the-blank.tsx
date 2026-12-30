"use client";

import { CheckIcon, TextCursorInputIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";
import { findWordInSentence, inflectLike, pickWordDistractors, suffixOf, type WordMatch } from "../shared/sentence-tools";

/**
 * เกม "เติมคำในช่องว่าง" (Stage 5 · spec "Fill in the Blank" · 7.4.1) — ไม่จับเวลา
 * ประโยคตัวอย่างของคำ เว้นคำนั้นเป็นช่องว่าง → แตะคำที่ถูกจาก 4 ตัวเลือก (คำหลอกจากบทนี้และบทก่อน ที่ประโยคไม่ได้เอ่ยถึง)
 * ผิด → ตัวเลือกนั้นกากบาท เลือกใหม่ได้ (retried) + แสดงคำแปลไทยของประโยคเป็นตัวช่วย · ถูก → เติมคำในช่อง + เล่นเสียงประโยค แล้วไปข้อถัดไปเอง
 * แชททดสอบ 7.4.1: แสดงรูปของคำเหนือประโยค (ตัวหลอกบางตัวเติมได้ถูกเหมือนกัน — "___ is holding the baby": Mom/Grandma) + ตัดตัวหลอกรูปคล้าย ·
 *   คำในประโยคเป็นรูปเติมท้าย (arms, smiles) → ตัวหลอกผันรูปเดียวกัน (hands, runs) ไม่ให้เดาจาก s/ing · วลีหลายคำผันไม่ได้ → ไม่ใช้เป็นตัวหลอก
 * ช่องว่างต้นประโยค → ตัวเลือกขึ้นต้นตัวใหญ่ทุกตัว (ไม่ให้ตัวพิมพ์เฉลย) · ขีดในคำ (uh-oh) ไม่ตัดบรรทัด
 */

const GAME_ID = "fill-in-the-blank";
const OPTION_COUNT = 4;
const ADVANCE_MS = AUTO_ADVANCE_MS.correct + 500; // + เวลาฟังประโยคที่เติมแล้ว

type Option = { id: string; text: string };
type Round = { card: VocabCardData; match: WordMatch; options: Option[] };

function buildRounds(words: readonly VocabCardData[], pool: readonly VocabCardData[]): Round[] {
  return shuffle(words).flatMap((card) => {
    const match = findWordInSentence(card.exampleSentence.en, card.word);
    if (!match) return [];
    const atStart = match.start === 0;
    // ขีด → ขีดไม่ตัดบรรทัด (U+2011) ให้ "uh-oh" อยู่บรรทัดเดียว
    const shape = (text: string) => (atStart ? text.charAt(0).toUpperCase() + text.slice(1) : text.toLowerCase()).replace(/-/g, "\u2011");
    const suffix = suffixOf(match, card.word);
    // คำหลอก: ชนิดคำเดียวกันก่อน · มีรูปเติมท้าย → ใช้เฉพาะชนิดคำเดียวกัน (ผันได้ถูกหลัก — ไม่มี "horsing") · วลีผันไม่ได้ → ข้าม
    const distractors = pickWordDistractors(card, pool, pool.length)
      .filter((other) => suffix === "" || other.partOfSpeech === card.partOfSpeech)
      .flatMap((other) => {
        const text = inflectLike(other.word, suffix);
        return text ? [{ id: other.id, text: shape(text) }] : [];
      })
      .filter((option, i, list) => list.findIndex((x) => x.text.toLowerCase() === option.text.toLowerCase()) === i && option.text.toLowerCase() !== shape(match.text).toLowerCase())
      .slice(0, OPTION_COUNT - 1);
    const options = shuffle([{ id: card.id, text: shape(match.text) }, ...distractors]);
    return [{ card, match, options }];
  });
}

export function FillInTheBlank({
  words,
  pool,
  game,
  exitHref,
  onFinish,
}: {
  words: readonly VocabCardData[];
  /** คำหลอก: คำของบทนี้และบทก่อนหน้า */
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const [rounds] = useState(() => buildRounds(words, pool));
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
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
      setWrongIds([]);
      setDone(false);
    }, ADVANCE_MS);
    return () => window.clearTimeout(id);
  }, [done, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const { card, match } = round;
  const sentence = card.exampleSentence.en;
  const imageSrc = card.image ? mediaUrl(card.image.path) : null;
  const showHint = !done && (wrongIds.length > 0 || !imageSrc);

  function pick(option: Option) {
    if (done || wrongIds.includes(option.id) || !card) return;
    if (option.id === card.id) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongIds.length > 0 ? "retried" : "correct" }]);
      setDone(true);
      const src = mediaUrl(card.audio.sentence);
      if (src) void getAudioPlayer().play(src, { id: "game-prompt" });
    } else {
      setWrongIds((list) => [...list, option.id]);
    }
  }

  const feedback: GameFeedback = done ? "correct" : wrongIds.length > 0 ? "wrong" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<TextCursorInputIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      advance={done ? { ms: ADVANCE_MS, last } : null}
    >
      {card.image && imageSrc && (
        <Image
          src={imageSrc}
          alt={t("blankPicture")}
          width={card.image.width}
          height={card.image.height}
          unoptimized
          className="mx-auto aspect-[4/3] w-full max-w-xs rounded-[1.375rem] border-2 border-border bg-card object-cover"
        />
      )}
      {/* ประโยคมีช่องว่าง (screen reader อ่าน "ช่องว่าง") · ถูกแล้วเติมคำสีเขียว */}
      <p lang="en" className="surface px-4 py-5 text-center font-heading text-2xl leading-relaxed font-bold sm:text-3xl">
        {sentence.slice(0, match.start)}
        {done ? (
          <span className="rounded-md bg-success-soft px-1 text-success">{match.text}</span>
        ) : (
          <span className="inline-block min-w-[4ch] border-b-4 border-primary align-baseline">
            <span className="sr-only">{t("blank")}</span>
            <span aria-hidden>&nbsp;</span>
          </span>
        )}
        {sentence.slice(match.end)}
      </p>

      {/* ตัวช่วยหลังผิด (คำที่ยังไม่มีรูป = แสดงตั้งแต่แรก — ประโยคอย่างเดียวบางข้อเติมได้หลายคำ · แชททดสอบ 13.5.4i): คำแปลไทยของประโยค · หลังถูก: ปุ่มฟังประโยค */}
      {/* role=status อยู่ในหน้าตลอด → screen reader อ่านตัวช่วยเองเมื่อผิด (ข้อเสนอแชททดสอบ 7.4.1) */}
      <p role="status" className={cn(showHint ? "rounded-xl bg-muted px-4 py-2 text-center text-base" : "sr-only")}>
        {showHint ? t("blankHint", { th: card.exampleSentence.th }) : ""}
      </p>
      {done && (
        <div className="grid grid-cols-2 gap-3">
          <AudioButton variant="labeled" path={card.audio.sentence} speed="normal" label={t("thisSentence")} />
          <AudioButton variant="labeled" path={card.audio.sentenceSlow} speed="slow" label={t("thisSentence")} />
        </div>
      )}

      {/* จอ < 360px หรือ ตัวใหญ่ + < 480px → 1 คอลัมน์ · จอแคบตัวเลือก text-lg (sm ขึ้นไป text-xl) — คำยาว (toothbrush) ไม่ล้นปุ่ม */}
      <ul
        aria-label={t("wordChoicesLabel")}
        className="grid grid-cols-2 gap-3 max-[360px]:grid-cols-1 [html[data-font-size=large]_&]:max-[480px]:grid-cols-1"
        lang="en"
      >
        {round.options.map((option) => {
          const isAnswer = option.id === card.id;
          const isWrong = wrongIds.includes(option.id);
          const showAnswer = done && isAnswer;
          return (
            <li key={option.id}>
              <button
                type="button"
                aria-disabled={done || isWrong ? true : undefined}
                aria-label={isWrong ? t("wordChoiceWrong", { word: option.text }) : undefined}
                onClick={() => pick(option)}
                className={cn(
                  "relative flex min-h-14 w-full items-center justify-center rounded-2xl border-2 px-3 py-2 font-heading text-lg font-bold sm:text-xl break-normal [overflow-wrap:break-word] outline-none transition-colors motion-reduce:transition-none",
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
    </GameShell>
  );
}
