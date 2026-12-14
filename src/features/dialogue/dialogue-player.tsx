"use client";

import { ArrowRightIcon, CheckIcon, MessagesSquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { mediaUrl } from "@/features/media/media-url";
import { SpeechCheck } from "@/features/speech/speech-check";
import type { VocabTextMode } from "@/features/vocab/vocab-card-data";

import { DialogueBubble } from "./dialogue-bubble";
import type { DialogueLearnerResult, DialogueTurnView } from "./dialogue-view";

/**
 * ตัวเล่นบทสนทนา (spec "บทสนทนา" · 8.1–8.2): แสดงทีละเทิร์นแบบแชท (เทิร์นก่อนหน้ายังอยู่ เลื่อนดูได้)
 * เทิร์นตัวละคร → เล่นเสียงเองตอนขึ้น (เบราว์เซอร์ไม่ให้เล่น = กดปุ่มฟังเอง) + ปุ่ม "ต่อไป" ที่แถบล่าง
 * เทิร์นผู้เรียน (8.2) → กล่องไมค์ใต้แชท (SpeechCheck: ตรวจกับคำตอบหลัก + acceptedAnswers · เกณฑ์/3 ครั้ง/ข้ามตามข้อพูดในบท ·
 *   ผ่านด้วยคำตอบอื่น → แนะนำประโยคที่เป็นธรรมชาติกว่า) · กด "ไปต่อ" ในกล่อง → เทิร์นถัดไป (แถบล่างไม่มีปุ่มระหว่างรอพูด)
 *   ไม่เล่นเสียงตัวอย่างเอง (ไม่เฉลย) · ผลแสดงเป็นป้ายบน bubble · จบ → onFinish(ผลของทุกเทิร์นผู้เรียน) — บันทึก/ทบทวนใน 8.3/เฟส 10
 * รายการเป็น role="log" · focus: เทิร์นผู้เรียน → ข้อความ "ตาคุณ" · พูดเสร็จแล้วไปเทิร์นตัวละคร → ปุ่ม "ต่อไป"
 */

const PROMPT_AUDIO_ID = "dialogue-turn";

export function DialoguePlayer({
  headingRef,
  turns,
  textMode,
  practice = false,
  onFinish,
}: {
  /** หัวข้อ "บทสนทนา" (focus ได้) — หน้าบทย้าย focus มาที่นี่ตอนเข้าบทสนทนา (8.3) */
  headingRef?: React.Ref<HTMLHeadingElement>;
  turns: readonly DialogueTurnView[];
  textMode: VocabTextMode;
  /** สถานที่สถานะ listen (spec "แผนที่เมือง" · 13.2.3f): คำแปลไทยแสดงตลอด + ไมค์โหมด repeat ("พูดตาม") ไม่ตรวจ ไม่นับคะแนน */
  practice?: boolean;
  onFinish: (results: DialogueLearnerResult[]) => void;
}) {
  const t = useTranslations("dialogue");
  const [count, setCount] = useState(1);
  const [results, setResults] = useState<DialogueLearnerResult[]>([]);
  const logRef = useRef<HTMLOListElement>(null);
  const speakRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  // ไปเทิร์นถัดไปจากกล่องไมค์ (ปุ่ม "ไปต่อ" หายไป) → ย้าย focus ให้ไม่หลุด
  const moveFocusRef = useRef(false);
  const current = turns[count - 1];
  const last = count >= turns.length;
  const learnerTurn = current?.kind === "learner";
  const autoSrc = current?.kind === "character" ? mediaUrl(current.audio) : null;

  // เทิร์นใหม่: เลื่อนเข้ามาในจอ (เทิร์นผู้เรียน = กล่องไมค์) + เล่นเสียงตัวละคร + ย้าย focus เมื่อต้อง
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = learnerTurn ? speakRef.current : logRef.current?.lastElementChild;
    target?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    if (autoSrc) void getAudioPlayer().play(autoSrc, { id: PROMPT_AUDIO_ID });
    if (learnerTurn && count > 1) hintRef.current?.focus();
    else if (moveFocusRef.current) nextRef.current?.focus();
    moveFocusRef.current = false;
  }, [count, autoSrc, learnerTurn]);

  useEffect(() => () => stopAllAudio(), []);

  if (!current) return null;

  function advance(nextResults: DialogueLearnerResult[]) {
    stopAllAudio();
    if (last) onFinish(nextResults);
    else setCount((value) => value + 1);
  }

  return (
    <section aria-labelledby="dialogue-title" className="flex flex-col gap-4">
      <h2
        ref={headingRef}
        tabIndex={-1}
        id="dialogue-title"
        className="flex items-center gap-2 rounded-md font-heading text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <MessagesSquareIcon className="size-6 text-primary" aria-hidden />
        {t("title")}
      </h2>

      {/* scroll-mb ที่ปุ่มทุกตัว: กด Tab แล้วเบราว์เซอร์เลื่อนตามปุ่ม — เว้นที่ให้แถบ "ต่อไป" ที่ลอยติดล่างจอ ไม่บังปุ่มที่โฟกัส
          (แชททดสอบ 8.1: WCAG 2.4.11 — scroll-mb ที่ li ช่วยแค่ตอนเลื่อนเทิร์นใหม่) */}
      <ol ref={logRef} role="log" aria-label={t("title")} className="flex flex-col gap-6 [&_a]:scroll-mb-40 [&_button]:scroll-mb-40">
        {turns.slice(0, count).map((turn, index) => (
          <DialogueBubble
            key={turn.id}
            turn={turn}
            textMode={textMode}
            alwaysShowThai={practice}
            active={index === count - 1}
            // พูดตาม (practice) ไม่ตรวจ → ไม่มีป้ายผล
            result={practice ? undefined : results.find((result) => result.turnId === turn.id)}
          />
        ))}
      </ol>

      {learnerTurn && (
        <div ref={speakRef} className="surface flex scroll-mb-28 flex-col items-center gap-3 p-4 [&_button]:scroll-mb-28">
          <p ref={hintRef} tabIndex={-1} className="rounded-md text-center text-base font-semibold outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {/* ไม่มีเสียงตัวอย่าง (ยังไม่สร้างเสียง) → ไม่ชี้ไปที่ปุ่มฟังที่กดไม่ได้ */}
            {t(practice ? "learnerHintPractice" : current.audio ? "learnerHint" : "learnerHintNoAudio")}
          </p>
          <SpeechCheck
            key={current.id}
            mode={practice ? "repeat" : "check"}
            expected={current.text}
            accepted={current.acceptedAnswers}
            audioPath={current.audio}
            revealAnswer={textMode === "always"}
            suggestNatural
            onDone={({ outcome, score }) => {
              const nextResults = [...results, { turnId: current.id, outcome: outcome === "practiced" ? "passed" : outcome, score }];
              setResults(nextResults);
              moveFocusRef.current = true;
              advance(nextResults);
            }}
          />
        </div>
      )}

      <div className="sticky bottom-0 z-10 -mx-1 flex items-center gap-3 bg-background/95 px-1 py-3 backdrop-blur">
        <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{t("progress", { current: count, total: turns.length })}</span>
        {/* practice: พูดตามไม่บังคับ (ไมค์ใช้ไม่ได้ก็ไปต่อได้) → ปุ่ม "ต่อไป" ทุกเทิร์น */}
        {(!learnerTurn || practice) && (
          <Button ref={nextRef} size="lg" className="flex-1" onClick={() => advance(results)}>
            {last ? <CheckIcon aria-hidden /> : <ArrowRightIcon aria-hidden />}
            {last ? t("finish") : t("next")}
          </Button>
        )}
      </div>
    </section>
  );
}
