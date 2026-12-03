# features/audio/

ตัวเล่นเสียงกลางของทั้งเว็บ (normal/slow) — เล่นแค่ไฟล์ที่สร้างไว้แล้ว ไม่เรียก TTS ตอนผู้ใช้กดฟัง

- มีแล้ว: `voice.schema.ts` (zod ของ content/voices.json — ต้องมี female-main/male-main สำหรับคำศัพท์)
  · `audio-plan.ts` (วางแผนไฟล์เสียงคำศัพท์ 4 ไฟล์/คำ, เทียบ audio-manifest → ใหม่/ไฟล์หาย/เปลี่ยน (version ใหม่ .v2), เช็กโควตา,
  path → field ของคำ, จัดรูปแบบ manifest 1 บรรทัดต่อไฟล์)
- ตัวอย่างชื่อไฟล์: `audio-player.ts`, `use-audio-player.ts`
- กฎ: ก่อนเล่นเสียงใหม่ต้องหยุดเสียงเดิมเสมอ (ห้ามซ้อน) · มีคำสั่งหยุดทุกเสียง (ให้ speech เรียกก่อนเปิดไมค์) ·
  คำ/ประโยคใช้ไฟล์ slow แยก · บทสนทนาใช้ playbackRate 0.85 + preservesPitch
