import type { GameAnswer } from "@/features/games/shared/game-scoring";

/**
 * ส่งผลเกมของบทไปบันทึกในบัญชี (POST /api/progress/games ทีละเกม — 7.2.4.2)
 * ยังไม่ login (401) / ส่งไม่สำเร็จ → ไม่เก็บในเครื่อง (คะแนนเกม/XP มีเฉพาะในบัญชี · ความคืบหน้าบทยังเก็บในเครื่องตามเดิม) — ไม่ throw
 * account = ทุกเกมบันทึกสำเร็จ · xpAwarded = XP ที่ server ให้จริง (เล่นซ้ำ = 0)
 */

export type LessonGameResult = { gameId: string; answers: GameAnswer[] };

export async function saveGameResults(
  stage: number,
  lessonSlug: string,
  results: readonly LessonGameResult[],
): Promise<{ account: boolean; xpAwarded: number }> {
  const outcomes = await Promise.all(
    results.map(async ({ gameId, answers }) => {
      try {
        const response = await fetch("/api/progress/games", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ stage, lessonSlug, gameId, answers, localDate: localDateKey() }),
        });
        if (!response.ok) return null;
        const body = (await response.json()) as { xpAwarded?: unknown };
        return typeof body.xpAwarded === "number" ? body.xpAwarded : 0;
      } catch {
        return null;
      }
    }),
  );
  const saved = outcomes.filter((value): value is number => value !== null);
  return { account: results.length > 0 && saved.length === results.length, xpAwarded: saved.reduce((sum, value) => sum + value, 0) };
}

/** วันที่ตามเครื่องผู้ใช้ "YYYY-MM-DD" (ตัดเที่ยงคืนตามเวลาเครื่อง — XP มินิเกมวันละครั้งต่อเกม) */
export function localDateKey(date: Date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/**
 * ส่งผลมินิเกม 1 รอบไปบันทึกในบัญชี (7.6.2) · ยังไม่ login / ส่งไม่สำเร็จ → account false (ไม่เก็บในเครื่อง) — ไม่ throw
 * xpAwarded = XP ที่ server ให้จริง (วันนี้ได้ XP เกมนี้ไปแล้ว = 0)
 */
export async function saveMiniGameResult(
  gameId: string,
  from: string,
  answers: readonly GameAnswer[],
): Promise<{ account: boolean; xpAwarded: number }> {
  try {
    const response = await fetch("/api/progress/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "mini", gameId, from, localDate: localDateKey(), answers }),
    });
    if (!response.ok) return { account: false, xpAwarded: 0 };
    const body = (await response.json()) as { xpAwarded?: unknown };
    return { account: true, xpAwarded: typeof body.xpAwarded === "number" ? body.xpAwarded : 0 };
  } catch {
    return { account: false, xpAwarded: 0 };
  }
}

export type SpeedTapSaved = { account: true; xpAwarded: number; best: number; newBest: boolean } | { account: false };

/** ส่งผล Speed Tap 1 รอบ (7.6.3.2) · ยังไม่ login / ส่งไม่สำเร็จ → account false (ไม่เก็บในเครื่อง — ผู้ใช้เลือก) — ไม่ throw */
export async function saveSpeedTapResult(answers: readonly GameAnswer[]): Promise<SpeedTapSaved> {
  try {
    const response = await fetch("/api/progress/games", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "speed", localDate: localDateKey(), answers }),
    });
    if (!response.ok) return { account: false };
    const body = (await response.json()) as { xpAwarded?: unknown; best?: unknown; newBest?: unknown };
    return {
      account: true,
      xpAwarded: typeof body.xpAwarded === "number" ? body.xpAwarded : 0,
      best: typeof body.best === "number" ? body.best : 0,
      newBest: body.newBest === true,
    };
  } catch {
    return { account: false };
  }
}

/** สถิติดีสุด Speed Tap ในบัญชี · undefined = ยังไม่ login / โหลดไม่ได้ · null = ยังไม่เคยเล่น */
export async function loadSpeedTapBest(): Promise<number | null | undefined> {
  try {
    const response = await fetch("/api/progress/games", { cache: "no-store" });
    if (!response.ok) return undefined;
    const body = (await response.json()) as { speedTapBest?: unknown };
    return typeof body.speedTapBest === "number" ? body.speedTapBest : null;
  } catch {
    return undefined;
  }
}
