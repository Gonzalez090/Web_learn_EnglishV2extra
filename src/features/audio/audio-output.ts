import { audibleLevel, readVolume, subscribeVolume } from "./audio-volume";

/**
 * ใส่ความดังที่ตั้งไว้ให้ <audio> ของตัวเล่นกลาง
 * - ทั่วไป: el.volume
 * - iPhone/iPad: iOS ไม่ให้เว็บตั้ง el.volume (ค่าไม่มีผล) → ต่อเสียงผ่าน Web Audio (GainNode) แทน
 *   ต่อเฉพาะเมื่อลดเสียงต่ำกว่า 100% ครั้งแรก — ต่อแล้วถอดไม่ได้ และเสียงจะเงียบถ้า AudioContext ไม่ทำงาน
 *   คนที่ใช้ 100% จึงเล่นแบบเดิมทุกอย่าง · ปิดเสียงใช้ el.muted (iOS รองรับ)
 */

type OutputElement = Pick<HTMLAudioElement, "volume" | "muted">;

/** รอ AudioContext กลับมาทำงานนานสุด (หลังสลับแอป/สายเข้า iOS จะพักไว้) */
const RESUME_TIMEOUT_MS = 1000;

/** iPadOS บอกตัวเองว่าเป็น Mac — แยกด้วยจอสัมผัส · เช็กจากการตั้ง volume ไม่ได้ (iOS คืนค่าเดิมทีหลัง อ่านทันทีจะดูเหมือนตั้งได้) */
function isAppleTouchDevice(): boolean {
  const { userAgent, maxTouchPoints } = navigator;
  return /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
}

export function createAudioOutput(el: OutputElement) {
  const needsGain = el instanceof HTMLMediaElement && isAppleTouchDevice();
  let graph: { context: AudioContext; gain: GainNode } | null = null;

  function resume(): void {
    if (graph && graph.context.state !== "running") void graph.context.resume().catch(() => undefined);
  }

  function connect(): void {
    if (graph || !(el instanceof HTMLMediaElement)) return;
    try {
      const context = new AudioContext();
      const gain = context.createGain();
      context.createMediaElementSource(el).connect(gain).connect(context.destination);
      graph = { context, gain };
      // iOS ยอมให้กลับมาทำงานเฉพาะตอนผู้ใช้แตะ — ปลุกไว้ก่อนเสียงถัดไป
      for (const type of ["touchend", "click", "keydown"] as const) document.addEventListener(type, resume, { capture: true, passive: true });
    } catch {
      // ไม่มี Web Audio → เล่นดังเท่าเดิม (ยังปรับด้วยปุ่มข้างเครื่องและปิดเสียงได้)
    }
  }

  function apply(): void {
    const level = audibleLevel(readVolume());
    el.muted = level === 0;
    if (level === 0) return;
    if (!needsGain) {
      el.volume = level / 100;
      return;
    }
    if (level < 100) connect();
    if (graph) graph.gain.gain.value = level / 100;
    resume();
  }

  subscribeVolume(apply); // อยู่ตลอดหน้าเหมือนตัวเล่น — ปรับระหว่างเสียงเล่นได้ทันที

  return {
    /** เรียกใน play() ก่อน el.play() (ยังอยู่ในจังหวะที่ผู้ใช้แตะ) */
    apply,

    /** "ready" = ได้ยินแล้ว · "resumed" = เพิ่งปลุก (ช่วงต้นเสียงอาจหาย ควรเริ่มใหม่) · "blocked" = iOS ยังไม่ให้ ต้องแตะก่อน */
    async waitUntilAudible(): Promise<"ready" | "resumed" | "blocked"> {
      if (!graph || el.muted || graph.context.state === "running") return "ready";
      const { context } = graph;
      await Promise.race([context.resume().catch(() => undefined), new Promise((resolve) => setTimeout(resolve, RESUME_TIMEOUT_MS))]);
      return (context.state as AudioContextState) === "running" ? "resumed" : "blocked";
    },
  };
}

export type AudioOutput = ReturnType<typeof createAudioOutput>;
