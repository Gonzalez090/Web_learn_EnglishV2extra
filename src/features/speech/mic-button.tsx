"use client";

import { CircleAlertIcon, HourglassIcon, LoaderCircleIcon, MicIcon, MicOffIcon, MicVocalIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { useStudyBusy } from "@/features/study-timer/study-timer-badge";
import { cn } from "@/lib/utils";

import { MicLevelMeter } from "./mic-level-meter";
import type { MicErrorCode, MicState } from "./mic-state";
import { useSpeechRecognition } from "./use-speech-recognition";

/**
 * ปุ่มไมค์พูดตาม (spec "การพูด" + "UI/UX"): สี/ไอคอน/ข้อความเปลี่ยนตามสถานะทุกขั้น
 * รอ (idle) → ขออนุญาต → รอสักครู่ (นาฬิกาทราย) → พูดได้เลย (เขียว) → กำลังฟัง (แถบระดับเสียง + ข้อความที่ได้ยิน)
 * → กำลังตรวจ → ผล ("ได้ยินว่า …") | error (ข้อความไทย + ลองใหม่)
 * ปุ่ม 72px · กดระหว่าง "พูดได้เลย/กำลังฟัง" = หยุดฟังแล้วตรวจ
 * 6.3: แสดงสิ่งที่ได้ยินเท่านั้น — ตรวจถูก/ผิด, โหมด check/repeat, นับครั้ง อยู่ใน 6.4 (onResult)
 */
export function MicButton({
  mode = "check",
  onResult,
  onError,
  onStart,
  showResult = true,
  className,
}: {
  /** check = ตรวจคำตอบ (สี primary, ไอคอนไมค์) · repeat = "พูดตาม" ไม่ตรวจ (สีม่วง, ไอคอนไมค์ร้องเพลง) — spec: แยกสีให้เห็นชัด */
  mode?: "check" | "repeat";
  /** ได้ผลการพูด (ข้อความ + ตัวเลือกอื่นที่ระบบได้ยิน) */
  onResult?: (result: { transcript: string; alternatives: string[] }) => void;
  onError?: (error: MicErrorCode) => void;
  /** เริ่มฟังรอบใหม่ (ซ่อน feedback ของรอบก่อน) */
  onStart?: () => void;
  /** แสดง "ได้ยินว่า …" ใต้ปุ่ม (ข้อพูดแบบตรวจแสดงในกล่อง feedback แทน) */
  showResult?: boolean;
  className?: string;
}) {
  const t = useTranslations("speech");
  const { state, stream, supported, start, stop } = useSpeechRecognition();
  const reported = useRef<MicState | null>(null);

  useEffect(() => {
    if (reported.current === state) return;
    if (state.status === "result") {
      reported.current = state;
      onResult?.({ transcript: state.transcript, alternatives: state.alternatives });
    } else if (state.status === "error") {
      reported.current = state;
      onError?.(state.error);
    }
  }, [state, onResult, onError]);
  const repeat = mode === "repeat";

  const busy = state.status === "requesting-permission" || state.status === "preparing" || state.status === "processing";
  const hearing = state.status === "ready" || state.status === "listening";
  // ไมค์กำลังเตรียม/ฟัง/ประมวลผล → แจ้งเตือนพักรอ (spec: รวมตอนไมค์กำลังฟัง · 10.5.2)
  useStudyBusy(busy || hearing);
  const status = state.status === "idle" && repeat ? t("status.idleRepeat") : statusText(state, t);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <button
        type="button"
        // ไม่ใช้ disabled: ปุ่ม disabled ทำ focus หลุดไป <body> → กดหยุดด้วยคีย์บอร์ดไม่ได้ (แชททดสอบ 6.3)
        aria-disabled={busy}
        aria-label={hearing ? t("stopLabel") : t(repeat ? "repeatLabel" : "startLabel")}
        title={hearing ? t("stopLabel") : t(repeat ? "repeatLabel" : "startLabel")}
        onClick={() => {
          if (busy) return;
          if (hearing) stop();
          else {
            onStart?.();
            void start();
          }
        }}
        className={cn(
          "inline-flex size-18 items-center justify-center rounded-full border-2 transition-colors outline-none",
          "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "aria-disabled:cursor-wait",
          state.status === "ready" && "border-emerald-700 bg-emerald-600 text-white",
          state.status === "listening" &&
            (repeat ? "border-violet-800 bg-violet-700 text-white" : "border-speak-foreground bg-speak-foreground text-white dark:text-background") +
              " motion-safe:animate-pulse",
          busy && "border-muted-foreground/40 bg-muted text-muted-foreground",
          state.status === "error" && "border-destructive bg-background text-destructive",
          (state.status === "idle" || state.status === "result") &&
            (repeat
              ? "border-violet-700 bg-background text-violet-800 hover:bg-violet-50 dark:border-violet-400 dark:text-violet-300 dark:hover:bg-violet-950"
              : "border-speak-foreground bg-background text-speak-foreground hover:bg-speak-soft"),
        )}
      >
        <StateIcon state={state} repeat={repeat} />
      </button>

      <p role="status" aria-live="polite" className={cn("text-center text-base font-semibold", state.status === "error" && "text-destructive")}>
        {status}
      </p>

      {/* แสดงตั้งแต่ "พูดได้เลย" — ไมค์เสีย/เบาเกินจะเห็นก่อนพูด */}
      {hearing && <MicLevelMeter stream={stream} />}

      {(state.status === "listening" || state.status === "processing") && state.transcript && (
        <p className="text-center text-base text-muted-foreground">
          {t("hearing")} <span lang="en">{state.transcript}</span>
        </p>
      )}

      {showResult && state.status === "result" && (
        <p className="text-center text-lg">
          {t("heard")} <span lang="en" className="font-semibold">{state.transcript}</span>
        </p>
      )}

      {!supported && state.status === "idle" && <p className="text-center text-sm text-muted-foreground">{t("errors.unsupported")}</p>}
    </div>
  );
}

function StateIcon({ state, repeat }: { state: MicState; repeat: boolean }) {
  const className = "size-9";
  switch (state.status) {
    case "requesting-permission":
    case "processing":
      return <LoaderCircleIcon className={cn(className, "animate-spin motion-reduce:animate-none")} aria-hidden />;
    case "preparing":
      return <HourglassIcon className={className} aria-hidden />;
    case "error":
      return state.error === "not_allowed" || state.error === "no_mic" ? (
        <MicOffIcon className={className} aria-hidden />
      ) : (
        <CircleAlertIcon className={className} aria-hidden />
      );
    case "result":
      return <RotateCcwIcon className={className} aria-hidden />;
    default:
      // ไอคอนต่างกันด้วย ไม่พึ่งสีอย่างเดียว (หลักการใช้งาน ข้อ 2)
      return repeat ? <MicVocalIcon className={className} aria-hidden /> : <MicIcon className={className} aria-hidden />;
  }
}

function statusText(state: MicState, t: ReturnType<typeof useTranslations<"speech">>): string {
  switch (state.status) {
    case "idle":
      return t("status.idle");
    case "requesting-permission":
      return t("status.requesting");
    case "preparing":
      return t("status.preparing");
    case "ready":
      return t("status.ready");
    case "listening":
      return t("status.listening");
    case "processing":
      return t("status.processing");
    case "result":
      return t("status.result");
    case "error":
      return t(`errors.${state.error}`);
  }
}
