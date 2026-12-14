"use client";

import { CaseSensitiveIcon, CheckIcon, CircleHelpIcon, EarIcon, Volume2Icon } from "lucide-react";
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
import { groupWithoutClashes, picturesClash, shuffle } from "../shared/picture-rounds";

/**
 * เกม "จับคู่เสียงกับรูป" (Stage 1 · spec "เกม" — Sound Memory · ไม่จับเวลา): แถวบน = การ์ดเสียงคว่ำ (แตะ = ฟังคำ) · แถวล่าง = การ์ดรูปคว่ำ
 * แตะการ์ดเสียง → ฟัง → แตะการ์ดรูปเพื่อเปิดหา · ตรง = ทั้งคู่เปิดค้างสีเขียว · ไม่ตรง = รูปคว่ำกลับ (~1.2 วิ) การ์ดเสียงยังเลือกอยู่ หาต่อได้
 * ต้องแตะการ์ดเสียงก่อนเปิดรูป (ไม่มีการเปิดรูปคู่ผิดประเภท) · ชุดละไม่เกิน 4 คู่ (คำมากกว่า → หลายชุด แบ่งเท่าๆ กัน · คำรูปคล้ายอยู่คนละชุด) ครบชุด → ชุดถัดไปเอง
 * คะแนนต่อคำ (เกมจำ — เปิดผิดตอนยังไม่รู้ว่ารูปอยู่ไหนไม่นับผิด): retried = เปิดรูปผิดทั้งที่รูปที่ถูก "เคยเปิดเห็นแล้ว" · นอกนั้น correct
 * Stage 1 ห้ามตัวหนังสืออังกฤษ: การ์ดเสียงชื่อ "การ์ดเสียงที่ n" · รูปที่เปิดแล้วชื่อเป็นคำแปลไทย (screen reader)
 * สุ่มตอน mount (useState) → mount ฝั่ง browser หลังผู้ใช้กดเริ่มเท่านั้น
 */

/** sound = การ์ดเสียง (Sound Memory · Stage 1) · word = การ์ดคำภาษาอังกฤษ (Memory Cards คำ–รูป · Stage 4 · 7.3.3 — ไม่มีเสียง ฝึกอ่าน) */
export type MemoryCardFace = "sound" | "word";
const MAX_PAIRS_PER_BOARD = 4;
const MISMATCH_FLIP_BACK_MS = 1200;
const PROMPT_AUDIO_ID = "game-prompt";

type Board = { sounds: VocabCardData[]; pictures: VocabCardData[] };

/** ชุดละ ≤ 4 คู่ · คำรูปคล้าย/รูปซ้ำ/ความหมายเดียวกันอยู่คนละชุด (แชททดสอบ 7.2.2: cry+sad, kiss+love ชุดเดียวกัน แยกไม่ออก) */
function buildBoards(words: readonly VocabCardData[]): Board[] {
  return groupWithoutClashes(
    words.filter((word) => word.image),
    MAX_PAIRS_PER_BOARD,
  ).map((chunk) => ({ sounds: shuffle(chunk), pictures: shuffle(chunk) }));
}

export function SoundMemory({
  face = "sound",
  words,
  game,
  exitHref,
  onFinish,
}: {
  face?: MemoryCardFace;
  /** คำที่เล่นในเกมนี้ (ช่วงคำของบทจาก splitWordsForGames) */
  words: readonly VocabCardData[];
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const wordFace = face === "word";
  const gameId = wordFace ? "memory-cards" : "sound-memory";
  const [boards] = useState(() => buildBoards(words));
  const [boardIndex, setBoardIndex] = useState(0);
  /** id คำที่จับคู่แล้ว (ทุกชุด) */
  const [matched, setMatched] = useState<string[]>([]);
  /** id คำของรูปที่เคยเปิดเห็น (ชุดนี้) */
  const [seenPictures, setSeenPictures] = useState<string[]>([]);
  /** id คำที่นับ retried */
  const [retried, setRetried] = useState<string[]>([]);
  const [activeSound, setActiveSound] = useState<string | null>(null);
  /** รูปที่เปิดผิดอยู่ (รอคว่ำกลับ) */
  const [wrongPicture, setWrongPicture] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<"correct" | "wrong" | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const board = boards[boardIndex];
  const totalPairs = boards.reduce((sum, item) => sum + item.sounds.length, 0);
  const boardDone = board ? board.sounds.every((word) => matched.includes(word.id)) : false;
  const last = boardIndex === boards.length - 1;

  // เริ่มชุดใหม่ → focus หัวข้อ
  useEffect(() => {
    headingRef.current?.focus();
  }, [boardIndex]);

  // รูปผิด → คว่ำกลับหลังให้เห็นสักครู่
  useEffect(() => {
    if (!wrongPicture) return;
    const id = window.setTimeout(() => setWrongPicture(null), MISMATCH_FLIP_BACK_MS);
    return () => window.clearTimeout(id);
  }, [wrongPicture]);

  // ครบชุด → ชุดถัดไปเอง / ชุดสุดท้าย → ส่งผล (คำละ 1 ผล)
  useEffect(() => {
    if (!boardDone) return;
    const id = window.setTimeout(() => {
      stopAllAudio();
      if (last) {
        const all = boards.flatMap((item) => item.sounds);
        onFinishRef.current(all.map((word) => ({ itemId: word.id, outcome: retried.includes(word.id) ? "retried" : "correct" })));
        return;
      }
      setBoardIndex((value) => value + 1);
      setSeenPictures([]);
      setActiveSound(null);
      setWrongPicture(null);
      setLastResult(null);
    }, AUTO_ADVANCE_MS.correct);
    return () => window.clearTimeout(id);
  }, [boardDone, last, boards, retried]);

  useEffect(() => () => stopAllAudio(), []);

  if (!board) return null;
  const active = board.sounds.find((word) => word.id === activeSound) ?? null;

  function playWord(word: VocabCardData) {
    const src = mediaUrl(word.audio.word);
    if (src) void getAudioPlayer().play(src, { id: PROMPT_AUDIO_ID });
  }

  function tapSound(word: VocabCardData) {
    if (boardDone || matched.includes(word.id)) return;
    setActiveSound(word.id);
    setWrongPicture(null);
    setLastResult(null);
    if (face === "sound") playWord(word);
  }

  function tapPicture(word: VocabCardData) {
    if (boardDone || !active || matched.includes(word.id) || wrongPicture) return;
    if (word.id === active.id) {
      setMatched((list) => [...list, word.id]);
      setActiveSound(null);
      setLastResult("correct");
    } else {
      // เคยเห็นรูปที่ถูกแล้วแต่ยังเปิดผิด = นับผิด (ครั้งเดียวต่อคำ) · ยกเว้นรูปที่เปิดคล้ายกับคำตอบ (ชุดที่แยกไม่ได้ — ไม่ใช่ความผิดของผู้เล่น)
      const fair = !picturesClash(word, active);
      if (fair && seenPictures.includes(active.id) && !retried.includes(active.id)) setRetried((list) => [...list, active.id]);
      setWrongPicture(word.id);
      setLastResult("wrong");
    }
    setSeenPictures((list) => (list.includes(word.id) ? list : [...list, word.id]));
  }

  const feedback: GameFeedback = boardDone ? "correct" : lastResult;
  const matchedCount = matched.length;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${gameId}`)}
      instruction={t(`instructions.${gameId}`)}
      instructionIcon={face === "word" ? <CaseSensitiveIcon aria-hidden /> : <EarIcon aria-hidden />}
      round={{ current: Math.min(matchedCount + 1, totalPairs), total: totalPairs }}
      game={game}
      feedback={feedback}
      advance={boardDone ? { ms: AUTO_ADVANCE_MS.correct, last } : null}
    >
      {boards.length > 1 && <p className="text-center text-base text-muted-foreground">{t("boardOf", { current: boardIndex + 1, total: boards.length })}</p>}

      {/* การ์ดเสียง: คว่ำ (ลำโพง) · เลือกอยู่ = พื้นฟ้า · จับคู่แล้ว = เขียว + รูปเล็ก */}
      {/* การ์ดคำ: 2 คอลัมน์สี่เหลี่ยมผืนผ้า · จอ < 360px หรือ ตัวใหญ่ + จอ < 480px → 1 คอลัมน์ (คำยาวไม่ถูกตัดกลางคำ — แชททดสอบ 7.3.3)
          การ์ดเสียง: 4 ช่องสี่เหลี่ยมจัตุรัส */}
      <ul
        aria-label={t(wordFace ? "wordsLabel" : "soundsLabel")}
        className={cn(
          "grid gap-2",
          wordFace ? "grid-cols-2 max-[360px]:grid-cols-1 [html[data-font-size=large]_&]:max-[480px]:grid-cols-1" : "grid-cols-4",
        )}
      >
        {board.sounds.map((word, i) => {
          const isMatched = matched.includes(word.id);
          const isActive = activeSound === word.id;
          const label = wordFace
            ? isMatched
              ? t("wordCardMatched", { n: i + 1, word: word.word })
              : isActive
                ? t("wordCardActive", { n: i + 1, word: word.word })
                : t("wordCard", { n: i + 1 })
            : isMatched
              ? t("soundCardMatched", { n: i + 1, meaning: word.thaiMeaning })
              : isActive
                ? t("soundCardActive", { n: i + 1 })
                : t("soundCard", { n: i + 1 });
          const src = !wordFace && isMatched && word.image ? mediaUrl(word.image.path) : null;
          // การ์ดคำเปิด (เลือกอยู่/จับคู่แล้ว) = แสดงคำ · คว่ำ = ไอคอน Aa
          const showWord = wordFace && (isMatched || isActive);
          return (
            <li key={word.id}>
              <button
                type="button"
                aria-label={label}
                aria-pressed={isActive}
                aria-disabled={isMatched || boardDone ? true : undefined}
                onClick={() => tapSound(word)}
                className={cn(
                  "relative flex w-full items-center justify-center overflow-hidden rounded-2xl border-2 outline-none transition-colors duration-200 motion-reduce:transition-none [&_svg]:size-7",
                  wordFace ? "min-h-16 px-2 py-2" : "aspect-square",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isMatched
                    ? "cursor-default border-success bg-success-soft text-success"
                    : isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-[0_3px_0_var(--primary-edge)]"
                      : "border-primary/40 bg-primary-soft text-primary hover:border-primary",
                )}
              >
                {showWord ? (
                  <span lang="en" className="font-heading text-lg leading-tight font-bold break-normal [overflow-wrap:break-word]">
                    {word.word}
                  </span>
                ) : src && word.image ? (
                  <Image src={src} alt="" width={word.image.width} height={word.image.height} unoptimized className={cn("size-full opacity-90", imageFitClass(word.image))} />
                ) : wordFace ? (
                  <CaseSensitiveIcon aria-hidden />
                ) : (
                  <Volume2Icon aria-hidden />
                )}
                {isMatched && (
                  <span aria-hidden className="absolute right-1 bottom-1 flex size-6 items-center justify-center rounded-full bg-success text-success-foreground [&_svg]:size-4">
                    <CheckIcon strokeWidth={3} />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>

      {/* ฟังซ้ำ/ฟังช้า ของการ์ดเสียงที่เลือกอยู่ · ยังไม่เลือก = คำแนะนำ */}
      {active && wordFace ? (
        // การ์ดคำ: ไม่มีเสียง — คำที่เลือกแสดงบนการ์ดแล้ว · บอกให้หารูป
        <p className="flex min-h-16 items-center justify-center rounded-2xl bg-muted px-4 text-center text-base text-muted-foreground">{t("findPicture")}</p>
      ) : active ? (
        <div className="grid grid-cols-2 gap-3">
          <AudioButton variant="labeled" path={active.audio.word} speed="normal" label={t("thisWord")} />
          <AudioButton variant="labeled" path={active.audio.wordSlow} speed="slow" label={t("thisWord")} />
        </div>
      ) : (
        <p className="flex min-h-16 items-center justify-center rounded-2xl bg-muted px-4 text-center text-base text-muted-foreground">
          {boardDone ? t("boardDone") : t(wordFace ? "pickWordFirst" : "pickSoundFirst")}
        </p>
      )}

      {/* การ์ดรูป: คว่ำ (?) · เปิดอยู่ = รูป · ผิด = กรอบแดงแล้วคว่ำกลับ · จับคู่แล้ว = กรอบเขียว */}
      <ul aria-label={t("picturesLabel")} className="grid grid-cols-2 gap-3">
        {board.pictures.map((word, i) => {
          const isMatched = matched.includes(word.id);
          const isWrong = wrongPicture === word.id;
          const faceUp = isMatched || isWrong;
          const label = isMatched
            ? t("pictureCardMatched", { meaning: word.thaiMeaning })
            : isWrong
              ? t("pictureWrong", { meaning: word.thaiMeaning })
              : t("pictureCardHidden", { n: i + 1 });
          const src = faceUp && word.image ? mediaUrl(word.image.path) : null;
          const disabled = isMatched || boardDone || !active || wrongPicture !== null;
          return (
            <li key={word.id}>
              <button
                type="button"
                aria-label={label}
                aria-disabled={disabled ? true : undefined}
                onClick={() => tapPicture(word)}
                className={cn(
                  "relative block w-full overflow-hidden rounded-[1.375rem] border-2 outline-none transition-[border-color,opacity] duration-200 motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  isMatched && "cursor-default border-success",
                  isWrong && "border-destructive",
                  !faceUp && (active ? "border-border bg-card hover:border-primary" : "cursor-default border-border bg-card"),
                )}
              >
                {src && word.image ? (
                  <Image
                    src={src}
                    alt=""
                    width={word.image.width}
                    height={word.image.height}
                    unoptimized
                    className={cn("aspect-[4/3] w-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200", imageFitClass(word.image))}
                  />
                ) : (
                  <span className="flex aspect-[4/3] w-full items-center justify-center bg-[repeating-linear-gradient(45deg,var(--primary-soft)_0_12px,transparent_12px_24px)] text-primary [&_svg]:size-9">
                    <CircleHelpIcon aria-hidden />
                  </span>
                )}
                {isMatched && (
                  <span aria-hidden className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-success text-success-foreground [&_svg]:size-5">
                    <CheckIcon strokeWidth={3} />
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
