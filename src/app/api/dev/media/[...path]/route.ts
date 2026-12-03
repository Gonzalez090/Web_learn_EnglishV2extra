import { open, stat } from "node:fs/promises";
import path from "node:path";

import { isMediaPath } from "@/features/media/media-url";

/**
 * GET /api/dev/media/<path ใน media/> — เสิร์ฟไฟล์ภาพ/เสียงจากโฟลเดอร์ media/ ตอน dev เท่านั้น (production ตอบ 404)
 * เว็บจริงใช้ไฟล์จาก R2 ผ่าน NEXT_PUBLIC_MEDIA_BASE_URL (เฟส 11) · ดู features/media/media-url.ts
 * กัน path traversal: รับเฉพาะ path ตามรูปแบบ isMediaPath (a-z0-9-, ไม่มี ..) + ตรวจว่าอยู่ใต้ media/ อีกชั้น
 * รองรับ Range (เบราว์เซอร์ใช้ตอนเล่น/เลื่อนเสียง)
 */

const MEDIA_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "media");
const CONTENT_TYPE = { mp3: "audio/mpeg", webp: "image/webp" } as const;

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

export async function GET(request: Request, ctx: RouteContext<"/api/dev/media/[...path]">): Promise<Response> {
  if (process.env.NODE_ENV !== "development") return notFound();

  const relative = (await ctx.params).path.join("/");
  if (!isMediaPath(relative)) return notFound();
  const file = path.resolve(/*turbopackIgnore: true*/ MEDIA_DIR, relative);
  if (!file.startsWith(MEDIA_DIR + path.sep)) return notFound();

  let size: number;
  try {
    const info = await stat(/*turbopackIgnore: true*/ file);
    if (!info.isFile()) return notFound();
    size = info.size;
  } catch {
    return notFound();
  }

  const headers = new Headers({
    "Content-Type": CONTENT_TYPE[relative.endsWith(".mp3") ? "mp3" : "webp"],
    "Accept-Ranges": "bytes",
    "Cache-Control": "no-store", // dev: สร้างไฟล์ใหม่ทับแล้วเห็นทันที
  });

  // Range: bytes=start-end (ช่วงเดียว) — ไม่ถูกต้อง/เกินขนาด → 416
  let start = 0;
  let end = size - 1;
  const range = request.headers.get("range");
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    const valid = Boolean(match && (match[1] || match[2]));
    if (match && valid) {
      if (match[1]) {
        start = Number(match[1]);
        end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
      } else {
        start = Math.max(0, size - Number(match[2])); // bytes=-N = N byte สุดท้าย
      }
    }
    if (!valid || start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
  }

  const length = end - start + 1;
  headers.set("Content-Length", String(length));
  const handle = await open(/*turbopackIgnore: true*/ file, "r");
  try {
    const buffer = Buffer.alloc(length);
    await handle.read(buffer, 0, length, start);
    return new Response(new Uint8Array(buffer), { status: range ? 206 : 200, headers });
  } finally {
    await handle.close();
  }
}
