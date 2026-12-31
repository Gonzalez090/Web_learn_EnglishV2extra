/**
 * ความดังเสียงทั้งเว็บ (ผู้ใช้ขอ 2026-12-31) — ค่าเดียวใช้ทุกเสียง เก็บใน localStorage ต่ออุปกรณ์
 * level = 0–100 (ทีละ 10) · muted แยกจาก level → เปิดเสียงกลับมาได้ค่าเดิม · ค่าเริ่มต้น 100 (เท่าเดิมก่อนมีปุ่มนี้)
 */

export type VolumeState = { level: number; muted: boolean };

export const VOLUME_STEP = 10;
const DEFAULT_VOLUME: VolumeState = { level: 100, muted: false };
const STORAGE_KEY = "wle.volume.v1";

const listeners = new Set<() => void>();
/** null = ยังไม่ได้อ่านจากเครื่อง · เก็บ object เดิมไว้จนกว่าค่าจะเปลี่ยน (useSyncExternalStore ต้องการ) */
let current: VolumeState | null = null;

function load(): VolumeState {
  try {
    const raw: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
    if (typeof raw !== "object" || raw === null) return DEFAULT_VOLUME;
    const { level, muted } = raw as { level?: unknown; muted?: unknown };
    if (typeof level !== "number" || !Number.isFinite(level)) return DEFAULT_VOLUME;
    return { level: clamp(level), muted: muted === true };
  } catch {
    return DEFAULT_VOLUME; // ค่าเสีย / โหมดส่วนตัวเข้าถึง localStorage ไม่ได้
  }
}

function clamp(level: number): number {
  return Math.min(100, Math.max(0, Math.round(level)));
}

function notify() {
  for (const listener of [...listeners]) listener();
}

function update(next: VolumeState) {
  current = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // บันทึกไม่ได้ — ยังใช้ได้จนปิดหน้า
  }
  notify();
}

export function readVolume(): VolumeState {
  current ??= load();
  return current;
}

export function getServerVolume(): VolumeState {
  return DEFAULT_VOLUME;
}

/** ความดังที่ได้ยินจริง 0–100 (ปิดเสียง = 0) */
export function audibleLevel({ level, muted }: VolumeState): number {
  return muted ? 0 : level;
}

/** ปรับความดัง — เลื่อนตอนปิดเสียงอยู่ = เปิดเสียงด้วย */
export function setVolumeLevel(level: number): void {
  update({ level: clamp(level), muted: false });
}

/** เพิ่ม/ลดจากค่าที่ได้ยินอยู่ (อ่านค่าล่าสุดเสมอ — กดรัวไม่หลุด) */
export function changeVolume(delta: number): void {
  const level = audibleLevel(readVolume());
  const next = clamp(level + delta);
  if (next !== level) setVolumeLevel(next);
}

/** ปิด/เปิดเสียง — เคยลดจนถึง 0 แล้วกดเปิด → กลับไปค่าเริ่มต้น (ไม่งั้นกดแล้วยังเงียบ) */
export function toggleMute(): void {
  const state = readVolume();
  if (audibleLevel(state) > 0) update({ ...state, muted: true });
  else update({ level: state.level || DEFAULT_VOLUME.level, muted: false });
}

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY && event.key !== null) return; // null = ล้างทั้งหมด
  current = load();
  notify();
}

/** เปลี่ยนในแท็บนี้ หรือแท็บอื่น (storage event) */
export function subscribeVolume(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}
