"use client";

import { CheckIcon, HourglassIcon, TimerIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { IconTile } from "@/components/ui/icon-tile";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * กรอบที่ทุกเกมใช้ร่วมกัน (docs/spec.md "หลักการใช้งาน" ข้อ 2–4, 6–7):
 * ชื่อเกม + คำสั่ง (ไอคอน + ข้อความไทย — Stage 1 ห้ามตัวหนังสืออังกฤษ แต่ข้อความไทยของ UI ได้) · progress "ข้อ x จาก y" (+ "เกม x จาก 3")
 * · นับถอยหลังต่อข้อ (เกมจับเวลา — หยุดนับตอนสลับแท็บ/พับจอ · หมดเวลาเรียก onTimeout ครั้งเดียว)
 * · แถบผล ถูก/ผิด/หมดเวลา = สี + ไอคอน + ข้อความ (role=status ให้ screen reader อ่าน) · children = กระดานของเกม · footer = ปุ่มของเกม
 * 6.8.8 แนวหน้าตาใหม่: แถวบน = กากบาทออก (exitHref) + แถบข้อแบบช่อง (เขียว = ถึงแล้ว · > 12 ข้อ = แถบยาวเส้นเดียว) ·
 * การ์ดคำสั่ง (ไอคอนในกรอบฟ้าอ่อน + ข้อความ + นับถอยหลัง) · แถบผลพื้นทึบ (เขียว/แดง/เหลือง) ตัวอักษรตัดกัน ≥ 4.5:1 + เด้งขึ้นเบาๆ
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
  exitHref,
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
  /** ปุ่มกากบาทมุมซ้ายบน (โหมดเต็มจอ) — ไม่ใส่ = ไม่แสดง (เช่น ตัวอย่างใน /dev) */
  exitHref?: string;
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

  const segmented = round.total > 0 && round.total <= MAX_SEGMENTS;
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        {exitHref && (
          <Link
            href={exitHref}
            aria-label={t("exit")}
            title={t("exit")}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border bg-card text-muted-foreground outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:size-5"
          >
            <XIcon aria-hidden />
          </Link>
        )}
        <div
          role="progressbar"
          aria-label={t("progressLabel")}
          aria-valuemin={0}
          aria-valuemax={round.total}
          aria-valuenow={round.current}
          aria-valuetext={t("roundOf", round)}
          className={cn("min-w-0 flex-1", segmented ? "flex gap-1" : "h-2.5 overflow-hidden rounded-full bg-input")}
        >
          {segmented ? (
            Array.from({ length: round.total }, (_, i) => (
              <span
                key={i}
                className={cn("h-2.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none", i < round.current ? "bg-success" : "bg-input")}
              />
            ))
          ) : (
            <div
              className="h-full rounded-full bg-success transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${(round.current / Math.max(round.total, 1)) * 100}%` }}
            />
          )}
        </div>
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

      <div className="surface flex flex-col gap-3 p-4">
        <p className="flex items-center gap-3 text-base font-semibold">
          <IconTile tone="size-12 rounded-2xl bg-primary-soft text-primary [&_svg]:size-6">{instructionIcon}</IconTile>
          {instruction}
        </p>
        {timer && <Countdown key={timer.resetKey} {...timer} />}
      </div>

      {children}

      <FeedbackBar feedback={feedback} />
      {footer}
    </section>
  );
}

/** แถบข้อแบบช่องเมื่อข้อไม่เกินนี้ (มากกว่านี้ช่องจะแคบเกินไป → แถบยาวเส้นเดียว) */
const MAX_SEGMENTS = 12;

// พื้นทึบ + ตัวอักษรคู่สีของ token (≥ 4.5:1 ทั้งสว่าง/มืด: ขาวบน #137a43 5.4 · ขาวบน #c8262c 5.6 · #5c3d00 บน #ffc531 7+) · ไอคอนในวงจาง
const FEEDBACK_STYLE = {
  correct: { Icon: CheckIcon, className: "bg-success text-success-foreground shadow-[0_12px_28px_rgb(19_122_67/0.3)]" },
  wrong: { Icon: XIcon, className: "bg-destructive text-destructive-foreground shadow-[0_12px_28px_rgb(200_38_44/0.25)]" },
  timeout: { Icon: HourglassIcon, className: "bg-warning text-warning-foreground shadow-[0_12px_28px_rgb(255_197_49/0.3)]" },
} as const;

function FeedbackBar({ feedback }: { feedback: GameFeedback }) {
  const t = useTranslations("game.feedback");
  const style = feedback ? FEEDBACK_STYLE[feedback] : null;
  // กล่อง role=status อยู่ในหน้าตลอด (ว่างได้) — screen reader จะอ่านเมื่อข้อความเปลี่ยน · key = ผล → เล่นแอนิเมชันใหม่ทุกครั้งที่ผลเปลี่ยน
  return (
    <div role="status" aria-live="polite" className="min-h-16">
      {style && feedback && (
        <p
          key={feedback}
          className={cn(
            "flex items-center gap-3 rounded-[1.375rem] px-4 py-3 text-lg font-bold motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200",
            style.className,
          )}
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/25 dark:bg-black/15">
            <style.Icon className="size-5" strokeWidth={3} aria-hidden />
          </span>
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
