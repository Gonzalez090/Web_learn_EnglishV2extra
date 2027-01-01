"use client";

import { ArrowRightIcon, CheckIcon, PencilLineIcon, SkipForwardIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { LessonWriting } from "@/features/curriculum/lesson.schema";
import { MAX_SPEECH_ATTEMPTS } from "@/features/speech/speech-check-state";

import { AnswerChecklist, SampleAnswer, WordRequirement } from "../shared/answer-checklist";
import { type GameAnswer, WRITING_GAME_ID } from "../shared/game-scoring";
import { GameShell } from "../shared/game-shell";
import { SentenceInput } from "../shared/sentence-input";
import { checkWriting, type WritingCheck, WRITING_MIN_SENTENCES } from "./check-writing";

/**
 * เกม "เขียนสั้นๆ" (Stage 7–8 · spec "Short Writing" · 13.7.0c) — เขียนอย่างน้อย 2 ประโยคตามหัวข้อของบท (lesson.writing) โดยใช้คำที่กำหนด ไม่จับเวลา
 * ตรวจด้วย check-writing.ts แล้วบอกว่ายังขาดอะไร · แก้ในช่องเดิมแล้วส่งใหม่ได้ ครบ 3 ครั้งหรือข้าม = จบ เห็นคำตอบตัวอย่าง
 * ผลต่อคำ: ใช้ตั้งแต่ส่งครั้งแรก = correct · ใช้ในครั้งหลัง หรือใช้แล้วแต่งานเขียนยังไม่ผ่าน = retried · ไม่ได้ใช้ = missed
 */

export function ShortWriting({
  writing,
  game,
  exitHref,
  onFinish,
}: {
  writing: LessonWriting;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const inputId = useId();
  const feedbackId = `${inputId}-feedback`;
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(0);
  const [check, setCheck] = useState<WritingCheck | null>(null);
  /** คำที่ใช้ตั้งแต่ส่งครั้งแรก */
  const [firstUsed, setFirstUsed] = useState<readonly string[]>([]);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const checklistRef = useRef<HTMLUListElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);
  // ยังไม่ผ่าน → เลื่อนให้เห็นรายการที่ขาด (ข้อความยาวบนมือถือ รายการอยู่เหนือจอ) · เห็นอยู่แล้ว = ไม่เลื่อน
  useEffect(() => {
    if (tries === 0 || done) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    checklistRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
  }, [tries, done]);
  useEffect(() => {
    if (done) continueRef.current?.focus();
  }, [done]);

  const words = writing.words.map((id) => ({ id, text: id.replaceAll("-", " ") }));
  const passed = check?.passed ?? false;

  function submit() {
    if (done || value.trim() === "") return;
    const result = checkWriting(
      value,
      words.map((word) => word.text),
    );
    setCheck(result);
    if (tries === 0) setFirstUsed(result.used);
    setTries(tries + 1);
    if (result.passed || tries + 1 >= MAX_SPEECH_ATTEMPTS) setDone(true);
  }

  function finish() {
    onFinish(
      words.map(({ id, text }) => {
        if (!check?.used.includes(text)) return { itemId: id, outcome: "missed" };
        return { itemId: id, outcome: passed && firstUsed.includes(text) ? "correct" : "retried" };
      }),
    );
  }

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${WRITING_GAME_ID}`)}
      instruction={t(`instructions.${WRITING_GAME_ID}`)}
      instructionIcon={<PencilLineIcon aria-hidden />}
      round={{ current: 1, total: 1 }}
      game={game}
      feedback={done ? (passed ? "correct" : "timeout") : null}
      feedbackText={done ? t(passed ? "writingPassed" : "opinionFailed") : undefined}
      stickyFeedback={false}
    >
      <div className="flex flex-col gap-1 rounded-2xl border-2 border-primary/30 bg-card px-4 py-3">
        <p className="text-sm text-muted-foreground">{t("writingTopic")}</p>
        <p lang="en" className="font-heading text-xl font-bold">
          {writing.prompt.en}
        </p>
        <p className="text-base text-muted-foreground">{writing.prompt.th}</p>
      </div>

      <AnswerChecklist
        ref={checklistRef}
        requirements={[
          ...words.map(({ id, text }) => ({ key: id, met: check?.used.includes(text), label: <WordRequirement word={text} /> })),
          { key: "sentences", met: check?.enoughSentences, label: t("writingSentences", { count: WRITING_MIN_SENTENCES }) },
          { key: "form", met: check?.wellFormed, label: t("writingForm") },
        ]}
        answer={check?.text ?? null}
        tries={tries}
        done={done}
        feedbackId={feedbackId}
      />

      {done ? (
        <>
          <SampleAnswer sentences={writing.sample} />
          <Button ref={continueRef} size="lg" onClick={finish}>
            {t("opinionContinue")}
            <ArrowRightIcon aria-hidden />
          </Button>
        </>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="flex flex-col gap-3"
        >
          <label htmlFor={inputId} className="text-base font-semibold">
            {t("writingLabel")}
          </label>
          <SentenceInput
            id={inputId}
            hintId={feedbackId}
            value={value}
            status={check && check.text === value.trim() ? "wrong" : "typing"}
            multiline
            onChange={setValue}
            onSubmit={submit}
          />
          <Button type="submit" size="lg" aria-disabled={value.trim() === "" ? true : undefined}>
            <CheckIcon aria-hidden />
            {t("typeWordCheck")}
          </Button>
          {tries > 0 && (
            <Button type="button" variant="outline" size="lg" onClick={() => setDone(true)}>
              <SkipForwardIcon aria-hidden />
              {t("opinionSkip")}
            </Button>
          )}
        </form>
      )}
    </GameShell>
  );
}
