import type { RecognizerErrorCode } from "./speech-recognizer";

/**
 * state machine ของปุ่มไมค์ (spec "การพูด") — pure reducer ทดสอบได้โดยไม่ต้องมีเบราว์เซอร์
 * idle → requesting-permission → preparing → ready → listening → processing → result | error
 * "ready" (พูดได้เลย) เกิดหลัง onaudiostart + หน่วง ~300ms เท่านั้น · event ที่มาผิดจังหวะถูกทิ้ง (คืน state เดิม)
 */

/** unsupported = เบราว์เซอร์ฟังเสียงพูดไม่ได้ · mic_busy = ไมค์ถูกโปรแกรมอื่นใช้อยู่ */
export type MicErrorCode = RecognizerErrorCode | "unsupported" | "mic_busy";

export type MicState =
  | { status: "idle" }
  | { status: "requesting-permission" }
  | { status: "preparing" }
  | { status: "ready" }
  | { status: "listening"; transcript: string }
  | { status: "processing"; transcript: string }
  | { status: "result"; transcript: string; alternatives: string[] }
  | { status: "error"; error: MicErrorCode };

export type MicEvent =
  | { type: "START" }
  | { type: "PERMISSION_GRANTED" }
  /** onaudiostart + หน่วงแล้ว → พูดได้ */
  | { type: "READY" }
  /** เริ่มได้ยิน / ข้อความระหว่างพูด */
  | { type: "SPEECH"; transcript?: string }
  /** หยุดฟัง (เงียบ 1.5 วิ / ผู้ใช้กดหยุด) รอผลสุดท้าย */
  | { type: "PROCESS" }
  | { type: "FINAL"; transcript: string; alternatives: string[] }
  | { type: "ERROR"; error: MicErrorCode }
  /** recognizer จบ — ถ้ายังไม่มีผลสุดท้ายแต่มีข้อความระหว่างพูด ใช้ข้อความนั้น · ไม่มีเลย = ไม่ได้ยินเสียง */
  | { type: "END" }
  | { type: "RESET" };

export const MIC_IDLE: MicState = { status: "idle" };

/** สถานะที่ไมค์กำลังทำงาน (กดซ้ำไม่ได้ / ต้อง cleanup) */
export function isMicActive(state: MicState): boolean {
  return state.status !== "idle" && state.status !== "result" && state.status !== "error";
}

export function micReducer(state: MicState, event: MicEvent): MicState {
  switch (event.type) {
    case "START":
      return isMicActive(state) ? state : { status: "requesting-permission" };
    case "PERMISSION_GRANTED":
      return state.status === "requesting-permission" ? { status: "preparing" } : state;
    case "READY":
      return state.status === "preparing" ? { status: "ready" } : state;
    case "SPEECH":
      if (state.status === "ready") return { status: "listening", transcript: event.transcript ?? "" };
      if (state.status === "listening") return { status: "listening", transcript: event.transcript ?? state.transcript };
      return state;
    case "PROCESS":
      if (state.status === "listening") return { status: "processing", transcript: state.transcript };
      return state;
    case "FINAL":
      if (state.status === "listening" || state.status === "processing" || state.status === "ready") {
        const transcript = event.transcript.trim();
        return transcript ? { status: "result", transcript, alternatives: event.alternatives } : { status: "error", error: "no_speech" };
      }
      return state;
    case "ERROR":
      return isMicActive(state) ? { status: "error", error: event.error } : state;
    case "END":
      if (state.status === "listening" || state.status === "processing") {
        return state.transcript.trim()
          ? { status: "result", transcript: state.transcript.trim(), alternatives: [state.transcript.trim()] }
          : { status: "error", error: "no_speech" };
      }
      // จบก่อนได้ยินอะไรเลย (เช่น ไม่พูดจนหมดเวลา)
      if (state.status === "ready" || state.status === "preparing") return { status: "error", error: "no_speech" };
      return state;
    case "RESET":
      return MIC_IDLE;
  }
}
