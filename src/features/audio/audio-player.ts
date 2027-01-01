/**
 * ตัวเล่นเสียงกลางของทั้งเว็บ (ฝั่ง browser) — spec "เสียง (TTS)":
 * - ก่อนเล่นเสียงใหม่ต้องหยุดเสียงเดิมเสมอ (ห้ามซ้อน) → ใช้ <audio> ตัวเดียวทั้งเว็บ
 * - คำ/ประโยคใช้ไฟล์ slow แยก (ไม่ลด playbackRate) · บทสนทนาใช้ rate 0.85 + preservesPitch
 * - stopAllAudio() ให้ปุ่มไมค์เรียกก่อนเปิดไมค์ (กันไมค์ได้ยินเสียงจากลำโพง)
 * เล่นแค่ไฟล์ที่สร้างไว้แล้ว ไม่เรียก TTS ตอนผู้ใช้กดฟัง
 */

import { type AudioOutput, createAudioOutput } from "./audio-output";

export type AudioErrorCode =
  /** เบราว์เซอร์ไม่ให้เล่น (ยังไม่ได้แตะหน้าจอ / autoplay ถูกปิด) */
  | "not_allowed"
  /** ไม่มีไฟล์ / ไฟล์เสีย / ชนิดไฟล์ไม่รองรับ */
  | "not_found"
  /** โหลดไฟล์ไม่สำเร็จ (เน็ตหลุด) */
  | "network"
  | "unknown";

export type AudioState =
  | { status: "idle"; id: null }
  | { status: "loading" | "playing"; id: string }
  | { status: "error"; id: string; error: AudioErrorCode };

export type PlayOptions = {
  /** ใช้แยกว่าปุ่มไหนกำลังเล่น (ค่าเริ่มต้น = src) */
  id?: string;
  /** ความเร็วเล่น (ค่าเริ่มต้น 1) — ใช้กับบทสนทนาเท่านั้น (0.85) */
  rate?: number;
  /** คงระดับเสียงเมื่อเปลี่ยน rate (ค่าเริ่มต้น true) */
  preservesPitch?: boolean;
  /** เล่นจนจบไฟล์เอง (ไม่เรียกเมื่อถูกหยุด/เปลี่ยนเสียง/error) — เรื่องฟังยาวใช้เล่นประโยคถัดไป (13.7.0) */
  onEnded?: () => void;
};

/** สิ่งที่ตัวเล่นต้องใช้จาก <audio> — แยกไว้ให้ทดสอบด้วยตัวปลอมได้ */
export type AudioElementLike = Pick<
  HTMLAudioElement,
  | "src"
  | "currentTime"
  | "playbackRate"
  | "preservesPitch"
  | "volume"
  | "muted"
  | "error"
  | "paused"
  | "ended"
  | "play"
  | "pause"
  | "load"
  | "removeAttribute"
  | "addEventListener"
>;

const IDLE: AudioState = { status: "idle", id: null };

/** เรียกก่อนเล่นเสียงทุกครั้ง — ปุ่มไมค์ใช้ยกเลิกการฟัง (กันไมค์ได้ยินเสียงจากลำโพง) */
const beforePlayListeners = new Set<() => void>();

export function onBeforeAudioPlay(listener: () => void): () => void {
  beforePlayListeners.add(listener);
  return () => beforePlayListeners.delete(listener);
}

export function createAudioPlayer(createElement: () => AudioElementLike = () => new Audio()) {
  let element: AudioElementLike | null = null;
  /** ความดังที่ผู้ใช้ตั้งไว้ (รวมทางของ iPhone/iPad) — สร้างคู่กับ element */
  let output: AudioOutput | null = null;
  let state: AudioState = IDLE;
  /** เพิ่มทุกครั้งที่เล่น/หยุด — event ของเสียงเก่าที่มาช้าจะถูกทิ้ง */
  let generation = 0;
  /** src ของเสียงปัจจุบัน (URL เต็มตามที่ el.src คืน) — event จากไฟล์อื่นที่มาช้าจะไม่ถูกนับ */
  let activeSrc = "";
  /** onEnded ของเสียงปัจจุบัน */
  let activeOnEnded: (() => void) | undefined;
  const listeners = new Set<() => void>();

  function setState(next: AudioState) {
    state = next;
    for (const listener of listeners) listener();
  }

  function errorCodeOf(el: AudioElementLike): AudioErrorCode {
    switch (el.error?.code) {
      case 2: // MEDIA_ERR_NETWORK
        return "network";
      case 3: // MEDIA_ERR_DECODE
      case 4: // MEDIA_ERR_SRC_NOT_SUPPORTED (รวม 404)
        return "not_found";
      default:
        return "unknown";
    }
  }

  function getElement(): AudioElementLike {
    if (element) return element;
    const el = createElement();
    el.addEventListener("playing", () => {
      if (state.status === "loading") setState({ status: "playing", id: state.id });
    });
    el.addEventListener("pause", () => {
      // หยุดจากนอกโค้ดเรา (หูฟังหลุด, ปุ่ม media ของ OS, iOS ตัดเสียงตอนสายเข้า) → กลับเป็น idle ไม่ให้ปุ่มค้างสีเข้ม
      // ข้าม: เล่นจบ (ended จัดการ) · pause ที่มาจาก halt() ตอนเปลี่ยนเสียง (ตอน event มาถึง play() ตัวใหม่เรียกแล้ว → paused = false)
      if (el.ended || !el.paused) return;
      if (state.status === "playing" || state.status === "loading") setState(IDLE);
    });
    el.addEventListener("ended", () => {
      // el.ended = false → event ของไฟล์เก่าที่มาถึงหลังเปลี่ยนเสียงแล้ว
      if (!el.ended || (state.status !== "playing" && state.status !== "loading")) return;
      const onEnded = activeOnEnded;
      activeOnEnded = undefined;
      setState(IDLE);
      onEnded?.();
    });
    el.addEventListener("error", () => {
      // หลัง stop()/เปลี่ยนเสียง เราลบ src ทิ้ง — error ของไฟล์เก่าไม่ใช่ error ของเสียงปัจจุบัน
      if (!activeSrc || el.src !== activeSrc) return;
      if (state.status === "loading" || state.status === "playing") setState({ status: "error", id: state.id, error: errorCodeOf(el) });
    });
    element = el;
    output = createAudioOutput(el);
    return el;
  }

  function halt(el: AudioElementLike) {
    el.pause();
    el.removeAttribute("src");
    el.load(); // ยกเลิกการโหลดที่ค้าง
  }

  return {
    getState: (): AudioState => state,

    subscribe(listener: () => void): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },

    /** หยุดเสียงเดิม (ถ้ามี) แล้วเล่นไฟล์นี้ตั้งแต่ต้น — กดปุ่มเดิมซ้ำ = เล่นใหม่ตั้งแต่ต้น */
    async play(src: string, { id = src, rate = 1, preservesPitch = true, onEnded }: PlayOptions = {}): Promise<void> {
      for (const listener of [...beforePlayListeners]) listener();
      const el = getElement();
      const current = ++generation;
      halt(el);
      activeOnEnded = onEnded;
      setState({ status: "loading", id });
      el.src = src;
      activeSrc = el.src;
      el.playbackRate = rate;
      el.preservesPitch = preservesPitch;
      el.currentTime = 0;
      output?.apply();
      try {
        await el.play();
        const audible = await output?.waitUntilAudible();
        if (current !== generation) return;
        if (audible === "resumed") el.currentTime = 0;
        if (audible === "blocked") {
          halt(el);
          setState({ status: "error", id, error: "not_allowed" });
        }
      } catch (error) {
        if (current !== generation) return; // ถูกเสียงใหม่/stop แทรก (AbortError) — ไม่ใช่ error
        const name = error instanceof Error ? error.name : "";
        setState({
          status: "error",
          id,
          error: name === "NotAllowedError" ? "not_allowed" : name === "NotSupportedError" ? "not_found" : errorCodeOf(el),
        });
      }
    },

    /** หยุดทุกเสียงทันที (เรียกได้แม้ไม่มีเสียงเล่นอยู่) */
    stop(): void {
      generation++;
      activeSrc = "";
      activeOnEnded = undefined;
      if (element) halt(element);
      if (state.status !== "idle") setState(IDLE);
    },
  };
}

export type AudioPlayer = ReturnType<typeof createAudioPlayer>;

let shared: AudioPlayer | null = null;

/** ตัวเล่นตัวเดียวของทั้งหน้า (สร้างเมื่อเรียกครั้งแรกใน browser) */
export function getAudioPlayer(): AudioPlayer {
  shared ??= createAudioPlayer();
  return shared;
}

/** หยุดทุกเสียง — ปุ่มไมค์เรียกก่อนเปิดไมค์ · ปลอดภัยถ้าเรียกตอนยังไม่เคยเล่นเสียง */
export function stopAllAudio(): void {
  shared?.stop();
}
