# features/media/

URL ของไฟล์ภาพ/เสียง + โครงและมาตรฐานของโฟลเดอร์ `public/media/`

- `media-url.ts` — `mediaUrl(path)` → `/media/<path>` (ไฟล์ใน `public/media/` เสิร์ฟจาก Vercel พร้อมเว็บ) ·
  ตั้ง `NEXT_PUBLIC_MEDIA_BASE_URL` = ใช้ `<base>/<path>` แทน (เผื่อย้ายไป CDN/R2 วันหลัง) · `isMediaPath` ตรวจรูปแบบ path
- `media-manifest.schema.ts` (image-manifest.json: ภาพ + ที่มาสำหรับ /credits + map คำ → ภาพ ·
  audio-manifest.json: รายการไฟล์เสียงที่ต้องสร้าง) · `image-credits.server.ts` (เครดิตภาพสำหรับหน้า /credits —
  อ่านด้วย readFileSync เพื่อให้ prerender ได้ภายใต้ Cache Components)
- กฎ: ห้าม hotlink URL ของ Pixabay · `<Image>` ไม่ผ่าน Image Optimization (next.config `images.unoptimized`) ·
  โหลด lazy, preload แค่การ์ด/เทิร์นถัดไป · `/media/*` ตั้ง Cache-Control immutable 1 ปี (next.config)

## ทำไมอยู่ใน public/ (ผู้ใช้เลือก 2026-12-10 — ขั้น 11.5)
เดิมวางแผนเก็บบน Cloudflare R2 แต่ R2 ต้องผูกบัตร · ตอนนี้ใช้คนเดียว → เก็บใน `public/media/` ขึ้น Git และเสิร์ฟจาก Vercel
(โควตาฟรี 100 GB/เดือน ใช้ไม่ถึง 1%) · ถ้าวันหลังผู้ใช้เยอะ: ย้ายไป Cloudflare Pages/R2 แล้วตั้ง `NEXT_PUBLIC_MEDIA_BASE_URL`
(`npm run media:upload` ยังใช้กับ R2 ได้)

## ห้ามวางไฟล์อื่นใน public/media/
ทุกไฟล์ใน `public/` เปิดได้จากเว็บ — วางเฉพาะ `.webp` / `.mp3` ตามรูปแบบ (ไม่มี README · `npm run media:check` เตือน)

## public/media/images/
| โฟลเดอร์ | เก็บอะไร |
|---|---|
| `vocab/<category>/<image-id>.webp` | ภาพคำศัพท์ แบ่งหมวด (animals, food, body, family, actions...) |
| `stages/stage-<stage-slug>.webp` | ภาพประจำ Stage |
| `scenes/<stage-slug>/<lesson-slug>/` | ภาพฉากประกอบประโยค/บทสนทนา |
| `places/<place-slug>/` | ภาพปกสถานที่ + ภาพเรื่องที่คุยในสถานที่ |
| `characters/` | ตัวละครและคนประจำสถานที่ |

- `.webp` กว้าง 600px, quality 75, ≤ 60KB (ภาพปกสถานที่กว้าง 1000px ได้)
- ชื่อไฟล์ = `imageId` ใน `content/image-manifest.json` (kebab-case เช่น `dog.webp`)
- แก้ภาพ = ตั้งชื่อใหม่ใส่ version (`dog.v2.webp`) ห้ามเขียนทับ (browser จำไฟล์ไว้ 1 ปี) — ไฟล์เก่าที่ไม่มีใครใช้แล้วย้ายออกได้
- ภาพจาก Pixabay หาผ่านหน้า `/dev/image-picker` (บันทึกเครดิตลง manifest อัตโนมัติ)
- ภาพ AI/แหล่งอื่น ต้องบันทึกลง `content/image-manifest.json` พร้อม `source` ("ai" | "other") เสมอ

## public/media/audio/
สร้างล่วงหน้าด้วย `scripts/generate-audio.ts`

| โฟลเดอร์ | เก็บอะไร |
|---|---|
| `words/normal/<word-id>.mp3` | คำศัพท์ ความเร็วปกติ |
| `words/slow/<word-id>.mp3` | คำศัพท์ ช้า (TTS speakingRate 0.8) |
| `sentences/normal/<sentence-id>.mp3` | ประโยคตัวอย่าง ความเร็วปกติ |
| `sentences/slow/<sentence-id>.mp3` | ประโยคตัวอย่าง ช้า (speakingRate 0.8) |
| `dialogues/<stage-slug>/<lesson-slug>/<turn-id>.mp3` | บทสนทนาในบท |
| `places/<place-slug>/<topic-slug>/<turn-id>.mp3` | บทสนทนาในสถานที่ |

- `.mp3` mono 48kbps, ตัดเงียบหัวท้าย, normalize ความดังให้เท่ากันทุกไฟล์
- **คำและประโยคตัวอย่าง:** เสียงช้าต้องสร้างเป็นไฟล์แยกจาก TTS (speakingRate 0.8, ห้ามช้ากว่า 0.75) ห้ามใช้ playbackRate ของไฟล์ปกติแทน
- **บทสนทนา (dialogues/, places/):** ไม่มีไฟล์ slow — ปุ่มฟังช้าใช้ playbackRate 0.85 + preservesPitch = true
- ชื่อไฟล์ = `id` ใน content (kebab-case) ถ้าแก้ไฟล์ให้เปลี่ยนชื่อใส่ version แทนการเขียนทับ
