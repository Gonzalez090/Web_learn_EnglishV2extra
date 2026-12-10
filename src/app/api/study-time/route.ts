import { isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { markRemindersSchema, recordStudyTimeSchema, updateDailyGoalSchema } from "@/features/study-timer/study-time.schema";
import { getStudyDay, markReminders, recordStudyTime, StudyTimeDateError, updateDailyGoal } from "@/features/study-timer/study-time.server";
import { jsonError, jsonOk, limitRequest, readJsonBody, requireUser, requireUserForMutation } from "@/lib/api-guard.server";
import { apiReadLimiter, createRateLimiter } from "@/lib/rate-limit.server";

/**
 * เวลาเรียนต่อวัน (10.4 · โฟลเดอร์ api/study-time ตามโครงใน spec) — login เท่านั้น (401 = ยังไม่ login → browser นับในเครื่อง)
 * GET   /api/study-time?date=YYYY-MM-DD → { seconds, goalMinutes (null = ยังไม่ตั้งในบัญชี), streak, xpTotal } (ทุกเครื่องเห็นยอดเดียวกัน)
 * POST  /api/study-time body { localDate, seconds } → { seconds, accepted, streak } · seconds ที่รับไม่เกินเวลาจริงตั้งแต่ส่งครั้งก่อน
 * PATCH /api/study-time body { dailyGoalMinutes 5|10|15|20, localDate } → { streak } เป้าเวลาต่อวันในบัญชี (10.5.1)
 * PATCH /api/study-time body { localDate, notified: [นาที] } → { notifiedMilestones } แจ้งเตือนพักที่แสดงแล้ววันนี้ (10.5.2)
 * GET คืน notifiedMilestones ด้วย
 * วันที่ไม่สมเหตุสมผล = 400 · rate limit 20 ครั้ง/นาที/ผู้ใช้ (ปกติส่งทุก 30 วิ + ตอนออกจากหน้า)
 */

const limiter = createRateLimiter({ limit: 20, windowMs: 60_000 });

export async function GET(request: Request): Promise<Response> {
  const guard = await requireUser();
  if (!guard.ok) return guard.response;
  const limited = limitRequest(apiReadLimiter, `study-time:${guard.userId}`);
  if (limited) return limited;
  const date = new URL(request.url).searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !isPlausibleLocalDate(date, new Date())) return jsonError("bad_request");
  try {
    return jsonOk(await getStudyDay(guard.userId, date));
  } catch (error) {
    console.error("[api/study-time] GET failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function POST(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const limit = limiter.tryAcquire(`study-time:${guard.userId}`);
  if (!limit.ok) return jsonError("too_many_requests", { retryAfterSeconds: limit.retryAfterMs / 1000 });

  const parsed = recordStudyTimeSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");

  try {
    return jsonOk(await recordStudyTime(guard.userId, parsed.data));
  } catch (error) {
    if (error instanceof StudyTimeDateError) return jsonError("bad_request");
    console.error("[api/study-time] POST failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}

export async function PATCH(request: Request): Promise<Response> {
  const guard = await requireUserForMutation(request);
  if (!guard.ok) return guard.response;

  const limit = limiter.tryAcquire(`study-time:${guard.userId}`);
  if (!limit.ok) return jsonError("too_many_requests", { retryAfterSeconds: limit.retryAfterMs / 1000 });

  const body = await readJsonBody(request);
  const goal = updateDailyGoalSchema.safeParse(body);
  const reminders = markRemindersSchema.safeParse(body);
  if (!goal.success && !reminders.success) return jsonError("bad_request");

  try {
    if (goal.success) return jsonOk(await updateDailyGoal(guard.userId, goal.data));
    if (reminders.success) return jsonOk(await markReminders(guard.userId, reminders.data));
    return jsonError("bad_request");
  } catch (error) {
    if (error instanceof StudyTimeDateError) return jsonError("bad_request");
    console.error("[api/study-time] PATCH failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
