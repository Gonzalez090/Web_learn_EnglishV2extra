"use client";

import { CheckIcon, HeadphonesIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";

/**
 * เกม "ฟังแล้วพิมพ์ประโยค" (Stage 6 · spec "Dictation" · 7.4.3) — ไม่จับเวลา
 * เริ่มข้อเล่นเสียงประโยคเอง (+ ปุ่มฟัง/ฟังช้า) → พิมพ์ทั้งประโยค → Enter หรือ "ตรวจ" (ประโยคบรรทัดเดียว — Enter ไม่ขึ้นบรรทัดใหม่)
 * ตรวจแบบไม่สนตัวพิมพ์/เครื่องหมายวรรคตอน/ช่องว่างเกิน (ขีด = ช่องว่าง · ' ตัดทิ้ง: "lets" = "let's") — ฝึกฟังและสะกด ไม่ใช่เครื่องหมาย
 * ผิด → ตัวช่วยเหนือช่อง (role=status): ถูกกี่คำจากกี่คำ (เรียงลำดับ — LCS) + ความหมายไทย + "ผิดครั้งที่ x จาก 3" + เล่นเสียงช้าให้ฟังเอง ·
 *   ไม่มีแถบผลตอนผิด (อ่านซ้ำ) · แถบไม่ลอย (คีย์บอร์ดมือถือ — เหมือนเกมพิมพ์คำ) · ผิด 3 ครั้ง → เฉลยในช่อง แล้วไปเอง · ถูก → ไปเอง
 * ผลต่อข้อ: ถูกครั้งแรก correct · ผิดแล้วแก้ถูก retried · เฉลย missed
 */

const GAME_ID = "dictation";
const MAX_TRIES = 3;
const REVEAL_MS = AUTO_ADVANCE_MS.timeout + 1000; // เฉลยประโยค: อ่านนานขึ้น

type Status = "playing" | "correct" | "revealed";

/** คำของประโยคสำหรับเทียบ: ตัวเล็ก · ตัด ' · ขีด = ช่องว่าง · ตัดเครื่องหมายอื่น · แยกด้วยช่องว่าง */
export function dictationWords(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[‘’']/g, "")
    .replace(/[-–—]/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** จำนวนคำที่ตรงกันโดยเรียงลำดับ (longest common subsequence) — ขาด/เกินคำเล็กไม่ทำให้คำหลังนับเป็นผิดหมด (แชททดสอบ 7.4.3: ตามตำแหน่ง "ถูก 2 จาก 7") */
export function matchedWordCount(typed: readonly string[], target: readonly string[]): number {
  const row = new Array<number>(target.length + 1).fill(0);
  for (const word of typed) {
    let previousDiagonal = 0;
    for (let j = 1; j <= target.length; j++) {
      const above = row[j];
      row[j] = word === target[j - 1] ? previousDiagonal + 1 : Math.max(row[j], row[j - 1]);
      previousDiagonal = above;
    }
  }
  return row[target.length];
}

export function Dictation({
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
  const hintId = `${inputId}-hint`;
  const [rounds] = useState(() => shuffle(words.filter((word) => word.audio.sentence)));
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [wrongTries, setWrongTries] = useState(0);
  const [lastWrong, setLastWrong] = useState(false);
  const [matched, setMatched] = useState(0);
  const [status, setStatus] = useState<Status>("playing");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const card = rounds[index];
  const last = index === rounds.length - 1;
  const promptSrc = mediaUrl(card?.audio.sentence);

  // เริ่มข้อ → เล่นเสียงประโยค + focus ช่องพิมพ์
  useEffect(() => {
    inputRef.current?.focus();
    if (promptSrc) void getAudioPlayer().play(promptSrc, { id: "game-prompt" });
  }, [index, promptSrc]);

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
      status === "correct" ? AUTO_ADVANCE_MS.correct : REVEAL_MS,
    );
    return () => window.clearTimeout(id);
  }, [status, last, answers]);

  useEffect(() => () => stopAllAudio(), []);

  if (!card) return null;
  const done = status !== "playing";
  const target = dictationWords(card.exampleSentence.en);

  function submit() {
    if (done || !card) return;
    const typed = dictationWords(value);
    if (typed.length === 0) return;
    if (typed.join(" ") === target.join(" ")) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongTries > 0 ? "retried" : "correct" }]);
      setLastWrong(false);
      setStatus("correct");
      return;
    }
    const tries = wrongTries + 1;
    setWrongTries(tries);
    if (tries >= MAX_TRIES) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: "missed" }]);
      setValue(card.exampleSentence.en);
      setLastWrong(false);
      setStatus("revealed");
      return;
    }
    setMatched(matchedWordCount(typed, target));
    setLastWrong(true);
    const slow = mediaUrl(card.audio.sentenceSlow ?? card.audio.sentence);
    if (slow) void getAudioPlayer().play(slow, { id: "game-prompt" }); // ตัวช่วย: ฟังช้าอีกครั้ง
  }

  const feedback: GameFeedback = status === "correct" ? "correct" : status === "revealed" ? "timeout" : null;
  const hint = lastWrong ? t("dictationWrong", { matched, total: target.length, th: card.exampleSentence.th, tries: wrongTries, max: MAX_TRIES }) : "";

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<HeadphonesIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      feedbackText={status === "revealed" ? t("dictationRevealed") : undefined}
      stickyFeedback={false}
      advance={done ? { ms: status === "correct" ? AUTO_ADVANCE_MS.correct : REVEAL_MS, last } : null}
    >
      <div className="grid grid-cols-2 gap-3">
        <AudioButton variant="labeled" path={card.audio.sentence} speed="normal" label={t("thisSentence")} />
        <AudioButton variant="labeled" path={card.audio.sentenceSlow} speed="slow" label={t("thisSentence")} />
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="flex flex-col gap-3"
      >
        <label htmlFor={inputId} className="text-base font-semibold">
          {t("dictationLabel", { current: index + 1, total: rounds.length })}
        </label>
        {/* ตัวช่วยเหนือช่อง (คีย์บอร์ดมือถือไม่บัง) · role=status อยู่ในหน้าตลอด */}
        <p id={hintId} role="status" className={cn(lastWrong ? "rounded-xl border-2 border-destructive bg-card px-3 py-2 text-base font-semibold" : "sr-only")}>
          {hint}
        </p>
        <textarea
          ref={inputRef}
          id={inputId}
          lang="en"
          rows={3}
          value={value}
          readOnly={done}
          onChange={(event) => {
            setValue(event.target.value.replace(/\n/g, " "));
            setLastWrong(false);
          }}
          onKeyDown={(event) => {
            // Enter = ตรวจ (ประโยคบรรทัดเดียว — ไม่ขึ้นบรรทัดใหม่) · ไม่ตัดตอนพิมพ์ภาษาที่ใช้ IME ค้างอยู่
            if (event.key === "Enter" && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="done"
          maxLength={200}
          aria-invalid={lastWrong || undefined}
          aria-describedby={lastWrong ? hintId : undefined}
          className={cn(
            // สูงตามเนื้อหา (field-sizing) — เห็นทั้งประโยคขณะพิมพ์บนจอแคบ/ตัวใหญ่ (แชททดสอบ 7.4.3) · เบราว์เซอร์ที่ไม่รองรับใช้ rows 3 + เลื่อนได้
            "min-h-24 w-full resize-none rounded-xl [field-sizing:content] border-2 bg-card px-4 py-3 font-heading text-xl leading-relaxed font-bold outline-none",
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
        <Button type="submit" size="lg" className="h-auto min-h-14 w-full whitespace-normal" aria-disabled={done || value.trim() === "" ? true : undefined}>
          <CheckIcon aria-hidden />
          {t("typeWordCheck")}
        </Button>
      </form>
    </GameShell>
  );
}
