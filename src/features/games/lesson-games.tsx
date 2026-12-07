"use client";

import { useState } from "react";

import type { VocabCardData } from "@/features/vocab/vocab-card-data";

import { ListenAndPickPicture } from "./listen-and-pick-picture/listen-and-pick-picture";
import { type GameAnswer, splitWordsForGames } from "./shared/game-scoring";
import { SoundMemory } from "./sound-memory/sound-memory";
import { TapThePicture } from "./tap-the-picture/tap-the-picture";

/**
 * เกมของบท (หลักการใช้งาน ข้อ 6): เล่นต่อจากส่วนเรียนในหน้าบทเดิม ทีละเกมตามลำดับใน content (lesson.games)
 * คำของบทแบ่งให้เกมตามลำดับ (splitWordsForGames — ทุกคำ 1 ครั้ง · 10 คำ = 4/3/3) · ช่วงว่าง/เกมที่ยังไม่ทำ (เกมพูด 7.2.5) ถูกข้าม
 * ตัวหลอกของเกมรูป = คำของบทนี้และบทก่อนหน้าใน stage (pool) · ครบทุกเกม → onFinish(คำตอบทุกเกมรวมกัน)
 * mount ฝั่ง browser หลังผู้ใช้กดเล่นเท่านั้น (เกมสุ่มข้อตอน mount) · เล่นใหม่ = ผู้เรียกเปลี่ยน key
 */

type GameProps = {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  game: { current: number; total: number };
  exitHref: string;
  onFinish: (answers: GameAnswer[]) => void;
};

const GAME_COMPONENTS: Record<string, (props: GameProps) => React.ReactNode> = {
  "listen-and-pick-picture": (props) => <ListenAndPickPicture {...props} />,
  "sound-memory": ({ words, game, exitHref, onFinish }) => <SoundMemory words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "tap-the-picture": (props) => <TapThePicture {...props} />,
};

export type LessonGamePlan = { gameId: string; words: VocabCardData[] }[];

/** เกมที่เล่นได้จริงในบทนี้ (มี component แล้ว + ได้คำอย่างน้อย 1 คำ) — ไม่มีเลย = บทนี้จบได้โดยไม่ต้องเล่นเกม */
export function planLessonGames(games: readonly string[], words: readonly VocabCardData[]): LessonGamePlan {
  const playable = games.filter((gameId) => gameId in GAME_COMPONENTS);
  if (playable.length === 0) return [];
  return splitWordsForGames(words, playable.length).flatMap((chunk, i) => (chunk.length > 0 ? [{ gameId: playable[i], words: chunk }] : []));
}

export function LessonGames({
  plan,
  pool,
  exitHref,
  onFinish,
}: {
  plan: LessonGamePlan;
  pool: readonly VocabCardData[];
  exitHref: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const item = plan[current];
  if (!item) return null;
  const renderGame = GAME_COMPONENTS[item.gameId];

  return (
    // key = เกมที่เท่าไร → เกมถัดไป mount ใหม่ (สุ่มข้อใหม่ · focus หัวข้อ)
    <div key={current}>
      {renderGame({
        words: item.words,
        pool,
        game: { current: current + 1, total: plan.length },
        exitHref,
        onFinish: (result) => {
          const all = [...answers, ...result];
          if (current === plan.length - 1) {
            onFinish(all);
            return;
          }
          setAnswers(all);
          setCurrent((value) => value + 1);
        },
      })}
    </div>
  );
}
