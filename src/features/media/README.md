# features/media/

สร้าง URL ของไฟล์ภาพ/เสียงจาก Cloudflare R2

- ไฟล์หลัก: `media-url.ts` — ต่อ `clientEnv.NEXT_PUBLIC_MEDIA_BASE_URL` (src/lib/env.ts) กับ path ใน media/
- กฎ: path ต้องตรงกับโครง `media/` ทุกประการ · ห้าม hotlink URL ของ Pixabay ·
  ภาพจาก R2 ใช้ `unoptimized` (ไม่ผ่าน Vercel Image Optimization) · โหลด lazy, preload แค่การ์ด/เทิร์นถัดไป
