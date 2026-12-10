import { recordConversationSchema } from "@/features/city-map/place.schema";
import { getPlaceRelationships, recordConversation } from "@/features/city-map/relationships.server";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { apiReadLimiter, createRateLimiter } from "@/lib/rate-limit.server";

/**
 * ความสนิทกับคนประจำที่ (9.4 · โฟลเดอร์ api/city/ ผู้ใช้อนุญาต 2026-12-09) — login เท่านั้น (401 = ยังไม่ login: หน้าเว็บถือเป็นเพิ่งรู้จัก)
 * GET  /api/city/relationships?place=<slug> → { residents: [{ residentId, level, conversationsCompleted }] } · สถานที่ไม่มีจริง = 404
 * POST /api/city/relationships body { placeSlug, topicSlug, localDate, turns[] } → { counted, xpAwarded, residentId, level, conversationsCompleted, leveledUp }
 *   server ตรวจสถานะพูดได้/หัวข้อ/ไฟล์บทสนทนา/เทิร์นเอง (ไม่ผ่าน = 400) · rate limit 30 ครั้ง/นาที/ผู้ใช้
 */

const limiter = createRateLimiter({ limit: 30, windowMs: 60_000 });

export async function GET(request: Request): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const limited = limitRequest(apiReadLimiter, `city:${guard.userId}`);
  if (limited) return limited;
  const placeSlug = new URL(request.url).searchParams.get("place") ?? "";
  try {
    const residents = await getPlaceRelationships(guard.userId, placeSlug);
    return residents ? jsonOk({ residents }) : jsonError("not_found");
  } catch (error) {
    console.error("[api/city/relationships] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const limit = limiter.tryAcquire(`city:${guard.userId}`);
  if (!limit.ok) return jsonError("too_many_requests", { retryAfterSeconds: limit.retryAfterMs / 1000 });

  const parsed = recordConversationSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");

  try {
    const result = await recordConversation(guard.userId, parsed.data);
    return result ? jsonOk(result) : jsonError("bad_request");
  } catch (error) {
    // log แค่ชื่อ error — ไม่ log ข้อมูลผู้ใช้/SQL/stack ลง console
    console.error("[api/city/relationships] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
