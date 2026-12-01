# src/features/

โค้ดแยกตามฟีเจอร์ (feature-based) — ทุกอย่างของฟีเจอร์เดียวกันอยู่ในโฟลเดอร์เดียวกัน
หน้าเว็บใน `src/app/` ควรบางที่สุด แค่ประกอบ component/ฟังก์ชันจากที่นี่

| ฟีเจอร์ | หน้าที่ | เฟส |
|---|---|---|
| `auth/` | Google login, session | 2 |
| `progress/` | XP, streak, sync, merge localStorage | 2 |
| `curriculum/` | stage, lesson, ลำดับการปลดล็อก | 3 |
| `image-picker/` | dev-only หาภาพจาก Pixabay | 4 |
| `audio/` | เล่นเสียง normal/slow ไม่ให้ซ้อน | 6 |
| `vocab/` | การ์ดคำศัพท์ | 6 |
| `speech/` | ปุ่มไมค์ + state machine + fuzzy match | 6 |
| `games/` | เกมทั้งหมด + registry | 7 |
| `dialogue/` | บทสนทนาผลัดกันพูด | 8 |
| `city-map/` | แผนที่เมือง สถานที่ คนประจำที่ | 9 |
| `daily-review/` | ทบทวนรายการที่ผิดบ่อย | 10 |
| `daily-quests/` | ภารกิจประจำวัน | 10 |
| `study-timer/` | นับเวลาเรียน + แจ้งเตือนพัก | 10 |
| `media/` | สร้าง URL ไฟล์สื่อจาก R2 | 11 |

## การตั้งชื่อไฟล์ในฟีเจอร์ (kebab-case, component เป็น PascalCase)
- `*.tsx` component เช่น `vocab-card.tsx` → `VocabCard`
- `use-*.ts` React hook · `*.schema.ts` zod schema · `*.types.ts` type
- `*.actions.ts` server actions · `*.queries.ts` ดึงข้อมูลจาก DB · `*.server.ts` ใช้ฝั่ง server เท่านั้น (`import "server-only"`)
- `*.constants.ts` ค่าคงที่ · `*.test.ts` test
- ห้ามชื่อกว้างๆ เช่น `utils2`, `misc`, `helper.ts`, `data.ts`
- ข้อความ UI ทุกตัวอยู่ใน `src/i18n/messages/*.json` ไม่ hardcode ใน component
