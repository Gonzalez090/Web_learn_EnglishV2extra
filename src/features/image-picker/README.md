# features/image-picker/ (dev-only)

หน้า `/dev/image-picker` สำหรับหาภาพจาก Pixabay ให้คำ/ฉาก/สถานที่ แล้วบันทึกลง `media/images/`

- มีแล้ว: `pixabay.schema.ts` (คำค้น + ผลจาก Pixabay), `pixabay-client.server.ts` (`pixabayClient.search()` — cache/rate limit/429)
  · route `src/app/api/dev/pixabay/route.ts` · `image-picker-data.server.ts` (รายการคำ/สถานที่ที่ต้องหาภาพ)
  · `image-search-panel.tsx` (แผงค้นภาพ) · หน้า `src/app/[locale]/dev/image-picker/page.tsx`
- id ภาพสถานที่: `<place>-cover` (ปก), `<place>-<topic>` (เรื่องที่คุย)
- `save-image.server.ts` + `save-image.schema.ts` + route `src/app/api/dev/images/route.ts` — กดเลือกภาพ → ดาวน์โหลด
  (เฉพาะ *.pixabay.com) → sharp webp → `media/images/<folder>/<id>.webp` (แทนภาพเดิม → version ถัดไป `.vN` ห้ามย้อนใช้ชื่อเก่า เพราะ /media cache immutable) → `content/image-manifest.json`
- `image-manifest-store.server.ts` — อ่าน/เขียน manifest ที่เดียว (คิวต่อไฟล์) · `image-actions.server.ts` + route
  `api/dev/images/actions` — ใช้ภาพคำศัพท์ที่มีอยู่ร่วมกัน (reuse — เฉพาะ `images/vocab/`), รายการ "ต้องใช้ภาพ AI"
  (manifest.needsAi — ภาพ AI นำเข้าด้วย `npm run image:import-ai`) และเพศคนในภาพ → `voice` ของคำ (`vocab-voice.server.ts` แก้แค่บรรทัด voice ใน `content/vocab/<stage>.json`)
- `src/lib/atomic-write.server.ts` — เขียนไฟล์ content ผ่าน tmp + rename (Windows: ลองใหม่เมื่อ EPERM/EBUSY, ลบ tmp เมื่อพัง)
- path ไฟล์แบบ dynamic ต้องใส่ `/*turbopackIgnore: true*/` ไม่งั้น build จะรวม media/ เข้า output ของ server
- กฎ: เรียก Pixabay จาก server เท่านั้น (key ห้ามไป client) · cache ผลค้น 24 ชม. ใน `.cache/pixabay/` ·
  ≤ 100 request/นาที + จัดการ 429 · ห้าม bulk download ต้องกดเลือกทีละภาพ ·
  แปลงด้วย sharp ตามมาตรฐาน media/images · บันทึกเครดิตลง `content/image-manifest.json` ·
  `/dev/*` และ `/api/dev/*` ต้องตอบ 404 ใน production และไม่ถูก bundle ไป client
