import { localDateKey } from "@/features/progress/save-game-results";

import { STUDY_IDLE_MS, STUDY_SYNC_INTERVAL_MS, STUDY_SYNC_MAX_SECONDS } from "./study-time.schema";

/**
 * ตัวนับเวลาเรียนต่อวันฝั่ง browser (spec "เวลาเรียนและการแจ้งเตือนพัก" · 10.4) — store เดียวทั้งแอป (useSyncExternalStore)
 * - นับเฉพาะตอนมีหน้าเรียนเปิดอยู่ (StudyTimerActive/StudyTimerBadge mount อยู่ ≥ 1 ตัว — Activity ซ่อนหน้า = effect ถูกถอด = ไม่นับ)
 * - หยุดนับเมื่อไม่มีการกระทำ (แตะ/กด/พิมพ์) เกิน 60 วิ หรือแท็บถูกซ่อน · กลับมานับเมื่อมีการกระทำ
 * - login: ส่งยอดเพิ่มไป /api/study-time ทุก 30 วิ + ตอนซ่อนแท็บ/ออกจากหน้า (keepalive) · ยอดรวมใช้ค่าจาก server (ทุกเครื่องเห็นเท่ากัน)
 * - ยังไม่ login (401): เก็บยอดของวันในเครื่อง (localStorage) — ไม่รวมเข้าบัญชีตอน login
 * - ข้ามเที่ยงคืน: ส่งยอดค้างของวันเก่าก่อน แล้วเริ่มนับวันใหม่จาก 0
 */

export type StudyTimerStatus = "idle" | "counting" | "paused";
export type StudyTimerSnapshot = { date: string; seconds: number; status: StudyTimerStatus; loaded: boolean };

const LOCAL_STORAGE_NAME = "wle.study-time.v1";
const MAX_TICK_MS = 5_000;
const ENDPOINT = "/api/study-time";

const SERVER_SNAPSHOT: StudyTimerSnapshot = { date: "", seconds: 0, status: "idle", loaded: false };

let snapshot: StudyTimerSnapshot = SERVER_SNAPSHOT;
const listeners = new Set<() => void>();

let started = false;
let activeCount = 0;
let date = "";
let loaded = false;
/** null = ยังไม่รู้ (ยังไม่ได้คำตอบจาก server) */
let account: boolean | null = null;
/** ยอดที่ยืนยันแล้ว (จาก server หรือในเครื่อง) */
let baseSeconds = 0;
/** ส่งออกไปแล้ว รอคำตอบ */
let inflightSeconds = 0;
let pendingMs = 0;
let lastActivity = 0;
let lastTick = 0;
let lastSyncAttempt = 0;
let syncing = false;
/** คำตอบที่เก่ากว่าคำตอบที่ใช้ไปแล้วไม่ทับ (GET กับ POST ตอบสลับลำดับได้) */
let requestSeq = 0;
let appliedSeq = 0;

function isCounting(now: number): boolean {
  return activeCount > 0 && document.visibilityState === "visible" && now - lastActivity < STUDY_IDLE_MS;
}

function emit(): void {
  const status: StudyTimerStatus = activeCount === 0 ? "idle" : isCounting(Date.now()) ? "counting" : "paused";
  const seconds = baseSeconds + inflightSeconds + Math.floor(pendingMs / 1000);
  if (snapshot.date === date && snapshot.seconds === seconds && snapshot.status === status && snapshot.loaded === loaded) return;
  snapshot = { date, seconds, status, loaded };
  for (const listener of listeners) listener();
}

function readLocal(day: string): number {
  try {
    const stored = JSON.parse(window.localStorage.getItem(LOCAL_STORAGE_NAME) ?? "null") as { date?: unknown; seconds?: unknown } | null;
    return stored?.date === day && typeof stored.seconds === "number" && stored.seconds >= 0 ? Math.floor(stored.seconds) : 0;
  } catch {
    return 0;
  }
}

function writeLocal(day: string, seconds: number): void {
  try {
    window.localStorage.setItem(LOCAL_STORAGE_NAME, JSON.stringify({ date: day, seconds }));
  } catch {
    // เก็บในเครื่องไม่ได้ — ใช้ยอดในหน้านี้ไปก่อน
  }
}

function applyServerTotal(seq: number, day: string, seconds: number): void {
  if (day !== date || seq < appliedSeq) return;
  appliedSeq = seq;
  baseSeconds = seconds;
}

async function load(day: string): Promise<void> {
  const seq = ++requestSeq;
  try {
    const response = await fetch(`${ENDPOINT}?date=${day}`, { cache: "no-store" });
    if (response.status === 401) {
      account = false;
      if (day === date) baseSeconds = readLocal(day);
    } else if (response.ok) {
      account = true;
      const body = (await response.json()) as { seconds?: unknown };
      if (typeof body.seconds === "number") applyServerTotal(seq, day, body.seconds);
    }
  } catch {
    // ออฟไลน์ — นับต่อในหน้า แล้วส่งรอบถัดไป
  }
  if (day === date) loaded = true;
  emit();
}

/** ส่งยอดที่ค้าง (keepalive = ตอนซ่อนแท็บ/ออกจากหน้า: ยิงแล้วไม่รอ) */
function sync(keepalive = false): void {
  const seconds = Math.min(Math.floor(pendingMs / 1000), STUDY_SYNC_MAX_SECONDS);
  if (seconds < 1 || (syncing && !keepalive)) return;
  pendingMs -= seconds * 1000;
  const day = date;
  if (account === false) {
    baseSeconds += seconds;
    writeLocal(day, baseSeconds);
    emit();
    return;
  }
  const seq = ++requestSeq;
  const request = fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ localDate: day, seconds }),
    keepalive,
  });
  if (keepalive) {
    // ไม่รอคำตอบ (หน้ากำลังปิด) · ถ้าหน้ายังอยู่ ยอดจาก server มาตอนส่ง/โหลดรอบถัดไป
    baseSeconds += seconds;
    void request.catch(() => undefined);
    return;
  }
  syncing = true;
  inflightSeconds = seconds;
  void request
    .then(async (response) => {
      if (response.status === 401) {
        account = false;
        if (day === date) {
          baseSeconds = readLocal(day) + seconds;
          writeLocal(day, baseSeconds);
        }
      } else if (response.ok) {
        account = true;
        const body = (await response.json()) as { seconds?: unknown };
        if (typeof body.seconds === "number") applyServerTotal(seq, day, body.seconds);
      } else if (response.status >= 500 && day === date) {
        pendingMs += seconds * 1000; // server ล่ม → ส่งใหม่รอบหน้า (400/429 = ทิ้ง ไม่วนส่งซ้ำ)
      }
    })
    .catch(() => {
      if (day === date) pendingMs += seconds * 1000;
    })
    .finally(() => {
      syncing = false;
      inflightSeconds = 0;
      emit();
    });
}

function rollDate(): void {
  const today = localDateKey();
  if (today === date) return;
  sync(true);
  date = today;
  baseSeconds = 0;
  inflightSeconds = 0;
  pendingMs = 0;
  loaded = false;
  void load(today);
}

function tick(): void {
  const now = Date.now();
  rollDate();
  if (isCounting(now)) pendingMs += Math.min(Math.max(now - lastTick, 0), MAX_TICK_MS);
  lastTick = now;
  if (now - lastSyncAttempt >= STUDY_SYNC_INTERVAL_MS) {
    lastSyncAttempt = now;
    sync();
  }
  emit();
}

function onActivity(): void {
  const now = Date.now();
  if (!isCounting(now)) lastTick = now; // เพิ่งกลับมานับ — ไม่นับช่วงที่หยุดไป
  lastActivity = now;
  emit();
}

function onVisibilityChange(): void {
  if (document.visibilityState === "hidden") {
    lastActivity = 0; // กลับมาแล้วต้องมีการกระทำก่อนจึงนับต่อ
    sync(true);
  }
  emit();
}

function ensureStarted(): void {
  if (started || typeof window === "undefined") return;
  started = true;
  date = localDateKey();
  lastTick = Date.now();
  lastSyncAttempt = lastTick;
  void load(date);
  window.setInterval(tick, 1000);
  for (const type of ["pointerdown", "keydown"] as const) {
    window.addEventListener(type, onActivity, { capture: true, passive: true });
  }
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("pagehide", () => sync(true));
}

/** หน้าเรียนเรียกตอน mount — คืนฟังก์ชันเลิกนับตอน unmount */
export function activateStudyTimer(): () => void {
  ensureStarted();
  activeCount += 1;
  const now = Date.now();
  lastActivity = now; // เข้าหน้าเรียน = เริ่มนับ
  lastTick = now;
  emit();
  return () => {
    activeCount -= 1;
    emit();
  };
}

export function subscribeStudyTimer(listener: () => void): () => void {
  ensureStarted();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getStudyTimerSnapshot(): StudyTimerSnapshot {
  return snapshot;
}

export function getStudyTimerServerSnapshot(): StudyTimerSnapshot {
  return SERVER_SNAPSHOT;
}
