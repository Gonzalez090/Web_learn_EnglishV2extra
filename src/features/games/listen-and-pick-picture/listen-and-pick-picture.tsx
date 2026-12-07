"use client";

import { CheckIcon, EarIcon, XIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import { findGame } from "../registry";
import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { buildPictureRounds } from "../shared/picture-rounds";

/**
 * เกม "ฟังแล้วเลือกรูป" (Stage 1 · spec "เกม" + หลักการใช้งาน ข้อ 6): ฟังเสียงคำ (เล่นเองตอนเริ่มข้อ + ปุ่มฟัง/ฟังช้า) → แตะรูปที่ถูกจาก 4 รูป
 * ผิด → รูปนั้นขึ้นกากบาท เลือกใหม่ได้จนถูก (นับ retried) · ถูก → "ถูกต้อง" + เส้นนับ ~1.5 วิ แล้วไปข้อถัดไปเอง ·
 * หมดเวลา (registry.roundSeconds) → เฉลย + ไปข้อถัดไปเอง (นับ missed) · ข้อสุดท้ายจบ → onFinish(answers) (ผู้เรียกแสดงหน้าผล)
 * Stage 1 ห้ามตัวหนังสืออังกฤษ: ปุ่มฟังชื่อ "ฟัง: คำนี้" (ไม่เฉลย) · รูปมีชื่อเป็นคำแปลไทยให้ screen reader (ทุกรูปมีชื่อ จึงไม่ใช่การเฉลย)
 * สุ่มข้อตอน mount (useState) → ต้อง mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น (ไม่ render ตอน prerender)
 */

const GAME_ID = "listen-and-pick-picture";
const PROMPT_AUDIO_ID = "game-prompt";
const DEFAULT_ROUND_SECONDS = 20;

type Status = "playing" | "correct" | "timeout";

export function ListenAndPickPicture({
  words,
  pool,
  game,
  exitHref,
  onFinish,
}: {
  /** คำที่เล่นในเกมนี้ (ช่วงคำของบทจาก splitWordsForGames) */
  words: readonly VocabCardData[];
  /** คำที่ใช้เป็นตัวหลอกได้: คำของบทนี้และบทก่อนหน้า */
  pool: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const roundSeconds = findGame(GAME_ID)?.roundSeconds ?? DEFAULT_ROUND_SECONDS;
  const [rounds] = useState(() => buildPictureRounds(words, pool));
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
  const promptSrc = mediaUrl(round?.target.audio.word);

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
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<EarIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      timer={{
        totalSeconds: roundSeconds,
        running: !done,
        resetKey: index,
        onTimeout: () => {
          setAnswers((list) => [...list, { itemId: target.id, outcome: "missed" }]);
          setStatus("timeout");
        },
      }}
      feedback={feedback}
      advance={done ? { ms: AUTO_ADVANCE_MS[status], last } : null}
    >
      <div className="grid grid-cols-2 gap-3">
        <AudioButton variant="labeled" path={target.audio.word} speed="normal" label={t("thisWord")} />
        <AudioButton variant="labeled" path={target.audio.wordSlow} speed="slow" label={t("thisWord")} />
      </div>

      <ul aria-label={t("picturesLabel")} className="grid grid-cols-2 gap-3">
        {round.options.map((option) => {
          const isTarget = option.id === target.id;
          const isWrong = wrongIds.includes(option.id);
          const showAnswer = done && isTarget;
          const label = showAnswer
            ? t("pictureAnswer", { meaning: option.thaiMeaning })
            : isWrong
              ? t("pictureWrong", { meaning: option.thaiMeaning })
              : t("pictureOf", { meaning: option.thaiMeaning });
          const src = option.image ? mediaUrl(option.image.path) : null;
          return (
            <li key={option.id}>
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
                    className={cn("aspect-[4/3] w-full object-cover", isWrong && "grayscale-[.6]")}
                  />
                ) : (
                  <span className="block aspect-[4/3] w-full bg-muted" />
                )}
                {showAnswer && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-success text-success-foreground motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200"
                  >
                    <CheckIcon className="size-7" strokeWidth={3} />
                  </span>
                )}
                {isWrong && (
                  <span
                    aria-hidden
                    className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground motion-safe:animate-in motion-safe:zoom-in-50 motion-safe:duration-200"
                  >
                    <XIcon className="size-4" strokeWidth={3.4} />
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
