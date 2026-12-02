import { recordLessonResultSchema } from "@/features/progress/progress.schema";
import { getProgressSummary, recordLessonResult } from "@/features/progress/progress.server";
import { jsonError, jsonOk, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";

/**
 * GET  /api/progress → { entries, xpTotal } ของผู้ใช้ที่ login (401 ถ้าไม่ login)
 * POST /api/progress → body { stage, lessonSlug, skill, score } → { entry, xpAwarded }
 * TODO(12.1): rate limit
 */

export async function GET(): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;

  try {
    return jsonOk(await getProgressSummary(guard.userId));
  } catch (error) {
    console.error("[api/progress] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const parsed = recordLessonResultSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");

  try {
    return jsonOk(await recordLessonResult(guard.userId, parsed.data));
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/progress] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
