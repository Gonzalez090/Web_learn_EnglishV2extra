"use client";

import { BookOpenIcon, EarIcon, LockIcon, MicIcon, PencilLineIcon, PlayIcon, ShoppingBasketIcon, TimerIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import type { Skill } from "@/features/curriculum/content.schema";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { ALL_COMPLETED, completedLessonsOf, type MiniGameLesson, SPEED_TAP_ID, unlockedMiniGames } from "./mini-games";
import { findGame, PLAYABLE_GAME_IDS, type PlayableGameId } from "./registry";

/**
 * หน้ามินิเกม /games (spec "มินิเกม" · 7.6.1) — ก. ทบทวนคำที่เรียนแล้ว: เลือก "ใช้คำจาก" (ทุกบทที่จบ / ทีละบท) แล้วกดเกม
 * → /games/play?game=&from= (เต็มจอ) · เกมที่ยังล็อก = ไอคอนกุญแจ + "ปลดล็อกที่ Stage x" (ไม่ใช่ลิงก์)
 * ข. ฝึกใช้จริง = "เร็วๆ นี้" (ต้องมีเนื้อหาเมือง) · ค. ท้าทายความเร็ว = Speed Tap (7.6.3 · ปลดล็อกเมื่อจบบทแรก — คำไม่พอ หน้าเล่นบอกเอง)
 * สถานะจบบทอ่านฝั่ง browser (หน้า static)
 */

const SKILL_ICON: Record<Skill, typeof EarIcon> = { LISTEN: EarIcon, SPEAK: MicIcon, READ: BookOpenIcon, WRITE: PencilLineIcon };

export function MiniGamesHub({ lessons }: { lessons: readonly MiniGameLesson[] }) {
  const t = useTranslations("miniGames");
  const tNames = useTranslations("game.names");
  const tLayout = useTranslations("layout");
  const fromId = useId();
  const [completed, setCompleted] = useState<ReadonlySet<string> | null>(null);
  const [from, setFrom] = useState(ALL_COMPLETED);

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
      <div role="status" aria-busy="true" className="surface min-h-64">
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  const done = completedLessonsOf(lessons, completed);
  const unlocked = unlockedMiniGames(done);
  const locked = PLAYABLE_GAME_IDS.filter((id) => !unlocked.includes(id));
  const stages = [...new Set(done.map((lesson) => lesson.stage))];

  return (
    <div className="flex flex-col gap-6">
      <section aria-labelledby="mini-review-title" className="flex flex-col gap-3">
        <h2 id="mini-review-title" className="font-heading text-xl font-bold">
          {t("review.title")}
        </h2>

        {done.length === 0 ? (
          <div className="surface flex flex-col items-start gap-3 p-5">
            <p className="font-heading text-lg font-bold">{t("empty.title")}</p>
            <p className="text-base text-muted-foreground">{t("empty.body")}</p>
            <Link href="/stage" className={cn(buttonVariants({ size: "lg" }))}>
              {t("empty.cta")}
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={fromId} className="text-base font-semibold">
                {t("review.fromLabel")}
              </label>
              <select
                id={fromId}
                value={from}
                onChange={(event) => setFrom(event.target.value)}
                className="min-h-12 w-full max-w-md rounded-xl border bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <option value={ALL_COMPLETED}>{t("review.fromAll", { count: done.length })}</option>
                {stages.map((stage) => (
                  <optgroup key={stage} label={t("review.stageGroup", { stage })}>
                    {done
                      .filter((lesson) => lesson.stage === stage)
                      .map((lesson) => (
                        <option key={lesson.key} value={lesson.key}>
                          {t("review.lessonOption", { number: lesson.number, title: lesson.title })}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </select>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {unlocked.map((id) => (
                <li key={id}>
                  <Link
                    href={{ pathname: "/games/play", query: { game: id, from } }}
                    className="surface flex min-h-20 items-center gap-3 p-4 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <GameIcon id={id} />
                    <span className="min-w-0 flex-1 font-semibold [overflow-wrap:anywhere]">{tNames(id)}</span>
                    <span className={cn(buttonVariants({ size: "sm" }), "pointer-events-none shrink-0")} aria-hidden>
                      <PlayIcon />
                      {t("review.play")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}

        {locked.length > 0 && (
          <div className="flex flex-col gap-2">
            <h3 className="text-base font-semibold text-muted-foreground">{t("review.lockedTitle", { count: locked.length })}</h3>
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {locked.map((id) => (
                <li key={id} className="flex min-h-14 items-center gap-3 rounded-2xl border border-dashed px-4 py-2 text-muted-foreground">
                  <LockIcon className="size-5 shrink-0" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-foreground [overflow-wrap:anywhere]">{tNames(id)}</span>
                    <span className="block text-sm">{lockedHint(id, t)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section aria-labelledby="mini-more-title" className="flex flex-col gap-3">
        <h2 id="mini-more-title" className="sr-only">
          {t("moreTitle")}
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          <ComingSoonCard icon={<ShoppingBasketIcon />} title={t("practice.title")} body={t("practice.body")} badge={tLayout("comingSoon")} />
          {done.length > 0 ? (
            <li>
              <Link
                href={{ pathname: "/games/play", query: { game: SPEED_TAP_ID } }}
                className="surface flex items-start gap-3 p-4 transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-warning-soft text-warning-text [&_svg]:size-6">
                  <TimerIcon />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="font-heading text-lg font-bold">{t("speed.title")}</span>
                  <span className="text-base text-muted-foreground">{t("speed.body")}</span>
                </span>
                <span className={cn(buttonVariants({ size: "sm" }), "pointer-events-none shrink-0 self-center")} aria-hidden>
                  <PlayIcon />
                  {t("review.play")}
                </span>
              </Link>
            </li>
          ) : (
            <li className="flex items-start gap-3 rounded-2xl border border-dashed p-4 text-muted-foreground">
              <LockIcon className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-heading text-lg font-bold text-foreground">{t("speed.title")}</span>
                <span className="text-base">{t("speed.lockedHint")}</span>
              </span>
            </li>
          )}
        </ul>
      </section>
    </div>
  );
}

function lockedHint(id: PlayableGameId, t: ReturnType<typeof useTranslations<"miniGames">>): string {
  const game = findGame(id);
  if (!game) return "";
  return game.lastLessonsOfStage !== undefined
    ? t("review.lockedLate", { stage: game.minStage, count: game.lastLessonsOfStage })
    : t("review.lockedAt", { stage: game.minStage });
}

/** ไอคอนตามทักษะแรกของเกม (ตกแต่ง — ชื่อเกมอยู่ข้างๆ) */
function GameIcon({ id }: { id: PlayableGameId }) {
  const skill = findGame(id)?.skills[0] ?? "LISTEN";
  const Icon = SKILL_ICON[skill];
  return (
    <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary [&_svg]:size-6">
      <Icon />
    </span>
  );
}

function ComingSoonCard({ icon, title, body, badge }: { icon: React.ReactNode; title: string; body: string; badge: string }) {
  return (
    <li className="surface flex items-start gap-3 p-4">
      <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-muted text-muted-foreground [&_svg]:size-6">
        {icon}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-heading text-lg font-bold">{title}</span>
          <span className="rounded-full bg-muted px-2 py-0.5 text-sm text-muted-foreground">{badge}</span>
        </span>
        <span className="text-base text-muted-foreground">{body}</span>
      </span>
    </li>
  );
}
