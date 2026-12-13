import { PixabayError, pixabayClient } from "@/features/image-picker/pixabay-client.server";
import { pixabaySearchQuerySchema } from "@/features/image-picker/pixabay.schema";
import { jsonError, jsonOk } from "@/lib/api-guard.server";
import { EnvError } from "@/lib/env-validation";

/**
 * GET /api/dev/pixabay?q=<คำค้น>&imageType=photo|illustration&page=1 (dev-only — production ตอบ 404)
 * → { totalHits, images: PixabayImage[], cached } · 400 คำค้นผิด · 429 + Retry-After · 502 Pixabay มีปัญหา
 * ใช้โดยหน้า /dev/image-picker (4.2) — key อยู่ฝั่ง server เท่านั้น
 */

export async function GET(request: Request): Promise<Response> {
  if (process.env.NODE_ENV !== "development") return jsonError("not_found");

  const parsed = pixabaySearchQuerySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return jsonError("bad_request");

  try {
    return jsonOk(await pixabayClient.search(parsed.data));
  } catch (error) {
    if (error instanceof PixabayError) {
      if (error.code === "rate_limited") {
        return jsonError("too_many_requests", { retryAfterSeconds: (error.retryAfterMs ?? 60_000) / 1000 });
      }
      console.error("[api/dev/pixabay]", error.code);
      return jsonError("bad_gateway");
    }
    // EnvError บอกแค่ชื่อ key ที่ขาด (ไม่มีค่า) — ช่วยให้รู้ว่าต้องใส่ PIXABAY_API_KEY
    if (error instanceof EnvError) console.error(error.message);
    else console.error("[api/dev/pixabay] failed", error instanceof Error ? error.name : "unknown");
    return jsonError("server_error");
  }
}
