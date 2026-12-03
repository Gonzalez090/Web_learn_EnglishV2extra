# features/speech/

ปุ่มไมค์ + speech recognition (Web Speech API ทำเป็น abstraction เผื่อเปลี่ยนเป็น Azure)

- มีแล้ว (6.3): `speech-recognizer.ts` (interface SpeechRecognizer + Web Speech API: en-US, interim, 3 alternatives, แปลง error)
  · `mic-state.ts` (pure reducer ของ state machine) · `use-speech-recognition.ts` (หยุด TTS → getUserMedia → recognizer, หน่วง 300ms +
  เสียงบี๊บก่อน "พูดได้เลย", เงียบ 1.5 วิหยุดเอง, ไม่พูด 8 วิ → no_speech, ทีละ instance, cleanup ตอน unmount)
  · `mic-level-meter.tsx` (AnalyserNode, role=meter) · `mic-button.tsx` (72px, สี/ไอคอน/ข้อความตามสถานะ, onResult) · ลองที่ `/dev/ui-preview`
- ต่อไป (6.4): fuzzy match + โหมด check/repeat + กติกาพูด 3 ครั้ง/ข้าม (spec "หลักการใช้งาน" ข้อ 4)
- state: idle → requesting-permission → preparing → ready → listening → processing → result | error
- กฎ: แสดง "พูดได้เลย" หลัง onaudiostart + หน่วง ~300ms · หยุด TTS ก่อนเปิดไมค์ ·
  เงียบ 1.5 วิ หยุดเอง / ไม่พูด 8 วิ หมดเวลา · เปิดได้ทีละ instance + cleanup ตอน unmount ·
  โหมด check (ตรวจ นับคะแนน) / repeat (พูดตาม ไม่ตรวจ) · ไม่รองรับ → แนะนำ Chrome/Edge + โหมดกดเลือก ·
  ห้ามบันทึกหรืออัปโหลดเสียงผู้ใช้
