# features/progress/

ความคืบหน้าผู้เรียน: XP, streak, บทที่เรียนแล้ว, sync กับ DB และ merge จาก localStorage

- ตัวอย่างชื่อไฟล์: `progress.actions.ts`, `progress.queries.ts`, `progress.schema.ts`,
  `local-progress-store.ts`, `merge-local-progress.ts`
- กฎ: ยังไม่ login เก็บใน localStorage (เฉพาะความคืบหน้า + ค่าตั้งค่า UI ห้ามเก็บ token/ข้อมูลส่วนตัว)
  แล้ว merge เข้า DB ตอน login · validate ด้วย zod และตรวจความสมเหตุสมผลของ XP ฝั่ง server ·
  ส่งกลับเฉพาะ field ที่ใช้ (Prisma select)
