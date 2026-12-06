"use client";

import { CircleCheckIcon, CircleXIcon, HourglassIcon, TimerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * กรอบที่ทุกเกมใช้ร่วมกัน (docs/spec.md "หลักการใช้งาน" ข้อ 2–4, 6–7):
 * ชื่อเกม + คำสั่ง (ไอคอน + ข้อความไทย — Stage 1 ห้ามตัวหนังสืออังกฤษ แต่ข้อความไทยของ UI ได้) · progress "ข้อ x จาก y" (+ "เกม x จาก 3")
 * · นับถอยหลังต่อข้อ (เกมจับเวลา — หยุดนับตอนสลับแท็บ/พับจอ · หมดเวลาเรียก onTimeout ครั้งเดียว)
 * · แถบผล ถูก/ผิด/หมดเวลา = สี + ไอคอน + ข้อความ (role=status ให้ screen reader อ่าน) · children = กระดานของเกม · footer = ปุ่มของเกม
 */

export type GameFeedback = "correct" | "wrong" | "timeout" | null;

export type GameTimer = {
  totalSeconds: number;
  /** false = หยุดนับ (เช่น ตอบถูกแล้ว รอผู้ใช้กด "ต่อไป") */
  running: boolean;
  /** เปลี่ยนค่า = เริ่มนับใหม่ (ใช้ id ของข้อ) */
  resetKey: string | number;
  onTimeout: () => void;
};

export function GameShell({
  headingRef,
  title,
  instruction,
  instructionIcon,
  round,
  game,
  timer,
  feedback,
  children,
  footer,
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  title: string;
  instruction: string;
  instructionIcon: React.ReactNode;
  /** ข้อปัจจุบัน (เริ่ม 1) ในเกมนี้ */
  round: { current: number; total: number };
  /** เกมที่เท่าไรของบท (ไม่ใส่ = ไม่แสดง เช่น มินิเกม) */
  game?: { current: number; total: number };
  timer?: GameTimer;
  feedback: GameFeedback;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const t = useTranslations("game");

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <div
          role="progressbar"
          aria-label={t("progressLabel")}
          aria-valuemin={0}
          aria-valuemax={round.total}
          aria-valuenow={round.current}
          aria-valuetext={t("roundOf", round)}
          className="h-3 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${(round.current / Math.max(round.total, 1)) * 100}%` }}
          />
        </div>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span className="font-heading text-xl font-bold">{title}</span>
          <span className="text-base font-normal text-muted-foreground">
            {game && `${t("gameOf", game)} · `}
            {t("roundOf", round)}
          </span>
        </h1>
        <p className="flex items-center gap-2 text-base [&_svg]:size-6 [&_svg]:shrink-0 [&_svg]:text-primary">
          {instructionIcon}
          {instruction}
        </p>
      </div>

      {timer && <Countdown key={timer.resetKey} {...timer} />}

      {children}

      <FeedbackBar feedback={feedback} />
      {footer}
    </section>
  );
}

// ตัวอักษรใช้สีหลักของหน้า (contrast ≥ 4.5:1 ทุกโหมด — สีเขียวบนพื้นเขียวอ่อนได้แค่ 4.36:1) · ไอคอน + ขอบเป็นสีของผล
const FEEDBACK_STYLE = {
  correct: { Icon: CircleCheckIcon, className: "border-success bg-success/10", iconClassName: "text-success" },
  wrong: { Icon: CircleXIcon, className: "border-destructive bg-destructive/10", iconClassName: "text-destructive" },
  timeout: { Icon: HourglassIcon, className: "border-warning bg-warning/10", iconClassName: "text-warning-foreground dark:text-warning" },
} as const;

function FeedbackBar({ feedback }: { feedback: GameFeedback }) {
  const t = useTranslations("game.feedback");
  const style = feedback ? FEEDBACK_STYLE[feedback] : null;
  // กล่อง role=status อยู่ในหน้าตลอด (ว่างได้) — screen reader จะอ่านเมื่อข้อความเปลี่ยน
  return (
    <div role="status" aria-live="polite" className="min-h-14">
      {style && feedback && (
        <p className={cn("flex items-center gap-2 rounded-2xl border-2 px-4 py-3 text-lg font-semibold text-foreground", style.className)}>
          <style.Icon className={cn("size-6 shrink-0", style.iconClassName)} aria-hidden />
          {t(feedback)}
        </p>
      )}
    </div>
  );
}

/** ตัวนับถอยหลัง — remount ทุกครั้งที่ resetKey เปลี่ยน (เริ่มนับใหม่เอง) */
function Countdown({ totalSeconds, running, onTimeout }: GameTimer) {
  const t = useTranslations("game");
  const [left, setLeft] = useState(totalSeconds);
  const timeoutRef = useRef(onTimeout);
  const firedRef = useRef(false);
  useEffect(() => {
    timeoutRef.current = onTimeout;
  });

  // นับทีละวินาทีเฉพาะตอนแท็บอยู่หน้าจอ (เหมือนตัวจับเวลาบทเรียน)
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") setLeft((value) => Math.max(0, value - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (left > 0 || !running || firedRef.current) return;
    firedRef.current = true;
    timeoutRef.current();
  }, [left, running]);

  const ratio = totalSeconds > 0 ? left / totalSeconds : 0;
  const low = left <= Math.min(3, totalSeconds);
  return (
    <div className="flex items-center gap-3">
      <TimerIcon className={cn("size-6 shrink-0", low ? "text-destructive" : "text-muted-foreground")} aria-hidden />
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-1000 ease-linear motion-reduce:transition-none",
            low ? "bg-destructive" : "bg-primary",
          )}
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <span className="w-10 text-right text-base font-semibold tabular-nums" aria-hidden>
        {left}
      </span>
      {/* screen reader: อ่านเฉพาะตอนเหลือน้อย (อ่านทุกวินาทีจะรบกวน) */}
      <span className="sr-only" role="timer" aria-live={low ? "assertive" : "off"}>
        {t("timeLeft", { seconds: left })}
      </span>
    </div>
  );
}
