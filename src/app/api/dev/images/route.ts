import { loadLessonItems, loadPlaceItems } from "@/features/image-picker/image-picker-data.server";
import { PixabayError } from "@/features/image-picker/pixabay-client.server";
import { imageSaver, SaveImageError } from "@/features/image-picker/save-image.server";
import { type SaveImageErrorCode, saveImageRequestSchema } from "@/features/image-picker/save-image.schema";
import { jsonError, jsonOk, readJsonBody, rejectCrossSiteJson } from "@/lib/api-guard.server";

/**
 * POST /api/dev/images (dev-only — production ตอบ 404) — บันทึกภาพ Pixabay ที่กดเลือก
 * body: { target, itemId, pixabayId, search } (ดู save-image.schema.ts) → SaveImageResponse
 * error: 400 body ผิด/ไม่มีคำนี้ · 409 image_not_found · 413 too_large · 422 invalid_image · 429 + Retry-After · 502 download_failed
 */

const SAVE_ERROR_STATUS: Record<SaveImageErrorCode, number> = {
  image_not_found: 409,
  too_large: 413,
  invalid_image: 422,
  download_failed: 502,
};

export async function POST(request: Request): Promise<Response> {
  if (process.env.NODE_ENV !== "development") return jsonError("not_found");

  // route นี้เขียนไฟล์ในเครื่อง — กันเว็บอื่นยิงมาที่ localhost (CSRF)
  const rejected = rejectCrossSiteJson(request);
  if (rejected) return rejected;

  const parsed = saveImageRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");
  const { target, itemId, pixabayId, search } = parsed.data;

  try {
    // หาคำ/สถานที่จาก content จริง (slug ผิด/ไม่มีจริง = 400) — โฟลเดอร์ปลายทางมาจาก content ไม่ใช่จาก client
    const items =
      target.kind === "vocab" ? await loadLessonItems(target.stage, target.lesson) : await loadPlaceItems(target.place);
    const item = items?.find((candidate) => candidate.id === itemId);
    if (!item) return jsonError("bad_request");

    return jsonOk(await imageSaver.save({ item, pixabayId, search }));
  } catch (error) {
    if (error instanceof SaveImageError) {
      return Response.json(
        { error: error.code },
        { status: SAVE_ERROR_STATUS[error.code], headers: { "Cache-Control": "private, no-store" } },
      );
    }
    if (error instanceof PixabayError) {
      if (error.code === "rate_limited") {
        return jsonError("too_many_requests", { retryAfterSeconds: (error.retryAfterMs ?? 60_000) / 1000 });
      }
      console.error("[api/dev/images]", error.code);
      return jsonError("bad_gateway");
    }
    console.error("[api/dev/images] failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
