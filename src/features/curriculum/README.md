# features/curriculum/

โครงหลักสูตร: stage, lesson และลำดับการปลดล็อก (อ่านเนื้อหาจาก `content/`)

- มีแล้ว: `curriculum.constants.ts` (stage 1–8, slug, บททบทวนทุก 5 บท), `content.schema.ts` (ชิ้นส่วน zod ที่ schema
  ของ content ทุกชนิดใช้ร่วม: id, skill, stage, lesson slug, ข้อความ 2 ภาษา, path ภาพ/เสียง), `stage.schema.ts`
  (รวม `skillRules` = ทักษะที่เริ่มกลาง stage หรือใช้แค่บางบท), `lesson.schema.ts`
- ข้อมูล stage จริงอยู่ที่ `content/stages.ts` · ชื่อ stage อยู่ใน i18n `stages.<slug>`
- ตัวอย่างชื่อไฟล์ต่อไป: `stage-card.tsx`, `stage-path.tsx`, `lesson-unlock.ts`, `curriculum.queries.ts`
- schema ของ content ใช้ทั้งเว็บและ scripts/ → ห้าม import ของที่ใช้ได้เฉพาะ server/client
- กฎ: 8 stage (slug `01-baby` … `08-teen-real-life`), ทุก 5 บทมีบททบทวน 1 บท ·
  แสดงจำนวนบททุก stage แม้ยังล็อก · ห้าม hardcode เนื้อหาใน component
