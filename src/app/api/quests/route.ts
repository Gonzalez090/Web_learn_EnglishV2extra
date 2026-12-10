import { getOrCreateQuests } from "@/features/daily-quests/quests.server";
import { isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { jsonError, jsonOk, requireUser } from "@/lib/api-guard.server";

/**
 * GET /api/quests?date=YYYY-MM-DD → { quests: QuestView[] } ภารกิจของวัน (วันที่ตามเครื่อง · ไม่มี = สร้างให้ 3 อัน) — 10.3.1
 * login เท่านั้น (401) · วันที่ไม่สมเหตุสมผล (ห่างวันนี้เกิน 1 วัน/ไม่มีจริง) = 400 · ภารกิจเก็บใน DB ทุกเครื่องเห็นชุดเดียวกัน
 */
export async function GET(request: Request): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isPlausibleLocalDate(date, new Date())) return jsonError("bad_request");
  try {
    return jsonOk({ quests: await getOrCreateQuests(guard.userId, date) });
  } catch (error) {
    console.error("[api/quests] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
