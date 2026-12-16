import { recordLessonAnswersSchema, recordReviewAnswersSchema } from "@/features/daily-review/answers.schema";
import { canRecordLesson } from "@/features/progress/lesson-access.server";
import { listReviewCandidates, recordLessonAnswers, recordReviewAnswers } from "@/features/daily-review/review.server";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { apiReadLimiter, createRateLimiter } from "@/lib/rate-limit.server";

/**
 * ทบทวนประจำวัน (10.1.2 · โฟลเดอร์ api/answers ตามโครงใน spec — ผู้ใช้อนุญาต API ทบทวน 2026-12-09) — login เท่านั้น (401 = ยังไม่ login)
 * GET  /api/answers → { items: ReviewCandidate[] } รายการทบทวนตามความสำคัญ (สูงสุด 20)
 * POST /api/answers body { stage, lessonSlug, localDate, speak[], dialogue[] } → { recorded } · server ตรวจคำ/เทิร์นกับ content (ไม่ผ่าน = 400)
 * POST /api/answers body { mode: "review", localDate, answers[] } → { recorded, xpAwarded } (ทบทวนประจำวัน 10.2 · ต้องเป็นรายการทบทวนของผู้ใช้)
 * rate limit 30 ครั้ง/นาที/ผู้ใช้
 */

const limiter = createRateLimiter({ limit: 30, windowMs: 60_000 });

export async function GET(): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const limited = limitRequest(apiReadLimiter, `answers:${guard.userId}`);
  if (limited) return limited;
  try {
    return jsonOk({ items: await listReviewCandidates(guard.userId) });
  } catch (error) {
    console.error("[api/answers] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const limit = limiter.tryAcquire(`answers:${guard.userId}`);
  if (!limit.ok) return jsonError("too_many_requests", { retryAfterSeconds: limit.retryAfterMs / 1000 });

  const body = await readJsonBody(request);
  const review = recordReviewAnswersSchema.safeParse(body);
  const lesson = recordLessonAnswersSchema.safeParse(body);
  if (!review.success && !lesson.success) return jsonError("bad_request");

  try {
    // คำตอบของบทที่ยังล็อก = ไม่บันทึก (13.3.2b)
    if (!review.success && lesson.success && !(await canRecordLesson(guard.userId, lesson.data.stage, lesson.data.lessonSlug))) {
      return jsonError("forbidden");
    }
    const result = review.success
      ? await recordReviewAnswers(guard.userId, review.data)
      : lesson.success
        ? await recordLessonAnswers(guard.userId, lesson.data)
        : null;
    return result ? jsonOk(result) : jsonError("bad_request");
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/answers] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
