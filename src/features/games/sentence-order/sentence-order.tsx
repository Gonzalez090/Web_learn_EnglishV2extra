"use client";

import { DeleteIcon, ListOrderedIcon } from "lucide-react";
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

/**
 * เกม "เรียงประโยค" (Stage 5 · spec "Sentence Order" · 7.4.2) — ไม่จับเวลา
 * ตัวช่วยความหมาย: รูปของคำ + คำแปลไทยของประโยค → แตะคำ (สลับลำดับ) เรียงลงแถวคำตอบ · แตะคำในแถวคำตอบ = เอาออก · "ลบคำสุดท้าย"
 * ไม่บังคับลาก (หลักการใช้งาน ข้อ 7) · เครื่องหมายจบประโยค (. ! ?) แสดงคงที่ท้ายแถว · ตรวจตามข้อความคำ (คำซ้ำกันสลับกันได้)
 * ครบทุกคำ → ตรวจเอง: ถูก = เล่นเสียงประโยค แล้วไปข้อถัดไปเอง · ผิด = แก้ได้ + เล่นเสียงประโยคเป็นตัวช่วย · ผิด 3 ครั้ง = เฉลย แล้วไปเอง
 * ผลต่อข้อ: ถูกครั้งแรก correct · ผิดแล้วแก้ถูก retried · เฉลย missed
 */

const GAME_ID = "sentence-order";
const MAX_TRIES = 3;
const ADVANCE_CORRECT_MS = AUTO_ADVANCE_MS.correct + 1000; // + เวลาฟังประโยค

type Round = { card: VocabCardData; words: string[]; ending: string; tiles: string[] };
type Status = "playing" | "correct" | "revealed";

/** แยกคำของประโยค (ตัดเครื่องหมายจบประโยคไว้ท้าย) + สลับให้ไม่ตรงลำดับเดิม */
function toRound(card: VocabCardData): Round | null {
  const text = card.exampleSentence.en.trim();
  const ending = /[.!?]+$/.exec(text)?.[0] ?? "";
  const words = text
    .slice(0, text.length - ending.length)
    .split(/\s+/)
    .filter(Boolean);
  if (words.length < 2) return null;
  let tiles = shuffle(words);
  for (let i = 0; i < 5 && tiles.join(" ") === words.join(" "); i++) tiles = shuffle(words);
  if (tiles.join(" ") === words.join(" ")) tiles = [...words.slice(1), words[0]];
  return { card, words, ending, tiles };
}

export function SentenceOrder({
  words,
  game,
  exitHref,
  onFinish,
}: {
  words: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const [rounds] = useState(() => shuffle(words).flatMap((card) => toRound(card) ?? []));
  const [index, setIndex] = useState(0);
  /** ตำแหน่งในแถว tiles ที่วางลงแถวคำตอบตามลำดับ */
  const [placed, setPlaced] = useState<number[]>([]);
  const [wrongTries, setWrongTries] = useState(0);
  const [lastWrong, setLastWrong] = useState(false);
  const [status, setStatus] = useState<Status>("playing");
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
    if (status === "playing") return;
    const id = window.setTimeout(
      () => {
        stopAllAudio();
        if (last) {
          onFinishRef.current(answers);
          return;
        }
        setIndex((value) => value + 1);
        setPlaced([]);
        setWrongTries(0);
        setLastWrong(false);
        setStatus("playing");
      },
      status === "correct" ? ADVANCE_CORRECT_MS : AUTO_ADVANCE_MS.timeout,
    );
    return () => window.clearTimeout(id);
  }, [status, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const { card, tiles, ending } = round;
  const done = status !== "playing";

  function playSentence() {
    const src = mediaUrl(card.audio.sentence);
    if (src) void getAudioPlayer().play(src, { id: "game-prompt" });
  }

  function check(next: number[]) {
    if (next.length < tiles.length || !round) return;
    const built = next.map((i) => tiles[i]).join(" ");
    if (built === round.words.join(" ")) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongTries > 0 ? "retried" : "correct" }]);
      setLastWrong(false);
      setStatus("correct");
      playSentence();
      return;
    }
    const tries = wrongTries + 1;
    setWrongTries(tries);
    if (tries >= MAX_TRIES) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: "missed" }]);
      setLastWrong(false);
      setStatus("revealed");
      return;
    }
    setLastWrong(true);
    playSentence(); // ตัวช่วยหลังผิด: ฟังประโยคที่ถูก
  }

  function addTile(tileIndex: number) {
    if (done || placed.includes(tileIndex)) return;
    const next = [...placed, tileIndex];
    setPlaced(next);
    setLastWrong(false);
    check(next);
  }

  function removeAt(position: number) {
    if (done || position < 0 || position >= placed.length) return;
    setPlaced(placed.filter((_, i) => i !== position));
    setLastWrong(false);
  }

  const shownWords = status === "revealed" ? round.words : placed.map((i) => tiles[i]);
  const src = card.image ? mediaUrl(card.image.path) : null;
  const feedback: GameFeedback = status === "correct" ? "correct" : status === "revealed" ? "timeout" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<ListOrderedIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      feedbackText={status === "revealed" ? t("sentenceOrderRevealed") : undefined}
      advance={done ? { ms: status === "correct" ? ADVANCE_CORRECT_MS : AUTO_ADVANCE_MS.timeout, last } : null}
    >
      {/* จอ < 360px หรือ ตัวใหญ่ + < 480px: รูปอยู่เหนือความหมาย (เดิมความหมายข้างรูปเหลือ 108px — ข้อเสนอแชททดสอบ 7.4.2) */}
      <div className="flex items-center gap-3 max-[360px]:flex-col [html[data-font-size=large]_&]:max-[480px]:flex-col">
        {src && card.image && (
          <Image
            src={src}
            alt="" // ตกแต่ง — ความหมายไทยอยู่ข้างๆ แล้ว (เดิมใช้ข้อความเกมพูด "รูปให้พูด")
            width={card.image.width}
            height={card.image.height}
            unoptimized
            className="aspect-square w-20 shrink-0 rounded-2xl border-2 border-border bg-card object-cover sm:w-28"
          />
        )}
        <p className="text-base font-semibold">{t("sentenceOrderMeaning", { th: card.exampleSentence.th })}</p>
      </div>

      {/* แถวคำตอบ: แตะคำ = เอาออก · ว่าง = เส้นประบอกจำนวนคำที่เหลือ */}
      <div className="surface flex min-h-20 flex-col gap-2 p-3">
        <ul aria-label={t("sentenceOrderAnswer")} className="flex flex-wrap items-center gap-2" lang="en">
          {shownWords.map((word, position) => (
            <li key={`${position}-${word}`}>
              <button
                type="button"
                aria-label={done ? word : t("sentenceOrderPlaced", { word })}
                aria-disabled={done ? true : undefined}
                onClick={() => removeAt(position)}
                className={cn(
                  "min-h-11 rounded-xl border-2 px-3 font-heading text-lg font-bold outline-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  status === "correct" && "border-success bg-success-soft",
                  status === "revealed" && "border-warning bg-warning-soft",
                  status === "playing" && (lastWrong ? "border-destructive bg-card" : "border-primary bg-primary-soft"),
                )}
              >
                {word}
              </button>
            </li>
          ))}
          {Array.from({ length: Math.max(0, tiles.length - shownWords.length) }, (_, i) => (
            <li key={`empty-${i}`} aria-hidden className="h-11 w-10 rounded-xl border-2 border-dashed border-muted-foreground/60" />
          ))}
          {ending && (
            <li aria-hidden className="font-heading text-2xl font-bold">
              {ending}
            </li>
          )}
        </ul>
      </div>

      {/* ตัวช่วยหลังผิด (role=status อยู่ในหน้าตลอด) */}
      <p role="status" className={cn(lastWrong ? "rounded-xl border-2 border-destructive bg-card px-3 py-2 text-base font-semibold" : "sr-only")}>
        {lastWrong ? t("sentenceOrderWrong", { tries: wrongTries, max: MAX_TRIES }) : ""}
      </p>

      {done && (
        <div className="grid grid-cols-2 gap-3">
          <AudioButton variant="labeled" path={card.audio.sentence} speed="normal" label={t("thisSentence")} />
          <AudioButton variant="labeled" path={card.audio.sentenceSlow} speed="slow" label={t("thisSentence")} />
        </div>
      )}

      {/* คำให้เลือก (ใช้แล้วจาง) */}
      <ul aria-label={t("sentenceOrderTiles")} className="flex flex-wrap justify-center gap-2" lang="en">
        {tiles.map((word, i) => {
          const used = placed.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                aria-label={t("sentenceOrderTile", { word })}
                aria-disabled={done || used ? true : undefined}
                onClick={() => addTile(i)}
                className={cn(
                  "min-h-12 rounded-xl border-2 border-primary/40 bg-card px-3 font-heading text-lg font-bold text-primary shadow-[0_3px_0_var(--primary-soft)] outline-none transition-opacity motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  used || done ? "cursor-default opacity-30" : "hover:border-primary",
                )}
              >
                {word}
              </button>
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        aria-disabled={done || placed.length === 0 ? true : undefined}
        onClick={() => removeAt(placed.length - 1)}
        className={cn(
          "mx-auto inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-base font-semibold text-muted-foreground outline-none hover:bg-muted [&_svg]:size-5",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          (done || placed.length === 0) && "cursor-default opacity-50 hover:bg-transparent",
        )}
      >
        <DeleteIcon aria-hidden />
        {t("sentenceOrderBackspace")}
      </button>
    </GameShell>
  );
}
