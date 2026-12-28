# CLAUDE.md

โปรเจกต์: เว็บเรียนภาษาอังกฤษแบบเจ้าของภาษาสำหรับคนไทย (Next.js App Router + TypeScript strict)
Spec หลัก: docs/spec.md · สมุดงาน: docs/progress.md (ห้ามคัดลอก spec มาใส่ที่นี่)

## เริ่มงานทุกครั้ง
1. อ่าน docs/progress.md แล้วอ่านเฉพาะส่วนของ docs/spec.md ที่เกี่ยวกับงานนั้น
2. ดูภาพรวมที่ graphify-out/GRAPH_REPORT.md และ query กราฟของ graphify ก่อน grep/เปิดไฟล์จำนวนมาก
   (กราฟไม่ตรงโค้ด → เชื่อโค้ดจริง แล้วรัน graphify update .)

## วิธีทำงาน (ดู "วิธีทำงานเป็นขั้นและ commit" ใน spec)
- ทำทีละขั้น 1 ขั้น = 1 เรื่อง (~≤10 ไฟล์/300 บรรทัด) · ยกเว้นเนื้อหาจาก generator ที่มีตัวตรวจ (คำศัพท์/บทเรียน/บทสนทนา): ขั้นละ ~20–30 บท
  (แชททดสอบรันตัวตรวจทั้งหมด + สุ่มอ่าน ~20%) · ภาพขั้นละ ~80–100 · โค้ดยังขั้นเล็ก + รอบ 2 ถ้าไม่ผ่าน
- จบขั้น: lint + typecheck ผ่าน (แตะ build config/routing/dependency → npm run build ด้วย)
  → อัปเดต docs/progress.md → ส่งแชททดสอบ → ผ่านแล้ว Claude commit เอง (ในเครื่อง) → รายงาน → หยุดรอ
- ไปขั้นต่อเมื่อผมพิมพ์ "ทำต่อ" / "ไปต่อ" / "commit แล้ว" · ขึ้นเฟสใหม่ต้องรอผมยืนยัน
- รายงานจบขั้นต้องมีหัวข้อ "ส่งให้แชททดสอบ": ขั้นตอนทดสอบเป็นข้อๆ + ผลที่ควรเห็น ภาษาง่าย
  (มีอีกแชททำหน้าที่ทดสอบ ถ้าเจอบั๊กจะส่งกลับมาให้แก้ แล้วทดสอบซ้ำจนผ่าน)
- รูปแบบ commit: <type>(<scope>): <สิ่งที่ทำ> [P<เฟส>.<ขั้น>]
  type: feat, fix, refactor, content, chore, docs, test, security · ค้างกลางขั้นใช้ wip:
- ขั้นเสี่ยง (Prisma schema, migration, ย้าย/ลบไฟล์มาก, เปลี่ยนโครง content): หยุดให้ผม tag before-<ชื่อขั้น> ก่อนเริ่ม

## กฎสำคัญ
- git: Claude commit ในเครื่องได้เฉพาะหลังแชททดสอบรายงานผ่าน · git add ระบุไฟล์ของขั้นนั้นเท่านั้น (ห้าม add -A / .)
  · ห้าม --no-verify / --amend · ห้าม git push / tag / reset / rebase / force (ผมทำเอง, push ตอนจบเฟส)
- ตั้งชื่อไฟล์/โฟลเดอร์ตาม "โครงสร้างโฟลเดอร์และการตั้งชื่อ" ใน spec (kebab-case)
  ห้ามสร้างโฟลเดอร์นอกโครงสร้างโดยไม่ถาม
- ห้ามเอา secret / API key / .env ขึ้น Git · ห้ามใส่ NEXT_PUBLIC_ ให้ค่าลับ
- ห้ามเขียนค่า key/secret/อีเมลผู้ใช้ลงใน docs, CLAUDE.md หรือข้อความ commit
- ห้ามลบเนื้อหาบทเรียนที่มีอยู่ ถ้าต้องย้ายให้ทำผ่าน migration script
- ไฟล์ภาพ/เสียงเนื้อหาอยู่ใน public/media/ (ขึ้น Git · เสิร์ฟจาก Vercel — ผมเลือก 2026-12-10 แทน R2) วางได้เฉพาะ .webp/.mp3
- ข้อความ UI ทุกตัวอยู่ในไฟล์ i18n (src/i18n/messages/th.json, en.json)
- graphify: local เท่านั้น ห้าม --strict ห้ามอ่าน .env*, public/media/, .cache/, node_modules/, .next/
  ใช้ `graphify query "<คำถาม>"` / `graphify path "<A>" "<B>"` / `graphify explain "<x>"` ก่อนอ่าน GRAPH_REPORT.md
- Next.js 16 มี API เปลี่ยนจากเดิม: อ่าน node_modules/next/dist/docs/ ก่อนเขียนโค้ด (ดู AGENTS.md)

## คำสั่งที่ใช้บ่อย
- npm run dev / build / start / lint / typecheck / predeploy (เช็กลิสต์ก่อน push — build เอง ต้องรีสตาร์ท dev หลังรัน)
- npm run media:check (ตรวจไฟล์สื่อ) · audio:generate (สร้างเสียง)
- graphify update . (หลังแก้โค้ด)

ตอบผมเป็นภาษาไทย สั้น กระชับ
