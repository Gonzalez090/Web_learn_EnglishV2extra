import { mergeLocalProgressSchema } from "@/features/progress/progress.schema";
import { unlockedMergeEntries } from "@/features/progress/lesson-access.server";
import { mergeLessonResults } from "@/features/progress/progress.server";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUserForMutation } from "@/lib/api-guard.server";
import { createRateLimiter } from "@/lib/rate-limit.server";

/**
 * POST /api/progress/merge → body { entries: [{ stage, lessonSlug, skill, score }] } → { merged, xpAwarded }
 * เรียกครั้งเดียวหลัง login เพื่อรวมความคืบหน้าที่เก็บใน localStorage ตอนยังไม่ login
 * rate limit (12.1): 5 ครั้ง/นาที/ผู้ใช้ (ปกติเรียกครั้งเดียวหลัง login · body ใหญ่ได้ถึง 400 KB)
 */

/** 2,400 รายการ × ~140 byte (lessonSlug ยาวสุด 80 ตัว ≈ 330 KB) — ต้องไม่น้อยกว่าที่ schema อนุญาต */
const MAX_BODY_BYTES = 400_000;

const limiter = createRateLimiter({ limit: 5, windowMs: 60_000 });

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;
  const limited = limitRequest(limiter, `merge:${guard.userId}`);
  if (limited) return limited;

  const parsed = mergeLocalProgressSchema.safeParse(await readJsonBody(request, MAX_BODY_BYTES));
  if (!parsed.success) return jsonError("bad_request");

  try {
    // รับเฉพาะบทที่ปลดล็อกตามลำดับ (13.3.2b) · ไม่เหลือ = ไม่ต้องเขียน DB
    const entries = await unlockedMergeEntries(guard.userId, parsed.data.entries);
    if (entries.length === 0) return jsonOk({ merged: 0, xpAwarded: 0 });
    return jsonOk(await mergeLessonResults(guard.userId, { ...parsed.data, entries }));
  } catch (error) {
    console.error("[api/progress/merge] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
