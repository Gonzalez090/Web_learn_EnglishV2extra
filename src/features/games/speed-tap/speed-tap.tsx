"use client";

import { TimerIcon, XIcon, ZapIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { isVolumeBoxOpen, VolumeButton } from "@/features/audio/volume-button";
import { mediaUrl } from "@/features/media/media-url";
import { useStudyBusy } from "@/features/study-timer/study-timer-badge";
import { imageFitClass, type VocabCardData } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { SPEED_TAP_SECONDS, SPEED_TAP_WRONG_PENALTY_SECONDS } from "../mini-games";
import type { GameAnswer } from "../shared/game-scoring";
import { PICTURE_OPTION_COUNT, pickDistractors, shuffle } from "../shared/picture-rounds";

/**
 * Speed Tap (มินิเกม ค. ท้าทายความเร็ว · 7.6.3.1): เวลารวม 60 วิ · ได้ยินคำ (เล่นเองทุกข้อ + ปุ่มฟัง/ฟังช้า) → แตะรูปที่ถูกจาก 4 รูป
 * ถูก = +1 แล้วข้อถัดไปทันที (ไม่รอ "ถูกต้อง" แบบเกมอื่น — เกมวัดความเร็ว) · ผิด = −2 วิ แล้วข้อถัดไป · หมดเวลา → onFinish(answers)
 * answers: ถูก = correct · ผิด = missed (คำเดิมวนมาใหม่ได้เมื่อเล่นครบทุกคำ) · หยุดนับตอนสลับแท็บ/พับจอ (เหมือนเกมจับเวลาอื่น)
 * ปุ่มรูปใช้ key ตามตำแหน่ง → ผู้ใช้คีย์บอร์ดยังโฟกัสช่องเดิมเมื่อขึ้นข้อใหม่ · Stage 1 ห้ามตัวหนังสืออังกฤษ: รูปมีชื่อเป็นคำแปลไทยให้ screen reader
 * mount ฝั่ง browser หลังผู้ใช้กด "เริ่ม" เท่านั้น (เล่นเสียงได้ + สุ่มตอน mount)
 */

const PROMPT_AUDIO_ID = "speed-tap-prompt";
const TICK_MS = 100;
const FLASH_MS = 700;
const LOW_SECONDS = 10;

type Round = { target: VocabCardData; options: VocabCardData[] };
type Deck = { remaining: VocabCardData[]; round: Round; number: number };
type Flash = { kind: "correct" | "wrong"; key: number };

function drawRound(remaining: readonly VocabCardData[], pool: readonly VocabCardData[], previousId: string | null): { round: Round; remaining: VocabCardData[] } {
  let deck = remaining.length > 0 ? [...remaining] : shuffle(pool);
  // สับใหม่แล้วคำแรกซ้ำกับข้อก่อน → ย้ายไปท้าย
  if (deck.length > 1 && deck[0]?.id === previousId) deck = [...deck.slice(1), deck[0]];
  const [target, ...rest] = deck;
  if (!target) throw new Error("speed tap: empty pool");
  const options = shuffle([target, ...pickDistractors(target, pool, PICTURE_OPTION_COUNT - 1)]);
  return { round: { target, options }, remaining: rest };
}

function nextDeck(deck: Deck | null, pool: readonly VocabCardData[]): Deck {
  const { round, remaining } = drawRound(deck?.remaining ?? [], pool, deck?.round.target.id ?? null);
  return { remaining, round, number: (deck?.number ?? 0) + 1 };
}

export function SpeedTap({
  pool,
  exitHref,
  onFinish,
}: {
  /** คำที่มีภาพของทุกบทที่จบแล้ว (≥ 4) — ทั้งคำถามและตัวหลอก */
  pool: readonly VocabCardData[];
  exitHref: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("miniGames.speed");
  const tGame = useTranslations("game");
  const [deck, setDeck] = useState<Deck>(() => nextDeck(null, pool));
  const [leftMs, setLeftMs] = useState(SPEED_TAP_SECONDS * 1000);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [flash, setFlash] = useState<Flash | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const finishedRef = useRef(false);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const over = leftMs <= 0;
  // ทั้งเกม 60 วิ = ข้อเดียว → แจ้งเตือนพักรอจนหมดเวลา (10.5.2)
  useStudyBusy(!over);
  const target = deck.round.target;
  const promptSrc = mediaUrl(target.audio.word);
  const score = answers.filter((answer) => answer.outcome === "correct").length;
  const seconds = Math.ceil(leftMs / 1000);

  // เริ่มเกม: focus หัวข้อ (ไม่ย้าย focus ทุกข้อ — แตะเร็วต่อเนื่องได้)
  useEffect(() => {
    headingRef.current?.focus();
    return () => stopAllAudio();
  }, []);

  // ข้อใหม่ → เล่นเสียงคำ (เบราว์เซอร์ไม่ให้เล่น → ผู้ใช้กดปุ่มฟังเอง)
  useEffect(() => {
    if (promptSrc) void getAudioPlayer().play(promptSrc, { id: PROMPT_AUDIO_ID });
  }, [deck.number, promptSrc]);

  // นับถอยหลังจากเวลาจริง (ไม่ใช่นับครั้งของ interval) · แท็บซ่อน/กล่องปรับเสียงเปิดอยู่ = หยุดนับ
  useEffect(() => {
    if (over) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      if (document.visibilityState === "visible" && !isVolumeBoxOpen()) setLeftMs((value) => Math.max(0, value - delta));
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [over]);

  // หมดเวลา → ส่งผลครั้งเดียว
  useEffect(() => {
    if (!over || finishedRef.current) return;
    finishedRef.current = true;
    stopAllAudio();
    onFinishRef.current(answers);
  }, [over, answers]);

  // ป้าย "ถูก +1" / "ผิด −2 วิ" แสดงสั้นๆ
  useEffect(() => {
    if (!flash) return;
    const id = window.setTimeout(() => setFlash(null), FLASH_MS);
    return () => window.clearTimeout(id);
  }, [flash]);

  function pick(option: VocabCardData) {
    if (over) return;
    const correct = option.id === target.id;
    setAnswers((list) => [...list, { itemId: target.id, outcome: correct ? "correct" : "missed" }]);
    if (!correct) setLeftMs((value) => Math.max(0, value - SPEED_TAP_WRONG_PENALTY_SECONDS * 1000));
    setFlash({ kind: correct ? "correct" : "wrong", key: deck.number });
    setDeck((current) => nextDeck(current, pool));
  }

  const low = seconds <= LOW_SECONDS;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Link
          href={exitHref}
          aria-label={tGame("exit")}
          title={tGame("exit")}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border bg-card text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-5"
        >
          <XIcon aria-hidden />
        </Link>
        {/* แถบเวลาที่เหลือ (ตกแต่ง — ตัวเลขวินาทีอยู่ในกล่องด้านล่าง) */}
        <div aria-hidden className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted-foreground/50">
          <div
            className={cn("h-full rounded-full transition-[width] duration-100 ease-linear motion-reduce:transition-none", low ? "bg-destructive" : "bg-success")}
            style={{ width: `${(leftMs / (SPEED_TAP_SECONDS * 1000)) * 100}%` }}
          />
        </div>
        <VolumeButton />
      </div>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="rounded-md font-heading text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {t("gameTitle")}
      </h1>

      <div className="surface grid grid-cols-2 gap-2 p-3">
        <p className="flex items-center justify-center gap-2" aria-label={t("timeLeft", { seconds })}>
          <TimerIcon className={cn("size-6 shrink-0", low ? "text-destructive" : "text-muted-foreground")} aria-hidden />
          <span aria-hidden className={cn("font-heading text-2xl font-bold tabular-nums", low && "text-destructive")}>
            {seconds}
          </span>
        </p>
        <p className="flex items-center justify-center gap-2" aria-label={t("scoreLabel", { score })}>
          <ZapIcon className="size-6 shrink-0 fill-[#ffc531] text-warning-text" aria-hidden />
          <span aria-hidden className="font-heading text-2xl font-bold tabular-nums">
            {score}
          </span>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <AudioButton variant="labeled" path={target.audio.word} speed="normal" label={tGame("thisWord")} />
        <AudioButton variant="labeled" path={target.audio.wordSlow} speed="slow" label={tGame("thisWord")} />
      </div>

      <ul aria-label={tGame("picturesLabel")} className="grid grid-cols-2 gap-3">
        {deck.round.options.map((option, i) => {
          const src = option.image ? mediaUrl(option.image.path) : null;
          return (
            <li key={i}>
              <button
                type="button"
                aria-label={tGame("pictureOf", { meaning: option.thaiMeaning })}
                aria-disabled={over ? true : undefined}
                onClick={() => pick(option)}
                className="block w-full overflow-hidden rounded-[1.375rem] border-2 border-border bg-card outline-none transition-colors hover:border-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
              >
                {src && option.image ? (
                  <Image key={option.id} src={src} alt="" width={option.image.width} height={option.image.height} unoptimized className={cn("aspect-[4/3] w-full", imageFitClass(option.image))} />
                ) : (
                  <span className="block aspect-[4/3] w-full bg-muted" />
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* ผลของการแตะล่าสุด (สี + ข้อความ) — role=status ให้ screen reader อ่าน */}
      <p role="status" className="flex min-h-11 items-center justify-center">
        {flash && (
          <span
            key={flash.key}
            className={cn(
              "rounded-full px-4 py-2 text-base font-bold motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-90 motion-safe:duration-150",
              flash.kind === "correct" ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground",
            )}
          >
            {flash.kind === "correct" ? t("flashCorrect") : t("flashWrong", { seconds: SPEED_TAP_WRONG_PENALTY_SECONDS })}
          </span>
        )}
      </p>
    </section>
  );
}
