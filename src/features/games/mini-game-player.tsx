"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { stopAllAudio } from "@/features/audio/audio-player";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { saveMiniGameResult } from "@/features/progress/save-game-results";
import { type VocabCardData, vocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { LessonGames } from "./lesson-games";
import {
  ALL_COMPLETED,
  completedLessonsOf,
  highestStageOf,
  lessonsForFrom,
  MINI_GAME_MIN_WORDS,
  type MiniGameLesson,
  pickRoundWords,
  SPEED_TAP_ID,
  unlockedMiniGames,
  wordsForGame,
} from "./mini-games";
import { isPlayableGame, type PlayableGameId } from "./registry";
import { GameResult } from "./shared/game-result";
import { SpeedTapPlayer } from "./speed-tap/speed-tap-player";
import { type GameAnswer, summarizeAnswers } from "./shared/game-scoring";

/**
 * เล่นมินิเกมเต็มจอ /games/play?game=<id>&from=<all | stage/lessonSlug> (7.6.1)
 * ตรวจฝั่ง browser: เกมต้องปลดล็อกแล้ว + from ต้องเป็นบทที่จบแล้ว (หรือ all) + คำพอ (≥ 4) — ไม่ผ่าน = ข้อความ + กลับหน้ามินิเกม
 * สุ่ม 10 คำต่อรอบ · ตัวหลอก = คำที่เล่นได้จากทุกบทที่จบแล้ว · ตัวหนังสือตาม stage สูงสุดที่เรียนจบ
 * จบรอบ → บันทึกในบัญชี (7.6.2 · XP วันละครั้งต่อเกม) · ยังไม่ login = ไม่บันทึก แสดง XP ตามกติกา (เหมือนเกมในบท)
 */

type Ready = { gameId: PlayableGameId; words: VocabCardData[]; pool: VocabCardData[]; stage: number };

/** เล่นมินิเกม: ?game=speed-tap = ค. ท้าทายความเร็ว (7.6.3) · อื่นๆ = ก. ทบทวนคำที่เรียนแล้ว */
export function MiniGamePlayer(props: { lessons: readonly MiniGameLesson[]; cards: readonly VocabCardData[]; passiveIds: readonly string[] }) {
  const params = useSearchParams();
  return params.get("game") === SPEED_TAP_ID ? <SpeedTapPlayer lessons={props.lessons} cards={props.cards} /> : <ReviewGamePlayer {...props} />;
}

function ReviewGamePlayer({
  lessons,
  cards,
  passiveIds,
}: {
  lessons: readonly MiniGameLesson[];
  cards: readonly VocabCardData[];
  passiveIds: readonly string[];
}) {
  const t = useTranslations("miniGames.player");
  const params = useSearchParams();
  const gameParam = params.get("game") ?? "";
  const from = params.get("from") ?? ALL_COMPLETED;
  const headingRef = useRef<HTMLHeadingElement>(null);
  // undefined = กำลังโหลด · null = เล่นชุดนี้ไม่ได้
  const [ready, setReady] = useState<Ready | null | undefined>(undefined);
  const [round, setRound] = useState<VocabCardData[]>([]);
  const [run, setRun] = useState(0);
  const [answers, setAnswers] = useState<GameAnswer[] | null>(null);
  // XP ที่บัญชีได้จริง · "pending" = กำลังบันทึก · null = ไม่ได้บันทึก (ยังไม่ login / ส่งไม่สำเร็จ)
  const [xp, setXp] = useState<number | "pending" | null>(null);
  const [saved, setSaved] = useState(false);
  // รอบปัจจุบัน — ผลบันทึกที่กลับมาช้าของรอบก่อน (กดเล่นอีกครั้ง/ออกจากหน้า) ไม่ทับรอบใหม่
  const roundRef = useRef(0);

  useEffect(() => {
    let active = true;
    void loadCompletedLessons().then((completed) => {
      if (!active) return;
      const done = completedLessonsOf(lessons, completed);
      const byId = new Map(cards.map((card) => [card.id, card]));
      const passive = new Set(passiveIds);
      if (!isPlayableGame(gameParam) || !unlockedMiniGames(done).includes(gameParam)) return setReady(null);
      const words = wordsForGame(gameParam, lessonsForFrom(done, from), byId, passive);
      if (words.length < MINI_GAME_MIN_WORDS) return setReady(null);
      setReady({ gameId: gameParam, words, pool: wordsForGame(gameParam, done, byId, passive), stage: highestStageOf(done) });
      setRound(pickRoundWords(words));
    });
    return () => {
      active = false;
      // cacheComponents (Activity) เก็บ state ไว้ตอนออกจากหน้า → กลับมาเล่นใหม่ต้องเริ่มรอบใหม่ ไม่ใช่หน้าผลรอบก่อน
      roundRef.current += 1;
      setReady(undefined);
      setAnswers(null);
      setXp(null);
      setSaved(false);
      setRun((value) => value + 1);
    };
  }, [lessons, cards, passiveIds, gameParam, from]);

  useEffect(() => {
    if (answers) headingRef.current?.focus();
  }, [answers]);

  function finish(gameId: PlayableGameId, roundAnswers: GameAnswer[]) {
    const token = roundRef.current;
    setAnswers(roundAnswers);
    setXp("pending");
    void saveMiniGameResult(gameId, from, roundAnswers).then(({ account, xpAwarded }) => {
      if (token !== roundRef.current) return;
      setXp(account ? xpAwarded : null);
      setSaved(account);
    });
  }

  if (ready === undefined) {
    return (
      <div role="status" aria-busy="true" className="surface min-h-64">
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  if (ready === null) {
    return (
      <section className="surface flex flex-col items-start gap-3 p-6">
        <h1 className="font-heading text-2xl font-bold">{t("unavailableTitle")}</h1>
        <p className="text-base text-muted-foreground">{t("unavailableBody")}</p>
        <Link href="/games" className={cn(buttonVariants({ size: "lg" }))}>
          {t("back")}
        </Link>
      </section>
    );
  }

  const textMode = vocabTextMode(Math.max(1, ready.stage));

  if (answers) {
    const summary = summarizeAnswers(answers);
    const byId = new Map(ready.pool.map((card) => [card.id, card]));
    return (
      <GameResult
        headingRef={headingRef}
        summary={summary}
        wrongCards={summary.wrongItemIds.flatMap((id) => byId.get(id) ?? [])}
        textMode={textMode}
        nextLessonHref={null}
        saveStatus={xp === "pending" ? "saving" : saved ? "account" : null}
        xpAwarded={xp}
        xpUsedToday={saved && xp === 0 && summary.xp > 0}
        onPlayAgain={() => {
          stopAllAudio();
          roundRef.current += 1;
          setRound(pickRoundWords(ready.words));
          setAnswers(null);
          setXp(null);
          setSaved(false);
          setRun((value) => value + 1);
        }}
        mini
      />
    );
  }

  return (
    <LessonGames
      key={run}
      plan={[{ gameId: ready.gameId, words: round }]}
      pool={ready.pool}
      textMode={textMode}
      exitHref="/games"
      onFinish={(results) => finish(ready.gameId, results.flatMap((result) => result.answers))}
    />
  );
}
