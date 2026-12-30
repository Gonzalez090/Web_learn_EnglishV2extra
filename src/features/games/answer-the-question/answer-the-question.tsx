"use client";

import { CheckIcon, KeyboardIcon, MessageCircleQuestionIcon, MicIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { DialogueBubble } from "@/features/dialogue/dialogue-bubble";
import { matchSpeech, normalizeSpelling } from "@/features/speech/fuzzy-match";
import { SpeechCheck } from "@/features/speech/speech-check";
import { MAX_SPEECH_ATTEMPTS } from "@/features/speech/speech-check-state";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import { sentencePrompt, type VocabCardData, type VocabTextMode } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

import type { GameAnswer } from "../shared/game-scoring";
import { AUTO_ADVANCE_MS, type GameFeedback, GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";
import { SentenceInput } from "../shared/sentence-input";

/**
 * เกม "ตอบคำถาม" (Stage 6 · spec "Answer the Question — พูดหรือพิมพ์ตอบคำถาม" · 13.6.0b) — ไม่จับเวลา
 * ตัวละครพูด (rolePlay ของการ์ด + ภาพ) → ผู้เรียนเลือกพูดหรือพิมพ์ตอบ โดยใช้คำการ์ด (บอกคำไว้) · สลับวิธีได้ทุกข้อ วิธีที่เลือกค้างไว้ข้อถัดไป
 * รับประโยคหลัก (phrase) และ acceptedAnswers · ตรวจด้วย matchSpeech ทั้งสองวิธี (เน้นตอบรู้เรื่อง — คำเล็กขาดได้ คำการ์ดต้องมี)
 * พิมพ์: ผิด → ตัวช่วย = คำแปลของคำตอบ · ผิดครบ 3 ครั้ง (พูด + พิมพ์รวมกันทั้งข้อ) → เฉลยในช่องแล้วไปเอง · ถูกแต่ไม่ตรงประโยคหลัก → แสดงประโยคเต็มให้เห็นก่อนไป
 * พูด: SpeechCheck ตามกติกาข้อพูดเดิม (กด "ไปต่อ" เอง) · ไมค์ใช้ไม่ได้ → เหลือแบบพิมพ์
 * ผลต่อข้อ: ผ่านครั้งแรก correct · ผ่านหลังตอบผิด (วิธีไหนก็ได้) retried · เฉลย/ไม่ผ่าน missed
 */

const GAME_ID = "answer-the-question";
const MAX_TRIES = MAX_SPEECH_ATTEMPTS;
/** มีประโยคเต็มให้อ่าน (เฉลย / ตอบสั้น) → รอนานขึ้น */
const READ_ANSWER_MS = AUTO_ADVANCE_MS.timeout + 1000;

type Mode = "speak" | "type";
type Status = "answering" | "correct" | "revealed";

/** พิมพ์ "Ill take …" ต้นประโยค = ลืม ' ของ I'll (ill = ป่วย แทบไม่ขึ้นต้นประโยค) — เฉพาะพิมพ์ ไม่ใช้กับเสียงพูด */
export function withApostropheIll(text: string): string {
  return text.replace(/(^\s*|[.!?,]\s*)ill(?=\s+[a-z])/gi, "$1I'll");
}

export function AnswerTheQuestion({
  words,
  textMode,
  game,
  exitHref,
  onFinish,
}: {
  /** การ์ดของเกมนี้ — ใช้เฉพาะการ์ดที่มีภาพ + rolePlay + ประโยค (practiceSentence) */
  words: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const inputId = useId();
  const hintId = `${inputId}-hint`;
  const [rounds] = useState(() => shuffle(words.filter((word) => word.image && word.rolePlay && word.practiceSentence)));
  const [micAvailable, setMicAvailable] = useState(() => isSpeechRecognitionSupported());
  const [mode, setMode] = useState<Mode>(() => (isSpeechRecognitionSupported() ? "speak" : "type"));
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  /** ครั้งที่ผิดในข้อนี้ (พูด + พิมพ์รวมกัน) */
  const [wrongTries, setWrongTries] = useState(0);
  /** ข้อพูดผ่านแล้ว/กดข้ามแล้ว → สลับวิธีไม่ได้ เหลือกด "ไปต่อ" (ผิดครบ 3 ครั้งดูจาก wrongTries) */
  const [speechClosed, setSpeechClosed] = useState(false);
  const [lastWrong, setLastWrong] = useState(false);
  const [status, setStatus] = useState<Status>("answering");
  /** ตอบถูกด้วยคำตอบอื่น → แสดงประโยคหลักให้เห็น */
  const [showModel, setShowModel] = useState(false);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const onFinishRef = useRef(onFinish);
  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  const card = rounds[index];
  const last = index === rounds.length - 1;
  const advanceMs = status === "correct" && !showModel ? AUTO_ADVANCE_MS.correct : READ_ANSWER_MS;

  // ข้อใหม่/สลับวิธี → พิมพ์: focus ช่องพิมพ์ · พูด (ข้อใหม่): focus หัวข้อ
  useEffect(() => {
    if (mode === "type") inputRef.current?.focus();
  }, [mode, index]);
  useEffect(() => {
    if (!inputRef.current) headingRef.current?.focus();
  }, [index]);

  function goNext(all: GameAnswer[]) {
    stopAllAudio();
    if (last) {
      onFinishRef.current(all);
      return;
    }
    setAnswers(all);
    setIndex((current) => current + 1);
    setValue("");
    setWrongTries(0);
    setSpeechClosed(false);
    setLastWrong(false);
    setShowModel(false);
    setStatus("answering");
  }
  const goNextRef = useRef(goNext);
  useEffect(() => {
    goNextRef.current = goNext;
  });

  useEffect(() => {
    if (status === "answering") return;
    const id = window.setTimeout(() => goNextRef.current(answers), advanceMs);
    return () => window.clearTimeout(id);
  }, [status, answers, advanceMs]);

  useEffect(() => () => stopAllAudio(), []);

  if (!card?.rolePlay) return null;
  const { rolePlay } = card;
  const model = sentencePrompt(card);
  const done = status !== "answering";
  const speechSettled = speechClosed || wrongTries >= MAX_TRIES;

  function submit() {
    const typed = withApostropheIll(value);
    if (done || !card || normalizeSpelling(typed) === "") return;
    const match = matchSpeech([typed], [model.en, ...rolePlay.acceptedAnswers], { required: card.word });
    if (match.passed) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: wrongTries > 0 ? "retried" : "correct" }]);
      setShowModel(normalizeSpelling(typed) !== normalizeSpelling(model.en));
      setLastWrong(false);
      setStatus("correct");
      return;
    }
    const tries = wrongTries + 1;
    setWrongTries(tries);
    if (tries >= MAX_TRIES) {
      setAnswers((list) => [...list, { itemId: card.id, outcome: "missed" }]);
      setValue(model.en);
      setLastWrong(false);
      setStatus("revealed");
      return;
    }
    setLastWrong(true);
  }

  function switchTo(next: Mode) {
    if (next === mode) return;
    stopAllAudio();
    setLastWrong(false);
    setMode(next);
  }

  const feedback: GameFeedback = status === "correct" ? "correct" : status === "revealed" ? "timeout" : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${GAME_ID}`)}
      instruction={t(`instructions.${GAME_ID}`)}
      instructionIcon={<MessageCircleQuestionIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={feedback}
      feedbackText={status === "revealed" ? t("dictationRevealed") : undefined}
      stickyFeedback={false}
      advance={done ? { ms: advanceMs, last } : null}
    >
      <ol className="flex flex-col" aria-label={t("answerQuestion")}>
        <DialogueBubble
          key={card.id}
          turn={{
            id: `${card.id}-character`,
            kind: "character",
            speaker: rolePlay.speaker,
            text: rolePlay.en,
            thai: rolePlay.th,
            thaiPhonetic: rolePlay.thaiPhonetic,
            ...(rolePlay.audio ? { audio: rolePlay.audio } : {}),
            ...(card.image ? { image: card.image } : {}),
          }}
          textMode={textMode}
          active
        />
      </ol>

      <p className="rounded-xl border-2 border-primary/30 bg-card px-4 py-2 text-base">
        {t("answerUseWord")}{" "}
        <span lang="en" className="font-heading text-lg font-bold text-primary">
          {card.word}
        </span>{" "}
        <span className="text-muted-foreground">({card.thaiMeaning})</span>
      </p>

      {micAvailable ? (
        <div role="group" aria-label={t("answerMode")} className="grid grid-cols-2 gap-3">
          {(["speak", "type"] as const).map((item) => (
            <Button
              key={item}
              size="lg"
              variant={mode === item ? "secondary" : "outline"}
              aria-pressed={mode === item}
              disabled={done || (mode === "speak" && speechSettled)}
              onClick={() => switchTo(item)}
            >
              {item === "speak" ? <MicIcon aria-hidden /> : <KeyboardIcon aria-hidden />}
              {t(item === "speak" ? "answerSpeak" : "answerType")}
            </Button>
          ))}
        </div>
      ) : (
        <p className="text-base text-muted-foreground">{t("answerMicUnavailable")}</p>
      )}

      {mode === "speak" ? (
        <SpeechCheck
          key={card.id}
          expected={model.en}
          accepted={rolePlay.acceptedAnswers}
          required={card.word}
          audioPath={model.audio}
          audioSlowPath={model.audioSlow}
          revealAnswer={textMode === "always"}
          suggestNatural
          priorAttempts={wrongTries}
          onAttempt={(passed) => {
            if (speechSettled) return; // ฝึกต่อหลังตัดสินผล — ไม่นับ
            if (passed) setSpeechClosed(true);
            else setWrongTries((count) => count + 1);
          }}
          onSkip={() => setSpeechClosed(true)}
          onDone={({ outcome }) => {
            if (outcome === "unavailable") {
              // ไมค์ใช้ไม่ได้ระหว่างเกม → ข้อนี้และข้อที่เหลือพิมพ์ตอบ (ยังไม่บันทึกผล)
              setMicAvailable(false);
              switchTo("type");
              return;
            }
            const passed = outcome === "passed";
            goNext([...answers, { itemId: card.id, outcome: passed ? (wrongTries > 0 ? "retried" : "correct") : "missed" }]);
          }}
        />
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="flex flex-col gap-3"
        >
          {/* คำถามซ้ำติดช่องพิมพ์ — จอเล็ก/คีย์บอร์ดเปิด bubble อยู่เหนือจอ (แชททดสอบ 13.6.0b) */}
          {textMode === "always" && (
            <p lang="en" className="text-lg">
              <span className="font-bold text-muted-foreground">{rolePlay.speaker.name}:</span> {rolePlay.en}
            </p>
          )}
          <label htmlFor={inputId} className="text-base font-semibold">
            {t("answerLabel", { current: index + 1, total: rounds.length })}
          </label>
          {/* ตัวช่วยเหนือช่อง (คีย์บอร์ดมือถือไม่บัง) · role=status อยู่ในหน้าตลอด */}
          <div
            id={hintId}
            role="status"
            className={cn(
              lastWrong && "rounded-xl border-2 border-destructive bg-card px-3 py-2 text-base font-semibold",
              showModel && "rounded-xl border-2 border-success bg-success-soft px-3 py-2 text-base",
              !lastWrong && !showModel && "sr-only",
            )}
          >
            {lastWrong && t("answerWrong", { th: card.phrase?.th ?? "", tries: wrongTries, max: MAX_TRIES })}
            {showModel && (
              <>
                {t("answerModel")}{" "}
                <span lang="en" className="font-semibold">
                  {model.en}
                </span>
              </>
            )}
          </div>
          <SentenceInput
            ref={inputRef}
            id={inputId}
            hintId={hintId}
            value={value}
            status={status === "answering" ? (lastWrong ? "wrong" : "typing") : status}
            onChange={(text) => {
              setValue(text);
              setLastWrong(false);
            }}
            onSubmit={submit}
          />
          <Button type="submit" size="lg" className="h-auto min-h-14 w-full whitespace-normal" aria-disabled={done || value.trim() === "" ? true : undefined}>
            <CheckIcon aria-hidden />
            {t("typeWordCheck")}
          </Button>
        </form>
      )}
    </GameShell>
  );
}
