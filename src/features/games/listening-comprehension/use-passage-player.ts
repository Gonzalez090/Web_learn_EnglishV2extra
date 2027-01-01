"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

import { onBeforeAudioPlay } from "@/features/audio/audio-player";
import { useAudioPlayer } from "@/features/audio/use-audio-player";
import { mediaUrl } from "@/features/media/media-url";

/** เว้นระหว่างประโยค (ไฟล์เสียงตัดเงียบหัวท้ายแล้ว — ต่อกันทันทีฟังรัวเกินไป) */
const SENTENCE_GAP_MS = 350;
/** ฟังช้า: 1 ไฟล์ต่อประโยค → ลด playbackRate แบบบทสนทนา (spec "เสียง (TTS)") */
const SLOW_RATE = 0.85;

/**
 * เล่นเรื่องยาวต่อเนื่องทีละประโยค (1 ประโยค = 1 ไฟล์) ผ่านตัวเล่นกลางของเว็บ
 * หยุด/เสียงอื่นแทรก = ค้างที่ประโยคเดิม กดเล่นต่อได้ · จบเรื่อง = กลับไปประโยคแรก · heard = ฟังจบครบทุกประโยคแล้ว (ข้ามไม่นับ)
 */
export function usePassagePlayer(paths: readonly (string | undefined)[]) {
  const { state, play, stop } = useAudioPlayer();
  const id = useId();
  const [position, setPosition] = useState(0);
  const [waiting, setWaiting] = useState(false);
  const [slow, setSlow] = useState(false);
  /** เริ่มฟังรอบนี้แล้ว (หยุดกลางประโยคแรก = "ฟังต่อ") */
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState<ReadonlySet<number>>(() => new Set());
  const timer = useRef<number | null>(null);

  const clearGap = useCallback(() => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
    setWaiting(false);
  }, []);

  // เสียงอื่น (เช่น ปุ่มฟังทีละประโยค) เริ่มระหว่างช่วงเว้น → ไม่เล่นเรื่องต่อทับ
  useEffect(() => onBeforeAudioPlay(clearGap), [clearGap]);
  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    },
    [],
  );

  const mine = state.id === id ? state : null;
  const active = waiting || mine?.status === "loading" || mine?.status === "playing";

  function playFrom(index: number, rateSlow: boolean) {
    const src = mediaUrl(paths[index]);
    if (!src) return;
    setPosition(index);
    setStarted(true);
    void play(src, {
      id,
      rate: rateSlow ? SLOW_RATE : 1,
      onEnded: () => {
        setFinished((done) => new Set(done).add(index));
        const next = index + 1;
        if (next >= paths.length) {
          setPosition(0);
          setStarted(false);
          return;
        }
        setPosition(next);
        setWaiting(true);
        timer.current = window.setTimeout(() => playFrom(next, rateSlow), SENTENCE_GAP_MS);
      },
    });
  }

  return {
    position,
    active,
    slow,
    started: started || position > 0,
    heard: finished.size >= paths.length,
    error: mine?.status === "error" ? mine.error : null,
    toggle() {
      if (!active) return playFrom(position, slow);
      clearGap();
      stop();
    },
    /** ไปประโยคอื่น — กำลังเล่นอยู่ = เล่นจากประโยคนั้นต่อ · หยุดอยู่ = แค่ย้ายตำแหน่ง */
    move(step: 1 | -1) {
      const next = position + step;
      if (next < 0 || next >= paths.length) return;
      if (active) playFrom(next, slow);
      else setPosition(next);
    },
    toggleSlow() {
      setSlow(!slow);
      if (active) playFrom(position, !slow);
    },
  };
}
