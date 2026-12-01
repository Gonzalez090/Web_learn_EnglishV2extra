# features/speech/

ปุ่มไมค์ + speech recognition (Web Speech API ทำเป็น abstraction เผื่อเปลี่ยนเป็น Azure)

- ไฟล์หลัก: `mic-button.tsx`, `use-speech-recognition.ts`, `mic-level-meter.tsx`, fuzzy match
- state: idle → requesting-permission → preparing → ready → listening → processing → result | error
- กฎ: แสดง "พูดได้เลย" หลัง onaudiostart + หน่วง ~300ms · หยุด TTS ก่อนเปิดไมค์ ·
  เงียบ 1.5 วิ หยุดเอง / ไม่พูด 8 วิ หมดเวลา · เปิดได้ทีละ instance + cleanup ตอน unmount ·
  โหมด check (ตรวจ นับคะแนน) / repeat (พูดตาม ไม่ตรวจ) · ไม่รองรับ → แนะนำ Chrome/Edge + โหมดกดเลือก ·
  ห้ามบันทึกหรืออัปโหลดเสียงผู้ใช้
