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
          body: JSON.stringify({ stage, lessonSlug, gameId, answers }),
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
