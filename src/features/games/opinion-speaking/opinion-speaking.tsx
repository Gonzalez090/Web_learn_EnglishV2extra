"use client";

import { ArrowRightIcon, CheckIcon, CircleCheckIcon, CircleDashedIcon, KeyboardIcon, MessageSquareQuoteIcon, MicIcon, SkipForwardIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { stopAllAudio } from "@/features/audio/audio-player";
import type { LessonOpinion } from "@/features/curriculum/lesson.schema";
import { normalizeSpelling } from "@/features/speech/fuzzy-match";
import { MicButton } from "@/features/speech/mic-button";
import type { MicErrorCode } from "@/features/speech/mic-state";
import { checkOpinion, OPINION_MIN_WORDS, OPINION_STARTERS, type OpinionCheck } from "@/features/speech/open-answer";
import { MAX_SPEECH_ATTEMPTS } from "@/features/speech/speech-check-state";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import { cn } from "@/lib/utils";

import { type AnswerOutcome, type GameAnswer, OPINION_GAME_ID } from "../shared/game-scoring";
import { GameShell } from "../shared/game-shell";
import { SentenceInput } from "../shared/sentence-input";

/**
 * เกม "พูดแสดงความเห็น" (Stage 7–8 · spec "Opinion Speaking" · 13.7.0b) — ตอบคำถามความเห็นของบท (lesson.opinion) อย่างอิสระ ไม่จับเวลา
 * พูดหรือพิมพ์ (สลับได้ · ไมค์ใช้ไม่ได้ = พิมพ์) · ตรวจจากรูปประโยค + คำของบท (speech/open-answer.ts) แล้วบอกว่ายังขาดอะไร
 * ไม่ผ่านครบ 3 ครั้ง (พูด + พิมพ์รวมกัน) หรือกดข้ามหลังลองแล้ว = missed · จบข้อ → เห็นคำตอบตัวอย่าง กด "ไปต่อ" เอง (ข้อพูด — หลักการใช้งาน ข้อ 3)
 */

/** ไมค์ใช้ไม่ได้จริง (ไม่ใช่แค่ไม่ได้ยิน/เน็ตหลุด) → พิมพ์แทน */
const MIC_UNAVAILABLE: ReadonlySet<MicErrorCode> = new Set(["unsupported", "not_allowed", "no_mic", "mic_busy"]);

type Mode = "speak" | "type";

export function OpinionSpeaking({
  opinion,
  game,
  exitHref,
  onFinish,
}: {
  opinion: LessonOpinion;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const inputId = useId();
  const feedbackId = `${inputId}-feedback`;
  const [micAvailable, setMicAvailable] = useState(() => isSpeechRecognitionSupported());
  const [mode, setMode] = useState<Mode>(() => (isSpeechRecognitionSupported() ? "speak" : "type"));
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [tries, setTries] = useState(0);
  const [check, setCheck] = useState<OpinionCheck | null>(null);
  const [outcome, setOutcome] = useState<AnswerOutcome | null>(null);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const continueRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);
  useEffect(() => {
    if (outcome) continueRef.current?.focus();
  }, [outcome]);
  useEffect(() => () => stopAllAudio(), []);

  const item = opinion.questions[index];
  if (!item) return null;
  const word = item.word.replaceAll("-", " ");
  const done = outcome !== null;

  function answer(heard: readonly string[]) {
    if (done) return;
    const result = checkOpinion(heard, word);
    setCheck(result);
    const count = tries + 1;
    setTries(count);
    if (result.passed) setOutcome(count === 1 ? "correct" : "retried");
    else if (count >= MAX_SPEECH_ATTEMPTS) setOutcome("missed");
  }

  function submitTyped() {
    if (normalizeSpelling(value) !== "") answer([value]);
  }

  function goNext() {
    if (!outcome || !item) return;
    stopAllAudio();
    const all = [...answers, { itemId: item.word, outcome }];
    if (index === opinion.questions.length - 1) {
      onFinish(all);
      return;
    }
    setAnswers(all);
    setIndex(index + 1);
    setValue("");
    setTries(0);
    setCheck(null);
    setOutcome(null);
  }

  const requirements = [
    { key: "opinion", met: check?.hasOpinion, label: t("opinionHasOpinion") },
    {
      key: "word",
      met: check?.hasWord,
      label: (
        <>
          {t("opinionHasWord")}{" "}
          <span lang="en" className="font-heading font-bold text-primary">
            {word}
          </span>
        </>
      ),
    },
    { key: "length", met: check?.enoughWords, label: t("opinionEnoughWords", { count: OPINION_MIN_WORDS }) },
  ];

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${OPINION_GAME_ID}`)}
      instruction={t(`instructions.${OPINION_GAME_ID}`)}
      instructionIcon={<MessageSquareQuoteIcon aria-hidden />}
      round={{ current: index + 1, total: opinion.questions.length }}
      game={game}
      feedback={outcome === null ? null : outcome === "missed" ? "timeout" : "correct"}
      feedbackText={outcome === null ? undefined : t(outcome === "missed" ? "opinionFailed" : "opinionPassed")}
      stickyFeedback={false}
    >
      <div className="flex flex-col gap-1 rounded-2xl border-2 border-primary/30 bg-card px-4 py-3">
        <p className="text-sm text-muted-foreground">{t("storyQuestion", { n: index + 1 })}</p>
        <p lang="en" className="font-heading text-xl font-bold">
          {item.question.en}
        </p>
        <p className="text-base text-muted-foreground">{item.question.th}</p>
      </div>

      {!done && (
        <div className="flex flex-col gap-2">
          <p className="text-base font-semibold">{t("opinionStarters")}</p>
          <ul lang="en" className="flex flex-wrap gap-2">
            {OPINION_STARTERS.map((starter) => (
              <li key={starter} className="rounded-lg bg-primary-soft px-3 py-1 text-base font-semibold text-primary">
                {starter} …
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-2xl border bg-card px-4 py-3">
        <p className="text-base font-semibold">{t("opinionChecklist")}</p>
        <ul className="flex flex-col gap-1">
          {requirements.map(({ key, met, label }) => (
            <li key={key} className="flex items-center gap-2 text-base">
              {met ? <CircleCheckIcon className="size-5 shrink-0 text-success" aria-hidden /> : <CircleDashedIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />}
              <span>{label}</span>
              {check && <span className={cn("ml-auto shrink-0 text-sm font-semibold", met ? "text-success" : "text-destructive")}>{t(met ? "opinionDone" : "opinionMissing")}</span>}
            </li>
          ))}
        </ul>
        {/* role=status อยู่ในหน้าตลอด → screen reader อ่านผลทุกครั้งที่ตอบ */}
        <div id={feedbackId} role="status" className={check ? "flex flex-col gap-1 border-t pt-2 text-base" : "sr-only"}>
          {check && (
            <>
              <p>
                {t("opinionYouSaid")}{" "}
                <span lang="en" className="font-semibold">
                  {check.text}
                </span>
              </p>
              {!done && <p className="font-semibold">{t("opinionTryAgain", { tries, max: MAX_SPEECH_ATTEMPTS })}</p>}
            </>
          )}
        </div>
      </div>

      {done ? (
        <>
          <div className="flex items-start gap-3 rounded-2xl border-2 border-primary/30 bg-card px-4 py-3">
            {item.sample.audio && <AudioButton path={item.sample.audio} speed="normal" label={t("opinionSample")} className="shrink-0" />}
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground">{t("opinionSample")}</p>
              <p lang="en" className="text-lg font-semibold">
                {item.sample.en}
              </p>
              <p className="text-sm text-muted-foreground">{item.sample.thaiPhonetic}</p>
              <p className="text-base">{item.sample.th}</p>
            </div>
          </div>
          <Button ref={continueRef} size="lg" onClick={goNext}>
            {t("opinionContinue")}
            <ArrowRightIcon aria-hidden />
          </Button>
        </>
      ) : (
        <>
          {micAvailable ? (
            <div role="group" aria-label={t("answerMode")} className="grid grid-cols-2 gap-3">
              {(["speak", "type"] as const).map((option) => (
                <Button key={option} size="lg" variant={mode === option ? "secondary" : "outline"} aria-pressed={mode === option} onClick={() => setMode(option)}>
                  {option === "speak" ? <MicIcon aria-hidden /> : <KeyboardIcon aria-hidden />}
                  {t(option === "speak" ? "answerSpeak" : "answerType")}
                </Button>
              ))}
            </div>
          ) : (
            <p className="text-base text-muted-foreground">{t("answerMicUnavailable")}</p>
          )}
          {mode === "speak" ? (
            <MicButton
              key={index}
              showResult={false}
              onResult={({ transcript, alternatives }) => answer([transcript, ...alternatives])}
              onError={(error) => {
                if (!MIC_UNAVAILABLE.has(error)) return;
                setMicAvailable(false);
                setMode("type");
              }}
            />
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                submitTyped();
              }}
              className="flex flex-col gap-3"
            >
              <label htmlFor={inputId} className="text-base font-semibold">
                {t("answerLabel", { current: index + 1, total: opinion.questions.length })}
              </label>
              <SentenceInput id={inputId} hintId={feedbackId} value={value} status={check && check.text === value ? "wrong" : "typing"} onChange={setValue} onSubmit={submitTyped} />
              <Button type="submit" size="lg" aria-disabled={value.trim() === "" ? true : undefined}>
                <CheckIcon aria-hidden />
                {t("typeWordCheck")}
              </Button>
            </form>
          )}
          {tries > 0 && (
            <Button variant="outline" size="lg" onClick={() => setOutcome("missed")}>
              <SkipForwardIcon aria-hidden />
              {t("opinionSkip")}
            </Button>
          )}
        </>
      )}
    </GameShell>
  );
}
