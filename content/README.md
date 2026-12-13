# content/

เนื้อหาบทเรียนทั้งหมดของเว็บ (ไม่ hardcode ใน component) — ทุกไฟล์ต้องผ่าน zod schema (เฟส 3.1)

| ไฟล์/โฟลเดอร์ | เก็บอะไร |
|---|---|
| `stages.ts` | 8 stage: ชื่อ, ช่วงอายุ, ทักษะ, จำนวนบท |
| `places.json` | สถานที่ในแผนที่เมือง + unlockStage/speakStage + residents/topics/phrases/games |
| `voices.json` | รายการเสียง TTS (female-main, male-main, child-female ฯลฯ) ต่อ provider |
| `characters.json` | ตัวละคร/คนประจำที่ + เพศ + วัย + voiceId + imageId |
| `lessons/<stage-slug>/<lesson-slug>.json` | บทเรียน |
| `vocab/<stage-slug>.json` | คำศัพท์ของ stage |
| `dialogues/<stage-slug>/<lesson-slug>.json` | บทสนทนาในบท |
| `place-dialogues/<place-slug>/<topic-slug>.json` | บทสนทนาในสถานที่ |
| `image-manifest.json` | map คำ → imageId + ที่มาของภาพ (Pixabay/AI/อื่นๆ) |
| `audio-manifest.json` | รายการไฟล์เสียงที่ต้องสร้าง |

## การตั้งชื่อ
- kebab-case ทั้งหมด
- stage slug: `01-baby`, `02-toddler`, `03-preschool`, `04-kindergarten`, `05-early-grade`,
  `06-grade-school`, `07-middle-school`, `08-teen-real-life`
- place slug: `home`, `park`, `store`, `cafe`, `school`, `restaurant`, `station`, `hospital`,
  `airport-hotel`, `bank-post`, `office`
- lesson slug: เลขบท 3 หลัก + หัวข้อ เช่น `001-family-sounds`
- `id` ของคำ/ประโยค/เทิร์น ต้องตรงกับชื่อไฟล์ภาพและเสียงใน `media/` (เช่น `dog` → `dog.webp`, `dog.mp3`)
- ห้ามลบเนื้อหาที่มีอยู่ ถ้าต้องย้ายให้ทำผ่าน migration script

## กฎเนื้อหาคำศัพท์ (`vocab/`)
- `ipa` และ `thaiPhonetic` ยึดสำเนียง US ให้ตรงกับเสียง TTS: /ɑː/ = "อา" (mom → มาม, hot → ฮาท, body → บา-ดี้),
  t กลางคำที่ US ออกเสียงคล้าย d เขียนเป็น ด (water → วอ-เด้อร์, bottle → บา-เดิ้ล)
- `searchQuery` ต้องได้ภาพที่แยกจากคำอื่นในบทเดียวกันได้ชัด (เกมฟังแล้วเลือกภาพ) — ระวังคำค้นที่มีความหมายอื่น (hard rock)
- คำที่ภาพคล้ายกันเลี่ยงไม่ได้ ใส่ tag กลุ่ม `look-alike-<กลุ่ม>` — เกมห้ามใช้คำใน tag เดียวกันเป็นตัวเลือกพร้อมกัน
- ประโยคตัวอย่างใช้คำในหน้าที่ตรงกับ `partOfSpeech` และความหมายเดียวกับภาพ · `substitutes` ต้องแทนได้จริงในประโยคนั้น
- `phrase` (Stage 2 บท 11–40): วลีสองคำที่เด็กเจ้าของภาษาพูดจริง ตามรูปแบบของบท (more X, my X, X all gone …) ต้องมีคำของการ์ด ·
  ไฟล์เสียง `audio/phrases/normal|slow/<id>.mp3` สร้างด้วย `npm run audio:generate` เหมือนคำ/ประโยค
