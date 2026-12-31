"use client";

import { CheckIcon, LockIcon, RotateCcwIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

import { lessonKey, loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { isStageUnlocked, type UnlockContext } from "./lesson-lock";
import { HORIZON, type StageScene } from "./stage-scene-parts";
import { SceneScenery, STAGE_SCENES } from "./stage-scenery";

/**
 * แผนที่เกาะของ Stage (6.8.5 — spec UI/UX "เมนู Stage 2 ชั้น" ชั้นที่ 2): ทะเล + บทละเกาะ + เส้นทางคดซ้ายขวา
 * ตำแหน่งแนวนอนเป็น % ของความกว้าง (พอดีทุกจอ 320px–คอม) · แนวตั้งเป็น px ทีละบท
 * บทจบแล้ว = วงเขียวเครื่องหมายถูก (กดเรียนซ้ำได้) · บทถัดไป = วงฟ้าใหญ่ลอยขึ้นลง + กล่อง "เริ่มเรียน" · ล็อก = วงเทากุญแจ · บททบทวน = เพชรม่วง
 * Stage ที่มีฉากของตัวเอง (6.9 stage-scenery) มีขอบฟ้าด้านบน + สัตว์ประจำฉาก · ที่ยังไม่มีใช้ทะเลแบบเดิม
 * ปลดล็อกทีละบทตามลำดับ (บทถัดไป = บทแรกที่ยังไม่จบ) · ภาพเคลื่อนไหวปิดเมื่อ prefers-reduced-motion · ฉากทะเลเป็นภาพตกแต่ง (aria-hidden)
 */

export type MapLesson = { number: number; slug: string; title: string; kind: "lesson" | "review" };

/** ตำแหน่งแนวนอน (%) วนทุก 8 บท — คดซ้ายขวาแบบตัว S */
const X_PATTERN = [50, 32, 24, 32, 50, 68, 76, 68];
/**
 * แนวตั้งเป็น rem (ขยายตามขนาดตัวอักษรที่ผู้ใช้เลือก พร้อมวงบท/ป้าย — แชททดสอบ 6.8.5: px คงที่ทำให้ทับกันตอนตัวใหญ่)
 * บทถัดไปมีกล่อง "เริ่มเรียน" สูงกว่าป้ายปกติ → เว้นที่เพิ่มใต้บทนั้น (CURRENT_EXTRA)
 */
const TOP = 4.5;
const STEP = 7;
const CURRENT_EXTRA = 3.5;
/**
 * จอแคบ (6.9.1): บทถัดไปที่วงอยู่กลางจอ เหลือที่ข้างวงไม่พอ → กล่องอยู่ใต้วงแทน (BELOW_TOP) และเว้นที่มากขึ้น
 * แคบมาก (จอ 320 + ตัวใหญ่): ป้ายข้างวงกลางจอสูงหลายบรรทัด → ระยะต่อบทกว้างขึ้น
 */
const NARROW = 24;
const TIGHT = 17;
const TIGHT_STEP = 8.5;
const BELOW_TOP = 3.5;
const BELOW_EXTRA = 8.75;
const BOTTOM = 4.5;
/** ระยะจากศูนย์กลางวงบทถึงป้าย (rem) — มากกว่าครึ่งความกว้างวงใหญ่สุด (เพชรทบทวน ~2.3rem) */
const LABEL_GAP = 2.75;

const xOf = (index: number) => X_PATTERN[index % X_PATTERN.length];
const rem = (value: number) => `${value}rem`;

export function StageMap({
  stage,
  stageSlug,
  lessons,
  plannedCount,
  unlock,
}: {
  stage: number;
  stageSlug: string;
  lessons: MapLesson[];
  plannedCount: number;
  /** ล็อก stage (13.3.2b): stage ยังล็อก = ทุกบทที่ยังไม่จบล็อก ไม่มี "บทถัดไป" */
  unlock?: UnlockContext;
}) {
  const t = useTranslations("stageMap");
  const scene = STAGE_SCENES[stageSlug];
  const ground = scene?.ground ?? "bg-[#cfebfb] dark:bg-[#12304a]";
  const [completed, setCompleted] = useState<Set<string> | null>(null);
  // ความกว้างแผนที่เป็น rem (รวมผลของขนาดตัวอักษรที่ผู้ใช้เลือก) — วัดทันทีตอนวางลงหน้า จึงไม่กระพริบ
  const [mapWidth, setMapWidth] = useState(44);
  const measureMap = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    const measure = () => setMapWidth(node.clientWidth / parseFloat(getComputedStyle(document.documentElement).fontSize));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let active = true;
    void loadCompletedLessons().then((done) => {
      if (active) setCompleted(done);
    });
    return () => {
      active = false;
    };
  }, []);

  if (completed === null) {
    return (
      <div role="status" aria-busy="true" className={cn("min-h-[40rem] rounded-3xl", ground)}>
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  const isDone = (lesson: MapLesson) => completed.has(lessonKey(stage, lesson.slug));
  const stageOpen = !unlock || isStageUnlocked(unlock, completed);
  const firstNotDone = lessons.findIndex((lesson) => !isDone(lesson));
  const currentIndex = stageOpen ? firstNotDone : -1;
  const doneCount = lessons.filter(isDone).length;
  const step = mapWidth < TIGHT ? TIGHT_STEP : STEP;
  const boxBelow = currentIndex >= 0 && mapWidth < NARROW && xOf(currentIndex) === 50;
  const currentExtra = boxBelow ? BELOW_EXTRA : CURRENT_EXTRA;
  const y = (index: number) => TOP + (scene ? HORIZON : 0) + index * step + (currentIndex >= 0 && index > currentIndex ? currentExtra : 0);
  const height = y(lessons.length - 1) + BOTTOM + (currentIndex === lessons.length - 1 ? currentExtra + 2.5 : 0) + (plannedCount > lessons.length ? 2.5 : 0);
  const point = (index: number) => ({ x: xOf(index), y: y(index) });
  const segment = (a: number, b: number) => {
    const p = point(a);
    const q = point(b);
    const bend = (q.y - p.y) / 2;
    return `C${p.x} ${p.y + bend} ${q.x} ${q.y - bend} ${q.x} ${q.y}`;
  };
  const pathFrom = (from: number, to: number) =>
    to <= from ? "" : `M${point(from).x} ${point(from).y} ${Array.from({ length: to - from }, (_, i) => segment(from + i, from + i + 1)).join(" ")}`;
  const lastDone = firstNotDone === -1 ? lessons.length - 1 : firstNotDone;

  return (
    <div className="flex flex-col gap-4">
      <div className="surface flex flex-col gap-2 p-4">
        <div className="flex items-center gap-3">
          <div
            role="progressbar"
            aria-label={t("progressLabel")}
            aria-valuemin={0}
            aria-valuemax={plannedCount}
            aria-valuenow={doneCount}
            className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted"
          >
            <div className="h-full rounded-full bg-success" style={{ width: `${Math.min(100, (doneCount / plannedCount) * 100)}%` }} />
          </div>
          <span className="shrink-0 text-sm text-muted-foreground">{t("progress", { done: doneCount, total: plannedCount })}</span>
        </div>
        {!stageOpen && unlock?.previous && (
          <p role="status" className="text-base font-semibold">
            {t("stageLocked", { number: unlock.previous.stage })}
          </p>
        )}
      </div>

      <div ref={measureMap} className={cn("relative overflow-hidden rounded-3xl", ground)} style={{ height: rem(height) }}>
        {scene ? <SceneScenery scene={scene} count={lessons.length} currentIndex={currentIndex} x={xOf} y={y} /> : <Scenery count={lessons.length} y={y} />}
        <svg aria-hidden className="absolute inset-0 size-full" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
          {/* ฉากของตัวเอง: ขอบเข้มรอบจุด + ขอบขาวรอบเส้นเขียว ให้เห็นทางชัดบนพื้นทุกสี */}
          {scene && (
            <>
              <path
                d={pathFrom(lastDone, lessons.length - 1)}
                fill="none"
                className={scene.dotEdge}
                strokeWidth={9}
                strokeLinecap="round"
                strokeDasharray="1 13"
                vectorEffect="non-scaling-stroke"
              />
              <path d={pathFrom(0, lastDone)} fill="none" className="stroke-white dark:stroke-transparent" strokeWidth={10} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </>
          )}
          <path
            d={pathFrom(lastDone, lessons.length - 1)}
            fill="none"
            className="stroke-white dark:stroke-[#8fb7d6]"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray="1 13"
            vectorEffect="non-scaling-stroke"
          />
          <path d={pathFrom(0, lastDone)} fill="none" className="stroke-[#1fa45b]" strokeWidth={6} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>

        <ol aria-label={t("listLabel")} className="contents">
          {lessons.map((lesson, index) => {
            const status = isDone(lesson) ? "done" : index === currentIndex ? "current" : "locked";
            return (
              <li key={lesson.slug} className="contents">
                <Island pad={scene?.pad ?? SEA_PAD} x={xOf(index)} y={y(index)} big={status === "current"} muted={status === "locked"} />
                <LessonNode
                  lesson={lesson}
                  status={status}
                  linked={stageOpen}
                  boxBelow={boxBelow}
                  x={xOf(index)}
                  y={y(index)}
                  href={`/stage/${stageSlug}/lesson/${lesson.slug}`}
                />
              </li>
            );
          })}
        </ol>

        {plannedCount > lessons.length && (
          <p
            className="absolute rounded-full bg-foreground px-3.5 py-1.5 text-sm font-semibold text-background"
            style={{ left: `calc(${xOf(lessons.length - 1)}% + ${rem(LABEL_GAP)})`, top: rem(height - 3) }}
          >
            {t("moreLessons", { count: plannedCount - lessons.length })}
          </p>
        )}
      </div>
    </div>
  );
}

/** แท่นวงบทของทะเลแบบเดิม (Stage ที่ยังไม่มีฉากของตัวเอง) */
const SEA_PAD: StageScene["pad"] = {
  shadow: "bg-[#b6dff5] dark:bg-[#0d2539]",
  rim: "bg-[#f4e1ae] dark:bg-[#6b5a35]",
  top: "bg-[#9bdba8] dark:bg-[#2f6b45]",
  topLocked: "bg-[#c9e6cf] dark:bg-[#2b4a37]",
};

function Island({ pad, x, y, big, muted }: { pad: StageScene["pad"]; x: number; y: number; big: boolean; muted: boolean }) {
  // จุดศูนย์กลางเกาะ = ตำแหน่งบท (เลื่อนลงนิดให้วงบทอยู่บนหญ้า) · 3 ชั้น: เงาน้ำ / ทราย / หญ้า
  const layer = (width: number, height: number, dy: number) => ({ width: rem(width), height: rem(height), left: rem(-width / 2), top: rem(-height / 2 + dy) });
  return (
    <span aria-hidden className="pointer-events-none absolute" style={{ left: `${x}%`, top: rem(y + 0.75), scale: big ? "1.2" : undefined }}>
      <span className={cn("absolute rounded-[50%]", pad.shadow)} style={layer(7.25, 3, 0.375)} />
      <span className={cn("absolute rounded-[50%]", pad.rim)} style={layer(6.25, 2.75, 0)} />
      <span className={cn("absolute rounded-[50%]", muted ? pad.topLocked : pad.top)} style={layer(5.125, 2, -0.3)} />
    </span>
  );
}

/** ชื่อบททบทวนขึ้นต้นด้วย "ทบทวน:" / "Review:" อยู่แล้ว — ป้ายมีคำว่าทบทวนในหัวแล้ว จึงตัดออกจากชื่อที่แสดง (ข้อเสนอแชททดสอบ 6.8.5) */
function shortTitle(lesson: MapLesson): string {
  return lesson.kind === "review" ? lesson.title.replace(/^(ทบทวน|review)\s*[:：]\s*/i, "") : lesson.title;
}

/** linked = stage เปิดอยู่ · stage ที่ล็อก (13.3.2b) บทที่เคยจบไม่เป็นลิงก์ เพราะหน้าบทจะขึ้นว่าล็อก (ข้อเสนอแชททดสอบ 13.3.2b) */
function LessonNode({
  lesson,
  status,
  linked,
  boxBelow,
  x,
  y,
  href,
}: {
  lesson: MapLesson;
  status: "done" | "current" | "locked";
  linked: boolean;
  /** กล่องบทถัดไปอยู่ใต้วง (จอแคบ) แทนข้างวง */
  boxBelow: boolean;
  x: number;
  y: number;
  href: string;
}) {
  const t = useTranslations("stageMap");
  const right = x <= 50;
  const isReview = lesson.kind === "review";
  // ป้ายชื่อบท/กล่องบทถัดไป อยู่ฝั่งที่มีที่มากกว่า · กว้างไม่เกินที่เหลือ (จอ 320 ไม่ล้น)
  const gap = `${LABEL_GAP}rem`;
  const labelStyle = right
    ? { left: `calc(${x}% + ${gap})`, maxWidth: `min(15rem, calc(${100 - x}% - ${gap} - 0.5rem))` }
    : { right: `calc(${100 - x}% + ${gap})`, maxWidth: `min(15rem, calc(${x}% - ${gap} - 0.5rem))` };
  const tag = isReview ? t("reviewTag", { number: lesson.number }) : t("lessonTag", { number: lesson.number });
  // ชื่อที่ screen reader อ่าน: "บทที่ 5 ทบทวน: …" (ไม่ซ้ำคำว่าทบทวน)
  const spoken = t("lessonTag", { number: lesson.number });
  // วงบททุกแบบมีขอบชัด ≥ 3:1 กับเกาะ/ทะเล (แชททดสอบ 6.8.5) · focus ring สีเข้ม/สว่างตามโหมด เห็นชัดบนทะเล
  const doneClass =
    "absolute flex size-14 -translate-x-1/2 items-center justify-center rounded-full border-[3px] border-white bg-[#137a43] text-white shadow-[0_4px_0_#0c5230]";
  const focus = "outline-none focus-visible:ring-4 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-transparent";

  return (
    <>
      {status === "done" && linked && (
        <Link
          href={href}
          aria-label={t("doneLabel", { tag: spoken, title: lesson.title })}
          className={cn(doneClass, focus)}
          style={{ left: `${x}%`, top: rem(y - 1.75) }}
        >
          <CheckIcon className="size-6" strokeWidth={3} aria-hidden />
        </Link>
      )}
      {status === "done" && !linked && (
        <span role="img" aria-label={t("doneLockedLabel", { tag: spoken, title: lesson.title })} className={doneClass} style={{ left: `${x}%`, top: rem(y - 1.75) }}>
          <CheckIcon className="size-6" strokeWidth={3} aria-hidden />
        </span>
      )}
      {status === "current" && (
        <Link
          href={href}
          aria-label={t("currentLabel", { tag: spoken, title: lesson.title })}
          className={cn(
            "absolute flex size-[4.25rem] -translate-x-1/2 animate-map-bob items-center justify-center rounded-full bg-[linear-gradient(135deg,#1d64d8,#2563eb)] text-2xl font-extrabold text-white shadow-[0_4px_0_#1449a3,0_0_0_7px_rgb(255_255_255/0.85)] motion-reduce:animate-none",
            focus,
          )}
          style={{ left: `${x}%`, top: rem(y - 2.25) }}
        >
          {lesson.number}
        </Link>
      )}
      {status === "locked" && (
        <span
          role="img"
          aria-label={t("lockedLabel", { tag: spoken, title: lesson.title })}
          className={cn(
            "absolute flex size-[3.25rem] -translate-x-1/2 items-center justify-center border-[3px]",
            isReview
              ? "rounded-lg border-review bg-review-soft text-review shadow-[0_4px_0_#cdb8f7] dark:bg-[#2a2350] dark:shadow-[0_4px_0_#1a1535]"
              : "rounded-full border-[#5b6b86] bg-[#f2f5fa] text-[#5b6b86] shadow-[0_4px_0_#c5d0e2] dark:border-[#a3aec6] dark:bg-[#1c2640] dark:text-[#a3aec6] dark:shadow-[0_4px_0_#0d1426]",
          )}
          style={{ left: `${x}%`, top: rem(y - 1.625), rotate: isReview ? "45deg" : undefined }}
        >
          <span className="flex" style={{ rotate: isReview ? "-45deg" : undefined }}>
            {isReview ? <RotateCcwIcon className="size-5" aria-hidden /> : <LockIcon className="size-5" aria-hidden />}
          </span>
        </span>
      )}

      {status === "current" ? (
        <div
          aria-hidden
          className="absolute flex flex-col gap-1.5 rounded-2xl bg-card p-3 text-card-foreground shadow-float"
          style={
            boxBelow
              ? { left: "50%", translate: "-50% 0", top: rem(y + BELOW_TOP), width: "min(15rem, calc(100% - 1rem))" }
              : { ...labelStyle, top: rem(y - 2.5), width: "15rem" }
          }
        >
          <span className="text-sm font-semibold text-secondary-foreground">{t("nextTag", { tag })}</span>
          <span className="line-clamp-2 text-base font-bold">{shortTitle(lesson)}</span>
          <Link
            href={href}
            tabIndex={-1}
            className="mt-1 flex min-h-11 items-center justify-center rounded-lg bg-primary text-base font-semibold text-primary-foreground shadow-[0_3px_0_var(--primary-edge)] hover:bg-primary/90"
          >
            {t("start")}
          </Link>
        </div>
      ) : (
        <span
          aria-hidden
          className="absolute flex flex-col rounded-xl bg-card/95 px-2.5 py-1 shadow-card"
          style={{ ...labelStyle, top: rem(y - 1.9), textAlign: right ? "left" : "right" }}
        >
          <span className={cn("text-sm font-semibold", isReview ? "text-review" : "text-muted-foreground")}>{tag}</span>
          <span className={cn("line-clamp-2 text-[0.9375rem] font-semibold", status === "locked" ? "text-muted-foreground" : "text-foreground")}>
            {shortTitle(lesson)}
          </span>
        </span>
      )}
    </>
  );
}

/** ฉากทะเลเดิม: คลื่น ต้นมะพร้าว เมฆ เรือ — ตำแหน่งตายตัวตามลำดับบท (ไม่สุ่ม: SSR/ทุกครั้งเหมือนกัน) */
function Scenery({ count, y: yAt }: { count: number; y: (index: number) => number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      {Array.from({ length: count }, (_, index) => {
        const x = xOf(index);
        const y = yAt(index);
        const away = x <= 50 ? 84 : 12;
        return (
          <span key={index}>
            <svg className="absolute animate-map-drift motion-reduce:animate-none" style={{ left: `${away}%`, top: rem(y + 2.25) }} width="38" height="8" viewBox="0 0 38 8">
              <path d="M1 6 q6 -5 12 0 t12 0 t12 0" className="stroke-[#9ed3f0] dark:stroke-[#2b5a80]" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </svg>
            {index % 4 === 0 && (
              <svg className="absolute" style={{ left: `calc(${x}% + ${x <= 50 ? "-3rem" : "2rem"})`, top: rem(y - 1.9) }} width="34" height="44" viewBox="-16 -44 40 46">
                <path d="M0 0 C2 -10 1 -20 4 -28" stroke="#9a6b3f" strokeWidth="3" fill="none" strokeLinecap="round" />
                <path d="M4 -28 C-6 -32 -12 -26 -14 -22 C-6 -26 0 -26 4 -28Z M4 -28 C14 -33 20 -27 22 -22 C14 -27 8 -27 4 -28Z M4 -28 C2 -38 8 -42 12 -42 C8 -38 6 -33 4 -28Z" fill="#3fa968" />
              </svg>
            )}
            {index % 5 === 2 && (
              <svg className="absolute animate-map-drift opacity-95 motion-reduce:animate-none dark:opacity-30" style={{ left: `${away - 4}%`, top: rem(y - 2.5) }} width="60" height="30" viewBox="-24 -18 60 30">
                <ellipse cx="0" cy="0" rx="22" ry="11" fill="#ffffff" />
                <ellipse cx="14" cy="-6" rx="14" ry="11" fill="#ffffff" />
                <ellipse cx="-12" cy="-3" rx="11" ry="8" fill="#ffffff" />
              </svg>
            )}
            {index % 7 === 4 && (
              <svg className="absolute animate-map-drift motion-reduce:animate-none" style={{ left: `${away}%`, top: rem(y - 0.4) }} width="32" height="36" viewBox="-16 -28 32 36">
                <path d="M-14 0 h28 l-5 7 h-18 Z" fill="#c9844e" />
                <path d="M0 -1 V-26 L14 -6 Z" fill="#ffffff" />
                <path d="M-1 -1 V-20 L-11 -5 Z" fill="#ffd36e" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}
