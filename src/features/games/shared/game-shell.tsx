"use client";

import { CheckIcon, HourglassIcon, TimerIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { IconTile } from "@/components/ui/icon-tile";
import { isVolumeBoxOpen, VolumeButton } from "@/features/audio/volume-button";
import { useStudyBusy } from "@/features/study-timer/study-timer-badge";
import { isBreakReminderOpen } from "@/features/study-timer/study-timer-store";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * กรอบที่ทุกเกมใช้ร่วมกัน (docs/spec.md "หลักการใช้งาน" ข้อ 2–4, 6–7):
 * ชื่อเกม + คำสั่ง (ไอคอน + ข้อความไทย — Stage 1 ห้ามตัวหนังสืออังกฤษ แต่ข้อความไทยของ UI ได้) · progress "ข้อ x จาก y" (+ "เกม x จาก 3")
 * · นับถอยหลังต่อข้อ (เกมจับเวลา — หยุดนับตอนสลับแท็บ/พับจอ · หมดเวลาเรียก onTimeout ครั้งเดียว)
 * · แถบผล ถูก/ผิด/หมดเวลา = สี + ไอคอน + ข้อความ (role=status ให้ screen reader อ่าน) · children = กระดานของเกม · footer = ปุ่มของเกม
 * 6.8.8 แนวหน้าตาใหม่: แถวบน = กากบาทออก (exitHref) + แถบข้อแบบช่อง (เขียว = ถึงแล้ว · ยังไม่ถึง = muted-foreground/50 ≈ 2:1 · > 12 ข้อ = เส้นเดียว) ·
 * การ์ดคำสั่ง (ไอคอนในกรอบฟ้าอ่อน + ข้อความ + นับถอยหลัง) · แถบผลพื้นทึบ (เขียว/แดง/เหลือง) ตัวอักษรตัดกัน ≥ 4.5:1 + เด้งขึ้นเบาๆ
 */

export type GameFeedback = "correct" | "wrong" | "timeout" | null;

/** หลักการใช้งาน ข้อ 3 (ผู้ใช้กำหนด 2026-12-06): ตอบถูก → "ถูกต้อง" + เส้นนับถอยหลังสั้นๆ แล้วไปข้อถัดไปเอง · หมดเวลา → รอนานขึ้นให้เห็นเฉลย */
export const AUTO_ADVANCE_MS = { correct: 1500, timeout: 2500 } as const;

/** แถบผลแสดง "กำลังไปข้อถัดไป…" + เส้นหดลงตามเวลา (เกมเป็นคนนับเวลาและเปลี่ยนข้อเอง) · last = ข้อสุดท้าย (ไปหน้าผล) */
export type GameAdvance = { ms: number; last: boolean };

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
  feedbackText,
  stickyFeedback = true,
  advance,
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
  /** ข้อความแทนข้อความมาตรฐานของผล (เช่น เฉลยคำในเกมเรียงตัวอักษร) — สี/ไอคอนยังตาม feedback */
  feedbackText?: string;
  /** false = แถบผลอยู่ใต้กระดานตามปกติ ไม่ลอยติดล่างจอ (เกมพิมพ์: คีย์บอร์ดมือถือบังแถบลอย — แชททดสอบ 7.3.5) */
  stickyFeedback?: boolean;
  /** ไม่ใส่/null = ไม่ได้กำลังไปข้อถัดไปเอง */
  advance?: GameAdvance | null;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const t = useTranslations("game");
  // ข้อที่ยังไม่ตอบ / ตอบผิดแต่ยังลองใหม่ได้ (เวลายังเดิน) / กำลังไปข้อถัดไปเอง = ทำข้อค้างอยู่ → แจ้งเตือนพักรอ
  // (แสดงได้ตอนรอกด "ต่อไป" / หน้าผล) — 10.5.2 · แชททดสอบ: "ยังไม่ใช่ — ลองเลือกใหม่" มี feedback แต่ข้อยังเปิด
  useStudyBusy(feedback === null || Boolean(advance) || Boolean(timer?.running));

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
          className={cn("min-w-0 flex-1", segmented ? "flex gap-1" : "h-2.5 overflow-hidden rounded-full bg-muted-foreground/50")}
        >
          {segmented ? (
            Array.from({ length: round.total }, (_, i) => (
              <span
                key={i}
                className={cn("h-2.5 flex-1 rounded-full transition-colors duration-300 motion-reduce:transition-none", i < round.current ? "bg-success" : "bg-muted-foreground/50")}
              />
            ))
          ) : (
            <div
              className="h-full rounded-full bg-success transition-[width] duration-300 motion-reduce:transition-none"
              style={{ width: `${(round.current / Math.max(round.total, 1)) * 100}%` }}
            />
          )}
        </div>
        <VolumeButton />
      </div>

      <h1
        ref={headingRef}
        tabIndex={-1}
        className="flex flex-wrap items-baseline justify-between gap-x-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span className="font-heading text-xl font-bold">{title}</span>
        <span className="text-base font-normal text-muted-foreground">
          {game && game.total > 1 && `${t("gameOf", game)} · `}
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

      {/* กระดาน + แถบผล + ปุ่ม กว้างเท่ากันและอยู่กลาง (ดู BOARD_WIDTH) */}
      <div className={cn("mx-auto flex w-full flex-col gap-4", BOARD_WIDTH)}>
        {children}
        {/* ข้อสุดท้ายของเกมที่ยังไม่ใช่เกมสุดท้ายของบท → "กำลังไปเกมถัดไป…" (ไม่ใช่ "ไปดูผล" — แชททดสอบ 7.2.4.1) */}
        <FeedbackBar feedback={feedback} text={feedbackText} sticky={stickyFeedback} advance={advance ?? null} nextGame={game !== undefined && game.current < game.total} />
        {footer}
      </div>
    </section>
  );
}

/** แถบข้อแบบช่องเมื่อข้อไม่เกินนี้ (มากกว่านี้ช่องจะแคบเกินไป → แถบยาวเส้นเดียว) */
const MAX_SEGMENTS = 12;

/**
 * ความกว้างกระดานบนจอ md ขึ้นไป: ไม่เกิน 28rem และหดตามความสูงจอ ให้กระดานรูป 2×2 (4:3) + แถบผลอยู่ในจอโดยไม่ต้องเลื่อน
 * (ส่วนบนของเกม + แถบผลตอนตอบถูก ≈ 29rem — เป็น rem จึงคิดรวมขนาดตัวอักษรที่ตั้งไว้แล้ว · กระดานสูง ≈ 0.75 × กว้าง → กว้าง ≈ 1.33 × ที่เหลือ) · ต่ำสุด 12rem
 * แชททดสอบ 7.2.1: จอ 768 + ตัวใหญ่ max-w-md (rem) ขยายเป็น 560px แถบผลหลุดจอ · มือถือเต็มกว้างเหมือนเดิม
 * จอเตี้ยมาก + ตัวใหญ่ที่ต่ำสุด 12rem ยังเกิน → แถบผล sticky ติดขอบล่างจอแทน
 */
const BOARD_WIDTH = "md:max-w-[min(28rem,max(12rem,calc((100dvh_-_29rem)*1.33)))]";

// พื้นทึบ + ตัวอักษรคู่สีของ token (≥ 4.5:1 ทั้งสว่าง/มืด: ขาวบน #137a43 5.4 · ขาวบน #c8262c 5.6 · #5c3d00 บน #ffc531 7+) · ไอคอนในวงจาง
const FEEDBACK_STYLE = {
  correct: { Icon: CheckIcon, className: "bg-success text-success-foreground shadow-[0_12px_28px_rgb(19_122_67/0.3)]" },
  wrong: { Icon: XIcon, className: "bg-destructive text-destructive-foreground shadow-[0_12px_28px_rgb(200_38_44/0.25)]" },
  timeout: { Icon: HourglassIcon, className: "bg-warning text-warning-foreground shadow-[0_12px_28px_rgb(255_197_49/0.3)]" },
} as const;

function FeedbackBar({
  feedback,
  text,
  sticky,
  advance,
  nextGame,
}: {
  feedback: GameFeedback;
  text?: string;
  sticky: boolean;
  advance: GameAdvance | null;
  nextGame: boolean;
}) {
  const t = useTranslations("game.feedback");
  const tGame = useTranslations("game");
  const style = feedback ? FEEDBACK_STYLE[feedback] : null;
  // กล่อง role=status อยู่ในหน้าตลอด (ว่างได้) — screen reader จะอ่านเมื่อข้อความเปลี่ยน · key = ผล → เล่นแอนิเมชันใหม่ทุกครั้งที่ผลเปลี่ยน
  return (
    // sticky: เนื้อหาสูงเกินจอ (จอเตี้ย/ตัวใหญ่/มือถือ) แถบผลติดขอบล่างจอให้เห็นเสมอ · เลื่อนลงสุดแล้วกลับที่ปกติใต้กระดาน (แชททดสอบ 7.2.1)
    // จอแคบ (< sm) แถบกะทัดรัด (ตัว 16px, padding น้อย) ให้บังรูปแถวล่างน้อยลงตอนลอย (ข้อเสนอแชททดสอบ 7.2.1 รอบ 4)
    <div role="status" aria-live="polite" className={cn("pointer-events-none min-h-16", sticky && "sticky bottom-3 z-10")}>
      {style && feedback && (
        <p
          key={feedback}
          className={cn(
            "flex items-center gap-2.5 rounded-[1.375rem] px-3 py-2.5 text-base font-bold sm:gap-3 sm:px-4 sm:py-3 sm:text-lg motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200",
            style.className,
          )}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/25 sm:size-9 dark:bg-black/15">
            <style.Icon className="size-5" strokeWidth={3} aria-hidden />
          </span>
          <span className="flex min-w-0 flex-1 flex-col gap-1.5">
            {text ?? t(feedback)}
            {advance && (
              <>
                <span className="text-sm font-medium">{tGame(!advance.last ? "advancing" : nextGame ? "advancingNextGame" : "advancingLast")}</span>
                <AdvanceLine key={`${feedback}-${advance.ms}`} ms={advance.ms} />
              </>
            )}
          </span>
        </p>
      )}
    </div>
  );
}

/** เส้นหดจากเต็มเป็นศูนย์ภายใน ms (ตกแต่ง — ข้อความ "กำลังไปข้อถัดไป…" บอกแล้ว) · reduced motion = ไม่แสดงเส้น */
function AdvanceLine({ ms }: { ms: number }) {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setStarted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);
  return (
    <span aria-hidden className="h-1 w-full overflow-hidden rounded-full bg-current/25 motion-reduce:hidden">
      <span
        className="block h-full rounded-full bg-current ease-linear"
        style={{ width: started ? "0%" : "100%", transitionProperty: "width", transitionDuration: `${ms}ms` }}
      />
    </span>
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
      // ป๊อปอัปแจ้งเตือนพัก/กล่องปรับเสียงเปิดอยู่ = หยุดเวลาของข้อ (กันเสียข้อ)
      if (document.visibilityState === "visible" && !isBreakReminderOpen() && !isVolumeBoxOpen()) setLeft((value) => Math.max(0, value - 1));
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
