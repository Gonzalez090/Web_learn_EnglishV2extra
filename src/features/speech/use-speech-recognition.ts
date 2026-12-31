"use client";

import { useCallback, useEffect, useReducer, useRef, useState, useSyncExternalStore } from "react";

import { onBeforeAudioPlay, stopAllAudio } from "@/features/audio/audio-player";
import { audibleLevel, readVolume } from "@/features/audio/audio-volume";

import { MIC_IDLE, type MicErrorCode, micReducer } from "./mic-state";
import { createWebSpeechRecognizer, isSpeechRecognitionSupported, type SpeechRecognizer } from "./speech-recognizer";

/**
 * ควบคุมการฟังเสียงพูด 1 ครั้ง (spec "การพูด"):
 * - หยุดเสียง TTS ทั้งหมดก่อนเปิดไมค์ · ขอสิทธิ์ไมค์ (getUserMedia — ใช้ทำแถบระดับเสียงด้วย)
 * - "พูดได้เลย" หลัง onaudiostart + หน่วง 300ms + เสียงสั้นๆ บอกว่าพร้อม
 * - เงียบ 1.5 วิหลังพูด → หยุดเอง · ไม่พูดเลย 8 วิ → หมดเวลา (no_speech)
 * - เปิดได้ทีละ instance ทั้งหน้า (เริ่มอันใหม่ = ยกเลิกอันเก่า) · cleanup ทุกอย่างตอน unmount
 */

export const READY_DELAY_MS = 300;
export const SILENCE_MS = 1500;
export const NO_SPEECH_TIMEOUT_MS = 8000;

/** ยกเลิก session ที่เปิดอยู่ (ของ component ไหนก็ได้) — กันไมค์เปิดซ้อน */
let abortActiveSession: (() => void) | null = null;

/** เสียงสั้น "พร้อมพูด" (สร้างด้วย Web Audio — ไม่ต้องมีไฟล์) */
function playReadyBeep() {
  const volume = audibleLevel(readVolume()) / 100;
  if (volume === 0) return; // ปิดเสียงอยู่
  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.08 * volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.15);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.15);
    oscillator.onended = () => void context.close();
  } catch {
    // ไม่มีเสียงบอกก็ยังพูดได้ (ข้อความ "พูดได้เลย" แสดงอยู่แล้ว)
  }
}

function mediaErrorCode(error: unknown): MicErrorCode {
  const name = error instanceof Error ? error.name : "";
  if (name === "NotAllowedError" || name === "SecurityError") return "not_allowed";
  // NotReadableError = มีไมค์แต่โปรแกรมอื่นใช้อยู่ (Zoom ฯลฯ) — ข้อความต่างจาก "ไม่พบไมค์"
  if (name === "NotReadableError") return "mic_busy";
  if (name === "NotFoundError" || name === "OverconstrainedError") return "no_mic";
  return "unknown";
}

const subscribeNoop = () => () => undefined;

export function useSpeechRecognition({ createRecognizer = () => createWebSpeechRecognizer() }: { createRecognizer?: () => SpeechRecognizer } = {}) {
  const [state, dispatch] = useReducer(micReducer, MIC_IDLE);
  const [stream, setStream] = useState<MediaStream | null>(null);
  // server/ครั้งแรกถือว่ารองรับ (ไม่ให้ HTML ต่างกัน) แล้วค่อยเช็กจริงฝั่ง client
  const supported = useSyncExternalStore(subscribeNoop, isSpeechRecognitionSupported, () => true);
  const sessionRef = useRef<{ abort: () => void; stop: () => void } | null>(null);

  const start = useCallback(async () => {
    abortActiveSession?.();
    stopAllAudio();
    dispatch({ type: "START" });
    if (!isSpeechRecognitionSupported()) {
      dispatch({ type: "ERROR", error: "unsupported" });
      return;
    }

    let ended = false;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    let silenceTimer: ReturnType<typeof setTimeout> | undefined;
    let noSpeechTimer: ReturnType<typeof setTimeout> | undefined;
    let mediaStream: MediaStream | null = null;
    let recognizer: SpeechRecognizer | null = null;
    // กดปุ่มฟังเสียงระหว่างไมค์เปิด → ยกเลิกการฟังก่อน (ไมค์จะได้ไม่รับเสียงจากลำโพง)
    let offAudioPlay: (() => void) | null = null;

    const later = (fn: () => void, ms: number) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        if (!ended) fn();
      }, ms);
      timers.add(timer);
      return timer;
    };
    const cleanup = () => {
      ended = true;
      offAudioPlay?.();
      offAudioPlay = null;
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
      mediaStream?.getTracks().forEach((track) => track.stop());
      mediaStream = null;
      setStream(null);
      if (abortActiveSession === abort) abortActiveSession = null;
      if (sessionRef.current?.abort === abort) sessionRef.current = null;
    };
    const abort = () => {
      if (ended) return;
      recognizer?.abort();
      cleanup();
      dispatch({ type: "RESET" });
    };
    const stop = () => {
      if (ended) return;
      dispatch({ type: "PROCESS" });
      recognizer?.stop();
    };
    abortActiveSession = abort;
    sessionRef.current = { abort, stop };
    offAudioPlay = onBeforeAudioPlay(abort);

    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      if (ended) return;
      cleanup();
      dispatch({ type: "ERROR", error: mediaErrorCode(error) });
      return;
    }
    if (ended) {
      mediaStream.getTracks().forEach((track) => track.stop());
      return;
    }
    setStream(mediaStream);
    dispatch({ type: "PERMISSION_GRANTED" });

    recognizer = createRecognizer();
    recognizer.start({
      onAudioStart() {
        later(() => {
          playReadyBeep();
          dispatch({ type: "READY" });
          noSpeechTimer = later(() => {
            recognizer?.abort();
            cleanup();
            dispatch({ type: "ERROR", error: "no_speech" });
          }, NO_SPEECH_TIMEOUT_MS);
        }, READY_DELAY_MS);
      },
      onSpeechStart() {
        if (noSpeechTimer) clearTimeout(noSpeechTimer);
        dispatch({ type: "SPEECH" });
      },
      onResult({ transcript, alternatives, isFinal }) {
        if (ended) return;
        if (noSpeechTimer) clearTimeout(noSpeechTimer);
        if (isFinal) {
          dispatch({ type: "FINAL", transcript, alternatives });
          return;
        }
        dispatch({ type: "SPEECH", transcript });
        if (silenceTimer) clearTimeout(silenceTimer);
        silenceTimer = later(stop, SILENCE_MS);
      },
      onError(code) {
        if (ended) return;
        cleanup();
        dispatch({ type: "ERROR", error: code });
      },
      onEnd() {
        if (ended) return;
        cleanup();
        dispatch({ type: "END" });
      },
    });
  }, [createRecognizer]);

  /** หยุดฟังแล้วตรวจสิ่งที่พูดไปแล้ว (กดปุ่มระหว่างฟัง) */
  const stop = useCallback(() => sessionRef.current?.stop(), []);
  /** ยกเลิกและกลับเป็นสถานะเริ่มต้น */
  const reset = useCallback(() => {
    sessionRef.current?.abort();
    dispatch({ type: "RESET" });
  }, []);

  // ออกจากหน้า/unmount/หน้าถูกซ่อนด้วย <Activity> (Next 16 เก็บหน้าเดิมไว้) → ปิดไมค์ + ล้างผลเก่า
  // (กลับมาหน้าเดิมต้องไม่เห็น "ได้ยินว่า …" ของรอบก่อน — แชททดสอบ 6.3)
  useEffect(
    () => () => {
      sessionRef.current?.abort();
      dispatch({ type: "RESET" });
    },
    [],
  );

  return { state, stream, supported, start, stop, reset };
}
