/**
 * ตัวรับเสียงพูด (speech recognition) แบบ abstraction — ตอนนี้ใช้ Web Speech API ของเบราว์เซอร์ (Chrome/Edge)
 * เผื่อเปลี่ยนเป็น Azure Speech ภายหลัง: ส่วนอื่นของเว็บใช้แค่ interface SpeechRecognizer
 * ไม่บันทึกและไม่อัปโหลดเสียงผู้ใช้ (เบราว์เซอร์ส่งไปถอดความเองตามกลไกของ Web Speech API)
 */

export type RecognizerErrorCode =
  /** ไม่ได้ยินเสียงพูด */
  | "no_speech"
  /** ผู้ใช้/เบราว์เซอร์ไม่อนุญาตไมค์ */
  | "not_allowed"
  /** ไม่มีไมค์ / เปิดไมค์ไม่ได้ */
  | "no_mic"
  /** เน็ตหลุด (Web Speech ของ Chrome ถอดความผ่านเน็ต) */
  | "network"
  | "unknown";

export type RecognizerHandlers = {
  /** ไมค์เริ่มรับเสียงจริงแล้ว (onaudiostart) — ห้ามบอก "พูดได้เลย" ก่อนนี้ */
  onAudioStart(): void;
  /** เริ่มได้ยินเสียงพูด */
  onSpeechStart(): void;
  /** ข้อความระหว่างพูด (interim) หรือผลสุดท้าย — alternatives เรียงจากมั่นใจมากไปน้อย */
  onResult(result: { transcript: string; alternatives: string[]; isFinal: boolean }): void;
  onError(code: RecognizerErrorCode): void;
  /** จบการฟัง (หลัง stop/abort/error/พูดจบ) — เรียกเสมอครั้งเดียว */
  onEnd(): void;
};

export interface SpeechRecognizer {
  start(handlers: RecognizerHandlers): void;
  /** หยุดรับเสียงแล้วรอผลสุดท้าย */
  stop(): void;
  /** ยกเลิกทันที ไม่เอาผล */
  abort(): void;
}

type WebSpeechAlternative = { transcript: string; confidence: number };
type WebSpeechResult = { isFinal: boolean; length: number; [index: number]: WebSpeechAlternative };
type WebSpeechEvent = { resultIndex: number; results: { length: number; [index: number]: WebSpeechResult } };

/** ส่วนของ SpeechRecognition ที่ใช้ (TypeScript lib dom ยังไม่มี type ครบ) */
export type WebSpeechRecognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onaudiostart: (() => void) | null;
  onspeechstart: (() => void) | null;
  onresult: ((event: WebSpeechEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
};

type WebSpeechConstructor = new () => WebSpeechRecognition;

function webSpeechConstructor(): WebSpeechConstructor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as { SpeechRecognition?: WebSpeechConstructor; webkitSpeechRecognition?: WebSpeechConstructor };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** เบราว์เซอร์นี้พูดตอบได้ไหม (Firefox/Safari บางรุ่นไม่ได้ → แนะนำ Chrome/Edge + โหมดกดเลือก) */
export function isSpeechRecognitionSupported(): boolean {
  return webSpeechConstructor() !== null && typeof navigator !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
}

export function errorCodeOf(error: string): RecognizerErrorCode | "aborted" {
  switch (error) {
    case "no-speech":
      return "no_speech";
    case "not-allowed":
    case "service-not-allowed":
      return "not_allowed";
    case "audio-capture":
      return "no_mic";
    case "network":
      return "network";
    case "aborted":
      return "aborted";
    default:
      return "unknown";
  }
}

/** Web Speech API · lang ค่าเริ่มต้น en-US · createInstance ใส่ตัวปลอมได้ตอนทดสอบ */
export function createWebSpeechRecognizer({
  lang = "en-US",
  createInstance = () => {
    const Ctor = webSpeechConstructor();
    if (!Ctor) throw new Error("speech recognition not supported");
    return new Ctor();
  },
}: { lang?: string; createInstance?: () => WebSpeechRecognition } = {}): SpeechRecognizer {
  let current: WebSpeechRecognition | null = null;

  return {
    start(handlers) {
      current?.abort();
      const recognition = createInstance();
      current = recognition;
      recognition.lang = lang;
      recognition.interimResults = true;
      recognition.continuous = false;
      // 5 ตัวเลือก: ASR ฟังคำสั้นไม่มีบริบทเพี้ยนบ่อย → เพิ่มโอกาสเจอคำที่พูดจริง (แชททดสอบ 6.4)
      recognition.maxAlternatives = 5;
      let ended = false;
      recognition.onaudiostart = () => handlers.onAudioStart();
      recognition.onspeechstart = () => handlers.onSpeechStart();
      recognition.onresult = (event) => {
        const result = event.results[event.results.length - 1];
        if (!result) return;
        const alternatives = Array.from({ length: result.length }, (_, i) => result[i]?.transcript.trim() ?? "").filter(Boolean);
        // interim: ต่อข้อความทุกช่วงที่ได้ยิน (Chrome แยกเป็นหลาย result ระหว่างพูด)
        const transcript = Array.from({ length: event.results.length }, (_, i) => event.results[i]?.[0]?.transcript ?? "")
          .join("")
          .trim();
        handlers.onResult({ transcript, alternatives: alternatives.length > 0 ? alternatives : [transcript], isFinal: result.isFinal });
      };
      recognition.onerror = (event) => {
        const code = errorCodeOf(event.error);
        if (code !== "aborted") handlers.onError(code);
      };
      recognition.onend = () => {
        if (ended) return;
        ended = true;
        if (current === recognition) current = null;
        handlers.onEnd();
      };
      recognition.start();
    },
    stop() {
      current?.stop();
    },
    abort() {
      current?.abort();
    },
  };
}
