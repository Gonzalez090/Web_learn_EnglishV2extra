# features/vocab/

การ์ดคำศัพท์: ภาพใหญ่เป็นจุดเด่น, คำ, ปุ่มไอคอนลำโพง (ปกติ), ไอคอนเต่า (ช้า), ปุ่มไมค์พูดตาม

- ไฟล์หลัก: `vocab-card.tsx`, `use-vocab-audio.ts`, `vocab.schema.ts`
- `vocab-audio-fields.ts` — ใส่ path ไฟล์เสียง (audioWord/…Slow/audioSentence/…Slow) ลงไฟล์คำศัพท์ทีละบรรทัด + ตรวจซ้ำ (ใช้ใน generate-audio)
- กฎ: ภาพต้องสื่อความหมายโดยไม่ต้องอ่านคำแปล · ยังไม่มีภาพให้แสดง placeholder (ไอคอนรูปภาพ + คำ) — ห้ามใช้อิโมจิ ·
  เสียงช้าใช้ไฟล์ slow แยก (ไม่ใช่ playbackRate) · คำ passive ไม่บังคับฝึกพูด
