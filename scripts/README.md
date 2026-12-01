# scripts/

สคริปต์ที่รันด้วยมือจากเครื่อง dev (ไม่ถูก bundle เข้าเว็บ)

| ไฟล์ | ทำอะไร | เฟส |
|---|---|---|
| `migrate-stages.ts` | ย้ายเนื้อหา/ความคืบหน้าจากโครง stage เดิม (มี `--dry-run`) | 3 |
| `generate-audio.ts` | สร้างไฟล์เสียง normal/slow ลง `media/audio/` ตาม manifest (จำกัดโควตา TTS) | 5 |
| `upload-media.ts` | อัปโหลดเฉพาะไฟล์ใหม่/ที่เปลี่ยน (เทียบ hash) จาก `media/` ขึ้น R2 | 11 |
| `check-assets.ts` | หาภาพ/เสียงที่ขาด, ชื่อไม่ตรง id, ขนาดเกิน, ยังไม่อัปโหลด | 11 |
| `predeploy-check.ts` | เช็กลิสต์ความปลอดภัยก่อน push (`npm run predeploy`) | 12 |

## กติกา
- ชื่อไฟล์ kebab-case ขึ้นต้นด้วยคำกริยาที่บอกหน้าที่ (`generate-`, `upload-`, `check-`, `migrate-`)
- สคริปต์ที่ใช้ `serverEnv` (src/lib/env.server.ts) ต้องรันด้วย `tsx --conditions=react-server`
  ไม่งั้น `server-only` จะ throw
- สคริปต์ที่แก้ข้อมูลจริงต้องมีโหมด `--dry-run` และห้ามพิมพ์ค่า key/secret ลง console
- key สำหรับเขียน R2 ใช้ได้เฉพาะใน `upload-media.ts`
- `upload-media.ts` และ `check-assets.ts` ต้องข้ามไฟล์ `README.md` ใน media/ (เทียบชื่อแบบไม่สนตัวพิมพ์
  เพราะ Git บน Windows ใช้ core.ignorecase=true) และ check-assets ควรเตือนไฟล์ readme ที่ชื่อไม่ใช่ `README.md` ตรงตัว
