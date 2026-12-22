"use client";

import { CheckIcon, SpellCheckIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import { imageFitClass, type VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { buildPhonicsRounds } from "./phonics-rounds";

/**
 * เกม "ฟังเสียงแล้วเลือกตัวอักษร" (Stage 4 · spec "Phonics Sound" · 13.4.0 · ผู้ใช้เลือก 2026-12-22 ใช้เสียงคำ):
 * ฟังเสียงคำ (เล่นเองตอนเริ่มข้อ + ปุ่มฟัง/ฟังช้า) + ดูภาพ → แตะตัวอักษร/กลุ่มเสียง phonicsFocus ของคำจาก 4 ตัวเลือก (phonics-rounds.ts)
 * ไม่จับเวลา · ผิด → ปุ่มนั้นขึ้นกากบาท เลือกใหม่ได้ (นับ retried) · ถูก → แสดงคำ + "ถูกต้อง" แล้วไปข้อถัดไปเอง
 * คำยังไม่แสดงก่อนตอบ (ตอบจากเสียง ไม่ใช่อ่านคำแล้วหาตัวอักษร) · สุ่มข้อตอน mount → mount หลังผู้ใช้กดเริ่มเท่านั้น
 */

const PROMPT_AUDIO_ID = "game-prompt";

export function PhonicsSound({
  words,
  pool,
  game,
  exitHref,
  onFinish,
}: {
  words: readonly VocabCardData[];
  /** คำของบทนี้และบทก่อนหน้า — ใช้ phonicsFocus ของคำเหล่านี้เป็นตัวหลอกก่อน */
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const [rounds] = useState(() => buildPhonicsRounds(words, pool));
  const [index, setIndex] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [correct, setCorrect] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const round = rounds[index];
  const last = index === rounds.length - 1;
  const promptSrc = mediaUrl(round?.target.audio.word);

  // เริ่มข้อ: focus หัวข้อ + เล่นเสียงคำ (เบราว์เซอร์ไม่ให้เล่น → ผู้ใช้กดปุ่มฟังเอง)
  useEffect(() => {
    headingRef.current?.focus();
    if (promptSrc) void getAudioPlayer().play(promptSrc, { id: PROMPT_AUDIO_ID });
  }, [index, promptSrc]);

  // ตอบถูก → รอสั้นๆ แล้วไปข้อถัดไปเอง (ข้อสุดท้าย → ส่งผล)
  useEffect(() => {
    if (!correct) return;
    const id = window.setTimeout(() => {
      stopAllAudio();
      if (last) {
        onFinishRef.current(answers);
        return;
      }
      setIndex((value) => value + 1);
      setWrong([]);
      setCorrect(false);
    }, AUTO_ADVANCE_MS.correct);
    return () => window.clearTimeout(id);
  }, [correct, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const { target, answer } = round;

  function pick(option: string) {
    if (correct || wrong.includes(option)) return;
    if (option === answer) {
      setAnswers((list) => [...list, { itemId: target.id, outcome: wrong.length > 0 ? "retried" : "correct" }]);
      setCorrect(true);
    } else {
      setWrong((list) => [...list, option]);
    }
  }

  const feedback: GameFeedback = correct ? "correct" : wrong.length > 0 ? "wrong" : null;
  const src = target.image ? mediaUrl(target.image.path) : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t("names.phonics-sound")}
      instruction={t("instructions.phonics-sound")}
      instructionIcon={<SpellCheckIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      advance={correct ? { ms: AUTO_ADVANCE_MS.correct, last } : null}
    >
      {src && target.image && (
        <Image
          src={src}
          alt={t("pictureOf", { meaning: target.thaiMeaning })}
          width={target.image.width}
          height={target.image.height}
          unoptimized
          className={cn("mx-auto aspect-[4/3] w-full max-w-sm rounded-[1.375rem] border-2 border-border bg-card", imageFitClass(target.image))}
        />
      )}
      <div className="grid grid-cols-2 gap-3">
        <AudioButton variant="labeled" path={target.audio.word} speed="normal" label={t("thisWord")} />
        <AudioButton variant="labeled" path={target.audio.wordSlow} speed="slow" label={t("thisWord")} />
      </div>
      {correct && (
        // หลังตอบถูก: แสดงคำ (ฝึกอ่าน) — ไม่แสดงก่อนตอบ เพื่อให้ตอบจากเสียง
        <p lang="en" className="surface px-3 py-3 text-center font-heading text-3xl font-bold">
          {target.word}
        </p>
      )}
      <ul aria-label={t("phonicsOptionsLabel")} className="grid grid-cols-2 gap-3">
        {round.options.map((option) => {
          const isWrong = wrong.includes(option);
          const showAnswer = correct && option === answer;
          const label = showAnswer ? t("phonicsAnswer", { letters: option }) : isWrong ? t("phonicsWrong", { letters: option }) : t("phonicsOption", { letters: option });
          return (
            <li key={`${index}-${option}`}>
              <button
                type="button"
                lang="en"
                aria-label={label}
                aria-disabled={correct || isWrong ? true : undefined}
                onClick={() => pick(option)}
                className={cn(
                  "relative flex min-h-20 w-full items-center justify-center rounded-[1.375rem] border-2 bg-card font-heading text-4xl font-bold outline-none transition-[border-color,opacity,box-shadow] duration-200 motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  showAnswer && "border-success shadow-[0_0_0_5px_rgb(19_122_67/0.2)]",
                  isWrong && "border-destructive opacity-60",
                  !showAnswer && !isWrong && (correct ? "border-border opacity-60" : "border-border hover:border-primary"),
                  (correct || isWrong) && "cursor-default",
                )}
              >
                {option}
                {showAnswer && (
                  <span aria-hidden className="absolute top-1.5 right-1.5 flex size-8 items-center justify-center rounded-full bg-success text-success-foreground [&_svg]:size-4">
                    <CheckIcon strokeWidth={3} />
                  </span>
                )}
                {isWrong && (
                  <span aria-hidden className="absolute top-1.5 right-1.5 flex size-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground [&_svg]:size-4">
                    <XIcon strokeWidth={3.4} />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </GameShell>
  );
}
