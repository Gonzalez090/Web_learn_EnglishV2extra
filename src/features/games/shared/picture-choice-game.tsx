"use client";

import { CheckIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import { imageFitClass, sentencePrompt, type VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import { findGame } from "../registry";
import type { GameAnswer } from "./game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "./game-shell";
import { buildPictureRounds, sentenceMentions } from "./picture-rounds";

/**
 * เกมฟังแล้วแตะรูป (ใช้ร่วม: "ฟังแล้วเลือกรูป" 4 รูป 2×2 · "แตะรูปให้ทัน" 6 รูป 3×2 จับเวลาสั้นกว่า — 7.2.3)
 * (Stage 1 · spec "เกม" + หลักการใช้งาน ข้อ 6): ฟังเสียงคำ (เล่นเองตอนเริ่มข้อ + ปุ่มฟัง/ฟังช้า) → แตะรูปที่ถูก
 * ผิด → รูปนั้นขึ้นกากบาท เลือกใหม่ได้จนถูก (นับ retried) · ถูก → "ถูกต้อง" + เส้นนับ ~1.5 วิ แล้วไปข้อถัดไปเอง ·
 * หมดเวลา (registry.roundSeconds) → เฉลย + ไปข้อถัดไปเอง (นับ missed) · ข้อสุดท้ายจบ → onFinish(answers) (ผู้เรียกแสดงหน้าผล)
 * Stage 1 ห้ามตัวหนังสืออังกฤษ: ปุ่มฟังชื่อ "ฟัง: คำนี้" (ไม่เฉลย) · รูปมีชื่อเป็นคำแปลไทยให้ screen reader (ทุกรูปมีชื่อ จึงไม่ใช่การเฉลย)
 * สุ่มข้อตอน mount (useState) → ต้อง mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (ไม่ render ตอน prerender)
 */

const PROMPT_AUDIO_ID = "game-prompt";
const DEFAULT_ROUND_SECONDS = 20;

type Status = "playing" | "correct" | "timeout";

export type PictureChoiceGameId = "listen-and-pick-picture" | "tap-the-picture" | "listen-and-pick-scene" | "read-and-pick-picture";

/** เสียงที่ให้ฟัง: word = คำ (Stage 1) · sentence = ประโยคของคำ (ฟังประโยคแล้วเลือกรูป — Stage 3 ใช้ประโยคสั้นของการ์ด · sentencePrompt) */
export type PictureChoicePrompt = "word" | "sentence" | "text";
// text = อ่านคำภาษาอังกฤษบนจอ ไม่มีเสียง (Read & Pick Picture — Stage 4 · 7.3.3)

/** four = 4 รูป 2×2 (4:3) · six = 6 รูป 3×2 (สี่เหลี่ยมจัตุรัส) เด้งขึ้นทีละรูปตอนเริ่มข้อ */
export type PictureChoiceLayout = "four" | "six";

export function PictureChoiceGame({
  gameId,
  layout,
  prompt = "word",
  instructionIcon,
  words,
  pool,
  game,
  exitHref,
  onFinish,
}: {
  gameId: PictureChoiceGameId;
  layout: PictureChoiceLayout;
  prompt?: PictureChoicePrompt;
  instructionIcon: React.ReactNode;
  /** คำที่เล่นในเกมนี้ (ช่วงคำของบทจาก splitWordsForGames) */
  words: readonly VocabCardData[];
  /** คำที่ใช้เป็นตัวหลอกได้: คำของบทนี้และบทก่อนหน้า */
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const definition = findGame(gameId);
  const roundSeconds = definition?.roundSeconds ?? DEFAULT_ROUND_SECONDS;
  // registry timed: false (อ่านคำแล้วเลือกรูป) → ไม่มีนับถอยหลัง
  const six = layout === "six";
  // ฟังประโยค: ตัดตัวหลอกที่ประโยคของคำตอบเอ่ยถึง (เช่น "Dad lifts the baby…" ห้ามมีรูป baby — แชททดสอบ 7.3.1)
  const [rounds] = useState(() =>
    buildPictureRounds(words, pool, Math.random, six ? 6 : 4, prompt === "sentence" ? (target, candidate) => sentenceMentions(sentencePrompt(target).en, [candidate.word, ...candidate.substitutes]) : undefined),
  );
  const [index, setIndex] = useState(0);
  const [wrongIds, setWrongIds] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("playing");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const round = rounds[index];
  const last = index === rounds.length - 1;
  const sentence = round && prompt === "sentence" ? sentencePrompt(round.target) : null;
  const audio = round ? (sentence ? { normal: sentence.audio, slow: sentence.audioSlow } : { normal: round.target.audio.word, slow: round.target.audio.wordSlow }) : null;
  // อ่านคำ: ไม่เล่นเสียงเอง
  const promptSrc = prompt === "text" ? null : mediaUrl(audio?.normal);

  // เริ่มข้อ: focus หัวข้อ (ข้อเปลี่ยนเอง ปุ่มที่กดหายไป) + เล่นเสียงคำ (เบราว์เซอร์ไม่ให้เล่น → ผู้ใช้กดปุ่มฟังเอง)
  useEffect(() => {
    headingRef.current?.focus();
    if (promptSrc) void getAudioPlayer().play(promptSrc, { id: PROMPT_AUDIO_ID });
  }, [index, promptSrc]);

  // ตอบถูก/หมดเวลา → รอสั้นๆ แล้วไปข้อถัดไปเอง (ข้อสุดท้าย → ส่งผล)
  useEffect(() => {
    if (status === "playing") return;
    const id = window.setTimeout(() => {
      stopAllAudio();
      if (last) {
        onFinishRef.current(answers);
        return;
      }
      setIndex((value) => value + 1);
      setWrongIds([]);
      setStatus("playing");
    }, AUTO_ADVANCE_MS[status]);
    return () => window.clearTimeout(id);
  }, [status, last, answers]);

  // หยุดเสียงเมื่อออกจากเกม
  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const target = round.target;
  const done = status !== "playing";

  function pick(option: VocabCardData) {
    if (done || wrongIds.includes(option.id)) return;
    if (option.id === target.id) {
      setAnswers((list) => [...list, { itemId: target.id, outcome: wrongIds.length > 0 ? "retried" : "correct" }]);
      setStatus("correct");
    } else {
      setWrongIds((list) => [...list, option.id]);
    }
  }

  const feedback: GameFeedback = status === "correct" ? "correct" : status === "timeout" ? "timeout" : wrongIds.length > 0 ? "wrong" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${gameId}`)}
      instruction={t(`instructions.${gameId}`)}
      instructionIcon={instructionIcon}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      timer={
        definition?.timed === false
          ? undefined
          : {
              totalSeconds: roundSeconds,
              running: !done,
              resetKey: index,
              onTimeout: () => {
                setAnswers((list) => [...list, { itemId: target.id, outcome: "missed" }]);
                setStatus("timeout");
              },
            }
      }
      feedback={feedback}
      advance={done ? { ms: AUTO_ADVANCE_MS[status], last } : null}
    >
      {prompt === "text" ? (
        // คำที่ต้องอ่าน (ไม่มีเสียง — ฝึกอ่าน) · จอแคบตัวเล็กลงให้คำยาว (toothbrush) อยู่บรรทัดเดียว · วลีขึ้นบรรทัดใหม่ตรงช่องว่าง
        // ตัดกลางคำเฉพาะเมื่อคำเดียวยาวเกินกล่อง (break-word) — แชททดสอบ 7.3.3: เดิม anywhere ตัด "tooth|brush" ที่ 320 + ตัวใหญ่
        <p lang="en" className="surface px-3 py-5 text-center font-heading text-2xl font-bold break-normal [overflow-wrap:break-word] sm:px-4 sm:text-3xl md:text-4xl">
          {target.word}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <AudioButton variant="labeled" path={audio?.normal} speed="normal" label={t(prompt === "sentence" ? "thisSentence" : "thisWord")} />
          <AudioButton variant="labeled" path={audio?.slow} speed="slow" label={t(prompt === "sentence" ? "thisSentence" : "thisWord")} />
        </div>
      )}

      <ul aria-label={t("picturesLabel")} className={cn("grid", six ? "grid-cols-3 gap-2" : "grid-cols-2 gap-3")}>
        {round.options.map((option, i) => {
          const isTarget = option.id === target.id;
          const isWrong = wrongIds.includes(option.id);
          const showAnswer = done && isTarget;
          const label = showAnswer
            ? t("pictureAnswer", { meaning: option.thaiMeaning })
            : isWrong
              ? t(prompt === "sentence" ? "pictureWrongSentence" : "pictureWrong", { meaning: option.thaiMeaning })
              : t("pictureOf", { meaning: option.thaiMeaning });
          const src = option.image ? mediaUrl(option.image.path) : null;
          return (
            // key รวมเลขข้อ → รูปชุดใหม่เด้งขึ้นใหม่ทุกข้อ (six: ทีละรูป ห่างกัน 60ms)
            <li
              key={`${index}-${option.id}`}
              className={six ? "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-75 motion-safe:fill-mode-both motion-safe:duration-300" : undefined}
              style={six ? { animationDelay: `${i * 60}ms` } : undefined}
            >
              <button
                type="button"
                aria-label={label}
                aria-disabled={done || isWrong ? true : undefined}
                onClick={() => pick(option)}
                className={cn(
                  "relative block w-full overflow-hidden rounded-[1.375rem] border-2 bg-card outline-none transition-[border-color,opacity,box-shadow] duration-200 motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  showAnswer && "border-success shadow-[0_0_0_5px_rgb(19_122_67/0.2)]",
                  isWrong && "border-destructive opacity-60",
                  !showAnswer && !isWrong && (done ? "border-border opacity-60" : "border-border hover:border-primary"),
                  (done || isWrong) && "cursor-default",
                )}
              >
                {src && option.image ? (
                  <Image
                    src={src}
                    alt=""
                    width={option.image.width}
                    height={option.image.height}
                    unoptimized
                    className={cn(six ? "aspect-square" : "aspect-[4/3]", "w-full", imageFitClass(option.image), isWrong && "grayscale-[.6]")}
                  />
                ) : (
                  <span className={cn("block w-full bg-muted", six ? "aspect-square" : "aspect-[4/3]")} />
                )}
                {showAnswer && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-success text-success-foreground motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200",
                      // six: ป้ายย่อตามรูป (% ของรูป ไม่ใช่ rem) — 320 + ตัวใหญ่ รูป 68px ป้ายเดิม 44–55px บังรูป (แชททดสอบ 7.2.3)
                      six ? "size-[36%] max-h-14 max-w-14 [&_svg]:size-[60%]" : "size-14 [&_svg]:size-7",
                    )}
                  >
                    <CheckIcon strokeWidth={3} />
                  </span>
                )}
                {isWrong && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute flex items-center justify-center rounded-full bg-destructive text-destructive-foreground motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200",
                      six ? "top-1 right-1 size-[26%] min-h-5 min-w-5 max-h-8 max-w-8 [&_svg]:size-[60%]" : "top-1.5 right-1.5 size-8 [&_svg]:size-4",
                    )}
                  >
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
