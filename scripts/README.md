# scripts/

สคริปต์ที่รันด้วยมือจากเครื่อง dev (ไม่ถูก bundle เข้าเว็บ)

| ไฟล์ | ทำอะไร | เฟส |
|---|---|---|
| `migrate-stages.ts` | ย้ายเนื้อหา/ความคืบหน้าจากโครง stage เดิม (มี `--dry-run`) | 3 |
| `generate-audio.ts` | สร้างไฟล์เสียง normal/slow ลง `public/media/audio/` ตาม manifest (จำกัดโควตา TTS) | 5 |
| `upload-media.ts` | อัปโหลดเฉพาะไฟล์ใหม่/ที่เปลี่ยน (เทียบ hash) จาก `public/media/` ขึ้น R2 — ใช้เมื่อย้ายไป R2 เท่านั้น (11.5: ตอนนี้สื่อเสิร์ฟจาก Vercel) | 11 |
| `check-assets.ts` | หาภาพ/เสียงที่ขาด, ชื่อไม่ตรง id, ขนาดเกิน, ยังไม่อัปโหลด | 11 |
| `import-ai-image.ts` | นำเข้าภาพ AI ของคำศัพท์ (คำใน needsAi) → .webp ตามมาตรฐาน + manifest | 13 |
| `predeploy-check.ts` | เช็กลิสต์ความปลอดภัยก่อน push (`npm run predeploy`) | 12 |

## วิธีรัน
- `npm run audio:generate -- --dry-run [--stage 1]` — นับไฟล์เสียงที่ต้องสร้าง + ตัวอักษร + ยอดใช้ TTS เดือนนี้ (ไม่เรียก TTS)
- `npm run audio:generate -- [--stage 1] [--limit 20] [--delay 250]` — สร้างจริง: TTS → ffmpeg (mono 48kbps, ตัดเงียบ,
  normalize -16 LUFS) → `public/media/audio/` → `content/audio-manifest.json` → ใส่ path เสียงลง `content/vocab/<stage>.json`
  · ข้ามไฟล์ที่มีแล้ว · ข้อความ/เสียงเปลี่ยน → ไฟล์ `.v2` (ไม่เขียนทับ) · Ctrl+C = หยุดหลังไฟล์ปัจจุบันแล้วบันทึก
  · ยอดใช้สะสมรายเดือน `.cache/tts-usage.json` (นับเฉพาะเครื่องนี้) หยุดก่อนเกิน `TTS_MONTHLY_CHAR_LIMIT` (Google เท่านั้น)
  · exit 0 ครบ · 1 error/มีไฟล์ไม่สำเร็จ · 2 จะเกินโควตา · 130 กด Ctrl+C
  · `--force` สร้างใหม่ทับไฟล์เดิมทั้งหมด (เช่น เปลี่ยนวิธีแปลงเสียง) — **ระวัง:** /media/* ตั้ง immutable 1 ปี browser อาจจำไฟล์เก่า (แก้ไฟล์ที่ใช้งานแล้วให้ทำ .v2)
- Kokoro (ฟรี ในเครื่อง): Docker Desktop + container `kokoro` ที่ 127.0.0.1:8880 (`TTS_PROVIDER=kokoro`) — วิธีติดตั้งดู docs/progress.md 5.5
- `npm run media:upload -- --dry-run [--prefix images/]` — ดูว่าจะอัปโหลดอะไรขึ้น R2 (ยังไม่ตั้ง R2 ก็รันได้ = นับว่าทุกไฟล์ใหม่)
  · `--prefix` ใส่แบบไม่มี `/` นำหน้า (`images/`) — Git Bash แปลง `/images/` เป็น path ของ Git เอง (ได้ 0 ไฟล์) · argument ผิด = exit 1 พร้อมบอกว่าผิดตรงไหน
- `npm run media:upload -- [--prefix images/] [--concurrency 4]` — อัปโหลดจริงเฉพาะไฟล์ใหม่ (เทียบ MD5 กับ ETag) · Cache-Control immutable ·
  ไฟล์ที่มีบน R2 แล้วแต่เนื้อหาไม่ตรง = ข้าม+เตือน (ให้เปลี่ยนชื่อ .v2 · `--overwrite` = ทับ) · ไม่ลบไฟล์บน R2 ·
  exit 0 ครบ · 1 มีไฟล์ไม่สำเร็จ · 2 ยังไม่ได้ตั้ง R2_* · 130 กด Ctrl+C
- `npm run media:check -- [--skip-remote] [--strict]` — ตรวจไฟล์สื่อเทียบ content (อ่านอย่างเดียว):
  ผิดพลาด = ไฟล์ที่อ้างถึงแต่ไม่มีใน public/media/ · imageId ไม่มีใน manifest · ไฟล์ที่ไม่ใช่สื่อ/ชื่อผิดรูปแบบ (รวม README) ·
  เสียงคำชื่อไม่ตรง id · ยังไม่อยู่บนที่เก็บภายนอก (เช็กเฉพาะเมื่อตั้ง NEXT_PUBLIC_MEDIA_BASE_URL — HEAD ไม่ใช้ key) ·
  คำเตือน = content ยังไม่มีภาพ/เสียง (รวม slow, Stage, สถานที่, วลี) · ไฟล์ที่ไม่มีใครอ้างถึง · ภาพ > 60 KB/กว้างเกิน ·
  เสียงไม่ใช่ mono ≤ 48 kbps · exit 0 ผ่าน · 1 มีข้อผิดพลาด (`--strict` = มีคำเตือนก็ไม่ผ่าน)
  · ผิดพลาดเพิ่ม: ภาพต้นฉบับ Pixabay เดียวกันหลาย entry · ไฟล์ภาพคำศัพท์ต่าง entry ที่เนื้อไฟล์ตรงกันทุก byte (sha256)
- `npm run image:import-ai -- --id <คำ> --file <png|jpg|webp> --tool "<ชื่อเครื่องมือ AI>" [--voice male|female] [--dry-run]` —
  แปลงเป็น .webp 600px ≤ 60 KB (มาตรฐานเดียวกับ /dev/image-picker) → `public/media/images/vocab/<tag แรก>/<id>[.vN].webp` →
  manifest: source `ai` + `words[id]` + เอาออกจาก needsAi · ไม่เขียนทับ/ไม่ใช้ version ที่เคยใช้ (`retiredVersions`) ·
  ภาพตรงกับภาพคำศัพท์ที่มีอยู่ทุก byte = ไม่นำเข้า · `--voice` ตั้งเพศเสียงของคำ (แล้วสร้างเสียงคำนั้นใหม่) · exit 0 สำเร็จ · 1 ผิดพลาด
- `npm run predeploy -- [--skip-build]` — เช็กลิสต์ความปลอดภัยก่อน push (spec) → ✅/❌ · มี ❌ = exit 1 ห้าม push ·
  build เอง (ราว 1 นาที) แล้วเปิด next start ชั่วคราวที่ 127.0.0.1:3005 · หลังรันให้รีสตาร์ท dev server ทุกครั้ง (รวม --skip-build —
  next typegen/build เขียน next-env.d.ts ไปชี้ type ของ production ทำให้ dev รีโหลดวน · สคริปต์คืนไฟล์ให้ตอนจบ)
- ffmpeg มาจาก `ffmpeg-static` (devDependency, GPL — ใช้แปลงไฟล์ในเครื่องเท่านั้น ไม่ติดไปกับเว็บ)
- สคริปต์รันด้วย tsx (devDependency) — package.json ไม่ใช่ ESM: ไฟล์ .ts ใช้ top-level await ไม่ได้ (ใช้ `main().catch()`)

## กติกา
- ชื่อไฟล์ kebab-case ขึ้นต้นด้วยคำกริยาที่บอกหน้าที่ (`generate-`, `upload-`, `check-`, `migrate-`)
- สคริปต์ที่ใช้ `serverEnv` (src/lib/env.server.ts) ต้องรันด้วย `tsx --conditions=react-server`
  ไม่งั้น `server-only` จะ throw
- สคริปต์ที่แก้ข้อมูลจริงต้องมีโหมด `--dry-run` และห้ามพิมพ์ค่า key/secret ลง console
- key สำหรับเขียน R2 ใช้ได้เฉพาะใน `upload-media.ts`
- ห้ามวาง README หรือไฟล์อื่นที่ไม่ใช่สื่อใน `public/media/` (เปิดได้จากเว็บ — check-assets นับเป็นข้อผิดพลาด) · upload-media ยังข้าม `README.md` เผื่อไว้ (เทียบชื่อแบบไม่สนตัวพิมพ์
  เพราะ Git บน Windows ใช้ core.ignorecase=true)
