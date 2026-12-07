"use client";

import { CheckIcon, KeyboardIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";

/**
 * เกม "พิมพ์คำ" (Stage 4 · spec "Type the Word — ดูรูปแล้วพิมพ์คำ" เฉพาะ 20 บทท้าย · 7.3.5) — ไม่จับเวลา
 * ดูรูป (+ ปุ่มฟัง/ฟังช้าเป็นตัวช่วย) → พิมพ์คำในช่อง → Enter หรือ "ตรวจ" · ตรวจแบบไม่สนตัวพิมพ์/ช่องว่างเกิน/เครื่องหมาย ' แบบโค้ง ·
 * รับคำแทน (substitutes) ด้วย · ถูก → ไปข้อถัดไปเอง · ผิด → แก้ได้ (บอกจำนวนตัวอักษรเป็นตัวช่วย) · ผิด 3 ครั้ง → เฉลยแล้วไปเอง
 * ผลต่อข้อ: ถูกครั้งแรก correct · ผิดแล้วแก้ถูก retried · เฉลย missed · เริ่มข้อ focus ช่องพิมพ์ (label ของช่องบอกข้อที่เท่าไร)
 */

const GAME_ID = "type-the-word";
const MAX_TRIES = 3;

type Status = "playing" | "correct" | "revealed";

/** ทำให้เทียบกันได้: ตัวเล็ก · ตัดช่องว่างหัวท้าย · ช่องว่างหลายตัวเป็นตัวเดียว · ’ ‘ → ' · – — → - */
export function normalizeTyped(text: string): string {
  return text
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, "-")
    .trim()
    .replace(/\s+/g, " ");
}

export function TypeTheWord({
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
  const inputId = useId();
  const [rounds] = useState(() => shuffle(words.filter((word) => word.image)));
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [wrongTries, setWrongTries] = useState(0);
  const [lastWrong, setLastWrong] = useState(false);
  const [status, setStatus] = useState<Status>("playing");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const card = rounds[index];
  const last = index === rounds.length - 1;

  // เริ่มข้อ → focus ช่องพิมพ์ (พิมพ์ได้ทันที)
  useEffect(() => {
    inputRef.current?.focus();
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
        setIndex((current) => current + 1);
        setValue("");
        setWrongTries(0);
        setLastWrong(false);
        setStatus("playing");
      },
      status === "correct" ? AUTO_ADVANCE_MS.correct : AUTO_ADVANCE_MS.timeout,
    );
    return () => window.clearTimeout(id);
  }, [status, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!card) return null;
  const done = status !== "playing";
  const accepted = [card.word, ...card.substitutes].map(normalizeTyped);
  const letterCount = [...card.word].filter((char) => /[a-z]/i.test(char)).length;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (done || !card) return;
    const typed = normalizeTyped(value);
    if (typed === "") return;
    if (accepted.includes(typed)) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongTries > 0 ? "retried" : "correct" }]);
      setLastWrong(false);
      setStatus("correct");
      return;
    }
    const tries = wrongTries + 1;
    setWrongTries(tries);
    setLastWrong(true);
    if (tries >= MAX_TRIES) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: "missed" }]);
      setValue(card.word);
      setStatus("revealed");
    }
  }

  const src = card.image ? mediaUrl(card.image.path) : null;
  const feedback: GameFeedback = status === "correct" ? "correct" : status === "revealed" ? "timeout" : lastWrong ? "wrong" : null;
  const feedbackText =
    status === "revealed" ? t("wordBuilderRevealed", { word: card.word }) : lastWrong ? t("typeWordWrong", { count: letterCount }) : undefined;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<KeyboardIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      feedbackText={feedbackText}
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

      <form onSubmit={submit} className="flex flex-col gap-3">
        <label htmlFor={inputId} className="text-base font-semibold">
          {t("typeWordLabel", { current: index + 1, total: rounds.length })}
        </label>
        <div className="flex flex-wrap gap-3">
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            lang="en"
            value={value}
            readOnly={done}
            onChange={(event) => {
              setValue(event.target.value);
              setLastWrong(false);
            }}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="done"
            maxLength={60}
            aria-invalid={lastWrong || undefined}
            className={cn(
              "min-h-12 min-w-0 flex-1 basis-48 rounded-xl border-2 bg-card px-4 font-heading text-2xl font-bold outline-none",
              "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              status === "correct"
                ? "border-success bg-success-soft"
                : status === "revealed"
                  ? "border-warning bg-warning-soft"
                  : lastWrong
                    ? "border-destructive"
                    : "border-muted-foreground/75",
            )}
          />
          <Button
            type="submit"
            size="lg"
            className="h-auto min-h-12 flex-1 basis-32 whitespace-normal"
            aria-disabled={done || value.trim() === "" ? true : undefined}
          >
            <CheckIcon aria-hidden />
            {t("typeWordCheck")}
          </Button>
        </div>
      </form>
    </GameShell>
  );
}
