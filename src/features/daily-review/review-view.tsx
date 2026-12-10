"use client";

import { PlayIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { signInWithGoogle } from "@/features/auth/auth.actions";
import { LessonGames } from "@/features/games/lesson-games";
import { isPlayableGame } from "@/features/games/registry";
import { GameResult } from "@/features/games/shared/game-result";
import { type GameAnswer, summarizeAnswers } from "@/features/games/shared/game-scoring";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { localDateKey } from "@/features/progress/save-game-results";
import { type VocabCardData, vocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { ReviewCandidate } from "./answers.schema";
import { planReviewSession, type ReviewPlanEntry, type ReviewWord } from "./review-session";

/**
 * หน้าทบทวนประจำวัน (spec "ทบทวนประจำวัน" · 10.2): GET /api/answers (รายการผิดบ่อย ≤ 20 · ไม่มี = ไม่ได้เจอนานที่สุด) → แผนเกมสลับชนิดตาม stage
 * → หน้าเริ่ม → เล่นเกมต่อกัน (LessonGames) → ผล + บันทึก (POST mode review → ReviewItem + XP วันละครั้ง)
 * ยังไม่ login = ชวนเข้าสู่ระบบ (ทบทวนเก็บในบัญชีเท่านั้น) · ไม่มีอะไรทบทวน = ไปเรียนบทต่อ
 * cacheComponents (Activity) เก็บ state → cleanup ล้างกลับเป็นโหลดใหม่ (แบบมินิเกม 7.6.1)
 */

type Phase =
  | { kind: "loading" }
  | { kind: "guest" }
  | { kind: "empty" }
  | { kind: "intro"; plan: ReviewPlanEntry[]; pool: VocabCardData[] }
  | { kind: "playing"; plan: ReviewPlanEntry[]; pool: VocabCardData[] }
  | { kind: "result"; plan: ReviewPlanEntry[]; pool: VocabCardData[]; answers: GameAnswer[]; xp: number | "pending" | null; saved: boolean };

async function loadCandidates(): Promise<ReviewCandidate[] | null> {
  try {
    const response = await fetch("/api/answers", { cache: "no-store" });
    if (!response.ok) return null;
    const body = (await response.json()) as { items?: ReviewCandidate[] };
    return body.items ?? [];
  } catch {
    return null;
  }
}

export function ReviewView({
  words,
  pool,
  lessons,
}: {
  words: readonly ReviewWord[];
  pool: readonly VocabCardData[];
  /** บททั้งหมด (key + คำ) — ตัวหลอกของเกมรูปใช้เฉพาะคำของบทที่จบแล้ว + คำที่ทบทวน (แชททดสอบ 10.2: เห็นคำของบทที่ยังไม่เรียน) */
  lessons: readonly { key: string; vocab: readonly string[] }[];
}) {
  const t = useTranslations("review");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const [run, setRun] = useState(0);
  const roundRef = useRef(0);

  useEffect(() => {
    let active = true;
    const byId = new Map(words.map((word) => [word.id, word]));
    void Promise.all([loadCandidates(), loadCompletedLessons()]).then(([items, completed]) => {
      if (!active) return;
      if (items === null) return setPhase({ kind: "guest" });
      const plan = planReviewSession(items, byId);
      const allowed = new Set([
        ...lessons.filter((lesson) => completed.has(lesson.key)).flatMap((lesson) => lesson.vocab),
        ...plan.flatMap((entry) => entry.words.map((word) => word.id)),
      ]);
      const reviewPool = pool.filter((card) => allowed.has(card.id));
      setPhase(plan.length > 0 ? { kind: "intro", plan, pool: reviewPool } : { kind: "empty" });
    });
    return () => {
      active = false;
      roundRef.current += 1;
      setPhase({ kind: "loading" });
    };
  }, [words, pool, lessons, run]);

  useEffect(() => {
    if (phase.kind !== "playing" && phase.kind !== "loading") headingRef.current?.focus();
  }, [phase.kind]);

  if (phase.kind === "loading") {
    return (
      <div role="status" aria-busy="true" className="min-h-48 rounded-3xl bg-primary-soft">
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  if (phase.kind === "guest") {
    // ยังไม่ login: ปุ่มเข้าสู่ระบบตรงนี้เลย (เดิมพาไปหน้าตั้งค่า) — server action เดียวกับปุ่มใน sidebar
    return (
      <form action={signInWithGoogle} className="surface flex flex-col items-start gap-3 p-6">
        <h2 ref={headingRef} tabIndex={-1} className="rounded-md font-heading text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {t("guest.title")}
        </h2>
        <p className="text-base text-muted-foreground">{t("guest.body")}</p>
        <Button type="submit" size="lg">
          {t("guest.cta")}
        </Button>
      </form>
    );
  }

  if (phase.kind === "empty") {
    return (
      <section className="surface flex flex-col items-start gap-3 p-6">
        <h2 ref={headingRef} tabIndex={-1} className="rounded-md font-heading text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
          {t(`${phase.kind}.title`)}
        </h2>
        <p className="text-base text-muted-foreground">{t(`${phase.kind}.body`)}</p>
        <Link href="/stage" className={cn(buttonVariants({ size: "lg" }))}>
          {t(`${phase.kind}.cta`)}
        </Link>
      </section>
    );
  }

  const stageOf = new Map(words.map((word) => [word.id, word.stage]));
  const textMode = vocabTextMode(Math.max(1, ...phase.plan.flatMap((entry) => entry.words.map((word) => stageOf.get(word.id) ?? 1))));
  const total = phase.plan.reduce((sum, entry) => sum + entry.words.length, 0);

  if (phase.kind === "playing") {
    const plan = phase.plan;
    return (
      <LessonGames
        plan={plan.flatMap((entry) => (isPlayableGame(entry.gameId) ? [{ gameId: entry.gameId, words: entry.words }] : []))}
        pool={phase.pool}
        textMode={textMode}
        exitHref="/"
        onFinish={(results) => {
          const token = roundRef.current;
          const answers = results.flatMap((result) => result.answers);
          const records = results.flatMap((result, index) =>
            result.answers.map((answer) => ({ itemType: plan[index]?.itemType ?? "WORD", itemId: answer.itemId, correct: answer.outcome === "correct" })),
          );
          const reviewPool = phase.pool;
          setPhase({ kind: "result", plan, pool: reviewPool, answers, xp: "pending", saved: false });
          void fetch("/api/answers", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mode: "review", localDate: localDateKey(), answers: records }),
          })
            .then(async (response) => (response.ok ? ((await response.json()) as { xpAwarded?: number }) : null))
            .catch(() => null)
            .then((body) => {
              if (token !== roundRef.current) return;
              setPhase({ kind: "result", plan, pool: reviewPool, answers, xp: body ? (body.xpAwarded ?? 0) : null, saved: body !== null });
            });
        }}
      />
    );
  }

  if (phase.kind === "result") {
    const summary = summarizeAnswers(phase.answers);
    const byId = new Map(pool.map((card) => [card.id, card]));
    return (
      <GameResult
        headingRef={headingRef}
        summary={summary}
        wrongCards={summary.wrongItemIds.flatMap((id) => byId.get(id) ?? [])}
        textMode={textMode}
        nextLessonHref={null}
        saveStatus={phase.xp === "pending" ? "saving" : phase.saved ? "account" : null}
        xpAwarded={phase.xp}
        onPlayAgain={() => {
          stopAllAudio();
          setRun((value) => value + 1);
        }}
      />
    );
  }

  return (
    <section className="surface flex flex-col items-start gap-3 p-6">
      <h2 ref={headingRef} tabIndex={-1} className="rounded-md font-heading text-xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {t("intro.title", { count: total })}
      </h2>
      <p className="text-base text-muted-foreground">{t("intro.body", { games: phase.plan.length })}</p>
      <Button size="lg" onClick={() => setPhase({ kind: "playing", plan: phase.plan, pool: phase.pool })}>
        <PlayIcon aria-hidden />
        {t("intro.start")}
      </Button>
    </section>
  );
}
