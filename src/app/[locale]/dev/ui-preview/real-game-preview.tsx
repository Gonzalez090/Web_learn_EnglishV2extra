"use client";

import { PlayIcon, SquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { AnswerTheQuestion } from "@/features/games/answer-the-question/answer-the-question";
import { Dictation } from "@/features/games/dictation/dictation";
import { FillInTheBlank } from "@/features/games/fill-in-the-blank/fill-in-the-blank";
import { ListenAndPickPicture } from "@/features/games/listen-and-pick-picture/listen-and-pick-picture";
import { ListenAndPickScene } from "@/features/games/listen-and-pick-scene/listen-and-pick-scene";
import { ListeningComprehension } from "@/features/games/listening-comprehension/listening-comprehension";
import { MemoryCards } from "@/features/games/memory-cards/memory-cards";
import { MiniRolePlay } from "@/features/games/mini-role-play/mini-role-play";
import { OpinionSpeaking } from "@/features/games/opinion-speaking/opinion-speaking";
import { PhonicsSound } from "@/features/games/phonics-sound/phonics-sound";
import { ReadAndPickPicture } from "@/features/games/read-and-pick-picture/read-and-pick-picture";
import { ReadTheSituation } from "@/features/games/read-the-situation/read-the-situation";
import { SayIt } from "@/features/games/say-it/say-it";
import { SayTheSentence } from "@/features/games/say-the-sentence/say-the-sentence";
import { SentenceOrder } from "@/features/games/sentence-order/sentence-order";
import { ShortWriting } from "@/features/games/short-writing/short-writing";
import { StoryQuiz } from "@/features/games/story-quiz/story-quiz";
import { GameResult } from "@/features/games/shared/game-result";
import { SoundMemory } from "@/features/games/sound-memory/sound-memory";
import { TapThePicture } from "@/features/games/tap-the-picture/tap-the-picture";
import { TwoWordTalk } from "@/features/games/two-word-talk/two-word-talk";
import { TypeTheWord } from "@/features/games/type-the-word/type-the-word";
import { WordBuilder } from "@/features/games/word-builder/word-builder";
import { type GameAnswer, summarizeAnswers } from "@/features/games/shared/game-scoring";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import { SAMPLE_LISTENING } from "./sample-listening";
import { SAMPLE_OPINION } from "./sample-opinion";
import { SAMPLE_READINGS } from "./sample-reading";
import { SAMPLE_STORY } from "./sample-story";
import { SAMPLE_WRITING } from "./sample-writing";

/**
 * ลองเกมจริง (7.2) ด้วยคำของ Stage 1 — เลือกบท → เริ่ม → เล่นครบทุกคำของบท → หน้าผล (ไม่บันทึกผล)
 * ตัวหลอก = คำของบทที่เลือกและบทก่อนหน้า · เกมสุ่มข้อตอน mount จึง mount หลังกด "เริ่มเกม" เท่านั้น
 */

export type PreviewLesson = { slug: string; title: string; vocab: string[] };

/** เกมที่ทำแล้ว (เพิ่มทีละขั้น 7.2.x) */
// เกมพูด (Stage 2) ยังไม่มีเนื้อหา Stage 2 → ลองด้วยคำของ Stage 1 · "พูดสองคำ" ใช้วลีสองคำของ Stage 1 (teddy bear, good night, …) ไม่ขึ้นกับบทที่เลือก
// บทบาทสมมติสั้น (13.3.6a) ใช้การ์ด Stage 1 + ประโยคตัวอย่าง 4 ใบ (milk ball dog cat) ไม่ขึ้นกับบทที่เลือก
// ฟังเสียงแล้วเลือกตัวอักษร (13.4.0) ยังไม่มีคำ Stage 4 → การ์ดของบทที่เลือก + phonicsFocus ตัวอย่าง = ตัวอักษรแรกของคำ
const PREVIEW_GAMES = ["listen-and-pick-picture", "sound-memory", "tap-the-picture", "say-it", "two-word-talk", "listen-and-pick-scene", "say-the-sentence", "mini-role-play", "phonics-sound", "read-and-pick-picture", "memory-cards", "word-builder", "type-the-word", "fill-in-the-blank", "sentence-order", "dictation", "story-quiz", "read-the-situation", "answer-the-question", "listening-comprehension", "opinion-speaking", "short-writing"] as const;
type PreviewGameId = (typeof PREVIEW_GAMES)[number];

export function RealGamePreview({ lessons, cards, textMode }: { lessons: PreviewLesson[]; cards: VocabCardData[]; textMode: VocabTextMode }) {
  const t = useTranslations("devUiPreview");
  const tGame = useTranslations("game");
  const [gameId, setGameId] = useState<PreviewGameId>(PREVIEW_GAMES[0]);
  const [lessonSlug, setLessonSlug] = useState(lessons[0]?.slug ?? "");
  const [run, setRun] = useState(0);
  const [view, setView] = useState<"idle" | "playing" | "result">("idle");
  const [answers, setAnswers] = useState<GameAnswer[]>([]);

  const byId = new Map(cards.map((card) => [card.id, card]));
  const lessonIndex = Math.max(
    0,
    lessons.findIndex((lesson) => lesson.slug === lessonSlug),
  );
  const toCards = (ids: readonly string[]) => ids.flatMap((id) => byId.get(id) ?? []);
  const words = toCards(lessons[lessonIndex]?.vocab ?? []);
  const pool = toCards([...new Set(lessons.slice(0, lessonIndex + 1).flatMap((lesson) => lesson.vocab))]);
  const withFirstLetter = (list: VocabCardData[]) => list.map((card) => (card.phonicsFocus ? card : { ...card, phonicsFocus: card.word[0]?.toLowerCase() }));
  // Two-Word Talk: การ์ด Stage 1 + วลีสองคำตัวอย่าง (โหมดวลี 13.2.1c — วลีจริงอยู่ใน Stage 2 ที่ยังไม่มีภาพ · ยังไม่มีไฟล์เสียงวลี)
  const samplePhrases: Record<string, { en: string; th: string; thaiPhonetic: string }> = {
    milk: { en: "more milk", th: "เอานมอีก", thaiPhonetic: "มอร์-มิลค์" },
    ball: { en: "my ball", th: "ลูกบอลของหนู", thaiPhonetic: "มาย-บอล" },
    dog: { en: "big dog", th: "หมาตัวใหญ่", thaiPhonetic: "บิก-ดอก" },
  };
  const phrases = toCards(Object.keys(samplePhrases)).map((card) => ({ ...card, phrase: samplePhrases[card.id] }));
  // Mini Role-play (13.3.6a): rolePlay + ประโยคสั้นตัวอย่างบนการ์ด Stage 1 (การ์ด Stage 3 ยังไม่มีภาพ) · ไม่มีเสียง (ปุ่มฟังแจ้งว่าไม่มีเสียง)
  const sampleRolePlays: Record<string, { speaker: { id: string; name: string }; en: string; th: string; thaiPhonetic: string; answer: string; answerTh: string; accepted: string[] }> = {
    milk: { speaker: { id: "mom-emma", name: "Emma" }, en: "Are you thirsty?", th: "หิวน้ำไหมจ๊ะ", thaiPhonetic: "อาร์ ยู เธิร์ส-ตี้", answer: "I want milk, please.", answerTh: "ขอนมหน่อย", accepted: ["milk please"] },
    ball: { speaker: { id: "friend-leo", name: "Leo" }, en: "What do you want to play with?", th: "อยากเล่นอะไร", thaiPhonetic: "วัท ดู ยู วอนท์ ทู เพลย์ วิธ", answer: "Let's play with my ball.", answerTh: "มาเล่นลูกบอลของฉันกัน", accepted: ["my ball"] },
    dog: { speaker: { id: "dad-tom", name: "Tom" }, en: "Who is barking outside?", th: "ใครเห่าอยู่ข้างนอก", thaiPhonetic: "ฮู อิซ บาร์-กิ้ง เอาท์-ไซด์", answer: "It's my dog.", answerTh: "หมาของฉันเอง", accepted: ["my dog"] },
    cat: { speaker: { id: "sister-lily", name: "Lily" }, en: "What is under the table?", th: "อะไรอยู่ใต้โต๊ะ", thaiPhonetic: "วัท อิซ อัน-เดอร์ เดอะ เท-เบิ้ล", answer: "It's a cat.", answerTh: "แมวนั่นเอง", accepted: ["a cat"] },
  };
  const rolePlays = toCards(Object.keys(sampleRolePlays)).map((card) => {
    const sample = sampleRolePlays[card.id];
    if (!sample) return card;
    return {
      ...card,
      phrase: { en: sample.answer, th: sample.answerTh, thaiPhonetic: "" },
      practiceSentence: { en: sample.answer },
      rolePlay: { speaker: sample.speaker, en: sample.en, th: sample.th, thaiPhonetic: sample.thaiPhonetic, acceptedAnswers: sample.accepted },
    };
  });

  // อ่านสถานการณ์ (13.6.0): เปลี่ยนบท = เปลี่ยนชนิดของสิ่งที่อ่าน
  const sampleReading = SAMPLE_READINGS[lessonIndex % SAMPLE_READINGS.length];

  function finish(result: GameAnswer[]) {
    setAnswers(result);
    setView("result");
  }

  function start() {
    setAnswers([]);
    setRun((value) => value + 1);
    setView("playing");
  }

  if (view === "result") {
    const summary = summarizeAnswers(answers);
    return (
      <div className="flex flex-col gap-3">
        <GameResult
          summary={summary}
          wrongCards={toCards(summary.wrongItemIds)}
          textMode={textMode}
          nextLessonHref={null}
          onPlayAgain={start}
          saveStatus={null}
        />
        <Button variant="outline" size="lg" onClick={() => setView("idle")}>
          {t("gameBack")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-base">
          {t("realGameLesson")}
          <select
            value={lessonSlug}
            onChange={(event) => {
              setLessonSlug(event.target.value);
              setView("idle");
            }}
            className="min-h-11 rounded-xl border border-input bg-card px-3 text-base"
          >
            {lessons.map((lesson) => (
              <option key={lesson.slug} value={lesson.slug}>
                {lesson.title}
              </option>
            ))}
          </select>
        </label>
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-base">
          {t("realGameGame")}
          <select
            value={gameId}
            onChange={(event) => {
              setGameId(event.target.value as PreviewGameId);
              setView("idle");
            }}
            className="min-h-11 rounded-xl border border-input bg-card px-3 text-base"
          >
            {PREVIEW_GAMES.map((id) => (
              <option key={id} value={id}>
                {tGame(`names.${id}`)}
              </option>
            ))}
          </select>
        </label>
        {view === "playing" ? (
          <Button size="lg" variant="outline" onClick={() => setView("idle")}>
            <SquareIcon aria-hidden />
            {t("realGameStop")}
          </Button>
        ) : (
          <Button size="lg" onClick={start}>
            <PlayIcon aria-hidden />
            {t("realGameStart")}
          </Button>
        )}
      </div>

      {view === "playing" &&
        (gameId === "sound-memory" ? (
          <SoundMemory key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "listen-and-pick-scene" ? (
          <ListenAndPickScene key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} onFinish={finish} />
        ) : gameId === "phonics-sound" ? (
          <PhonicsSound key={`${gameId}-${lessonSlug}-${run}`} words={withFirstLetter(words)} pool={withFirstLetter(pool)} onFinish={finish} />
        ) : gameId === "read-and-pick-picture" ? (
          <ReadAndPickPicture key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} onFinish={finish} />
        ) : gameId === "story-quiz" ? (
          <StoryQuiz key={`${gameId}-${run}`} story={SAMPLE_STORY} onFinish={finish} />
        ) : gameId === "read-the-situation" ? (
          sampleReading && <ReadTheSituation key={`${gameId}-${lessonSlug}-${run}`} reading={sampleReading} onFinish={finish} />
        ) : gameId === "listening-comprehension" ? (
          <ListeningComprehension key={`${gameId}-${run}`} listening={SAMPLE_LISTENING} onFinish={finish} />
        ) : gameId === "opinion-speaking" ? (
          <OpinionSpeaking key={`${gameId}-${run}`} opinion={SAMPLE_OPINION} onFinish={finish} />
        ) : gameId === "short-writing" ? (
          <ShortWriting key={`${gameId}-${run}`} writing={SAMPLE_WRITING} onFinish={finish} />
        ) : gameId === "dictation" ? (
          <Dictation key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "sentence-order" ? (
          <SentenceOrder key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "fill-in-the-blank" ? (
          <FillInTheBlank key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} onFinish={finish} />
        ) : gameId === "type-the-word" ? (
          <TypeTheWord key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "word-builder" ? (
          <WordBuilder key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "memory-cards" ? (
          <MemoryCards key={`${gameId}-${lessonSlug}-${run}`} words={words} onFinish={finish} />
        ) : gameId === "say-the-sentence" ? (
          <SayTheSentence key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} textMode="reveal" onFinish={finish} />
        ) : gameId === "say-it" ? (
          <SayIt key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} textMode="reveal" onFinish={finish} />
        ) : gameId === "mini-role-play" ? (
          <MiniRolePlay key={`${gameId}-${run}`} words={rolePlays} pool={rolePlays} textMode="reveal" onFinish={finish} />
        ) : gameId === "answer-the-question" ? (
          <AnswerTheQuestion key={`${gameId}-${run}`} words={rolePlays} textMode="always" onFinish={finish} />
        ) : gameId === "two-word-talk" ? (
          <TwoWordTalk key={`${gameId}-${run}`} words={phrases} pool={phrases} textMode="reveal" onFinish={finish} />
        ) : gameId === "tap-the-picture" ? (
          <TapThePicture key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} onFinish={finish} />
        ) : (
          <ListenAndPickPicture key={`${gameId}-${lessonSlug}-${run}`} words={words} pool={pool} onFinish={finish} />
        ))}
    </div>
  );
}
