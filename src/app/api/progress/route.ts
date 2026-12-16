import { canRecordLesson } from "@/features/progress/lesson-access.server";
import { recordLessonResultSchema } from "@/features/progress/progress.schema";
import { getProgressSummary, recordLessonResult } from "@/features/progress/progress.server";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { apiReadLimiter, createRateLimiter } from "@/lib/rate-limit.server";

/**
 * GET  /api/progress → { entries, xpTotal } ของผู้ใช้ที่ login (401 ถ้าไม่ login)
 * POST /api/progress → body { stage, lessonSlug, skill, score } → { entry, xpAwarded }
 * rate limit (12.1): GET 120/นาที (ร่วม apiReadLimiter) · POST 30 ครั้ง/นาที/ผู้ใช้
 */

export async function GET(): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const limited = limitRequest(apiReadLimiter, `progress:${guard.userId}`);
  if (limited) return limited;

  try {
    return jsonOk(await getProgressSummary(guard.userId));
  } catch (error) {
    console.error("[api/progress] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

const writeLimiter = createRateLimiter({ limit: 30, windowMs: 60_000 });

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;
  const limited = limitRequest(writeLimiter, `progress:${guard.userId}`);
  if (limited) return limited;

  const parsed = recordLessonResultSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");

  try {
    // บทที่ยังล็อก (stage ก่อนหน้ายังไม่จบ / บทก่อนหน้ายังไม่จบ) = ไม่บันทึก · 13.3.2b
    if (!(await canRecordLesson(guard.userId, parsed.data.stage, parsed.data.lessonSlug))) return jsonError("forbidden");
    return jsonOk(await recordLessonResult(guard.userId, parsed.data));
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/progress] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
