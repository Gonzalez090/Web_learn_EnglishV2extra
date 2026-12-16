"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { AudioButton } from "@/features/audio/audio-button";
import { getAudioPlayer, stopAllAudio } from "@/features/audio/audio-player";
import { SpeakChoice } from "@/features/curriculum/speak-choice";
import { mediaUrl } from "@/features/media/media-url";
import { SpeechCheck } from "@/features/speech/speech-check";
import { isSpeechRecognitionSupported } from "@/features/speech/speech-recognizer";
import { imageFitClass, sentencePrompt, type VocabCardData, type VocabTextMode } from "@/features/vocab/vocab-card-data";
import { cn } from "@/lib/utils";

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
 * Say the Sentence (Stage 3 · 7.3.2, prompt "sentence"): พูดประโยคตัวอย่างของคำ — เล่นเสียงประโยคเองตอนเริ่มข้อ + ปุ่มฟัง/ฟังช้า (ฟังแล้วพูดตาม)
 *   ตรวจกับประโยคทั้งประโยค (เกณฑ์ % เดียวกับข้อพูดในบท) · ไมค์ใช้ไม่ได้ → โหมดกดเลือกรูปของคำ (เหมือนเกมพูดคำ)
 * Stage 2–3 (textMode reveal) ไม่เฉลยคำเป็นตัวหนังสือ — เหลือปุ่มฟังเสียงที่ถูก · สุ่มลำดับตอน mount → mount ฝั่ง browser หลังกดเริ่มเท่านั้น
 */

export type SpeakGameId = "say-it" | "two-word-talk" | "say-the-sentence";

export function SpeakPictureGame({
  gameId,
  instructionIcon,
  prompt = "word",
  words,
  pool,
  textMode,
  game,
  exitHref,
  onFinish,
}: {
  gameId: SpeakGameId;
  instructionIcon: React.ReactNode;
  /**
   * word = พูดคำ/วลีของการ์ด · sentence = พูดประโยคตัวอย่าง (ฟังก่อนแล้วพูดตาม)
   * phrase = พูดวลีสองคำของการ์ด (ฟังก่อนแล้วพูดตาม · Two-Word Talk 13.2.1c) — การ์ดที่ไม่มีวลีพูดคำแทน
   */
  prompt?: "word" | "sentence" | "phrase";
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

  // ข้อใหม่ → focus หัวข้อ (ปุ่ม "ไปต่อ" ของข้อเดิมหายไป) · เกมพูดประโยค/วลี: เล่นเสียงให้ฟังก่อน (โหมดไมค์เท่านั้น)
  const promptCard = rounds[index];
  const promptPath =
    prompt === "sentence" && promptCard ? sentencePrompt(promptCard).audio : prompt === "phrase" && promptCard?.phrase ? promptCard.audio.phrase : undefined;
  const listenFirstSrc = !micUnavailable ? mediaUrl(promptPath) : null;
  useEffect(() => {
    headingRef.current?.focus();
    if (listenFirstSrc) void getAudioPlayer().play(listenFirstSrc, { id: "game-prompt" });
  }, [index, listenFirstSrc]);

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
  const sentence = prompt === "sentence";
  const phrase = prompt === "phrase" ? card.phrase : undefined;
  // สิ่งที่ต้องพูด: ประโยค (ประโยคสั้นของการ์ด Stage 3 / ประโยคตัวอย่าง — sentencePrompt) / วลีสองคำ / คำของการ์ด (คำแทนยอมรับเฉพาะตอนพูดคำ)
  const practice = sentence ? sentencePrompt(card) : null;
  const target = practice
    ? { expected: practice.en, accepted: [], required: card.word, audio: practice.audio, audioSlow: practice.audioSlow }
    : phrase
      ? { expected: phrase.en, accepted: [], required: card.word, audio: card.audio.phrase, audioSlow: card.audio.phraseSlow }
      : { expected: card.word, accepted: card.substitutes, audio: card.audio.word, audioSlow: card.audio.wordSlow };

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
          {(sentence || phrase) && (
            // ฟังประโยค/วลีก่อนแล้วพูดตาม (Stage 2–3 ยังไม่อ่าน — ไม่มีตัวหนังสือ)
            <div className="grid grid-cols-2 gap-3">
              <AudioButton variant="labeled" path={target.audio} speed="normal" label={t(sentence ? "thisSentence" : "thisPhrase")} />
              <AudioButton variant="labeled" path={target.audioSlow} speed="slow" label={t(sentence ? "thisSentence" : "thisPhrase")} />
            </div>
          )}
          {src && card.image && (
            <Image
              src={src}
              alt={t("speakPicture", { meaning: card.thaiMeaning })}
              width={card.image.width}
              height={card.image.height}
              unoptimized
              className={cn("aspect-[4/3] w-full rounded-[1.375rem] border-2 border-border bg-card", imageFitClass(card.image))}
            />
          )}
          <SpeechCheck
            key={card.id}
            expected={target.expected}
            accepted={target.accepted}
            required={"required" in target ? target.required : undefined}
            audioPath={target.audio}
            audioSlowPath={target.audioSlow}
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
