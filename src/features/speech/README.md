# features/speech/

ปุ่มไมค์ + speech recognition (Web Speech API ทำเป็น abstraction เผื่อเปลี่ยนเป็น Azure)

- มีแล้ว (6.3): `speech-recognizer.ts` (interface SpeechRecognizer + Web Speech API: en-US, interim, 3 alternatives, แปลง error)
  · `mic-state.ts` (pure reducer ของ state machine) · `use-speech-recognition.ts` (หยุด TTS → getUserMedia → recognizer, หน่วง 300ms +
  เสียงบี๊บก่อน "พูดได้เลย", เงียบ 1.5 วิหยุดเอง, ไม่พูด 8 วิ → no_speech, ทีละ instance, cleanup ตอน unmount)
  · `mic-level-meter.tsx` (AnalyserNode, role=meter) · `mic-button.tsx` (72px, สี/ไอคอน/ข้อความตามสถานะ, onResult) · ลองที่ `/dev/ui-preview`
- มีแล้ว (6.4): `fuzzy-match.ts` (ตรวจแบบเจ้าของภาษา: คนละคำไม่ผ่าน, รูปคำ s/ed/ing ผ่าน, คำแทน (accepted) ผ่าน,
  ประโยคเทียบทีละคำ, คำกลับความหมาย on/off · in/out · up/down · open/close · not ไม่ตรงกัน = ไม่ผ่าน (13.3.3f2),
  สลับเจ้าของ my/your/his/her/our/their = ไม่ผ่าน เทียบตามลำดับในประโยค ("your leg hurts" ← "my leg hurts" · you're นับเป็น your · ตกคำไม่นับว่าสลับ · my กับ our แทนกันได้) (13.6.3c2–c4),
  never = คำปฏิเสธเหมือน not · สลับ on/in ↔ under/behind, with ↔ without, to ↔ from, before ↔ after = ไม่ผ่าน (in/on/at แทนกันได้) (13.6.3d2),
  เติม "no" ที่คำตอบไม่มี no/not = ไม่ผ่าน ("I have no idea" ← "I have an idea!" · ดูคำที่ได้ยินจริง know ≠ no) (13.3.3j),
  เกณฑ์ผ่าน SPEECH_PASS_THRESHOLD = 80) · `speech-check-state.ts` (กติกาพูดก่อน 1 ครั้งจึงข้ามได้ / ครบ 3 ครั้งไม่ผ่าน / ไมค์ใช้ไม่ได้
  ข้ามได้ทันที / no_speech ไม่นับครั้ง) · `speech-check.tsx` (ข้อพูด: feedback ถูก/ผิด, ได้ยิน vs คำที่ถูก + ปุ่มฟังที่ถูก, ข้าม, ไปต่อ →
  onDone · โหมด repeat สีฟ้า ไม่ตรวจ) · MicButton: mode check/repeat, onError, onStart · รีเซ็ตเมื่อหน้าถูกซ่อน (Activity)
- state: idle → requesting-permission → preparing → ready → listening → processing → result | error
- กฎ: แสดง "พูดได้เลย" หลัง onaudiostart + หน่วง ~300ms · หยุด TTS ก่อนเปิดไมค์ ·
  เงียบ 1.5 วิ หยุดเอง / ไม่พูด 8 วิ หมดเวลา · เปิดได้ทีละ instance + cleanup ตอน unmount ·
  โหมด check (ตรวจ นับคะแนน) / repeat (พูดตาม ไม่ตรวจ) · ไม่รองรับ → แนะนำ Chrome/Edge + โหมดกดเลือก ·
  ห้ามบันทึกหรืออัปโหลดเสียงผู้ใช้
