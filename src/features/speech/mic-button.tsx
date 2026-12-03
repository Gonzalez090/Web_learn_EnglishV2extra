"use client";

import { CircleAlertIcon, HourglassIcon, LoaderCircleIcon, MicIcon, MicOffIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { MicLevelMeter } from "./mic-level-meter";
import type { MicState } from "./mic-state";
import { useSpeechRecognition } from "./use-speech-recognition";

/**
 * ปุ่มไมค์พูดตาม (spec "การพูด" + "UI/UX"): สี/ไอคอน/ข้อความเปลี่ยนตามสถานะทุกขั้น
 * รอ (idle) → ขออนุญาต → รอสักครู่ (นาฬิกาทราย) → พูดได้เลย (เขียว) → กำลังฟัง (แถบระดับเสียง + ข้อความที่ได้ยิน)
 * → กำลังตรวจ → ผล ("ได้ยินว่า …") | error (ข้อความไทย + ลองใหม่)
 * ปุ่ม 72px · กดระหว่าง "พูดได้เลย/กำลังฟัง" = หยุดฟังแล้วตรวจ
 * 6.3: แสดงสิ่งที่ได้ยินเท่านั้น — ตรวจถูก/ผิด, โหมด check/repeat, นับครั้ง อยู่ใน 6.4 (onResult)
 */
export function MicButton({
  onResult,
  className,
}: {
  /** ได้ผลการพูด (ข้อความ + ตัวเลือกอื่นที่ระบบได้ยิน) — 6.4 ใช้ตรวจคำตอบ */
  onResult?: (result: { transcript: string; alternatives: string[] }) => void;
  className?: string;
}) {
  const t = useTranslations("speech");
  const { state, stream, supported, start, stop } = useSpeechRecognition();
  const reported = useRef<MicState | null>(null);

  useEffect(() => {
    if (state.status === "result" && reported.current !== state) {
      reported.current = state;
      onResult?.({ transcript: state.transcript, alternatives: state.alternatives });
    }
  }, [state, onResult]);

  const busy = state.status === "requesting-permission" || state.status === "preparing" || state.status === "processing";
  const hearing = state.status === "ready" || state.status === "listening";
  const status = statusText(state, t);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <button
        type="button"
        // ไม่ใช้ disabled: ปุ่ม disabled ทำ focus หลุดไป <body> → กดหยุดด้วยคีย์บอร์ดไม่ได้ (แชททดสอบ 6.3)
        aria-disabled={busy}
        aria-label={hearing ? t("stopLabel") : t("startLabel")}
        title={hearing ? t("stopLabel") : t("startLabel")}
        onClick={() => {
          if (busy) return;
          if (hearing) stop();
          else void start();
        }}
        className={cn(
          "inline-flex size-18 items-center justify-center rounded-full border-2 transition-colors outline-none",
          "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "aria-disabled:cursor-wait",
          state.status === "ready" && "border-emerald-700 bg-emerald-600 text-white",
          state.status === "listening" && "border-primary bg-primary text-primary-foreground motion-safe:animate-pulse",
          busy && "border-muted-foreground/40 bg-muted text-muted-foreground",
          state.status === "error" && "border-destructive bg-background text-destructive",
          (state.status === "idle" || state.status === "result") && "border-primary bg-background text-primary hover:bg-primary/10",
        )}
      >
        <StateIcon state={state} />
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

      {state.status === "result" && (
        <p className="text-center text-lg">
          {t("heard")} <span lang="en" className="font-semibold">{state.transcript}</span>
        </p>
      )}

      {!supported && state.status === "idle" && <p className="text-center text-sm text-muted-foreground">{t("errors.unsupported")}</p>}
    </div>
  );
}

function StateIcon({ state }: { state: MicState }) {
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
      return <MicIcon className={className} aria-hidden />;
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
