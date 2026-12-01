# media/audio/

ไฟล์เสียงที่สร้างล่วงหน้าด้วย `scripts/generate-audio.ts` — **ไม่ขึ้น Git** (ขึ้นเฉพาะ README นี้)
ซิงก์ขึ้น Cloudflare R2 ด้วย `scripts/upload-media.ts` (โครงสร้างต้องตรงกันทุกประการ)

| โฟลเดอร์ | เก็บอะไร |
|---|---|
| `words/normal/<word-id>.mp3` | คำศัพท์ ความเร็วปกติ |
| `words/slow/<word-id>.mp3` | คำศัพท์ ช้า (TTS speakingRate 0.8) |
| `sentences/normal/<sentence-id>.mp3` | ประโยคตัวอย่าง ความเร็วปกติ |
| `sentences/slow/<sentence-id>.mp3` | ประโยคตัวอย่าง ช้า (speakingRate 0.8) |
| `dialogues/<stage-slug>/<lesson-slug>/<turn-id>.mp3` | บทสนทนาในบท |
| `places/<place-slug>/<topic-slug>/<turn-id>.mp3` | บทสนทนาในสถานที่ |

## มาตรฐานไฟล์
- `.mp3` mono 48kbps, ตัดเงียบหัวท้าย, normalize ความดังให้เท่ากันทุกไฟล์
- **คำและประโยคตัวอย่าง:** เสียงช้าต้องสร้างเป็นไฟล์แยกจาก TTS (speakingRate 0.8, ห้ามช้ากว่า 0.75)
  ห้ามใช้ playbackRate ของไฟล์ปกติแทน
- **บทสนทนา (dialogues/, places/):** ไม่มีไฟล์ slow — ปุ่มฟังช้าใช้ playbackRate 0.85 + preservesPitch = true
- `README.md` ในโฟลเดอร์นี้ไม่ใช่ไฟล์เสียง — สคริปต์ต้องข้ามไฟล์นี้
- ชื่อไฟล์ = `id` ใน content (kebab-case) ถ้าแก้ไฟล์ให้เปลี่ยนชื่อใส่ version แทนการเขียนทับ
