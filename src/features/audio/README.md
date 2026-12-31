# features/audio/

ตัวเล่นเสียงกลางของทั้งเว็บ (normal/slow) — เล่นแค่ไฟล์ที่สร้างไว้แล้ว ไม่เรียก TTS ตอนผู้ใช้กดฟัง

- มีแล้ว: `voice.schema.ts` (zod ของ content/voices.json — ต้องมี female-main/male-main สำหรับคำศัพท์)
  · `audio-plan.ts` (วางแผนไฟล์เสียงคำศัพท์ 4 ไฟล์/คำ, เทียบ audio-manifest → ใหม่/ไฟล์หาย/เปลี่ยน (version ใหม่ .v2), เช็กโควตา,
  path → field ของคำ, จัดรูปแบบ manifest 1 บรรทัดต่อไฟล์)
  · `audio-player.ts` (ตัวเล่นตัวเดียวทั้งหน้า: play หยุดเสียงเดิมก่อนเสมอ, stop/stopAllAudio, สถานะ idle/loading/playing/error)
  · `use-audio-player.ts` (hook ผ่าน useSyncExternalStore) · `audio-button.tsx` (ปุ่มลำโพง/เต่า 48px, aria-label + tooltip,
  ข้อความ error ภาษาไทย) · ลองได้ที่หน้า `/dev/ui-preview` (dev-only)
- ความดัง: `audio-volume.ts` (ค่าเดียวทั้งเว็บ, localStorage) → `audio-output.ts` (el.volume · iPhone/iPad = GainNode) · `volume-button.tsx` (ปุ่ม + กล่อง) · `volume-settings.tsx` (หน้าตั้งค่า) · `volume-slider.tsx` (ชิ้นส่วนร่วม)
- กฎ: ก่อนเล่นเสียงใหม่ต้องหยุดเสียงเดิมเสมอ (ห้ามซ้อน) · มีคำสั่งหยุดทุกเสียง (ให้ speech เรียกก่อนเปิดไมค์) ·
  คำ/ประโยคใช้ไฟล์ slow แยก · บทสนทนาใช้ playbackRate 0.85 + preservesPitch
