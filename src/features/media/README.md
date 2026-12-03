# features/media/

สร้าง URL ของไฟล์ภาพ/เสียงจาก Cloudflare R2

- มีแล้ว: `media-manifest.schema.ts` (image-manifest.json: ภาพ + ที่มาสำหรับ /credits + map คำ → ภาพ ·
  audio-manifest.json: รายการไฟล์เสียงที่ต้องสร้าง) · `image-credits.server.ts` (เครดิตภาพจัดหมวดสำหรับหน้า /credits —
  อ่านด้วย readFileSync เพื่อให้ prerender ได้ภายใต้ Cache Components)
- `media-url.ts` — `mediaUrl(path)`: มี NEXT_PUBLIC_MEDIA_BASE_URL → `<base>/<path>` · ไม่มี + dev → `/api/dev/media/<path>`
  (route dev-only เสิร์ฟจาก media/ รองรับ Range กัน path traversal) · ไม่มี + production → null
- กฎ: path ต้องตรงกับโครง `media/` ทุกประการ · ห้าม hotlink URL ของ Pixabay ·
  ภาพจาก R2 ใช้ `unoptimized` (ไม่ผ่าน Vercel Image Optimization) · โหลด lazy, preload แค่การ์ด/เทิร์นถัดไป
