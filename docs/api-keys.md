# วิธีเอา API key และตั้งค่า (ทีละขั้น)

> ใส่ค่าจริงใน `.env.local` (ในเครื่อง) และใน Vercel dashboard (production) เท่านั้น
> ห้ามใส่ค่าจริงใน `.env.example`, เอกสาร, หรือข้อความ commit
> ตัวไหนยังไม่ได้ใช้ ปล่อยว่างไว้ก่อนได้ — เว็บจะแจ้ง error ชื่อ key ที่ขาดเมื่อฟีเจอร์นั้นถูกเรียก

| ตัวแปร | ใช้ทำอะไร | ต้องมีตั้งแต่เฟส |
|---|---|---|
| DATABASE_URL | ฐานข้อมูล PostgreSQL (ตัวเว็บใช้) | 2 |
| DIRECT_URL | ฐานข้อมูล (Prisma migrate ใช้ — เฉพาะในเครื่อง) | 2 |
| AUTH_SECRET, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET | Login ด้วย Google | 2 |
| PIXABAY_API_KEY | หาภาพในหน้า /dev/image-picker | 4 |
| TTS_PROVIDER, GOOGLE_TTS_API_KEY, KOKORO_URL, TTS_MONTHLY_CHAR_LIMIT | สร้างไฟล์เสียง | 5 |
| R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET | อัปโหลดภาพ/เสียงขึ้น R2 (ตอนนี้ไม่ใช้ — สื่ออยู่ใน public/media/ · 11.5) | 11 |
| NEXT_PUBLIC_MEDIA_BASE_URL | URL สาธารณะของไฟล์สื่อ | 11 |

---

## 1. DATABASE_URL + DIRECT_URL (Supabase — โปรเจกต์นี้ใช้ Supabase)

1. เข้า https://supabase.com → New project → ตั้งรหัสผ่านฐานข้อมูล (กด Generate แล้ว Copy เก็บไว้) → region **Southeast Asia (Singapore)**
2. ปุ่ม **Connect** ด้านบน → แท็บ **ORMs → Prisma** (หรือ Connection string) แล้วคัดลอก 2 แบบ:

| ตัวแปร | ใช้ connection แบบไหน | ใช้ทำอะไร | ใส่ใน Vercel ไหม |
|---|---|---|---|
| `DATABASE_URL` | **Transaction pooler** (port **6543**) ต่อท้าย `?pgbouncer=true` | ตัวเว็บตอนทำงาน | ใส่ |
| `DIRECT_URL` | **Session pooler** (port **5432**) | `npm run db:diff` / `db:deploy` (สร้าง/แก้ตาราง) | ไม่ต้อง |

3. แทน `[YOUR-PASSWORD]` ด้วยรหัสจริง — **ลบ `[ ]` ออกด้วย** (ถ้ารหัสมี `@ # / ? %` ต้องแปลงเป็นแบบ URL เช่น `@` → `%40`)
4. ลืมรหัส/รหัสหลุด: Supabase → **Database → Settings → Reset database password** แล้วแก้ทั้ง 2 บรรทัด

> ใช้ฐานข้อมูลคนละ project ระหว่าง dev กับ production จะปลอดภัยกว่า (ตอนนี้ใช้ project เดียว)

## 2. AUTH_SECRET

สุ่มค่าใหม่ (ยาวพอ) — เลือกวิธีใดวิธีหนึ่ง:
- `npx auth secret` (Auth.js สร้างให้และเขียนลง .env.local)
- Git Bash: `openssl rand -base64 33`
- PowerShell:
  ```powershell
  [Convert]::ToBase64String((1..33 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])
  ```
ใช้ค่า **คนละตัว** ระหว่าง `.env.local` (dev) กับ Vercel (production)

## 3. AUTH_GOOGLE_ID / AUTH_GOOGLE_SECRET (Google login)

1. เข้า https://console.cloud.google.com → สร้าง project ใหม่ (เช่น `web-learn-english`)
2. เมนู **APIs & Services → OAuth consent screen** (หรือ Google Auth Platform)
   - User type: **External**
   - ใส่ชื่อแอป, อีเมลติดต่อ
   - สถานะ **Testing** ใช้ได้กับผู้ใช้ไม่เกิน 100 คน → เพิ่มอีเมลของคุณและเพื่อนใน **Test users**
3. เมนู **Credentials → Create credentials → OAuth client ID**
   - Application type: **Web application**
   - Authorized JavaScript origins: `http://localhost:3000` และ `https://<โดเมนจริง>`
   - Authorized redirect URIs (ใส่แค่ 2 อันนี้เท่านั้น):
     - `http://localhost:3000/api/auth/callback/google`
     - `https://<โดเมนจริง>/api/auth/callback/google`
4. คัดลอก Client ID → `AUTH_GOOGLE_ID`, Client secret → `AUTH_GOOGLE_SECRET`

## 4. PIXABAY_API_KEY

1. สมัคร/เข้าสู่ระบบที่ https://pixabay.com
2. เปิด https://pixabay.com/api/docs/ → หัวข้อ Parameters → ช่อง `key` จะแสดง API key ของคุณ
3. วางใน `PIXABAY_API_KEY=` (ใช้ฝั่ง server เท่านั้น — ห้ามใส่ NEXT_PUBLIC_)

## 5. GOOGLE_TTS_API_KEY (Google Cloud Text-to-Speech)

1. ใน Google Cloud project เดิม → **APIs & Services → Library** → ค้น "Cloud Text-to-Speech API" → **Enable**
   (ต้องผูกบัญชี Billing ก่อน แม้จะใช้แค่โควตาฟรี)
2. **Credentials → Create credentials → API key**
3. กด **Edit API key** → API restrictions → **Restrict key** → เลือกเฉพาะ **Cloud Text-to-Speech API** → Save
4. วางใน `GOOGLE_TTS_API_KEY=`
5. ตั้ง `TTS_MONTHLY_CHAR_LIMIT` ให้ต่ำกว่าโควตาฟรีของเสียงที่ใช้ (Chirp 3 HD)
   — ตรวจตัวเลขล่าสุดที่ https://cloud.google.com/text-to-speech/pricing
   (ธ.ค. 2026: Chirp 3 HD ฟรีเดือนละ 1 ล้านตัวอักษร เกินแล้ว ~30 USD ต่อ 1 ล้าน · ค่าเริ่มต้น 900,000 ต่ำกว่าโควตาฟรีแล้ว)
   · ทั้งคอร์ส (6,000 คำ × ปกติ/ช้า + ประโยคตัวอย่าง) ประมาณ 0.5 ล้านตัวอักษร + บทสนทนา · Stage 1 ใช้ ~13,000 ตัวอักษร

### ตั้ง budget alert กันโดนเก็บเงินเกิน
1. Google Cloud Console → **Billing → Budgets & alerts → Create budget**
2. Scope: เลือก project นี้ → Amount: ใส่จำนวนต่ำๆ เช่น 1 USD (หรือ 30 บาท)
3. Thresholds: 50%, 90%, 100% → เปิดส่งอีเมลแจ้งเตือนถึง billing admin
4. Save
> budget alert แค่ **แจ้งเตือน** ไม่ได้หยุดการใช้งานเอง — script generate-audio จะหยุดเองตาม TTS_MONTHLY_CHAR_LIMIT อีกชั้น

## 6. KOKORO_URL (ตัวสำรอง ฟรี รันในเครื่อง)

1. ติดตั้ง Docker Desktop
2. รัน Kokoro-FastAPI (ดูคำสั่งล่าสุดที่ https://github.com/remsky/Kokoro-FastAPI) เช่น
   `docker run -p 8880:8880 ghcr.io/remsky/kokoro-fastapi-cpu:latest`
3. ค่าเริ่มต้น `KOKORO_URL=http://localhost:8880` ใช้ได้เลย
4. สลับไปใช้ด้วย `TTS_PROVIDER=kokoro`

## 7. Cloudflare R2 (R2_* และ NEXT_PUBLIC_MEDIA_BASE_URL)

> **ตอนนี้ไม่ต้องทำ (11.5 · 2026-12-10):** ไฟล์ภาพ/เสียงอยู่ใน `public/media/` และเสิร์ฟจาก Vercel แล้ว (ใช้คนเดียว ไม่เกินโควตาฟรี)
> ไม่ต้องตั้ง R2_* และ NEXT_PUBLIC_MEDIA_BASE_URL · ขั้นตอนด้านล่างเก็บไว้เผื่อย้ายไป R2 วันหลัง (R2 ต้องผูกบัตร)

1. เข้า https://dash.cloudflare.com → เมนู **R2 Object Storage** → เปิดใช้ (ต้องใส่วิธีชำระเงิน แต่มีโควตาฟรี)
2. **Create bucket** → ตั้งชื่อ (เช่น `web-learn-english-media`) → `R2_BUCKET=`
3. **Account ID** อยู่ในหน้า R2 Overview ด้านขวา → `R2_ACCOUNT_ID=`
4. **Manage R2 API Tokens → Create API token**
   - Permissions: **Object Read & Write**
   - Specify bucket: เลือกเฉพาะ bucket นี้
   - คัดลอก Access Key ID → `R2_ACCESS_KEY_ID=`, Secret Access Key → `R2_SECRET_ACCESS_KEY=`
     (แสดงครั้งเดียว เก็บให้ดี / ใช้เฉพาะ scripts/upload-media.ts)
5. ตั้ง custom domain ให้อ่านได้สาธารณะ: bucket → **Settings → Custom Domains → Connect Domain**
   → ใส่ `media.<โดเมน>` (โดเมนต้องอยู่ใน Cloudflare)
6. `NEXT_PUBLIC_MEDIA_BASE_URL=https://media.<โดเมน>`

---

## Vercel

### ตั้งค่า env
1. Vercel → Project → **Settings → Environment Variables**
2. ใส่ทุกตัวแปรในตารางด้านบน (ใส่เฉพาะที่ใช้ใน production; R2_* และ PIXABAY ไม่ต้องใส่ เพราะใช้แค่ในเครื่อง)
3. `AUTH_SECRET` ใน production ต้องเป็นค่าใหม่ ไม่ใช่ค่าเดียวกับในเครื่อง
4. ห้ามอัปโหลดไฟล์ .env ขึ้น Vercel

### Ignored Build Step (ข้ามการ build เมื่อ commit ล่าสุดขึ้นต้นด้วย `wip:`)
1. Vercel → Project → **Settings → Git** (หรือ Settings → Build and Deployment) → **Ignored Build Step**
2. เลือก Behavior: **Run my Bash script** / Custom แล้วใส่คำสั่ง:
   ```bash
   git log -1 --pretty=%B | grep -q "^wip:"
   ```
3. หลักการ: คำสั่งจบด้วย exit 0 (เจอ `wip:`) → Vercel **ข้าม** build, exit 1 (ไม่เจอ) → build ตามปกติ

---

## ถ้าเผลอ commit key ขึ้น Git
1. **เปลี่ยน (rotate) key นั้นทันที** ที่หน้าเว็บของผู้ให้บริการ — การลบออกจาก commit อย่างเดียวไม่พอ
2. ใส่ key ใหม่ใน `.env.local` และ Vercel
3. แจ้ง Claude ให้ช่วยดูวิธีล้างประวัติ commit (ผู้ใช้เป็นคนรันคำสั่ง git เอง)
