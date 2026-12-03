# features/vocab/

การ์ดคำศัพท์: ภาพใหญ่เป็นจุดเด่น, คำ, ปุ่มไอคอนลำโพง (ปกติ), ไอคอนเต่า (ช้า), ปุ่มไมค์พูดตาม

- มีแล้ว: `vocab.schema.ts` · `vocab-card.tsx` (การ์ด: ภาพใหญ่/placeholder → ปุ่มฟังคำ → คำ/คำอ่าน/คำแปล → ประโยค + ปุ่มฟัง →
  ช่อง actions สำหรับปุ่มไมค์ 6.3) · `vocab-card-data.ts` (VocabCardData, toVocabCardData, vocabTextMode: Stage 1–3 = ซ่อนตัวหนังสือ
  กด "ดูคำ" / Stage 4+ = แสดงเลย — ผู้ใช้เลือก) · `vocab-cards.server.ts` (loadVocabCards(stageSlug, ids) อ่าน vocab + image-manifest)
  · ลองได้ที่ `/dev/ui-preview` · `use-vocab-audio.ts` ยังไม่ทำ (ถ้าต้องเล่นอัตโนมัติ/คีย์ลัด ค่อยทำใน 6.5)
- `vocab-audio-fields.ts` — ใส่ path ไฟล์เสียง (audioWord/…Slow/audioSentence/…Slow) ลงไฟล์คำศัพท์ทีละบรรทัด + ตรวจซ้ำ (ใช้ใน generate-audio)
- กฎ: ภาพต้องสื่อความหมายโดยไม่ต้องอ่านคำแปล · ยังไม่มีภาพให้แสดง placeholder (ไอคอนรูปภาพ + คำ) — ห้ามใช้อิโมจิ ·
  เสียงช้าใช้ไฟล์ slow แยก (ไม่ใช่ playbackRate) · คำ passive ไม่บังคับฝึกพูด
