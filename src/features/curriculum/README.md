# features/curriculum/

โครงหลักสูตร: stage, lesson และลำดับการปลดล็อก (อ่านเนื้อหาจาก `content/`)

- ตัวอย่างชื่อไฟล์: `stage-card.tsx`, `stage-path.tsx`, `lesson-unlock.ts`, `curriculum.queries.ts`,
  `lesson.schema.ts`
- กฎ: 8 stage (slug `01-baby` … `08-teen-real-life`), ทุก 5 บทมีบททบทวน 1 บท ·
  แสดงจำนวนบททุก stage แม้ยังล็อก · ห้าม hardcode เนื้อหาใน component
