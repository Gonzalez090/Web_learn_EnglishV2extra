"use client";

import { DeleteIcon, PuzzleIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";

/**
 * เกม "เรียงตัวอักษร" (Stage 4 · spec "Word Builder — เรียงตัวอักษรตามรูป" · 7.3.4) — ไม่จับเวลา
 * ดูรูป (+ ปุ่มฟัง/ฟังช้าเป็นตัวช่วย) → แตะตัวอักษรเรียงลงช่องทีละตัว · แตะช่องที่ใส่แล้ว = เอาตัวนั้นออก · ปุ่ม "ลบตัวสุดท้าย"
 * ไม่บังคับลาก (หลักการใช้งาน ข้อ 7): ทุกอย่างเป็นปุ่ม Tab/Enter ได้ · ช่องว่าง/ขีด (uh-oh, teddy bear) แสดงไว้ให้แล้ว ไม่ต้องเรียง
 * ใส่ครบทุกช่อง → ตรวจเอง: ถูก = "ถูกต้อง" แล้วไปข้อถัดไปเอง · ผิด = แถบแดง (แก้ได้) · ผิดครบ 3 ครั้ง = เฉลยคำ แล้วไปข้อถัดไปเอง
 * ผลต่อข้อ: ถูกครั้งแรก correct · ผิดแล้วแก้ถูก retried · เฉลย missed · สุ่มลำดับตัวอักษรตอน mount → mount ฝั่ง browser หลังกดเริ่มเท่านั้น
 */

const GAME_ID = "word-builder";
const MAX_TRIES = 3;

type Round = { card: VocabCardData; letters: string[] };
type Status = "playing" | "correct" | "revealed";

/** ตัวอักษรที่ต้องเรียง (a–z เท่านั้น — ช่องว่าง/ขีด/' แสดงคงที่) สลับให้ไม่เรียงตรงคำตอบ */
function scrambleLetters(word: string): string[] {
  const letters = [...word.toLowerCase()].filter((char) => /[a-z]/.test(char));
  if (letters.length < 2 || new Set(letters).size < 2) return letters;
  let mixed = shuffle(letters);
  for (let i = 0; i < 5 && mixed.join("") === letters.join(""); i++) mixed = shuffle(letters);
  // ยังตรงคำตอบ (คำสั้น เช่น "no") → เลื่อนไป 1 ตำแหน่ง (ต่างแน่นอนเมื่อมีตัวอักษรต่างกัน — ข้อสังเกตแชททดสอบ 7.3.4)
  if (mixed.join("") === letters.join("")) mixed = [...letters.slice(1), letters[0]];
  return mixed;
}

export function WordBuilder({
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
  const [rounds] = useState<Round[]>(() => shuffle(words.filter((word) => word.image)).map((card) => ({ card, letters: scrambleLetters(card.word) })));
  const [index, setIndex] = useState(0);
  /** ตำแหน่งตัวอักษร (index ใน round.letters) ที่ใส่ลงแต่ละช่องตามลำดับ */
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

  // ถูก/เฉลย → ไปข้อถัดไปเอง (ข้อสุดท้าย → ส่งผล)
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
      status === "correct" ? AUTO_ADVANCE_MS.correct : AUTO_ADVANCE_MS.timeout,
    );
    return () => window.clearTimeout(id);
  }, [status, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!round) return null;
  const { card, letters } = round;
  const target = [...card.word.toLowerCase()].filter((char) => /[a-z]/.test(char)).join("");
  const done = status !== "playing";

  function check(nextPlaced: number[]) {
    if (nextPlaced.length < letters.length) return;
    const built = nextPlaced.map((i) => letters[i]).join("");
    if (built === target) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongTries > 0 ? "retried" : "correct" }]);
      setStatus("correct");
      return;
    }
    const tries = wrongTries + 1;
    setWrongTries(tries);
    setLastWrong(true);
    if (tries >= MAX_TRIES) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: "missed" }]);
      setStatus("revealed");
    }
  }

  function addLetter(letterIndex: number) {
    if (done || placed.includes(letterIndex) || placed.length >= letters.length) return;
    const next = [...placed, letterIndex];
    setPlaced(next);
    setLastWrong(false);
    check(next);
  }

  function removeAt(slot: number) {
    if (done || slot < 0 || slot >= placed.length) return;
    setPlaced(placed.filter((_, i) => i !== slot));
    setLastWrong(false);
  }

  // ช่องแสดงผลแบ่งเป็นกลุ่มต่อคำ (ขึ้นบรรทัดใหม่ได้เฉพาะระหว่างคำ — แชททดสอบ 7.3.4: เดิมตัด "hell|o") · ตัวคั่น (ช่องว่าง/ขีด) แสดงคงที่
  // ช่องว่าง = ระยะห่างระหว่างกลุ่ม (gap) + sr-only "เว้นวรรค" ท้ายคำก่อนหน้า (ไม่เป็นช่องแยก — เดิมเกิดแถวว่างที่ 320 + ตัวใหญ่ แชททดสอบ 7.3.4 รอบ 2)
  type Cell = { slot: number; letter: string | null };
  const segments: ({ kind: "word"; cells: Cell[]; spaceAfter: boolean } | { kind: "separator"; char: string })[] = [];
  let slot = 0;
  for (const char of card.word.toLowerCase()) {
    if (char === " ") {
      const previous = segments.at(-1);
      if (previous?.kind === "word") previous.spaceAfter = true;
      continue;
    }
    if (!/[a-z]/.test(char)) {
      segments.push({ kind: "separator", char });
      continue;
    }
    const current = slot++;
    const letter = status === "revealed" ? target[current] : placed[current] !== undefined ? letters[placed[current]] : null;
    const previous = segments.at(-1);
    if (previous?.kind === "word" && !previous.spaceAfter) previous.cells.push({ slot: current, letter });
    else segments.push({ kind: "word", cells: [{ slot: current, letter }], spaceAfter: false });
  }
  const src = card.image ? mediaUrl(card.image.path) : null;
  const feedback: GameFeedback = status === "correct" ? "correct" : status === "revealed" ? "timeout" : lastWrong ? "wrong" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<PuzzleIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      feedbackText={status === "revealed" ? t("wordBuilderRevealed", { word: card.word }) : feedback === "wrong" ? t("wordBuilderWrong") : undefined}
      advance={done ? { ms: status === "correct" ? AUTO_ADVANCE_MS.correct : AUTO_ADVANCE_MS.timeout, last } : null}
    >
      {src && card.image && (
        <Image
          src={src}
          alt={t("speakPicture", { meaning: card.thaiMeaning })}
          width={card.image.width}
          height={card.image.height}
          unoptimized
          className="mx-auto aspect-[4/3] w-full max-w-sm rounded-[1.375rem] border-2 border-border bg-card object-cover"
        />
      )}
      <div className="grid grid-cols-2 gap-3">
        <AudioButton variant="labeled" path={card.audio.word} speed="normal" label={t("thisWord")} />
        <AudioButton variant="labeled" path={card.audio.wordSlow} speed="slow" label={t("thisWord")} />
      </div>

      {/* ช่องคำ: แตะช่องที่ใส่แล้ว = เอาออก · กลุ่มละคำไม่ตัดบรรทัด · ช่องหดตามความกว้างกล่อง (container query) ให้คำ 10 ตัวอยู่แถวเดียวที่ 320
          (ช่องเป็นปุ่มรอง — มี "ลบตัวสุดท้าย" ทำแทนได้ · WCAG 2.5.8 ข้อยกเว้น equivalent) · ตัวอักษรให้เลือกยัง 48px */}
      <div className="@container w-full">
        <ul aria-label={t("wordBuilderSlots")} className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2" lang="en">
          {segments.map((segment, i) =>
            segment.kind === "separator" ? (
              <li key={i} className="flex h-12 items-center font-heading text-2xl font-bold">
                <span aria-hidden>{segment.char}</span>
                <span className="sr-only">{t(segment.char === "-" ? "wordBuilderHyphen" : "wordBuilderSpace")}</span>
              </li>
            ) : (
              // ระยะในคำ 2px (จอแคบช่องได้กว้างขึ้น) · ตัวอักษรขั้นต่ำ 14px (ข้อเสนอแชททดสอบ 7.3.4 รอบ 2)
              <li key={i} className="flex flex-nowrap gap-0.5">
                {segment.cells.map((cell) => {
                  const n = segment.cells.length;
                  // กว้าง = 2.75rem หรือเล็กลงให้ทั้งคำพอดีกล่อง (เว้น gap 0.25rem) · ตัวอักษร 60% ของช่อง (สูงสุด 1.5rem)
                  const width = `min(2.75rem, calc((100cqw - ${(n - 1) * 0.125}rem) / ${n}))`;
                  return (
                    <button
                      key={cell.slot}
                      type="button"
                      aria-label={
                        cell.letter
                          ? done
                            ? t("wordBuilderSlotDone", { n: cell.slot + 1, letter: cell.letter })
                            : t("wordBuilderSlotFilled", { n: cell.slot + 1, letter: cell.letter })
                          : t("wordBuilderSlotEmpty", { n: cell.slot + 1 })
                      }
                      aria-disabled={done || !cell.letter ? true : undefined}
                      onClick={() => removeAt(cell.slot)}
                      style={{ width, fontSize: `max(0.875rem, min(1.5rem, calc(${width} * 0.6)))` }}
                      className={cn(
                        "flex h-12 shrink-0 items-center justify-center rounded-lg border-2 font-heading font-bold outline-none",
                        "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                        status === "correct" && "border-success bg-success-soft",
                        status === "revealed" && "border-warning bg-warning-soft",
                        status === "playing" &&
                          (cell.letter ? (lastWrong ? "border-destructive bg-card" : "border-primary bg-primary-soft") : "border-dashed border-muted-foreground/60 bg-card"),
                      )}
                    >
                      {cell.letter ?? ""}
                    </button>
                  );
                })}
                {segment.spaceAfter && <span className="sr-only">{t("wordBuilderSpace")}</span>}
              </li>
            ),
          )}
        </ul>
      </div>

      {/* ตัวอักษรให้เลือก (ใช้แล้วจาง กดซ้ำไม่ได้) */}
      <ul aria-label={t("wordBuilderTiles")} className="flex flex-wrap justify-center gap-2" lang="en">
        {letters.map((letter, i) => {
          const used = placed.includes(i);
          return (
            <li key={i}>
              <button
                type="button"
                aria-label={t("wordBuilderTile", { letter })}
                aria-disabled={done || used ? true : undefined}
                onClick={() => addLetter(i)}
                className={cn(
                  "flex size-12 items-center justify-center rounded-xl border-2 border-primary/40 bg-card font-heading text-2xl font-bold text-primary shadow-[0_3px_0_var(--primary-soft)] outline-none transition-opacity motion-reduce:transition-none",
                  "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  used || done ? "cursor-default opacity-30" : "hover:border-primary",
                )}
              >
                {letter}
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
        {t("wordBuilderBackspace")}
      </button>
    </GameShell>
  );
}
