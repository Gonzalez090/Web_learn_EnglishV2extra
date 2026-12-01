# media/images/

ภาพเนื้อหาต้นฉบับ — **ไม่ขึ้น Git** (ขึ้นเฉพาะ README นี้) ซิงก์ขึ้น Cloudflare R2 ด้วย `scripts/upload-media.ts`
โครงสร้างใน R2 ต้องตรงกับโฟลเดอร์นี้ทุกประการ

| โฟลเดอร์ | เก็บอะไร |
|---|---|
| `vocab/<category>/<image-id>.webp` | ภาพคำศัพท์ แบ่งหมวด (animals, food, body, family, actions...) |
| `scenes/<stage-slug>/<lesson-slug>/` | ภาพฉากประกอบประโยค/บทสนทนา |
| `places/<place-slug>/` | ภาพปกสถานที่ + ภาพเรื่องที่คุยในสถานที่ |
| `characters/` | ตัวละครและคนประจำสถานที่ |

## มาตรฐานไฟล์
- `.webp` กว้าง 600px, quality 75, ≤ 60KB (ภาพปกสถานที่กว้าง 1000px ได้)
- ชื่อไฟล์ = `imageId` ใน `content/image-manifest.json` (kebab-case เช่น `dog.webp`)
- ถ้าแก้ภาพ ให้ตั้งชื่อใหม่ใส่ version (`dog.v2.webp`) ห้ามเขียนทับ เพราะ R2 cache แบบ immutable
- ภาพจาก Pixabay หาผ่านหน้า `/dev/image-picker` (บันทึกเครดิตลง manifest อัตโนมัติ)
- ภาพ AI/แหล่งอื่น ต้องบันทึกลง `content/image-manifest.json` พร้อม `source` ("ai" | "other") เสมอ
- `README.md` ในโฟลเดอร์นี้ไม่ใช่ภาพ — สคริปต์ต้องข้ามไฟล์นี้
