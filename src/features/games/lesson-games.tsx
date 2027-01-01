"use client";

import { useState } from "react";

import type { LessonListening, LessonOpinion, LessonReading, LessonStory, LessonWriting } from "@/features/curriculum/lesson.schema";
import type { LessonGameResult } from "@/features/progress/save-game-results";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import { AnswerTheQuestion } from "./answer-the-question/answer-the-question";
import { Dictation } from "./dictation/dictation";
import { FillInTheBlank } from "./fill-in-the-blank/fill-in-the-blank";
import { ListenAndPickPicture } from "./listen-and-pick-picture/listen-and-pick-picture";
import { ListenAndPickScene } from "./listen-and-pick-scene/listen-and-pick-scene";
import { ListeningComprehension } from "./listening-comprehension/listening-comprehension";
import { MemoryCards } from "./memory-cards/memory-cards";
import { MiniRolePlay } from "./mini-role-play/mini-role-play";
import { OpinionSpeaking } from "./opinion-speaking/opinion-speaking";
import { PhonicsSound } from "./phonics-sound/phonics-sound";
import { ReadAndPickPicture } from "./read-and-pick-picture/read-and-pick-picture";
import { ReadTheSituation } from "./read-the-situation/read-the-situation";
import { SayIt } from "./say-it/say-it";
import { SayTheSentence } from "./say-the-sentence/say-the-sentence";
import { SentenceOrder } from "./sentence-order/sentence-order";
import type { PlayableGameId } from "./registry";
import { type GameAnswer, LISTENING_GAME_ID, OPINION_GAME_ID, planGameWords, playableGameWords, READ_SITUATION_GAME_ID, STORY_QUIZ_GAME_ID, WRITING_GAME_ID } from "./shared/game-scoring";
import { ShortWriting } from "./short-writing/short-writing";
import { SoundMemory } from "./sound-memory/sound-memory";
import { StoryQuiz } from "./story-quiz/story-quiz";
import { TapThePicture } from "./tap-the-picture/tap-the-picture";
import { TwoWordTalk } from "./two-word-talk/two-word-talk";
import { TypeTheWord } from "./type-the-word/type-the-word";
import { WordBuilder } from "./word-builder/word-builder";

/**
 * เกมของบท (หลักการใช้งาน ข้อ 6): เล่นต่อจากส่วนเรียนในหน้าบทเดิม ทีละเกมตามลำดับใน content (lesson.games)
 * คำของบทแบ่งให้เกมตามลำดับ (splitWordsForGames — ทุกคำ 1 ครั้ง · 10 คำ = 4/3/3) · ช่วงว่าง/เกมที่ยังไม่ทำ (เกมพูด 7.2.5) ถูกข้าม
 * ตัวหลอกของเกมรูป = คำของบทนี้และบทก่อนหน้าใน stage (pool) · ครบทุกเกม → onFinish(ผลแยกต่อเกม — บันทึกทีละเกม 7.2.4.2)
 * mount ฝั่ง browser หลังผู้ใช้กดเล่นเท่านั้น (เกมสุ่มข้อตอน mount) · เล่นใหม่ = ผู้เรียกเปลี่ยน key
 * บทที่มี story (Stage 5+ · 13.5.0b): Story Quiz เป็นเกมสุดท้ายต่อจากเกมคำ (นับใน "เกมที่ n/ทั้งหมด") · ผลบันทึกเป็นเกม story-quiz แยก
 * บทที่มี reading (Stage 6+ · 13.6.0): Read the Situation เล่นท้ายสุดแบบเดียวกัน · listening (Stage 7+ · 13.7.0): Listening Comprehension · opinion (13.7.0b): Opinion Speaking ต่อท้าย · writing (13.7.0c): Short Writing ท้ายสุด
 */

type GameProps = {
  words: readonly VocabCardData[];
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game: { current: number; total: number };
  exitHref: string;
  onFinish: (answers: GameAnswer[]) => void;
};

// ครบทุกเกมใน PLAYABLE_GAME_IDS (type บังคับ) — เพิ่มเกมใหม่ที่ registry แล้วใส่ component ที่นี่
const GAME_COMPONENTS: Record<PlayableGameId, (props: GameProps) => React.ReactNode> = {
  "listen-and-pick-picture": ({ words, pool, game, exitHref, onFinish }) => (
    <ListenAndPickPicture words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "sound-memory": ({ words, game, exitHref, onFinish }) => <SoundMemory words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "tap-the-picture": ({ words, pool, game, exitHref, onFinish }) => <TapThePicture words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "say-it": (props) => <SayIt {...props} />,
  "say-the-sentence": (props) => <SayTheSentence {...props} />,
  "mini-role-play": ({ words, pool, textMode, game, exitHref, onFinish }) => (
    <MiniRolePlay words={words} pool={pool} textMode={textMode} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "phonics-sound": ({ words, pool, game, exitHref, onFinish }) => <PhonicsSound words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "read-and-pick-picture": ({ words, pool, game, exitHref, onFinish }) => (
    <ReadAndPickPicture words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "memory-cards": ({ words, game, exitHref, onFinish }) => <MemoryCards words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "word-builder": ({ words, game, exitHref, onFinish }) => <WordBuilder words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "type-the-word": ({ words, game, exitHref, onFinish }) => <TypeTheWord words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "sentence-order": ({ words, game, exitHref, onFinish }) => <SentenceOrder words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  dictation: ({ words, game, exitHref, onFinish }) => <Dictation words={words} game={game} exitHref={exitHref} onFinish={onFinish} />,
  "answer-the-question": ({ words, textMode, game, exitHref, onFinish }) => (
    <AnswerTheQuestion words={words} textMode={textMode} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "fill-in-the-blank": ({ words, pool, game, exitHref, onFinish }) => (
    <FillInTheBlank words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "listen-and-pick-scene": ({ words, pool, game, exitHref, onFinish }) => (
    <ListenAndPickScene words={words} pool={pool} game={game} exitHref={exitHref} onFinish={onFinish} />
  ),
  "two-word-talk": (props) => <TwoWordTalk {...props} />,
};

export type LessonGamePlan = (
  | { gameId: PlayableGameId; words: VocabCardData[] }
  | { gameId: typeof STORY_QUIZ_GAME_ID; story: LessonStory }
  | { gameId: typeof READ_SITUATION_GAME_ID; reading: LessonReading }
  | { gameId: typeof LISTENING_GAME_ID; listening: LessonListening }
  | { gameId: typeof OPINION_GAME_ID; opinion: LessonOpinion }
  | { gameId: typeof WRITING_GAME_ID; writing: LessonWriting }
)[];

/**
 * เกมที่เล่นได้จริงในบทนี้ (มี component แล้ว + ได้คำอย่างน้อย 1 คำ) + Story Quiz / Read the Situation / Listening Comprehension ท้ายสุดถ้าบทมี story / reading / listening — ไม่มีเลย = บทนี้จบได้โดยไม่ต้องเล่นเกม
 */
export function planLessonGames(
  games: readonly string[],
  words: readonly VocabCardData[],
  lesson: { number: number; isReview: boolean },
  texts: { story?: LessonStory; reading?: LessonReading; listening?: LessonListening; opinion?: LessonOpinion; writing?: LessonWriting } = {},
): LessonGamePlan {
  // เกมรูปที่คำในช่วงของมันไม่มีภาพเลย → ตัดออก (เกมกรองเฉพาะคำที่มีภาพ → ไม่มีข้อ → ค้างหน้าว่างไม่บันทึกผล · แชททดสอบ 13.2.2a)
  // แผนว่าง = บทจบได้โดยไม่ต้องเล่นเกม · ไม่เปลี่ยนการแบ่งคำ (server ใช้ planGameWords ชุดเดียวกันตรวจคำตอบ)
  // เกมรูป: ช่วงคำไม่มีภาพเลย = ข้าม · เกมที่ต้องฟังก่อนตอบ: ช่วงคำไม่มีไฟล์เสียงเลย = ข้าม (ต้องเดา — แชททดสอบ 13.2.4a)
  // ทุกเกม: เหลือเฉพาะคำที่มีภาพ/เสียงที่เกมต้องใช้ (playableGameWords — server ใช้กติกาเดียวกัน) · ไม่เหลือคำ = ข้ามเกม
  const wordGames: LessonGamePlan = planGameWords(games, words, lesson).flatMap(({ gameId, words: gameWords }) => {
    const playable = playableGameWords(gameId, gameWords);
    return playable.length > 0 ? [{ gameId, words: playable }] : [];
  });
  const plan: LessonGamePlan = [...wordGames];
  if (texts.story) plan.push({ gameId: STORY_QUIZ_GAME_ID, story: texts.story });
  if (texts.reading) plan.push({ gameId: READ_SITUATION_GAME_ID, reading: texts.reading });
  if (texts.listening) plan.push({ gameId: LISTENING_GAME_ID, listening: texts.listening });
  if (texts.opinion) plan.push({ gameId: OPINION_GAME_ID, opinion: texts.opinion });
  if (texts.writing) plan.push({ gameId: WRITING_GAME_ID, writing: texts.writing });
  return plan;
}

export function LessonGames({
  plan,
  pool,
  textMode,
  exitHref,
  onFinish,
}: {
  plan: LessonGamePlan;
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  exitHref: string;
  onFinish: (results: LessonGameResult[]) => void;
}) {
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState<LessonGameResult[]>([]);
  const item = plan[current];
  if (!item) return null;
  const game = { current: current + 1, total: plan.length };
  const finishGame = (answers: GameAnswer[]) => {
    const all = [...results, { gameId: item.gameId, answers }];
    if (current === plan.length - 1) {
      onFinish(all);
      return;
    }
    setResults(all);
    setCurrent((value) => value + 1);
  };

  return (
    // key = เกมที่เท่าไร → เกมถัดไป mount ใหม่ (สุ่มข้อใหม่ · focus หัวข้อ)
    <div key={current}>
      {item.gameId === STORY_QUIZ_GAME_ID ? (
        <StoryQuiz story={item.story} game={game} exitHref={exitHref} onFinish={finishGame} />
      ) : item.gameId === READ_SITUATION_GAME_ID ? (
        <ReadTheSituation reading={item.reading} game={game} exitHref={exitHref} onFinish={finishGame} />
      ) : item.gameId === LISTENING_GAME_ID ? (
        <ListeningComprehension listening={item.listening} game={game} exitHref={exitHref} onFinish={finishGame} />
      ) : item.gameId === OPINION_GAME_ID ? (
        <OpinionSpeaking opinion={item.opinion} game={game} exitHref={exitHref} onFinish={finishGame} />
      ) : item.gameId === WRITING_GAME_ID ? (
        <ShortWriting writing={item.writing} game={game} exitHref={exitHref} onFinish={finishGame} />
      ) : (
        GAME_COMPONENTS[item.gameId]({ words: item.words, pool, textMode, game, exitHref, onFinish: finishGame })
      )}
    </div>
  );
}
