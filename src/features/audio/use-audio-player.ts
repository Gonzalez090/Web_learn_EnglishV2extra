"use client";

import { useCallback, useSyncExternalStore } from "react";

import { type AudioState, getAudioPlayer, type PlayOptions } from "./audio-player";

const SERVER_STATE: AudioState = { status: "idle", id: null };
const subscribe = (listener: () => void) => getAudioPlayer().subscribe(listener);
const getSnapshot = () => getAudioPlayer().getState();
const getServerSnapshot = () => SERVER_STATE;

/**
 * สถานะเสียงของทั้งหน้า + สั่งเล่น/หยุด (ใช้ตัวเล่นตัวเดียวกันทุก component → ไม่มีเสียงซ้อน)
 * ปุ่มแต่ละอันดูว่าตัวเองกำลังเล่นด้วย state.id === id ของตัวเอง
 */
export function useAudioPlayer() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const play = useCallback((src: string, options?: PlayOptions) => getAudioPlayer().play(src, options), []);
  const stop = useCallback(() => getAudioPlayer().stop(), []);
  return { state, play, stop };
}
