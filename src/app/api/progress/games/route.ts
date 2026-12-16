import { recordGameResult } from "@/features/progress/game-scores.server";
import { canRecordLesson } from "@/features/progress/lesson-access.server";
import { getSpeedTapBest, recordMiniGameResult, recordSpeedTapResult } from "@/features/progress/mini-game-scores.server";
import { recordGameResultSchema, recordMiniGameResultSchema, recordSpeedTapResultSchema } from "@/features/progress/progress.schema";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { apiReadLimiter, createRateLimiter } from "@/lib/rate-limit.server";

/**
 * POST /api/progress/games → { xpAwarded }
 *   เกมในบท (7.2.4.2): body { stage, lessonSlug, gameId, answers[] }
 *   มินิเกม (7.6.2): body { mode: "mini", gameId, from, localDate, answers[] } — XP วันละครั้งต่อเกม
 *   Speed Tap (7.6.3.2): body { mode: "speed", localDate, answers[] } → { xpAwarded, best, newBest }
 * GET /api/progress/games → { speedTapBest } สถิติดีสุด Speed Tap (ยังไม่เคยเล่น = null)
 * login เท่านั้น (401 = ยังไม่ login — client ไม่เก็บคะแนนเกมในเครื่อง) · server ตรวจเกม/คำกับ content และคิดคะแนน/XP เอง (ไม่ผ่าน = 400)
 * rate limit ต่อผู้ใช้ 30 ครั้ง/นาที (รวมเกมในบท + มินิเกม) · ในหน่วยความจำต่อ process (นับรวมหลาย instance ในเฟส 12.1)
 */

const limiter = createRateLimiter({ limit: 30, windowMs: 60_000 });

export async function GET(): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const limited = limitRequest(apiReadLimiter, `games:${guard.userId}`);
  if (limited) return limited;

  try {
    return jsonOk({ speedTapBest: await getSpeedTapBest(guard.userId) });
  } catch (error) {
    console.error("[api/progress/games] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const limit = limiter.tryAcquire(`games:${guard.userId}`);
  if (!limit.ok) return jsonError("too_many_requests", { retryAfterSeconds: limit.retryAfterMs / 1000 });

  const body = await readJsonBody(request);
  const speed = recordSpeedTapResultSchema.safeParse(body);
  const mini = recordMiniGameResultSchema.safeParse(body);
  const lesson = recordGameResultSchema.safeParse(body);
  if (!speed.success && !mini.success && !lesson.success) return jsonError("bad_request");

  try {
    // ผลเกมของบทที่ยังล็อก = ไม่บันทึก (13.3.2b) · มินิเกม/Speed Tap ตรวจสิทธิ์ของตัวเองอยู่แล้ว
    if (!speed.success && !mini.success && lesson.success && !(await canRecordLesson(guard.userId, lesson.data.stage, lesson.data.lessonSlug))) {
      return jsonError("forbidden");
    }
    const result = speed.success
      ? await recordSpeedTapResult(guard.userId, speed.data)
      : mini.success
        ? await recordMiniGameResult(guard.userId, mini.data)
        : lesson.success
          ? await recordGameResult(guard.userId, lesson.data)
          : null;
    return result ? jsonOk(result) : jsonError("bad_request");
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/progress/games] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
