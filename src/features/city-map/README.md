# features/city-map/

แผนที่เมือง สถานที่ คนประจำที่ และระดับความสนิท

- ไฟล์หลัก: `place-card.tsx`, `place-status.ts` (locked/listen/speak), `place-banner.tsx`,
  `resident-card.tsx`, `relationship-level.ts`, `use-place-access.ts`
- กฎ: สถานะคำนวณจาก stage ปัจจุบันเทียบ unlockStage/speakStage ใน `content/places.json` ·
  listen = แสดงคำแปลตลอด + ไมค์โหมด repeat ไม่ตรวจ ไม่นับคะแนน ไม่เพิ่ม/ลดค่าความสนิท · speak = ไมค์โหมด check ได้ XP + ค่าความสนิท ·
  ตรวจสิทธิ์ฝั่ง server ด้วย ไม่ใช่แค่ซ่อนปุ่ม · ล็อกต้องบอกเหตุผล (ติด stage หรือความสนิท)
