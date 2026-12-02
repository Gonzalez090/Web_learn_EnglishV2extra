# features/image-picker/ (dev-only)

หน้า `/dev/image-picker` สำหรับหาภาพจาก Pixabay ให้คำ/ฉาก/สถานที่ แล้วบันทึกลง `media/images/`

- มีแล้ว: `pixabay.schema.ts` (คำค้น + ผลจาก Pixabay), `pixabay-client.server.ts` (`pixabayClient.search()` — cache/rate limit/429)
  · route `src/app/api/dev/pixabay/route.ts` · `image-picker-data.server.ts` (รายการคำ/สถานที่ที่ต้องหาภาพ)
  · `image-search-panel.tsx` (แผงค้นภาพ) · หน้า `src/app/[locale]/dev/image-picker/page.tsx`
- id ภาพสถานที่: `<place>-cover` (ปก), `<place>-<topic>` (เรื่องที่คุย)
- ไฟล์ต่อไป: `save-image.server.ts` (4.3)
- กฎ: เรียก Pixabay จาก server เท่านั้น (key ห้ามไป client) · cache ผลค้น 24 ชม. ใน `.cache/pixabay/` ·
  ≤ 100 request/นาที + จัดการ 429 · ห้าม bulk download ต้องกดเลือกทีละภาพ ·
  แปลงด้วย sharp ตามมาตรฐาน media/images · บันทึกเครดิตลง `content/image-manifest.json` ·
  `/dev/*` และ `/api/dev/*` ต้องตอบ 404 ใน production และไม่ถูก bundle ไป client
