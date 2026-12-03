import { ImageActionError, imageActions } from "@/features/image-picker/image-actions.server";
import { loadLessonItems, loadPlaceItems } from "@/features/image-picker/image-picker-data.server";
import { imageActionRequestSchema } from "@/features/image-picker/save-image.schema";
import { jsonError, jsonOk, readJsonBody, rejectCrossSiteJson } from "@/lib/api-guard.server";

/**
 * POST /api/dev/images/actions (dev-only — production ตอบ 404)
 * { action: "reuse", target, itemId, imageId } → ให้คำใช้ภาพที่มีอยู่แล้ว
 * { action: "needs-ai", target, itemId, needsAi } → ทำเครื่องหมาย/ยกเลิก "ต้องใช้ภาพ AI"
 * { action: "voice", target, itemId, voice } → ตั้งเสียงของคำตามเพศคนในภาพ (แก้ content/vocab/<stage>.json)
 * error: 400 body ผิด/ไม่มีคำนี้ · 409 image_not_found · 422 not_vocab (ภาพสถานที่ reuse/ตั้งเสียงไม่ได้)
 *        · 422 not_vocab_image (reuse ได้เฉพาะภาพใน images/vocab/)
 */

const ACTION_ERROR_STATUS = { image_not_found: 409, not_vocab: 422, not_vocab_image: 422 } as const;

export async function POST(request: Request): Promise<Response> {
  if (process.env.NODE_ENV !== "development") return jsonError("not_found");

  // route นี้เขียนไฟล์ในเครื่อง — กันเว็บอื่นยิงมาที่ localhost (CSRF)
  const rejected = rejectCrossSiteJson(request);
  if (rejected) return rejected;

  const parsed = imageActionRequestSchema.safeParse(await readJsonBody(request));
  if (!parsed.success) return jsonError("bad_request");
  const body = parsed.data;

  try {
    const items =
      body.target.kind === "vocab"
        ? await loadLessonItems(body.target.stage, body.target.lesson)
        : await loadPlaceItems(body.target.place);
    const item = items?.find((candidate) => candidate.id === body.itemId);
    if (!item) return jsonError("bad_request");

    if (body.action === "reuse") return jsonOk(await imageActions.reuse(item, body.imageId));
    if (body.action === "needs-ai") return jsonOk(await imageActions.setNeedsAi(item, body.needsAi));
    // item มาจาก loadLessonItems ของ stage นี้แล้ว → body.target.stage เป็น slug ที่มีจริง (ไม่ใช่ path จากผู้ใช้ตรงๆ)
    if (body.target.kind !== "vocab") throw new ImageActionError("not_vocab");
    return jsonOk(await imageActions.setVoice(item, body.target.stage, body.voice));
  } catch (error) {
    if (error instanceof ImageActionError) {
      return Response.json(
        { error: error.code },
        { status: ACTION_ERROR_STATUS[error.code], headers: { "Cache-Control": "private, no-store" } },
      );
    }
    console.error("[api/dev/images/actions] failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
