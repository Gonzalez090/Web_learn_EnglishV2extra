"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { stopAllAudio } from "@/features/audio/audio-player";
import { SpeakChoice } from "@/features/curriculum/speak-choice";
import { mediaUrl } from "@/features/media/media-url";
import { SpeechCheck } from "@/features/speech/speech-check";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import type { VocabCardData, VocabTextMode } from "@/features/vocab/vocab-card-data";

import type { GameAnswer } from "./game-scoring";
import { GameShell } from "./game-shell";
import { shuffle } from "./picture-rounds";

/**
 * เกมพูด (Stage 2 · spec "เกม": Say It! = ดูรูปแล้วพูดคำเดียว · Two-Word Talk = ดูรูปแล้วพูดวลีสองคำ) — ไม่จับเวลา
 * ทีละข้อ: รูปใหญ่ + SpeechCheck (ไมค์ + ตรวจ fuzzy match + กติกาข้าม/3 ครั้งเดียวกับข้อพูดในบท) → กด "ไปต่อ" ของข้อ = ข้อถัดไป
 *   (ข้อพูดไม่ไปเอง: ผู้ใช้ต้องได้ยิน/เห็นผลการพูดก่อน — ต่างจากเกมรูปที่ไปเองเมื่อถูก)
 * ผลต่อข้อ: ผ่านครั้งแรก = correct · ผ่านหลังพูดผิด = retried · ไม่ผ่าน (ครบ 3 ครั้ง/ข้าม) = missed
 * ไมค์ใช้ไม่ได้ (เบราว์เซอร์ไม่รองรับ/ไม่อนุญาต/ไม่มีไมค์) → ข้อนี้และข้อที่เหลือเป็นโหมดกดเลือก (SpeakChoice — หลักการใช้งาน ข้อ 4):
 *   เลือกถูก = correct · เลือกผิด = missed (เฉลยทันที เลือกใหม่ไม่ได้ — 0 XP เท่ากับพูดไม่ผ่าน · แชททดสอบ 7.2.5) · คำสั่งเปลี่ยนเป็น "ฟังเสียง แล้วเลือกรูป"
 * Stage 2–3 (textMode reveal) ไม่เฉลยคำเป็นตัวหนังสือ — เหลือปุ่มฟังเสียงที่ถูก · สุ่มลำดับตอน mount → mount ฝั่ง browser หลังกดเริ่มเท่านั้น
 */

export type SpeakGameId = "say-it" | "two-word-talk";

export function SpeakPictureGame({
  gameId,
  instructionIcon,
  words,
  pool,
  textMode,
  game,
  exitHref,
  onFinish,
}: {
  gameId: SpeakGameId;
  instructionIcon: React.ReactNode;
  /** คำ/วลีที่พูดในเกมนี้ (ช่วงคำของบท) */
  words: readonly VocabCardData[];
  /** ตัวเลือกของโหมดกดเลือก (ไมค์ใช้ไม่ได้) */
  pool: readonly VocabCardData[];
  textMode: VocabTextMode;
  game?: { current: number; total: number };
  exitHref?: string;
  onFinish: (answers: GameAnswer[]) => void;
}) {
  const t = useTranslations("game");
  const [rounds] = useState(() => shuffle(words.filter((word) => word.image)));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<GameAnswer[]>([]);
  /** null = ใช้ไมค์ได้ · unsupported = เบราว์เซอร์ไม่รองรับ (รู้ตั้งแต่ mount → โหมดกดเลือกเลย) · mic = ไมค์ใช้ไม่ได้ */
  const [micUnavailable, setMicUnavailable] = useState<"unsupported" | "mic" | null>(() => (isSpeechRecognitionSupported() ? null : "unsupported"));
  const headingRef = useRef<HTMLHeadingElement>(null);

  // ข้อใหม่ → focus หัวข้อ (ปุ่ม "ไปต่อ" ของข้อเดิมหายไป)
  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  useEffect(() => () => stopAllAudio(), []);

  const card = rounds[index];
  if (!card) return null;

  function record(outcome: GameAnswer["outcome"]) {
    if (!card) return;
    const all = [...answers, { itemId: card.id, outcome }];
    stopAllAudio();
    if (index === rounds.length - 1) {
      onFinish(all);
      return;
    }
    setAnswers(all);
    setIndex((value) => value + 1);
  }

  const src = card.image ? mediaUrl(card.image.path) : null;

  return (
    <GameShell
      headingRef={headingRef}
      exitHref={exitHref}
      title={t(`names.${gameId}`)}
      instruction={micUnavailable ? t("instructions.speakChoice") : t(`instructions.${gameId}`)}
      instructionIcon={instructionIcon}
      round={{ current: index + 1, total: rounds.length }}
      game={game}
      feedback={null}
    >
      {micUnavailable ? (
        <SpeakChoice key={`choice-${card.id}`} card={card} lessonCards={pool} reason={micUnavailable} onDone={(correct) => record(correct ? "correct" : "missed")} />
      ) : (
        <>
          {src && card.image && (
            <Image
              src={src}
              alt={t("speakPicture", { meaning: card.thaiMeaning })}
              width={card.image.width}
              height={card.image.height}
              unoptimized
              className="aspect-[4/3] w-full rounded-[1.375rem] border-2 border-border bg-card object-cover"
            />
          )}
          <SpeechCheck
            key={card.id}
            expected={card.word}
            accepted={card.substitutes}
            audioPath={card.audio.word}
            audioSlowPath={card.audio.wordSlow}
            revealAnswer={textMode === "always"}
            onDone={({ outcome, attempts }) => {
              if (outcome === "unavailable") {
                // ไมค์ใช้ไม่ได้ระหว่างเกม → ข้อนี้เริ่มใหม่ในโหมดกดเลือก (ยังไม่บันทึกผล)
                stopAllAudio();
                setMicUnavailable("mic");
                headingRef.current?.focus();
                return;
              }
              record(outcome === "passed" ? (attempts <= 1 ? "correct" : "retried") : "missed");
            }}
          />
        </>
      )}
    </GameShell>
  );
}
