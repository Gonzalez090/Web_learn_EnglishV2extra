import { recordLessonAnswersSchema } from "@/features/daily-review/answers.schema";
import { listReviewCandidates, recordLessonAnswers } from "@/features/daily-review/review.server";
import { jsonError, jsonOk, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { createRateLimiter } from "@/lib/rate-limit.server";

/**
 * ทบทวนประจำวัน (10.1.2 · โฟลเดอร์ api/answers ตามโครงใน spec — ผู้ใช้อนุญาต API ทบทวน 2026-12-09) — login เท่านั้น (401 = ยังไม่ login)
 * GET  /api/answers → { items: ReviewCandidate[] } รายการทบทวนตามความสำคัญ (สูงสุด 20)
 * POST /api/answers body { stage, lessonSlug, localDate, speak[], dialogue[] } → { recorded } · server ตรวจคำ/เทิร์นกับ content (ไม่ผ่าน = 400)
 * rate limit 30 ครั้ง/นาที/ผู้ใช้
 */

const limiter = createRateLimiter({ limit: 30, windowMs: 60_000 });

export async function GET(): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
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

  const parsed = recordLessonAnswersSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");

  try {
    const result = await recordLessonAnswers(guard.userId, parsed.data);
    return result ? jsonOk(result) : jsonError("bad_request");
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/answers] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
