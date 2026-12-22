"use client";

import { MessagesSquareIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { stopAllAudio } from "@/features/audio/audio-player";
import { SpeakChoice } from "@/features/curriculum/speak-choice";
import { DialogueBubble } from "@/features/dialogue/dialogue-bubble";
import type { DialogueLearnerResult, DialogueTurnView } from "@/features/dialogue/dialogue-view";
import { SpeechCheck } from "@/features/speech/speech-check";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import { sentencePrompt, type VocabCardData, type VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "../shared/game-scoring";
import { GameShell } from "../shared/game-shell";
import { shuffle } from "../shared/picture-rounds";

/**
 * Mini Role-play (Stage 3 · spec "เกม" 2–3 เทิร์น · 13.3.6a) — ไม่จับเวลา
 * คำของเกมจัดเป็นฉากละ 2–3 การ์ด (sceneSizes) · 1 การ์ด = 1 รอบ: ตัวละครพูด (rolePlay ของการ์ด — bubble + ภาพของการ์ดเป็นใบ้)
 *   → ผู้เรียนพูดตอบด้วยประโยคสั้นของการ์ด (SpeechCheck: คำตอบอื่น = rolePlay.acceptedAnswers · ต้องได้ยินคำการ์ด)
 *   → กด "ไปต่อ" ของข้อ = รอบถัดไป · bubble ของฉากเดิมค้างไว้ (เห็นบทพูดต่อกัน) · ฉากใหม่เริ่มกระดานใหม่
 * ผลต่อข้อ (เหมือนเกมพูดอื่น): ผ่านครั้งแรก = correct · ผ่านหลังพูดผิด = retried · ไม่ผ่าน (ครบ 3 ครั้ง/ข้าม) = missed
 * ไมค์ใช้ไม่ได้ → ข้อนี้และข้อที่เหลือเป็นโหมดกดเลือกรูปของคำ (SpeakChoice — หลักการใช้งาน ข้อ 4)
 * Stage 3 (textMode reveal): ประโยคอังกฤษใน bubble ซ่อนไว้ กด "ดูประโยค" เปิดได้ · เสียงตัวละคร = audioRolePlay (13.3.5b · ปุ่มฟัง/ฟังช้าใน bubble)
 */

/** ขนาดฉาก: ฉากละ 3 การ์ด · เศษ 1 → สองฉากท้ายเป็น 2 + 2 (ไม่มีฉาก 1 การ์ด ยกเว้นทั้งเกมมีการ์ดเดียว) — 8 = 3/3/2 · 4 = 2/2 · 7 = 3/2/2 */
export function sceneSizes(count: number): number[] {
  if (count <= 0) return [];
  if (count <= 3) return [count];
  const sizes = Array.from({ length: Math.floor(count / 3) }, () => 3);
  const rest = count % 3;
  if (rest === 2) sizes.push(2);
  if (rest === 1) sizes.splice(sizes.length - 1, 1, 2, 2);
  return sizes;
}

type Round = { card: VocabCardData; scene: number };

export function MiniRolePlay({
  words,
  pool,
  textMode,
  game,
  exitHref,
  onFinish,
}: {
  /** การ์ดของเกมนี้ (ช่วงคำของบท) — ใช้เฉพาะการ์ดที่มีภาพ + rolePlay + ประโยคสั้น */
  words: readonly VocabCardData[];
  /** ตัวเลือกของโหมดกดเลือก (ไมค์ใช้ไม่ได้) */
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const [rounds] = useState<Round[]>(() => {
    const cards = shuffle(words.filter((word) => word.image && word.rolePlay && word.practiceSentence));
    let start = 0;
    return sceneSizes(cards.length).flatMap((size, scene) => {
      const chunk = cards.slice(start, start + size).map((card) => ({ card, scene }));
      start += size;
      return chunk;
    });
  });
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  const [results, setResults] = useState<Record<string, { result: DialogueLearnerResult; retried: boolean }>>({});
  const [micUnavailable, setMicUnavailable] = useState<"unsupported" | "mic" | null>(() => (isSpeechRecognitionSupported() ? null : "unsupported"));
  const headingRef = useRef<HTMLHeadingElement>(null);

  // รอบใหม่ → focus หัวข้อ (ปุ่ม "ไปต่อ" ของรอบเดิมหายไป)
  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  useEffect(() => () => stopAllAudio(), []);

  const round = rounds[index];
  if (!round) return null;
  const { card } = round;
  const sceneCount = (rounds[rounds.length - 1]?.scene ?? 0) + 1;
  // bubble ของฉากนี้ถึงรอบปัจจุบัน: ตัวละคร (ทุกรอบ) + ผู้เรียน (รอบที่ตอบแล้ว)
  const sceneRounds = rounds.slice(0, index + 1).filter((item) => item.scene === round.scene);

  function record(outcome: GameAnswer["outcome"], result: DialogueLearnerResult["outcome"], score: number | null) {
    const all = [...answers, { itemId: card.id, outcome }];
    stopAllAudio();
    if (index === rounds.length - 1) {
      onFinish(all);
      return;
    }
    setAnswers(all);
    setResults((value) => ({ ...value, [card.id]: { result: { turnId: learnerTurnId(card), outcome: result, score }, retried: outcome === "retried" } }));
    setIndex((value) => value + 1);
  }

  const answer = sentencePrompt(card);

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t("names.mini-role-play")}
      instruction={micUnavailable ? t("instructions.speakChoice") : t("instructions.mini-role-play")}
      instructionIcon={<MessagesSquareIcon aria-hidden />}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={null}
    >
      <p className="text-base font-semibold text-muted-foreground">{t("rolePlayScene", { current: round.scene + 1, total: sceneCount })}</p>
      <ol className="flex flex-col gap-4" aria-label={t("rolePlayLog")}>
        {sceneRounds.flatMap((item) => {
          // โหมดกดเลือกรูป: ไม่แสดงภาพการ์ดใน bubble ตัวละคร (ภาพเดียวกับตัวเลือกที่ถูก = เฉลย · แชททดสอบ 13.3.6a)
          const turns = [
            <DialogueBubble
              key={characterTurnId(item.card)}
              turn={characterTurn(item.card)}
              textMode={textMode}
              active={item === round}
              showScene={!micUnavailable}
            />,
          ];
          const done = results[item.card.id];
          // bubble ผู้เรียนไม่มีกรอบภาพฉาก (ภาพอยู่ที่ bubble ตัวละครแล้ว) · ผ่านหลังพูดผิด = ป้าย "ลองใหม่แล้วผ่าน"
          if (done) {
            turns.push(
              <DialogueBubble
                key={learnerTurnId(item.card)}
                turn={learnerTurn(item.card)}
                textMode={textMode}
                active={false}
                result={done.result}
                retried={done.retried}
                showScene={false}
              />,
            );
          }
          return turns;
        })}
      </ol>
      {micUnavailable ? (
        <SpeakChoice
          key={`choice-${card.id}`}
          card={card}
          lessonCards={pool}
          reason={micUnavailable}
          onDone={(correct) => record(correct ? "correct" : "missed", "unavailable", null)}
        />
      ) : (
        <SpeechCheck
          key={card.id}
          expected={answer.en}
          accepted={card.rolePlay?.acceptedAnswers ?? []}
          required={card.word}
          audioPath={answer.audio}
          audioSlowPath={answer.audioSlow}
          revealAnswer={textMode === "always"}
          onDone={({ outcome, attempts, score }) => {
            if (outcome === "unavailable") {
              // ไมค์ใช้ไม่ได้ระหว่างเกม → รอบนี้เริ่มใหม่ในโหมดกดเลือก (ยังไม่บันทึกผล)
              stopAllAudio();
              setMicUnavailable("mic");
              headingRef.current?.focus();
              return;
            }
            const passed = outcome === "passed";
            record(passed ? (attempts <= 1 ? "correct" : "retried") : "missed", passed ? "passed" : "failed", score);
          }}
        />
      )}
    </GameShell>
  );
}

const characterTurnId = (card: VocabCardData) => `${card.id}-character`;
const learnerTurnId = (card: VocabCardData) => `${card.id}-learner`;

/** เทิร์นตัวละคร: ภาพของการ์ด = ใบ้ว่าจะตอบเรื่องอะไร (ภาพฉากของ bubble) */
function characterTurn(card: VocabCardData): DialogueTurnView {
  const rolePlay = card.rolePlay;
  return {
    id: characterTurnId(card),
    kind: "character",
    ...(rolePlay ? { speaker: rolePlay.speaker } : {}),
    text: rolePlay?.en ?? "",
    thai: rolePlay?.th ?? "",
    thaiPhonetic: rolePlay?.thaiPhonetic ?? "",
    ...(rolePlay?.audio ? { audio: rolePlay.audio } : {}),
    ...(card.image ? { image: card.image } : {}),
  };
}

/** เทิร์นผู้เรียนที่ตอบแล้ว: ประโยคสั้นของการ์ด (เสียงประโยคสั้น ถ้ามี) */
function learnerTurn(card: VocabCardData): DialogueTurnView {
  const answer = sentencePrompt(card);
  return {
    id: learnerTurnId(card),
    kind: "learner",
    text: answer.en,
    thai: card.phrase?.th ?? "",
    thaiPhonetic: card.phrase?.thaiPhonetic ?? "",
    ...(answer.audio ? { audio: answer.audio } : {}),
  };
}
