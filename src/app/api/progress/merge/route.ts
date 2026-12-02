import { mergeLocalProgressSchema } from "@/features/progress/progress.schema";
import { mergeLessonResults } from "@/features/progress/progress.server";
import { jsonError, jsonOk, readJsonBody, requireUserForMutation } from "@/lib/api-guard.server";

/**
 * POST /api/progress/merge → body { entries: [{ stage, lessonSlug, skill, score }] } → { merged, xpAwarded }
 * เรียกครั้งเดียวหลัง login เพื่อรวมความคืบหน้าที่เก็บใน localStorage ตอนยังไม่ login
 * TODO(12.1): rate limit
 */

/** 2,400 รายการ × ~140 byte (lessonSlug ยาวสุด 80 ตัว ≈ 330 KB) — ต้องไม่น้อยกว่าที่ schema อนุญาต */
const MAX_BODY_BYTES = 400_000;

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const parsed = mergeLocalProgressSchema.safeParse(await readJsonBody(request, MAX_BODY_BYTES));
  if (!parsed.success) return jsonError("bad_request");

  try {
    return jsonOk(await mergeLessonResults(guard.userId, parsed.data));
  } catch (error) {
    console.error("[api/progress/merge] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
