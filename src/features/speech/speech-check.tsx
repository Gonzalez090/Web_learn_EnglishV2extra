"use client";

import { ArrowRightIcon, CircleCheckIcon, CircleXIcon, SkipForwardIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useReducer, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";

import { matchSpeech, normalizeSpeech } from "./fuzzy-match";
import { MicButton } from "./mic-button";
import { isSpeechRecognitionSupported } from "./speech-recognizer";
import {
  canSkip,
  MAX_SPEECH_ATTEMPTS,
  SPEECH_CHECK_INITIAL,
  speechCheckReducer,
  type SpeechOutcome,
} from "./speech-check-state";

/**
 * ข้อพูด 1 ข้อ: ปุ่มไมค์ + ตรวจคำตอบ + feedback + กติกาข้าม/3 ครั้ง (ดู speech-check-state.ts)
 * check: ผิด → แสดงสิ่งที่ได้ยินเทียบคำที่ถูก + ปุ่มฟังเสียงที่ถูก (spec "การพูด") · repeat: พูดตาม ไม่ตรวจ ไม่นับคะแนน
 * ไม่ไปข้อถัดไปเอง — ผู้ใช้กด "ไปต่อ" (หลักการใช้งาน ข้อ 3) → onDone
 * ข้อที่ไม่ผ่านต้องเข้าทบทวนพรุ่งนี้: ผู้เรียก (บทเรียน 6.5 / AnswerLog เฟส 10) บันทึกจาก onDone
 */
export function SpeechCheck({
  expected,
  accepted = [],
  required,
  audioPath,
  audioSlowPath,
  mode = "check",
  revealAnswer = true,
  suggestNatural = false,
  priorAttempts = 0,
  onAttempt,
  onSkip,
  onDone,
}: {
  /** คำ/ประโยคที่ต้องพูด */
  expected: string;
  /** คำตอบอื่นที่ยอมรับ */
  accepted?: string[];
  /** คำที่ต้องพูดครบทุกคำในคำตอบ (Two-Word Talk: คำของการ์ดในวลี — come in please ต้องมี in) */
  required?: string;
  /** ไฟล์เสียงที่ถูก (path ใน media/) — ปุ่ม "ฟังเสียงที่ถูก" */
  audioPath?: string;
  /** ไฟล์เสียงช้า (คำ/ประโยค) · ไม่มี = เล่นไฟล์ปกติที่ 0.85 */
  audioSlowPath?: string;
  mode?: "check" | "repeat";
  /** false = ไม่เฉลยคำที่ถูกเป็นตัวหนังสือ (การ์ด Stage 1–3 ที่ยังไม่กด "ดูคำ") — เหลือแค่ปุ่มฟังเสียงที่ถูก */
  revealAnswer?: boolean;
  /** บทสนทนา (8.2): ผ่านด้วยคำตอบอื่นใน accepted (ไม่ใช่ expected) → แนะนำ expected ว่าเป็นแบบที่เจ้าของภาษาพูดบ่อยกว่า + ปุ่มฟัง */
  suggestNatural?: boolean;
  /** ทุกครั้งที่พูดแล้วได้ผล (ไม่นับ error ของไมค์) — เกมที่สลับไปพิมพ์ได้ใช้นับครั้งที่ผิดรวมกัน (13.6.0b) */
  onAttempt?: (passed: boolean) => void;
  /** ครั้งที่ผิดมาก่อนด้วยวิธีอื่นในข้อเดียวกัน (อ่านครั้งเดียวตอน mount) — นับรวมในเพดาน 3 ครั้ง */
  priorAttempts?: number;
  /** กดข้ามหลังพูดแล้วอย่างน้อย 1 ครั้ง = ข้อนี้ตัดสินผลแล้ว (ไม่ผ่าน) */
  onSkip?: () => void;
  onDone?: (result: { outcome: SpeechOutcome | "practiced"; attempts: number; score: number | null }) => void;
}) {
  const t = useTranslations("speechCheck");
  const [state, dispatch] = useReducer(speechCheckReducer, { ...SPEECH_CHECK_INITIAL, prior: priorAttempts });
  const [heard, setHeard] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const continueRef = useRef<HTMLButtonElement>(null);
  // จบข้อ (ผ่าน/ครบ 3 ครั้ง/ข้าม) → ย้าย focus ไป "ไปต่อ" (ปุ่มข้ามหายไป focus จะได้ไม่หลุด)
  useEffect(() => {
    if (state.outcome !== null) continueRef.current?.focus();
  }, [state.outcome]);

  // เบราว์เซอร์ไม่รองรับ (Safari/Firefox) รู้ตั้งแต่แรก → แสดง "ข้ามข้อนี้" ทันที ไม่ต้องกดไมค์ก่อน
  useEffect(() => {
    if (!isSpeechRecognitionSupported()) dispatch({ type: "MIC_ERROR", error: "unsupported" });
  }, []);

  // หน้าถูกซ่อน (<Activity>) / unmount → เริ่มใหม่เมื่อกลับมา
  useEffect(
    () => () => {
      dispatch({ type: "RESET" });
      setHeard(null);
      setShowFeedback(false);
    },
    [],
  );

  if (mode === "repeat") {
    return (
      <div className="flex flex-col items-center gap-3">
        <MicButton mode="repeat" onStart={() => setHeard(null)} onResult={(result) => setHeard(result.transcript)} />
        {heard !== null && (
          <Button size="lg" onClick={() => onDone?.({ outcome: "practiced", attempts: 0, score: null })}>
            {t("continue")}
            <ArrowRightIcon aria-hidden />
          </Button>
        )}
      </div>
    );
  }

  const last = state.last;
  const done = state.outcome !== null;
  const answerLabel = revealAnswer ? expected : t("hiddenAnswer");
  // แนะนำคำตอบหลักเฉพาะเมื่อตอบสั้นกว่า (ห้วน เช่น "coffee" แทน "I'd like a coffee, please") —
  // คำตอบที่ยาวเท่า/ยาวกว่า (ตัวเลือก bread/cereal, "it's an egg") เป็นธรรมชาติอยู่แล้ว (แชททดสอบ 13.2.3a)
  const wordCount = (text: string) => normalizeSpeech(text).split(" ").filter(Boolean).length;
  const matchedAnswer = last && last.matchedIndex > 0 ? accepted[last.matchedIndex - 1] : undefined;
  const showNaturalTip = Boolean(last?.passed && suggestNatural && matchedAnswer && wordCount(matchedAnswer) < wordCount(expected));
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <MicButton
        mode="check"
        showResult={false}
        onStart={() => setShowFeedback(false)}
        onResult={(result) => {
          const match = matchSpeech([result.transcript, ...result.alternatives], [expected, ...accepted], { required });
          dispatch({ type: "ATTEMPT", match });
          onAttempt?.(match.passed);
          setShowFeedback(true);
        }}
        onError={(error) => dispatch({ type: "MIC_ERROR", error })}
      />

      <p className="text-sm text-muted-foreground">{t("attempts", { count: Math.min(state.prior + state.attempts, MAX_SPEECH_ATTEMPTS), max: MAX_SPEECH_ATTEMPTS })}</p>

      {showFeedback && last && (
        <div
          role={last.passed ? "status" : "alert"}
          className={
            last.passed
              ? "flex w-full flex-col items-center gap-1 rounded-2xl border-2 border-emerald-700 bg-emerald-50 p-4 text-center text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100"
              : "flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-destructive bg-destructive/5 p-4 text-center"
          }
        >
          <p className="flex items-center gap-2 text-lg font-bold">
            {last.passed ? <CircleCheckIcon className="size-6" aria-hidden /> : <CircleXIcon className="size-6 text-destructive" aria-hidden />}
            {last.passed
              ? t(state.outcome === "failed" ? "correctPractice" : "correct", { score: last.score })
              : t(done ? "notYetFinal" : "notYet", { score: last.score })}
          </p>
          {showNaturalTip && (
            <div className="flex flex-col items-center gap-2 pt-1">
              <p className="text-base">{t("naturalTip")}</p>
              {/* ผ่านแล้ว = ไม่ใช่การเฉลย · ไม่มีเสียงให้ฟัง → ต้องเห็นตัวหนังสือ ไม่งั้นไม่รู้ว่า "แบบนี้" คืออะไร */}
              {(revealAnswer || !audioPath) && (
                <p lang="en" className="text-lg font-semibold">
                  {expected}
                </p>
              )}
              {audioPath && (
                <div className="flex items-center gap-2">
                  <AudioButton path={audioPath} speed="normal" label={answerLabel} />
                  {audioSlowPath ? (
                    <AudioButton path={audioSlowPath} speed="slow" label={answerLabel} />
                  ) : (
                    <AudioButton path={audioPath} speed="slow" rate={0.85} label={answerLabel} />
                  )}
                </div>
              )}
            </div>
          )}
          {!last.passed && (
            <>
              <p className="text-base">
                {t("heard")} <span lang="en" className="font-semibold">{last.heard || "—"}</span>
              </p>
              {revealAnswer && (
                <p className="text-base">
                  {t("expected")} <span lang="en" className="font-semibold">{expected}</span>
                </p>
              )}
              <div className="flex items-center gap-2">
                <span className="text-sm">{t("listenCorrect")}</span>
                <AudioButton path={audioPath} speed="normal" label={answerLabel} />
                {audioSlowPath ? (
                  <AudioButton path={audioSlowPath} speed="slow" label={answerLabel} />
                ) : (
                  <AudioButton path={audioPath} speed="slow" rate={0.85} label={answerLabel} />
                )}
              </div>
            </>
          )}
        </div>
      )}

      {state.outcome === "failed" && (
        <p role="status" className="text-center text-base font-semibold">
          {state.skipped ? t("skippedReview") : t("failedReview", { max: MAX_SPEECH_ATTEMPTS })}
        </p>
      )}
      {state.outcome === "unavailable" && (
        <p role="status" className="text-center text-base font-semibold">
          {t("unavailable")}
        </p>
      )}

      <div className="flex flex-wrap justify-center gap-3">
        {canSkip(state) && (
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              // ไมค์ใช้ไม่ได้และยังไม่ได้พูด → จบข้อทันที (ผู้เรียกเปลี่ยนเป็นโหมดกดเลือก) ไม่ต้องกด "ไปต่อ" ซ้ำ
              if (state.attempts === 0) onDone?.({ outcome: "unavailable", attempts: 0, score: null });
              else onSkip?.();
              dispatch({ type: "SKIP" });
            }}
          >
            <SkipForwardIcon aria-hidden />
            {t("skip")}
          </Button>
        )}
        {done && (
          <Button
            ref={continueRef}
            size="lg"
            // คะแนนตอนตัดสินผล (สูงสุดก่อนจบ) ไม่ใช่ครั้งที่ฝึกต่อหลังจบ
            onClick={() => onDone?.({ outcome: state.outcome as SpeechOutcome, attempts: state.attempts, score: state.bestScore })}
          >
            {t("continue")}
            <ArrowRightIcon aria-hidden />
          </Button>
        )}
      </div>
    </div>
  );
}
