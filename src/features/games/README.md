# features/games/

เกมทั้งหมด เป็น component ที่ reuse ได้ ป้อนข้อมูลจาก content JSON

- `registry.ts` — รายการเกม + skills (listen/speak/read/write) + minStage
- `shared/` — ส่วนที่ทุกเกมใช้ร่วมกัน (`game-shell.tsx`, `game-result.tsx`,
  `game-scoring.ts` = ดาว/XP/คำที่ผิด + แบ่งคำของบทให้ 3 เกม)
- loader ของบท (`curriculum/lessons.server.ts`) ตรวจว่าเกมในไฟล์บทมีใน registry และเล่นได้ใน stage/ทักษะของบท — ผิด = build ล้ม
- 1 เกม = 1 โฟลเดอร์ ชื่อ kebab-case เช่น `listen-and-pick-picture/`, `sound-memory/`, `speed-order/`
  (สร้างโฟลเดอร์ของแต่ละเกมในเฟส 7)
- กฎ: อย่างน้อย 3 เกมต่อบท และต้องตรงทักษะของ stage · Stage 1 ห้ามมีตัวหนังสือในเกม ·
  คำ passive ใช้เฉพาะเกมฟัง/อ่าน · เกมเฉพาะสถานที่ใช้ minStage = speakStage ของสถานที่ ·
  คะแนนต้องตรวจความสมเหตุสมผลฝั่ง server
