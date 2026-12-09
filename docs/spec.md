Spec หลักของโปรเจกต์ — แก้ไขได้เมื่อผมสั่งเท่านั้น

# Project: เว็บเรียนภาษาอังกฤษแบบเจ้าของภาษา (สำหรับคนไทย)

## เป้าหมาย
เว็บที่พาผู้เรียนตั้งแต่ไม่รู้อะไรเลยจนพูดโต้ตอบได้คล่อง โดยเลียนแบบลำดับที่เด็กเจ้าของภาษาเรียนรู้
(ตั้งแต่เกิด → พูดได้ → เข้าโรงเรียน → วัยรุ่น/ชีวิตจริง) และเรียงทักษะตามลำดับ ฟัง → พูด → อ่าน → เขียน
ผู้ใช้: ผมกับเพื่อนไม่กี่คน (ไม่เกินประมาณ 10–20 คน) login ผ่าน Google

## การเก็บสถานะงาน (ทำก่อนอย่างอื่น — เพื่อเปลี่ยนเครื่อง/บัญชีแล้วทำงานต่อได้ทันที)
สร้าง 3 ไฟล์นี้ก่อนเริ่มงานอื่น

### 1. docs/spec.md
- บันทึกพรอมต์นี้ทั้งชุดลงไฟล์แบบไม่แก้ไข (เป็น spec หลักของโปรเจกต์)
- บนสุดของไฟล์ใส่บรรทัด: "Spec หลักของโปรเจกต์ — แก้ไขได้เมื่อผมสั่งเท่านั้น"

### 2. docs/progress.md
สมุดบันทึกงาน ใช้หัวข้อตามนี้:
- อัปเดตล่าสุด: วันที่และเวลา
- เฟสปัจจุบัน: เลขเฟสและชื่อเฟสตาม "ลำดับการทำ"
- ขั้นของเฟสนี้: checklist ขั้นย่อยของเฟสปัจจุบัน ([x] เสร็จ / [ ] ยังไม่ทำ / [~] ค้าง)
- เสร็จแล้ว: สรุปเฟสที่เสร็จ พร้อมไฟล์หลักที่เกี่ยวข้อง
- กำลังทำค้าง: งานที่ยังไม่เสร็จ ทำถึงไหน ไฟล์ไหนที่แก้ค้างไว้
- ขั้นต่อไป: เรียงลำดับ 3–5 ข้อ ให้ชัดพอที่จะเริ่มทำได้ทันทีโดยไม่ต้องถาม
- ปัญหาที่ยังไม่แก้: bug, ข้อจำกัด, เรื่องที่รอผมตัดสินใจ
- ส่วนที่ต่างจาก spec: สิ่งที่มีในเว็บแต่ไม่มีใน spec หรือที่ยังทำไม่ตรง spec
ถ้าโปรเจกต์มีโค้ดอยู่แล้ว ให้สำรวจของจริง (ใช้กราฟจาก graphify ก่อน แล้วค่อยเปิดไฟล์ที่จำเป็น:
โครงสร้างโฟลเดอร์, หน้าเว็บ, content, schema)
แล้วเทียบกับ spec เพื่อกรอกทุกหัวข้อให้ตรงกับสถานะจริง ห้ามเดา
ถ้าไม่แน่ใจตรงไหน ให้ใส่ไว้ในหัวข้อ "ปัญหาที่ยังไม่แก้" ไม่ต้องหยุดถาม

### 3. CLAUDE.md (ที่ root ของโปรเจกต์ — สั้นไม่เกิน 40 บรรทัด)
- โปรเจกต์: เว็บเรียนภาษาอังกฤษแบบเจ้าของภาษาสำหรับคนไทย (Next.js + TypeScript)
- ก่อนเริ่มงานทุกครั้ง: อ่าน docs/progress.md แล้วอ่านเฉพาะส่วนของ docs/spec.md ที่เกี่ยวกับงานนั้น
- ค้นหาโค้ด: query กราฟของ graphify ก่อน grep หรือเปิดไฟล์จำนวนมาก
  (ภาพรวมโปรเจกต์อยู่ที่ graphify-out/GRAPH_REPORT.md)
- ทำทีละขั้นตามหัวข้อ "วิธีทำงานเป็นขั้นและ commit" ใน spec: จบ 1 ขั้นแล้วหยุด รอผม commit เอง
- หลังจบแต่ละขั้น: ตรวจผ่าน → อัปเดต docs/progress.md → รายงาน + เสนอข้อความ commit → หยุดรอ
- ทำทีละเฟสตาม spec และรอผมยืนยันก่อนขึ้นเฟสถัดไป
- กฎสำคัญ:
  - ห้ามรัน git add / git commit / git push / git tag เอง (ผมทำเอง)
  - ตั้งชื่อโฟลเดอร์/ไฟล์ตามหัวข้อ "โครงสร้างโฟลเดอร์และการตั้งชื่อ" ใน spec ห้ามสร้างโฟลเดอร์นอกโครงสร้างโดยไม่ถาม
  - ห้ามเอา secret / API key / ไฟล์ .env ขึ้น Git และห้ามใส่ NEXT_PUBLIC_ ให้ค่าที่เป็นความลับ
  - ห้ามลบเนื้อหาบทเรียนที่มีอยู่ ถ้าต้องย้ายให้ทำผ่าน migration script
  - ไฟล์ภาพ/เสียงเนื้อหาเก็บใน media/ (ไม่ขึ้น Git) ไม่ใช่ public/
  - ข้อความ UI ทุกตัวอยู่ในไฟล์ i18n
- คำสั่งที่ใช้บ่อย: dev, build, lint, typecheck, predeploy (ใส่ตามที่มีจริงใน package.json), graphify update .
- ตอบผมเป็นภาษาไทย สั้น กระชับ
- ห้ามใส่ spec ทั้งชุดใน CLAUDE.md (ให้ชี้ไปที่ docs/spec.md แทน เพื่อไม่ให้เปลือง context)

### หลังสร้างเสร็จ
- เสนอข้อความ commit "docs: add spec, progress log and CLAUDE.md [P0]" แล้วหยุดรอผม commit
- สรุปสถานะจาก progress.md ให้ผมดูสั้นๆ ว่าตอนนี้อยู่เฟสไหน และขั้นต่อไปคืออะไร
- ถ้าภายหลังผมสั่งแก้ spec ให้แก้ docs/spec.md ด้วย และบันทึกการเปลี่ยนแปลงใน progress.md

## วิธีทำงานเป็นขั้นและ commit (ทำคนเดียว ใช้ branch main อย่างเดียว · Claude commit ในเครื่อง ผม push)

### ขั้นย่อย (step)
- ก่อนเริ่มเฟส ให้เขียน checklist ขั้นย่อยของเฟสนั้นลง progress.md ก่อน (ใช้รายการใน "ลำดับการทำ" เป็นหลัก
  ปรับให้ละเอียดขึ้นได้)
- 1 ขั้น = 1 เรื่อง ห้ามรวมหลายเรื่องในขั้นเดียว
- ขนาดขั้นที่เหมาะ: แก้ไม่เกินประมาณ 10 ไฟล์ หรือ 300 บรรทัด ถ้าใหญ่กว่านี้ให้แตกเป็นขั้นย่อยเพิ่ม
- จบ 1 ขั้นแล้วหยุด ห้ามเริ่มขั้นต่อไปจนกว่าผมจะบอกว่า "ทำต่อ" หรือ "ไปต่อ"

### ก่อนส่งงานแต่ละขั้น
1. รัน lint + typecheck ให้ผ่าน (ขั้นที่แตะ build config, routing หรือ dependency ให้รัน npm run build ด้วย)
2. อัปเดต progress.md (ติ๊กขั้นนี้ + ขั้นต่อไป) ให้อยู่ใน commit เดียวกับงานของขั้นนั้น

### Commit (Claude ทำเอง — เปลี่ยนจาก "ผม commit เอง" เมื่อ 2026-12-02)
- commit ในเครื่องได้เฉพาะหลังแชททดสอบรายงานว่าผ่าน (รวมการทดสอบซ้ำหลังแก้บั๊ก) — 1 ขั้น = 1 commit
- git add ระบุชื่อไฟล์ของขั้นนั้นทีละไฟล์ (ห้าม git add -A / git add .) และตรวจ git status ก่อน commit
  ว่าไม่มี .env*, media/, ไฟล์ลับ หรือไฟล์ที่ไม่เกี่ยวกับขั้นนี้
- ห้าม --no-verify (pre-commit gitleaks ต้องทำงานทุกครั้ง) · ห้าม --amend / reset / rebase / force · ห้าม push / tag
- ถ้า pre-commit block (เช่น gitleaks เจอ secret) ให้หยุดรายงานผม ห้ามหาทางเลี่ยง
- push ผมทำเองตอนจบเฟส หลังดู git log ของเฟสนั้น · ย้อนขั้นที่ผิดด้วย git revert <hash> (ผมสั่ง)

### รายงานเมื่อจบแต่ละขั้น (สั้นๆ)
- ขั้นที่ทำ + hash ของ commit
- ไฟล์ที่เปลี่ยนแต่ไม่ได้ commit (ถ้ามี เช่น .env.local หรือไฟล์ที่ไม่เกี่ยวกับขั้นนี้)
- ข้อความ commit รูปแบบ: <type>(<scope>): <สิ่งที่ทำ> [P<เฟส>.<ขั้น>]
  type: feat, fix, refactor, content (เนื้อหาบทเรียน), chore (config/dependency), docs, test, security
  ตัวอย่าง: feat(vocab): add slow audio button [P6.2]
           content(stage-02): add lessons 11-20 [P13.2.2]
- วิธีทดสอบด้วยตัวเอง 1–2 บรรทัด (เปิดหน้าไหน กดอะไร ควรเห็นอะไร)

### งานค้างและงานเสี่ยง
- ถ้าต้องหยุดกลางขั้น (เช่น โควตาจะหมด) ให้บันทึกใน progress.md ว่าค้างถึงไหน
  แล้ว commit แบบ wip: <สิ่งที่ทำค้าง> [P<เฟส>.<ขั้น>] (wip ไม่ต้องรอแชททดสอบ)
- ก่อนขั้นที่เสี่ยง (migration ข้อมูล, เปลี่ยน Prisma schema, ย้าย/ลบไฟล์จำนวนมาก, เปลี่ยนโครงสร้าง content)
  ให้หยุดให้ผมสร้าง git tag before-<ชื่อขั้น> ก่อน (ขั้นก่อนหน้าต้อง commit แล้ว) แล้วรอผมบอกให้ไปต่อ
- ถ้าขั้นไหนพังแก้ไม่ได้ ให้บอกผมพร้อมคำสั่ง git ที่ใช้ย้อนกลับ (ห้ามรันเอง) และบันทึกเหตุผลใน progress.md

### Push และ deploy
- Vercel deploy ทุกครั้งที่ push เข้า main ดังนั้น commit ในเครื่องได้ทุกขั้น แต่ push เฉพาะตอนจบเฟส
  (หลัง npm run build ผ่าน และหลัง npm run predeploy ผ่านตั้งแต่เฟส 12 เป็นต้นไป)
- ถ้าจำเป็นต้อง push กลางเฟส (เช่น ย้ายไปทำต่อที่เครื่องอื่น) commit ล่าสุดต้องขึ้นต้นด้วย wip:
  และใน docs/api-keys.md ให้อธิบายวิธีตั้ง Ignored Build Step ใน Vercel ให้ข้ามการ build
  เมื่อข้อความ commit ล่าสุดขึ้นต้นด้วย wip: (เช่นคำสั่ง: git log -1 --pretty=%B | grep -q "^wip:")
- เปลี่ยนบัญชี Claude บนเครื่องเดิมไม่ต้อง push เพราะไฟล์อยู่ในเครื่องอยู่แล้ว

## แผนที่โค้ดด้วย graphify (ให้ Claude Code หาโค้ดเร็วขึ้นและอ่านไฟล์น้อยลง)

### ติดตั้ง (ผมทำเองครั้งเดียวต่อเครื่อง)
- ต้องมี Python 3.11.5–3.14 และ uv
- uv tool install graphifyy   (ชื่อแพ็กเกจมี y สองตัว แต่คำสั่งคือ graphify)
- graphify install --project   (ติดตั้งสกิลไว้ใน .claude/skills/graphify/ ของโปรเจกต์)
- graphify hook install        (สร้างกราฟใหม่อัตโนมัติทุกครั้งที่ผม commit)
- ถ้าตอนเริ่มงานยังไม่ได้ติดตั้ง ให้บอกผม แล้วทำงานแบบปกติไปก่อน ห้ามติดตั้งเอง

### การใช้งาน
- สร้างกราฟครั้งแรกด้วยคำสั่ง /graphify . (ในเฟส 0 ก่อนสำรวจโปรเจกต์)
- เริ่มงานใหม่ทุกครั้ง อ่าน graphify-out/GRAPH_REPORT.md เพื่อดูภาพรวม
- จะหาว่าโค้ดส่วนไหนอยู่ที่ไหน หรืออะไรเรียกใช้อะไร ให้ query กราฟก่อน grep หรือเปิดไฟล์จำนวนมาก
  แล้วค่อยเปิดอ่านเฉพาะไฟล์ที่ต้องแก้จริง
- ถ้าแก้ไฟล์ไปหลายไฟล์แล้วยังไม่ได้ commit กราฟอาจไม่ตรงกับโค้ด ให้รัน graphify update . ก่อน query
- หลัง git pull จากเครื่องอื่น ให้รัน graphify update .
- ถ้าผลจากกราฟขัดกับโค้ดจริง ให้เชื่อโค้ดจริง แล้วรัน graphify update .

### ข้อห้าม
- ห้ามให้ graphify อ่าน .env*, media/, .cache/, node_modules/, .next/ และไฟล์ที่อยู่ใน .gitignore
  ก่อนสร้างกราฟครั้งแรก ให้ตรวจว่า graphify ข้ามไฟล์ตาม .gitignore หรือมีไฟล์ ignore ของตัวเอง
  ถ้าไม่แน่ใจ ให้ถามผมก่อนสร้างกราฟ
- ห้ามเชื่อมต่อกราฟแบบ hosted (api.graphify.com) ใช้แบบ local เท่านั้น
- ห้ามเปิดโหมด --strict (จะบล็อก Read/Grep จนทำงานลำบาก) เว้นแต่ผมสั่ง
- graphify-out/ ไม่ขึ้น Git (สร้างใหม่ได้ทุกเครื่อง)

## Tech stack
- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS + shadcn/ui + Framer Motion (animation)
- Auth.js (NextAuth v5) — login ด้วย Google เท่านั้น
- PostgreSQL (Supabase หรือ Neon) + Prisma
- next-intl สำหรับสลับภาษา UI ระหว่าง TH/EN
- Web Speech API สำหรับรับเสียงพูด (speech recognition) ทำเป็น abstraction ไว้ เผื่อเปลี่ยนไปใช้ Azure Speech ภายหลัง
- Google Cloud Text-to-Speech (เสียง Chirp 3 HD) สำหรับสร้างไฟล์เสียงล่วงหน้า
  ทำ provider เป็น abstraction และรองรับ Kokoro (รันในเครื่อง, ฟรี) เป็นตัวสำรอง
- sharp สำหรับแปลงและย่อขนาดภาพ
- zod สำหรับ validate ข้อมูลทุกจุดที่รับเข้า
- Cloudflare R2 สำหรับเก็บภาพและเสียง (ใช้ S3-compatible SDK)
- Deploy โค้ดบน Vercel (แพ็กเกจ Hobby ฟรี — ผู้ใช้ไม่เกิน ~20 คนใช้โควตาไม่ถึง 10%)
- graphify (เครื่องมือ dev) สำหรับทำแผนที่โค้ดให้ Claude Code
- เก็บเนื้อหาบทเรียนเป็นไฟล์ JSON/TS ใน /content (ไม่ hardcode ใน component)

## โครงสร้างหลักสูตร (Stage) — 8 stage, 600 บท, 6,000 คำ
หลักการ: ลำดับตามพัฒนาการเด็กเจ้าของภาษา และตั้งแต่ Stage 4 ฝึกทักษะผสมกัน (ฟัง พูด อ่าน เขียน ไปพร้อมกัน)
ทุกบท 5–8 นาที, ทุก 5 บทมีบททบทวน 1 บท, แต่ละบทใช้สถานการณ์ไม่ซ้ำกัน
ชื่อ stage แสดงทั้งช่วงอายุและทักษะ เช่น "Stage 2 · Toddler – คำแรกและสองคำ"
แสดงจำนวนบททุก stage ในหน้าแผนที่ แม้ stage นั้นยังล็อกอยู่

ระดับ "พูดสื่อสารได้" (3,000 คำ — usage: active ทั้งหมด)
1. Baby – ช่วงฟัง (0–1 ปี) — 20 บท, ~150 คำ
   ฟังอย่างเดียว: เสียง ครอบครัว ร่างกาย ของใกล้ตัว
2. Toddler – คำแรกและสองคำ (1–3 ปี) — 40 บท, ~350 คำ
   - ช่วงคำเดียว 10 บท: ดูภาพแล้วพูดคำเดียว
   - ช่วงสองคำ 30 บท: วลีสองคำ (more milk, my ball, go park)
3. Preschool – ประโยคสั้น (3–5 ปี) — 100 บท, ~600 คำ
   ถาม-ตอบด้วยประโยคสั้น กิจวัตร ความรู้สึก สถานการณ์ในบ้านและนอกบ้าน
4. Kindergarten – เริ่มอ่าน (5–6 ปี) — 80 บท, ~650 คำ
   phonics ผสมเสียง sight words + พูดเป็นประโยคต่อเนื่อง, 20 บทท้ายเริ่มเขียนคำ
5. Early Grade – อ่านและเขียนประโยค (6–8 ปี) — 80 บท, ~650 คำ
   อ่านนิทานสั้น เขียนประโยค + บทสนทนาทุกบท
6. Grade School – สนทนาชีวิตจริง (8–10 ปี) — 80 บท, ~600 คำ
   สถานการณ์จริง (ร้านอาหาร ถามทาง ซื้อของ หาหมอ เดินทาง) + อ่านและเขียนข้อความในสถานการณ์นั้น

ระดับ "พูดคล่อง" (+3,000 คำ — ส่วนใหญ่ passive, active ~500 คำ)
7. Middle School – เล่าเรื่องและแสดงความเห็น (10–13 ปี) — 100 บท, ~1,500 คำ
   เล่าประสบการณ์ แสดงความเห็น งานอดิเรก เทคโนโลยี ข่าวง่ายๆ
   ทุกบทมีฟัง+อ่าน, พูด 60 บท, เขียน 50 บท
8. Teen & Real Life – พูดคล่อง (13+ ปี) — 100 บท, ~1,500 คำ
   ทำงาน เดินทาง phrasal verbs สำนวนที่ใช้จริง ฟังบทยาว
   ทุกบทมีฟัง+อ่าน, พูด 60 บท, เขียน 50 บท

นับคำแบบ word family (run/runs/running/ran = 1 คำ)
อ้างอิงลำดับความถี่จาก NGSL (New General Service List) ร่วมกับคำศัพท์ที่เด็กเจ้าของภาษาใช้
ห้ามมีคำซ้ำข้าม stage (ใช้ซ้ำในบทวนได้)
คำ passive ฝึกด้วยเกมฟัง/อ่าน ไม่บังคับฝึกพูด

### ย้ายจากโครงสร้างเดิมของเว็บ (ห้ามลบเนื้อหาที่มีอยู่)
- Stage เดิม 1 ช่วงฟัง (20 บท) → Stage 1
- Stage เดิม 2 คำแรก (10 บท) + Stage เดิม 3 สองคำ (30 บท) → Stage 2
- Stage เดิม 4 ประโยคสั้น (100 บท) → Stage 3
- เนื้อหาของ stage เดิม 5–7 (สนทนา อ่าน เขียน) ที่มีอยู่ ให้กระจายไปใส่ใน Stage 4–8 ตามระดับความยาก
- ค่า stage ที่อ้างอิงในแผนที่เมือง (เช่น "แนะนำ Stage 5+") ต้องปรับให้ตรงกับโครงสร้างใหม่
- ความคืบหน้าของผู้ใช้เดิมต้องย้ายตามให้ครบ (ทำ migration script และทดสอบก่อนใช้จริง)

## ข้อมูลคำศัพท์ (ต่อคำ)
id, word, partOfSpeech, thaiMeaning, thaiPhonetic (คำอ่านภาษาไทย), ipa,
exampleSentence (ประโยคยาวที่มีบริบท) + คำแปล, substitutes (คำที่ใช้แทนได้ในบริบทนั้น),
usage ("active" | "passive"),
voice ("male" | "female") — เสียงที่ตรงกับความหมายของคำหรือภาพ,
imageId, searchQuery (คำค้นภาพ ถ้าต่างจาก word),
audioWord, audioWordSlow, audioSentence, audioSentenceSlow, stage, lesson, tags

## หลักการภาพ (สำคัญที่สุด)
- การจำคำศัพท์และบทสนทนาต้องใช้ภาพเป็นหลัก ผู้เรียนต้องเห็นภาพแล้วรู้ทันทีว่าหมายถึงคำนี้ โดยไม่ต้องอ่านคำแปล
- เลือกภาพที่ตรงความหมายที่สุด ถ้าไม่มีให้ใช้ภาพที่ใกล้เคียงที่สุด ห้ามใช้ภาพที่ไม่ชัดหรือตีความได้หลายแบบ
- ภาพต้องมีวัตถุหลักชิ้นเดียว พื้นหลังไม่รก เห็นชัดในขนาดการ์ด
- คำนามใช้ภาพวัตถุ คำกริยาใช้ภาพคนกำลังทำสิ่งนั้น คำคุณศัพท์ใช้ภาพที่เห็นคุณสมบัตินั้นชัดเจน
  (ถ้าเป็นไปได้ให้ใช้ภาพเปรียบเทียบ เช่น big/small)
- คำนามธรรมหรือคำไวยากรณ์ (the, of, think, maybe) ให้ใช้ภาพฉากหรือภาพประโยคแทน ไม่ต้องฝืนหาภาพเดี่ยว
- ในบทสนทนา ทุกเทิร์นต้องมีภาพฉากประกอบ เพื่อให้เข้าใจสถานการณ์จากภาพก่อน
- ภาพเดียวใช้กับหลายคำได้ (run/running, big/large) โดยกำหนดผ่าน image-manifest.json

## เสียง (TTS)
- ใช้เสียงเจ้าของภาษาสำเนียง US เป็นหลัก ชัด ฟังรู้เรื่อง พูดตามได้
- เลือกเสียงตามบริบท:
  - คำที่เป็นเพศหญิงชัดเจน (mother, girl, sister, she, queen, aunt...) ใช้เสียงหญิง
  - คำที่เป็นเพศชายชัดเจน (father, boy, brother, he, king, uncle...) ใช้เสียงชาย
  - ถ้าภาพเป็นคนที่เห็นเพศชัด ให้ใช้เสียงตามคนในภาพ
  - คำกลางๆ ให้สลับชาย/หญิงอย่างสม่ำเสมอภายในบท (ไม่สุ่มทุกครั้งที่เล่น)
  - บทสนทนาและคนประจำสถานที่: แต่ละตัวมีเสียงประจำตัว (กำหนดใน content/characters.json)
    และเสียงต้องตรงกับเพศและวัยของตัวละครในภาพ
- กำหนดเสียงที่ใช้ทั้งหมดไว้ที่เดียวใน content/voices.json
  (เช่น female-main, male-main, child-female, child-male, elder-female ฯลฯ) เพื่อให้เปลี่ยน provider ได้ง่าย
- การ์ดคำศัพท์มีปุ่มฟัง 2 แบบ: ไอคอนลำโพง (ปกติ) และไอคอนเต่า (ช้า)
  - เสียงช้าสร้างเป็นไฟล์แยกจาก TTS ด้วย speakingRate 0.8 (ห้ามช้ากว่า 0.75 เพราะเสียงจะเพี้ยน)
  - ห้ามทำเสียงช้าด้วยการลด playbackRate ของไฟล์ปกติ สำหรับคำและประโยคตัวอย่าง
  - บทสนทนาใช้ playbackRate 0.85 พร้อม preservesPitch = true สำหรับปุ่มฟังช้า
- ก่อนเล่นเสียงใหม่ต้องหยุดเสียงเดิมก่อนเสมอ (ห้ามเสียงซ้อนกัน)
- ไฟล์เสียงตัดเงียบหัวท้าย normalize ความดังให้เท่ากันทุกไฟล์

## การพูด (ปุ่มไมค์ / speech recognition)
- ทำเป็น state machine ที่ชัดเจน และแสดงสถานะให้ผู้ใช้เห็นทุกขั้น:
  idle → requesting-permission → preparing (ไอคอนนาฬิกาทราย/หมุนรอ + "รอสักครู่...") → ready (ไอคอนไมค์ + "พูดได้เลย")
  → listening → processing ("กำลังตรวจ...") → result (ถูก/ผิด) | error
- ห้ามแสดง "พูดได้เลย" จนกว่าระบบจะเริ่มรับเสียงจริงแล้ว (รอ event onaudiostart/onstart)
  และหน่วงเพิ่ม ~300ms กันพยางค์แรกหาย
- หยุดเสียง TTS ทุกตัวก่อนเปิดไมค์ เพื่อไม่ให้ไมค์รับเสียงจากลำโพงเอง
- ระหว่างฟังให้แสดง:
  - แถบระดับเสียง (ใช้ getUserMedia + AnalyserNode) ให้รู้ว่าไมค์ได้ยินอยู่
  - ข้อความที่ระบบได้ยินแบบ real-time (interimResults)
- หยุดฟังอัตโนมัติเมื่อเงียบ ~1.5 วินาทีหลังพูด และหมดเวลาที่ 8 วินาทีถ้าไม่พูดเลย
- กันการกดซ้ำ: เปิดได้ทีละ instance เท่านั้น และ cleanup ทุกครั้งที่ออกจากหน้า/unmount
- จัดการ error ทุกแบบด้วยข้อความภาษาไทยที่เข้าใจง่าย + ปุ่มลองใหม่:
  ไม่ได้ยินเสียง (no-speech), ไม่อนุญาตไมค์ (แนะนำวิธีเปิดสิทธิ์), ไม่มีไมค์, เน็ตหลุด
- ถ้าเบราว์เซอร์ไม่รองรับ (เช่น Firefox) ให้แจ้ง "แนะนำให้ใช้ Chrome หรือ Edge"
  และให้ข้ามข้อพูดไปใช้โหมดกดเลือกคำตอบแทน ไม่ให้ค้าง
- ตรวจคำตอบแบบ fuzzy match (ไม่สนตัวพิมพ์/เครื่องหมาย ยอมรับคำใกล้เคียง)
  ตรวจแบบเจ้าของภาษา (ผู้ใช้เลือก 2026-12-03): ออกเสียงเป็นคำอื่นไม่ผ่าน (did ≠ dad, tree ≠ three) ·
  ยอมรับรูปคำที่เจ้าของภาษาใช้ (s/es/ed/ing) และคำแทนใน substitutes ของคำ (mom ← mommy) · ประโยคตรวจทีละคำ
  (คำหลักผิด/หายหักหนัก คำเล็ก the/a หักน้อย) · เกณฑ์ผ่าน 80%
  ถ้าผิด ให้แสดงสิ่งที่ระบบได้ยินเทียบกับคำที่ถูก และปุ่มฟังเสียงที่ถูกต้อง
- ปุ่มไมค์มี 2 โหมด:
  - check: ตรวจคำตอบ นับคะแนน (ใช้ในบทเรียน และสถานที่ที่อยู่ในสถานะ speak)
  - repeat ("พูดตาม"): ฟังแล้วแสดงสิ่งที่ได้ยิน ไม่ตรวจ ไม่นับคะแนน (ใช้ในสถานที่ที่อยู่ในสถานะ listen)

## บทสนทนา
- ทุกบทมีบทสนทนาแบบผลัดกันพูด เหมือนคุยกับคนจริง (chat bubble ซ้าย/ขวา) ตั้งแต่ Stage 2
- ฝั่งตัวละครเล่นเสียงก่อน → ผู้เรียนกดไมค์พูดตอบ (ตามขั้นตอนในหัวข้อ "การพูด")
  → ตรวจคำตอบแบบ fuzzy match (ยอมรับคำตอบได้หลายแบบ) → ให้ feedback และแนะนำคำตอบที่เป็นธรรมชาติกว่า
- ทุกเทิร์นมีปุ่ม: ฟังซ้ำ / ฟังช้า / ดูคำแปล / ดูคำอ่านไทย
- สถานการณ์สุ่มจากชีวิตจริงตามช่วงวัย ใช้ตัวละครชุดเดิมเพื่อให้เรื่องต่อเนื่อง
- ตำแหน่งในบท (ผู้ใช้เลือก 2026-12-09): เรียนคำ (ฟัง/พูด) ครบ → บทสนทนา → เกม → หน้าสรุป · จบบทยังนับเมื่อเล่นเกมครบ ·
  บทที่ยังไม่มีไฟล์บทสนทนา = ข้ามไปเกม
- ตัวหนังสืออังกฤษใน bubble (ผู้ใช้เลือก 2026-12-09): Stage 2–3 ซ่อนไว้ กด "ดูประโยค" เปิดได้ (แบบการ์ดคำ) · Stage 4+ แสดงเลย

## แผนที่เมือง (สถานที่ปลดล็อกตาม stage)
- ข้อมูลสถานที่เก็บใน content/places.json:
  id, slug, name, description, imageId, unlockStage (เปิดให้เข้าและฟังได้), speakStage (แนะนำให้พูด),
  residents[] (คนประจำที่ อ้างอิง characters.json), topics[] (เรื่องที่คุยได้), phrases[] (วลีที่ใช้ที่นี่),
  games[] (เกมเฉพาะสถานที่ เช่น Speed Order)
- ค่าเริ่มต้นของแต่ละสถานที่ (unlockStage/speakStage):
  บ้าน 2/3, สวนสาธารณะ 3/3, ร้านสะดวกซื้อ 3/4, ร้านกาแฟ 3/5, โรงเรียน 4/5, ร้านอาหาร 4/6,
  สถานีรถไฟ/รถเมล์ 5/6, โรงพยาบาล/ร้านขายยา 5/6, สนามบินและโรงแรม 6/7, ธนาคาร/ไปรษณีย์ 6/7, ออฟฟิศ 6/8
- สถานะต่อผู้ใช้ คำนวณจาก stage ปัจจุบัน:
  - locked (stage < unlockStage): การ์ดเป็นสีจาง + ไอคอนกุญแจ "เปิดเมื่อจบ Stage {unlockStage - 1}"
  - listen (unlockStage ≤ stage < speakStage): ไอคอนหู "ฟังได้ · พูดได้ตั้งแต่ Stage {speakStage}"
  - speak (stage ≥ speakStage): ไอคอนพูด (ฟองคำพูด) "พูดได้แล้ว"
- การ์ดสถานที่บนแผนที่แสดงทั้ง 2 ค่าให้เห็นชัด เช่น "[ไอคอนหู] Stage 3 · [ไอคอนพูด] Stage 5"
- แบนเนอร์บนแผนที่: บอก stage ปัจจุบัน + สถานที่ถัดไปที่จะปลดล็อก + เหลืออีกกี่บท (กดแล้วพาไปบทถัดไป)
- แบนเนอร์ในหน้าสถานที่ตามสถานะ:
  - listen: "ตอนนี้คุณฟังได้แล้ว เรียนถึง Stage {speakStage} อีก {n} บท จะพูดคุยได้เต็มที่"
  - speak: "คุณพร้อมคุยที่นี่แล้ว ลองตอบด้วยเสียงดูเลย"
- พฤติกรรมตามสถานะ:
  - listen: แสดงคำแปลไทยตลอด, มีปุ่มฟังช้า, ปุ่มไมค์เป็นโหมด repeat ("พูดตาม")
    ไม่ตรวจ ไม่นับคะแนน ไม่เพิ่ม/ลดค่าความสนิท
  - speak: ปุ่มไมค์โหมด check, คำแปลไทยซ่อนไว้ (กดดูได้), ได้ XP และค่าความสนิทกับคนประจำที่
- คนประจำที่มีระดับความสนิท: เพิ่งรู้จัก → คนคุ้นหน้า → เพื่อน → เพื่อนสนิท
  (คุยจบครบตามจำนวนที่กำหนดเพื่อขึ้นระดับ) แต่ละระดับปลดล็อกบทสนทนาและเรื่องคุยใหม่
  เกณฑ์ (ผู้ใช้ให้เลือกแบบเน้นพูดและใช้ได้จริง 2026-12-09): คุยจบรวม 2 / 5 / 10 ครั้ง = คนคุ้นหน้า / เพื่อน / เพื่อนสนิท ·
  คุยจบ = จบบทสนทนาของหัวข้อในสถานะ speak + พูดผ่าน ≥ 60% ของเทิร์นผู้เรียน · หัวข้อเดิมนับวันละครั้ง (+20 XP วันละครั้งต่อหัวข้อ) ·
  เงื่อนไขความสนิทของหัวข้อ/วลี = ระดับสูงสุดในบรรดาคนประจำที่ของสถานที่ · route ของความสนิทอยู่ในโฟลเดอร์ src/app/api/city/relationships (ผู้ใช้อนุญาตโฟลเดอร์ 2026-12-09)
- topics และ phrases แต่ละอันมี minStage ของตัวเองได้ (ถ้าไม่กำหนดใช้ unlockStage ของสถานที่)
  และอาจมีเงื่อนไขระดับความสนิทเพิ่ม ถ้าล็อกให้บอกเหตุผลชัดเจนว่าติด stage หรือความสนิท
- เมื่อปลดล็อกสถานที่ใหม่หรือถึง speakStage ให้แสดง toast แจ้ง + ภาพสถานที่
- ภารกิจประจำวันสุ่มจากสถานที่ที่ผู้ใช้อยู่ในสถานะ listen หรือ speak ได้ด้วย
- ข้อความทั้งหมดอยู่ในไฟล์ i18n

## เกม (บทปกติเล่น 1 เกม · บททบทวน 2 เกม สลับเกมตามบท — ผู้ใช้เลือก 2026-12-08 · ต้องตรงกับทักษะของ stage)
ทำเกมเป็น component ที่ reuse ได้ ป้อนข้อมูลจาก content JSON
แต่ละเกมกำหนด skills ที่ใช้ (listen/speak/read/write) และ minStage
เกมจะถูกเลือกได้ก็ต่อเมื่อทักษะที่ใช้ปลดล็อกแล้วใน stage นั้น
เกมของบทเล่นต่อจากส่วนเรียนในหน้าบทเดิม และต้องเล่นครบบทถึงจะนับว่าจบบท (ดู "หลักการใช้งาน" ข้อ 6 — ผู้ใช้กำหนด 2026-12-04)
- Stage 1 Baby – ช่วงฟัง (ฟังล้วน — ห้ามมีตัวหนังสือในเกม):
  Listen & Pick Picture (ฟังเสียงแล้วเลือกรูปที่ตรง), Sound Memory (จับคู่เสียงกับรูป),
  Tap the Picture (ฟังแล้วแตะรูปให้ทันเวลาแบบไม่กดดัน)
- Stage 2 Toddler – คำแรกและสองคำ (ตัวหนังสือแสดงแค่เป็นตัวเลือกเสริม):
  - ช่วงคำเดียว: เกม stage 1 + Say It! (ดูรูปแล้วพูดคำเดียว)
  - ช่วงสองคำ: + Two-Word Talk (ดูรูปแล้วพูดวลีสองคำ)
- Stage 3 Preschool – ประโยคสั้น:
  Listen & Pick Scene (ฟังประโยคแล้วเลือกรูปฉาก), Say the Sentence, Mini Role-play (2–3 เทิร์น)
- Stage 4 Kindergarten – เริ่มอ่าน:
  Phonics Sound (ฟังเสียงตัวอักษรแล้วเลือกตัวอักษร), Word Builder (เรียงตัวอักษรตามรูป),
  Read & Pick Picture (อ่านคำแล้วเลือกรูป), Memory Cards (คำ–รูป),
  Type the Word (ดูรูปแล้วพิมพ์คำ — เฉพาะ 20 บทท้าย)
- Stage 5 Early Grade – อ่านและเขียนประโยค:
  Fill in the Blank, Sentence Order, Story Quiz (อ่านเรื่องสั้นแล้วตอบ), Mini Role-play
- Stage 6 Grade School – สนทนาชีวิตจริง:
  Role-play Dialogue, Dictation (ฟังแล้วพิมพ์ประโยค), Answer the Question (พูดหรือพิมพ์ตอบคำถาม),
  Read the Situation (อ่านป้าย/เมนู/ข้อความแล้วเลือกคำตอบ)
- Stage 7–8 (พูดคล่อง):
  Listening Comprehension (ฟังบทยาวแล้วตอบ), Phrasal Verb Match, Speed Tap,
  Free Role-play (ตอบได้หลายแบบ), Opinion Speaking (พูดแสดงความเห็นสั้นๆ), Short Writing
- เกมเฉพาะสถานที่ (เช่น Speed Order ในร้านสะดวกซื้อ) ใช้ minStage ตาม speakStage ของสถานที่
- คำ passive ใช้เฉพาะเกมฟัง/อ่าน ไม่ใช้เกมพูด

### มินิเกม (เมนู "มินิเกม" ใน sidebar — ผู้ใช้กำหนด 2026-12-04)
หน้าแยกจากบท สำหรับคนที่เรียนบทจบแล้วหรืออยากเล่นเกมอย่างเดียว (route /games)
- ก. ทบทวนคำที่เรียนแล้ว: เกมแบบเดียวกับในบท สุ่มคำจากทุกบทที่จบแล้ว หรือเลือกเล่นทีละบท
- ข. ฝึกใช้จริง: ฟังตัวเลข/ราคา (ฟังราคาแล้วเลือก) · สั่งให้ทัน (Speed Order — ฟังลูกค้าสั่งแล้วเลือกของ) ·
  อ่านป้าย/เมนู · ตอบให้ถูกสถานการณ์ (ได้ยินประโยคแล้วเลือก/พูดคำตอบที่เหมาะ) · บอกเวลาและวัน (ฟังเวลานัดแล้วเลือกนาฬิกา)
- ค. ท้าทายความเร็ว: Speed Tap + สถิติคะแนนดีสุดของตัวเอง (ผู้ใช้เลือก 2026-12-08): 60 วินาที ฟังคำแล้วแตะรูปที่ถูกจาก 4 รูป ·
  ถูก = +1 แล้วข้อถัดไปทันที · ผิด = เสียเวลา 2 วินาที แล้วข้อถัดไป · คะแนน = จำนวนที่ถูก · คำ = คำที่มีภาพของทุกบทที่จบ ·
  ปลดล็อกเมื่อจบบทแรก · XP วันละครั้ง (ถูก × 5 สูงสุด 100) · สถิติดีสุดเก็บเฉพาะในบัญชี (ไม่ล็อกอิน = ไม่เก็บ)
- กติกา: ใช้เฉพาะคำ/ทักษะที่ปลดล็อกแล้ว (เกมที่ยังล็อกแสดงไอคอนกุญแจ + บอกว่าปลดล็อกเมื่อไร) · ได้ XP (วันละครั้งต่อเกม ตัดวันตามเวลาเครื่อง —
  ผู้ใช้เลือก 2026-12-08 · รอบต่อไปในวันเดียวกันบันทึกคะแนนแต่ได้ 0 XP · server ยอมวันที่ต่างจาก UTC ±1 วัน (เขตเวลา) แต่วันที่ต้องใหม่กว่า
  ครั้งล่าสุดที่เกมนั้นได้ XP — ส่งวันที่ล่วงหน้าได้ XP เพิ่มได้ครั้งเดียว แล้ววันนั้นจริงได้ 0 · ระยะยาวไม่เกินวันละครั้ง) และข้อที่ผิดเข้าทบทวนพรุ่งนี้ ·
  ไม่ปลดล็อกบท (บทต้องจบในหน้าบท) · เกมเฉพาะสถานที่ในแผนที่เมืองแสดงเป็นทางลัดในหน้านี้ด้วย

## การบันทึกความคืบหน้า (sync ผ่าน Google login)
ตาราง: User, Progress (stage/lesson/skill), WordMastery (ทำ spaced repetition),
GameScore, Streak, XP,
Settings (ภาษา UI, ความเร็วเสียง, dailyGoalMinutes),
StudyTime (userId, date, activeSeconds, notifiedMilestones[]),
DailyQuest (userId, date, type, targetRef, goal, progress, completed),
AnswerLog (userId, itemType, itemId, correct, createdAt) สำหรับคำนวณรายการที่ผิดบ่อย,
ResidentRelationship (userId, residentId, level, conversationsCompleted, updatedAt),
PlaceVisit (userId, placeId, firstVisitedAt, speakUnlockedNotifiedAt)
ถ้ายังไม่ได้ login ให้เก็บใน localStorage ก่อน แล้ว merge เข้าฐานข้อมูลตอน login

## ภารกิจประจำวัน (Daily Quests)
- แสดงภารกิจวันละ 3 อันที่หน้าหลัก รีเซ็ตทุกเที่ยงคืนตามเวลาเครื่องผู้ใช้
- กดที่ภารกิจแล้วต้องพาไปยังส่วนที่ต้องทำทันที (deep link ไปที่บท เกม บทสนทนา หรือสถานที่นั้นโดยตรง)
- ตัวอย่างภารกิจ: เรียนคำใหม่ 10 คำ, เล่นเกม X ให้ได้ 80% ขึ้นไป, พูดบทสนทนาให้จบ 1 บท,
  ออกเสียงให้ผ่าน 5 คำ, ทบทวนคำที่ผิดบ่อยให้ครบ, คุยกับคนประจำที่ในสถานที่ X ให้จบ 1 รอบ
- กฎการเลือกภารกิจ:
  - ช่วงที่ยังเรียนไม่จบหลักสูตร ให้สุ่มเฉพาะจากบทที่เคยเรียนแล้วหรือกำลังเรียนอยู่
    และสถานที่ที่ปลดล็อกแล้ว ห้ามดึงบทหรือสถานที่ที่ยังล็อก
  - หลังเรียนจบทุกบท ให้สุ่มจากเนื้อหาทั้งหมด
  - ห้ามมีภารกิจชนิดเดียวกันซ้ำในวันเดียว
  - ภารกิจต้องใช้เกมที่ตรงกับ stage ของบทนั้น และภารกิจพูดในสถานที่ต้องอยู่ในสถานะ speak เท่านั้น
- ทำครบแต่ละอันได้ XP และทำครบทั้ง 3 อันได้โบนัส มี progress bar แสดงในการ์ดภารกิจ
- สร้างภารกิจของวันครั้งเดียวแล้วเก็บใน DB เพื่อให้ทุกเครื่องเห็นภารกิจชุดเดียวกัน

## ทบทวนประจำวัน (Daily Review)
- ทบทวนเฉพาะเนื้อหาที่เรียนไปแล้วและยังผิดบ่อย (คำศัพท์ การออกเสียง ประโยคในบทสนทนา)
- บันทึกทุกครั้งที่ตอบถูกหรือผิด แล้วคำนวณ errorRate และ lastWrongAt ต่อรายการ
- เรียงลำดับความสำคัญจาก: อัตราผิดสูง → ผิดล่าสุด → ไม่ได้ทบทวนนาน (ใช้ spaced repetition)
- ทบทวนวันละประมาณ 10–20 รายการ ใช้เกมสั้นๆ แบบสลับชนิด (ภาพ-คำ, ฟังแล้วเลือก, พูดตาม)
  โดยใช้เกมที่ตรงกับ stage ของรายการนั้น
- ถ้าตอบถูกติดต่อกัน 3 ครั้งในวันต่างกัน ให้ถือว่าจำได้แล้ว และเอาออกจากรายการผิดบ่อย
- ถ้ายังไม่มีรายการที่ผิดบ่อย ให้ทบทวนคำที่ไม่ได้เจอนานที่สุดแทน

## เวลาเรียนและการแจ้งเตือนพัก
- นับเวลาเฉพาะตอนอยู่ในหน้าเรียน (บทเรียน เกม บทสนทนา ทบทวน สถานที่ในแผนที่เมือง)
  ไม่นับตอนอยู่หน้าหลักหรือหน้าตั้งค่า
- หยุดนับอัตโนมัติเมื่อ:
  - ไม่มีการกระทำใดๆ (กดฟัง กดพูด ตอบ แตะ พิมพ์) นานเกิน 60 วินาที
  - สลับไปแท็บอื่นหรือย่อหน้าจอ (ใช้ visibilitychange)
  แล้วกลับมานับต่อทันทีเมื่อมีการกระทำ
- นับเวลาเป็นยอดรวมต่อวัน และ sync ลง DB ทุก 30 วินาทีกับตอนออกจากหน้า เพื่อให้ทุกเครื่องเห็นยอดเดียวกัน
- แสดงตัวจับเวลาเล็กๆ ที่ header ของหน้าเรียน และแสดงไอคอนหยุดชั่วคราว + "หยุดนับชั่วคราว" เมื่อหยุดนับ
- ให้เลือกเป้าหมายต่อวันได้ 5 / 10 / 15 / 20 นาที (ค่าเริ่มต้น 10) ทั้งตอนเริ่มใช้งานครั้งแรกและในหน้าตั้งค่า
- แจ้งเตือนเป็นป๊อปอัปกลางจอแบบไม่บังคับ มีปุ่ม [พักก่อน] และ [เรียนต่อ]
  ถ้าแจ้งเตือนตอนกำลังทำข้อใดอยู่ (รวมถึงตอนไมค์กำลังฟัง) ให้รอจนจบข้อนั้นก่อนค่อยแสดง
  แต่ละข้อความมีไอคอนประจำแสดงในป๊อปอัป (ไอคอนไม่อยู่ในข้อความ i18n)
  - ถึงเป้าที่ตั้งไว้ (ไอคอนฉลอง/พลุ):
    TH: "ครบ {n} นาทีตามเป้าแล้ว! พักสายตาสักหน่อย แล้วค่อยกลับมาต่อก็ได้นะ"
    EN: "You hit your {n}-minute goal! Take a short break, then come back anytime."
  - ครบ 20 นาที (แสดงเฉพาะเมื่อเป้าน้อยกว่า 20) (ไอคอนเปลวไฟ):
    TH: "วันนี้เรียนไป 20 นาทีแล้ว เกินเป้าด้วย! ลุกยืดเส้นสักนิดก่อนไปต่อ"
    EN: "20 minutes today — beyond your goal! Stretch a bit before you continue."
  - ครบ 30 นาที (ไอคอนดัมเบล/ความแข็งแรง):
    TH: "30 นาทีแล้ว สมองเริ่มล้า ลองเปลี่ยนไปทบทวนคำที่ผิดบ่อยแทนบทใหม่ดีไหม"
    EN: "30 minutes in. Your brain is getting tired — how about reviewing tricky words instead of a new lesson?"
    ปุ่ม: [ไปทบทวน] [เรียนต่อ]
  - ครบ 40 นาที (ไอคอนพระจันทร์):
    TH: "วันนี้เรียนครบ 40 นาทีแล้ว สมองต้องใช้เวลาจำสิ่งที่เรียน พักแล้วไว้ต่อพรุ่งนี้นะ"
    EN: "40 minutes today! Your brain needs time to lock in what you learned. Rest now and continue tomorrow."
    ปุ่ม: [จบวันนี้] [ขอเรียนอีกนิด] (ยังเรียนต่อได้ แต่ไม่แจ้งเตือนซ้ำอีกในวันนั้น)
- แต่ละข้อความแจ้งเตือนแสดงได้ครั้งเดียวต่อวัน
- ข้อความทั้งหมดเก็บไว้ในไฟล์ i18n ไม่ hardcode
- ถ้าถึงเป้าวันนี้ ให้นับเป็น streak

## ไฟล์สื่อและโฮสติ้ง (ภาพ/เสียงรวม ~0.9 GB)
- Vercel โฮสต์เฉพาะโค้ด ภาพและเสียงเนื้อหาทั้งหมดเก็บที่ Cloudflare R2 และเรียกผ่าน custom domain
  (เช่น media.<โดเมน>) ตั้งค่า base URL ผ่าน NEXT_PUBLIC_MEDIA_BASE_URL
- ในเครื่อง dev เก็บไฟล์ต้นฉบับไว้ในโฟลเดอร์ media/ (อยู่ใน .gitignore ไม่ขึ้น Git)
  โครงสร้างใน R2 ต้องตรงกับใน media/ ทุกประการ
- public/ เก็บแค่ไฟล์เล็กที่เป็นส่วนของ UI (ไอคอน, sfx, favicon)
- มาตรฐานไฟล์:
  - ภาพ: .webp กว้าง 600px, quality 75, เป้า ≤ 60KB ต่อภาพ (ภาพปกสถานที่กว้าง 1000px ได้)
  - เสียง: .mp3 mono 48kbps, ตัดเงียบหัวท้าย, normalize ความดัง
- ไม่ใช้ Vercel Image Optimization กับภาพจาก R2 (ตั้ง unoptimized) เพราะเตรียมขนาดไว้แล้ว และกันโควตาหมด
- ตั้ง Cache-Control: public, max-age=31536000, immutable ให้ไฟล์ใน R2
  ถ้าแก้ไฟล์ ให้เปลี่ยนชื่อ (ใส่ version เช่น dog.v2.webp) แทนการเขียนทับ
- โหลดภาพแบบ lazy และ preload เฉพาะการ์ด/เทิร์นถัดไป ไม่โหลดทั้งบทล่วงหน้า
- ทำ script scripts/upload-media.ts อัปโหลดเฉพาะไฟล์ใหม่หรือไฟล์ที่เปลี่ยน (เทียบ hash) ขึ้น R2

## โครงสร้างโฟลเดอร์และการตั้งชื่อ

### หลักการตั้งชื่อ
- ชื่อโฟลเดอร์ต้องบอกได้ทันทีว่าข้างในเป็นไฟล์อะไรและใช้กับส่วนไหนของเว็บ
- ชื่อไฟล์ต้องสอดคล้องกับโฟลเดอร์ที่อยู่ และบอกหน้าที่ของไฟล์ได้จากชื่อ
- ใช้ kebab-case ทั้งโฟลเดอร์และไฟล์ (เช่น vocab-card.tsx, daily-quest-list.tsx)
  ส่วนชื่อ component ในโค้ดใช้ PascalCase (VocabCard)
- แบ่งโค้ดตามฟีเจอร์ (feature-based) ให้ทุกอย่างของฟีเจอร์เดียวกันอยู่ในโฟลเดอร์เดียวกัน
- ใช้ suffix บอกชนิดไฟล์ให้ชัด:
  *.schema.ts (zod schema), *.types.ts, *.actions.ts (server actions), *.queries.ts (ดึงข้อมูลจาก DB),
  *.server.ts (ใช้ฝั่ง server เท่านั้น), use-*.ts (React hook), *.test.ts, *.constants.ts
- ห้ามตั้งชื่อกว้างๆ ที่ไม่บอกหน้าที่ เช่น utils2, misc, stuff, temp, new, helper.ts, data.ts, test-final
- stage slug ตั้งตามชื่อใหม่: 01-baby, 02-toddler, 03-preschool, 04-kindergarten,
  05-early-grade, 06-grade-school, 07-middle-school, 08-teen-real-life
- place slug ใช้ภาษาอังกฤษสั้นๆ: home, park, store, cafe, school, restaurant, station,
  hospital, airport-hotel, bank-post, office
- ไฟล์สื่อตั้งชื่อตามคำหรือ id ที่ใช้งาน เช่น media/images/vocab/animals/dog.webp,
  media/audio/words/normal/dog.mp3, media/audio/words/slow/dog.mp3
  ให้ id ใน content, ชื่อไฟล์ภาพ และชื่อไฟล์เสียงตรงกัน จะได้หาเจอง่าย
- ทุกโฟลเดอร์หลัก (features/*, content, scripts, media/images, media/audio, docs) มี README.md สั้นๆ
  บอกว่าโฟลเดอร์นี้เก็บอะไร ใช้ทำอะไร และวิธีตั้งชื่อไฟล์ในนั้น
- ถ้าต้องสร้างโฟลเดอร์ใหม่นอกโครงสร้างนี้ ให้ถามผมก่อน

### โครงสร้างทั้งโปรเจกต์
CLAUDE.md               ← กฎการทำงานสั้นๆ + ชี้ไป docs/spec.md และ docs/progress.md
.claude/skills/graphify/  ← สกิล graphify (ติดตั้งด้วย graphify install --project)
graphify-out/           ← กราฟโค้ดจาก graphify (ไม่ขึ้น Git): GRAPH_REPORT.md, graph.json, graph.html
src/
  app/
    [locale]/
      (marketing)/            ← หน้าที่ไม่ต้อง login (หน้าแรก, credits)
      (learn)/                ← หน้าที่ต้อง login
        home/                 ← หน้าหลัก (แผนที่ stage, ภารกิจ, เวลาเรียน)
        stage/                ← รายการ Stage (เพิ่ม 2026-12-06)
        stage/[stageSlug]/    ← แผนที่เกาะของ Stage (เส้นทางบท)
        stage/[stageSlug]/lesson/[lessonSlug]/
        city/                 ← แผนที่เมือง (รวมสถานที่)
        place/[placeSlug]/    ← หน้าสถานที่ (คนประจำที่, เรื่องที่คุย, วลี, เกมเฉพาะที่)
        review/               ← ทบทวนประจำวัน
        games/                ← มินิเกม (แยกจากบท · ผู้ใช้อนุญาต 2026-12-04)
        games/play/           ← เล่นมินิเกมเต็มจอ ?game=&from= (ผู้ใช้เลือก 2026-12-08)
        settings/
      dev/image-picker/       ← dev-only
      dev/ui-preview/         ← dev-only (ลองปุ่มฟัง/การ์ดคำศัพท์/ปุ่มไมค์ก่อนมีหน้าบทเรียน — 6.1 ชื่อเดิม audio-check, ผู้ใช้อนุญาต)
    api/
      auth/[...nextauth]/
      progress/  answers/  quests/  study-time/  relationships/
      dev/pixabay/            ← dev-only
      dev/images/             ← dev-only (บันทึกภาพ/ใช้ภาพร่วม — 4.3)
      dev/media/[...path]/    ← dev-only (เสิร์ฟไฟล์จาก media/ ก่อนมี R2 — เพิ่ม 6.1 ผู้ใช้อนุญาต)
  features/                   ← โค้ดแยกตามฟีเจอร์
    auth/
    curriculum/               ← stage, lesson, ลำดับการปลดล็อก
    vocab/                    ← การ์ดคำศัพท์ (vocab-card.tsx, use-vocab-audio.ts)
    dialogue/                 ← บทสนทนาผลัดกันพูด (dialogue-bubble.tsx, dialogue-player.tsx)
    city-map/                 ← แผนที่เมืองและสถานที่
                                (place-card.tsx, place-status.ts, place-banner.tsx,
                                 resident-card.tsx, relationship-level.ts, use-place-access.ts)
    games/
      registry.ts             ← รายการเกม + skills + minStage
      listen-and-pick-picture/  sound-memory/  tap-the-picture/  say-it/  two-word-talk/
      listen-and-pick-scene/  say-the-sentence/  mini-role-play/
      phonics-sound/  word-builder/  read-and-pick-picture/  memory-cards/  type-the-word/
      fill-in-the-blank/  sentence-order/  story-quiz/
      role-play/  dictation/  answer-the-question/  read-the-situation/
      listening-comprehension/  phrasal-verb-match/  speed-tap/  opinion-speaking/  short-writing/
      speed-order/            ← เกมเฉพาะสถานที่
      shared/                 ← ส่วนที่เกมใช้ร่วมกัน (game-shell.tsx, game-result.tsx)
    speech/                   ← ปุ่มไมค์ + state machine + fuzzy match + โหมด check/repeat
                                (mic-button.tsx, use-speech-recognition.ts, mic-level-meter.tsx)
    audio/                    ← audio player (normal/slow, หยุดเสียงซ้อน)
    media/                    ← สร้าง URL ไฟล์สื่อจาก R2 (media-url.ts)
    daily-quests/
    daily-review/
    study-timer/              ← นับเวลาเรียน + แจ้งเตือนพัก
    progress/                 ← XP, streak, sync, merge localStorage
    image-picker/             ← dev-only, Pixabay
  components/
    ui/                       ← shadcn/ui
    layout/                   ← navbar, sidebar, footer, language-switcher
  lib/
    env.ts  db.server.ts  auth.server.ts  rate-limit.server.ts  r2.server.ts
    tts/                      ← tts-provider.ts, google-tts.server.ts, kokoro-tts.server.ts
  i18n/
    messages/th.json  messages/en.json
  styles/
content/
  stages.ts
  places.json           ← สถานที่ + unlockStage + speakStage + residents + topics + phrases
  voices.json           ← รายการเสียงที่ใช้ (ชาย/หญิง/เด็ก/ผู้สูงอายุ) ต่อ provider
  characters.json       ← ตัวละครและคนประจำสถานที่ + เพศ + วัย + voiceId + imageId
  lessons/<stage-slug>/<lesson-slug>.json
  vocab/<stage-slug>.json
  dialogues/<stage-slug>/<lesson-slug>.json
  place-dialogues/<place-slug>/<topic-slug>.json
  image-manifest.json   ← map คำ → imageId พร้อมข้อมูลที่มาของภาพ
  audio-manifest.json
media/                  ← ไม่ขึ้น Git, ซิงก์ขึ้น R2
  images/
    vocab/<category>/<image-id>.webp   ← ภาพคำศัพท์ แบ่งหมวด (animals, food, body, family, actions...)
    scenes/<stage-slug>/<lesson-slug>/ ← ภาพประกอบประโยค/สถานการณ์
    places/<place-slug>/               ← ภาพปกสถานที่ + ภาพเรื่องที่คุยในสถานที่
    characters/                        ← ตัวละครและคนประจำสถานที่
  audio/
    words/normal/<word-id>.mp3
    words/slow/<word-id>.mp3
    sentences/normal/<sentence-id>.mp3
    sentences/slow/<sentence-id>.mp3
    dialogues/<stage-slug>/<lesson-slug>/<turn-id>.mp3
    places/<place-slug>/<topic-slug>/<turn-id>.mp3
public/
  ui/                   ← ไอคอน พื้นหลัง badge
  sfx/                  ← เสียงถูก/ผิด/ปลดล็อก/ไมค์พร้อม
docs/
  spec.md               ← spec หลัก (พรอมต์นี้ทั้งชุด)
  progress.md           ← สมุดบันทึกงาน (เฟส, checklist ขั้นย่อย, ค้าง, ขั้นต่อไป, ปัญหา)
  api-keys.md           ← วิธีสมัครและเอา API key แต่ละตัว + วิธีตั้ง Vercel
prisma/
  schema.prisma  migrations/  seed.ts
scripts/
  generate-audio.ts   upload-media.ts   check-assets.ts   predeploy-check.ts   migrate-stages.ts

- script generate-audio.ts สร้างไฟล์เสียงลง media/audio/ ตาม manifest
  - สร้างทั้ง normal และ slow (speakingRate 0.8) สำหรับคำและประโยคตัวอย่าง
  - สร้างเสียงบทสนทนาในบทเรียนและในสถานที่ (place-dialogues)
  - เลือกเสียงตาม field voice ของคำ และ voiceId ของตัวละคร/คนประจำที่
  - ข้ามไฟล์ที่มีอยู่แล้ว, หน่วงระหว่าง request, retry เมื่อ error
  - แสดงจำนวนตัวอักษรที่จะใช้ก่อนเริ่ม และหยุดถ้าจะเกินโควตาฟรีที่ตั้งไว้ (TTS_MONTHLY_CHAR_LIMIT)
  - เลือก provider ด้วย TTS_PROVIDER=google | kokoro
- script check-assets.ts แสดงรายการภาพ/เสียงที่ยังขาด (รวมไฟล์ slow และไฟล์ของสถานที่),
  ไฟล์ที่ตั้งชื่อไม่ตรงกับ id ใน content, ไฟล์ที่ขนาดเกินมาตรฐาน และไฟล์ที่ยังไม่ได้อัปโหลดขึ้น R2
- script migrate-stages.ts ย้ายเนื้อหา ความคืบหน้าผู้ใช้ และค่า stage ของสถานที่
  จากโครงสร้าง stage เดิมไปโครงสร้างใหม่ (มีโหมด --dry-run แสดงผลก่อนย้ายจริง)
- ระหว่างที่ยังไม่มีภาพจริง ให้แสดง placeholder (ไอคอนรูปภาพ + ชื่อคำ) แทน

## ไฟล์สำหรับใส่ API key
- สร้าง .env.example (ขึ้น Git) และ .env.local (ไม่ขึ้น Git) ที่มีชื่อตัวแปรครบทุกตัว
  ใน .env.local ให้ค่าว่างไว้ พร้อม comment บอกว่าแต่ละตัวใช้ทำอะไร และไปเอาที่ไหน:
  # Database
  DATABASE_URL=
  # Auth (Google login)
  AUTH_SECRET=
  AUTH_GOOGLE_ID=
  AUTH_GOOGLE_SECRET=
  # Pixabay (หาภาพ)
  PIXABAY_API_KEY=
  # TTS
  TTS_PROVIDER=google
  GOOGLE_TTS_API_KEY=
  KOKORO_URL=http://localhost:8880
  TTS_MONTHLY_CHAR_LIMIT=900000
  # Cloudflare R2
  R2_ACCOUNT_ID=
  R2_ACCESS_KEY_ID=
  R2_SECRET_ACCESS_KEY=
  R2_BUCKET=
  NEXT_PUBLIC_MEDIA_BASE_URL=
- docs/api-keys.md อธิบายทีละขั้นเป็นภาษาไทยว่าจะเอาแต่ละ key จากไหน
  (Google Cloud Console, Pixabay, Cloudflare, Supabase/Neon) และวิธีสุ่ม AUTH_SECRET
  รวมถึงวิธีตั้ง budget alert ใน Google Cloud กันโดนเก็บเงินเกินโควตาฟรี
  และวิธีตั้ง Ignored Build Step ใน Vercel (ข้ามการ build เมื่อ commit ล่าสุดขึ้นต้นด้วย wip:)
- lib/env.ts ต้องแจ้ง error ที่อ่านง่ายว่าขาด key ตัวไหน เมื่อฟีเจอร์ที่ต้องใช้ key นั้นถูกเรียก

## ระบบหาภาพจาก Pixabay API
- อ่าน key จาก .env (PIXABAY_API_KEY) และเรียก API จากฝั่ง server เท่านั้น ห้ามส่ง key ไปที่ client
- ทำหน้า dev-only /dev/image-picker (เปิดได้เฉพาะตอน NODE_ENV=development)
  - เลือก stage และบท (หรือสถานที่) ได้ แล้วแสดงรายการคำ/เรื่องที่ยังไม่มีภาพ
  - ใช้คำศัพท์ภาษาอังกฤษ (หรือคำค้นใน field searchQuery) ค้น Pixabay
    แบบ image_type=photo|illustration, safesearch=true แล้วแสดง 6–9 ภาพให้ผมกดเลือก
  - มีช่องแก้คำค้นใหม่ได้ ถ้าภาพแรกไม่ตรง
  - เมื่อกดเลือก ให้ดาวน์โหลด largeImageURL มาแปลงตามมาตรฐานไฟล์ภาพ (sharp)
    แล้วบันทึกลงโฟลเดอร์ที่ตรงกับชนิดภาพ (vocab/scenes/places/characters)
  - บันทึกลง image-manifest.json: imageId, words[], source ("pixabay" | "ai" | "other"),
    pixabayId, author, pageURL
  - มีปุ่มกดเลือกภาพที่มีอยู่แล้วให้คำนี้ใช้ร่วมกัน (reuse) แทนการโหลดภาพใหม่
  - ถ้าหาภาพที่ตรงไม่ได้ ให้มีปุ่ม "ทำเครื่องหมายว่าต้องใช้ภาพ AI" เพื่อทำรายการไว้สร้างภาพภายหลัง
  - ถ้าภาพเป็นคน ให้มีตัวเลือกเพศของคนในภาพ เพื่ออัปเดต field voice ของคำให้ตรงกับภาพ
- ปฏิบัติตามเงื่อนไขของ Pixabay:
  - cache ผลการค้นหาไว้ 24 ชั่วโมง (เก็บเป็นไฟล์ใน .cache/pixabay/ และใส่ใน .gitignore)
  - จำกัดไม่เกิน 100 request ต่อนาที และจัดการ HTTP 429
  - ห้ามทำ bulk download อัตโนมัติแบบกวาด (systematic mass download) — เลือกทีละภาพเฉพาะที่ใช้จริง
    · ผู้ใช้อนุญาต 2026-12-04: Claude เลือกภาพแทนได้ โดยดูภาพตัวอย่างจริงทีละคำแล้วเลือกตาม "หลักการภาพ" (ไม่หยิบภาพแรกอัตโนมัติ)
      ทำช้าๆ ทีละบท ไม่เกิน rate limit · ผู้ใช้ตรวจภาพที่เลือกแล้วและเปลี่ยนเองได้ในหน้า /dev/image-picker
  - ห้าม hotlink URL ของ Pixabay ในเว็บจริง ใช้เฉพาะไฟล์ที่ดาวน์โหลดมาแล้ว
- ทำหน้า /credits แสดงเครดิตภาพทั้งหมดจาก manifest (ชื่อเจ้าของภาพ + ลิงก์ Pixabay)
  และเครดิตเสียง TTS ที่ใช้

## ความปลอดภัย (ใช้เป็นกฎตั้งแต่เฟส 1 ไม่ใช่ทำตอนท้าย)

### ไฟล์ที่ห้ามขึ้น Git
- สร้าง .gitignore ตั้งแต่เริ่มโปรเจกต์ (ก่อน commit แรก) ให้ครอบคลุม:
  .env, .env.local, .env.*.local, .env.production (ทุกไฟล์ .env ยกเว้น .env.example)
  node_modules/, .next/, out/, build/, coverage/
  media/ (ไฟล์สื่อต้นฉบับ), .cache/ (รวม cache Pixabay), graphify-out/, *.log, npm-debug.log*
  .vercel/, .DS_Store, Thumbs.db, .vscode/ (ยกเว้น settings ที่ตั้งใจแชร์)
  *.pem, *.key, ไฟล์ service account (*.json ของ Google Cloud credentials)
  prisma/*.db, ไฟล์ dump/backup ฐานข้อมูล (*.sql, *.dump)
- ติดตั้ง secret scanner (gitleaks) ร่วมกับ husky pre-commit hook
  ถ้าเจอ key หรือ secret ตอนผม commit ให้ block ทันที
- ถ้าตรวจพบว่าเคยเผลอ commit key ไปแล้ว ต้องแจ้งผมทันที และบอกให้เปลี่ยน (rotate) key นั้นใหม่
  (การลบออกจาก commit อย่างเดียวไม่พอ)
- ห้ามเขียนค่า API key, secret หรืออีเมลของผู้ใช้ ลงใน docs/progress.md, docs/spec.md, CLAUDE.md
  หรือข้อความ commit ที่เสนอ

### ห้ามรั่วไปฝั่ง Browser (สิ่งที่เห็นได้จาก F12)
- secret ทั้งหมดต้องอยู่ฝั่ง server เท่านั้น ห้ามใส่ prefix NEXT_PUBLIC_ ให้ตัวแปรที่เป็นความลับ
  (NEXT_PUBLIC_MEDIA_BASE_URL เป็นแค่ URL สาธารณะ ใส่ได้)
- lib/env.ts validate env ด้วย zod แยกเป็น serverEnv / clientEnv
  และใช้ import "server-only" ในไฟล์ที่แตะ secret, DB, Prisma, R2, TTS หรือ API ภายนอก (ไฟล์ *.server.ts)
- เรียก API ภายนอก (Pixabay, TTS) ผ่าน Route Handler, Server Action หรือ script เท่านั้น
  เว็บจริงเล่นแค่ไฟล์เสียงที่สร้างไว้แล้ว ไม่เรียก TTS ตอนผู้ใช้กดฟัง
- R2 bucket เปิดให้อ่านสาธารณะได้อย่างเดียว ห้ามเขียนจากฝั่ง client
  key สำหรับอัปโหลดใช้เฉพาะใน scripts/upload-media.ts
- ปิด source map ใน production (productionBrowserSourceMaps: false)
- ลบ console.log / console.debug ออกตอน build production (ใช้ compiler.removeConsole)
  ยกเว้น console.error
- ห้าม log ข้อมูลส่วนตัว token session หรือ env ทั้งฝั่ง client และ server
- ไม่บันทึกหรืออัปโหลดเสียงพูดของผู้ใช้ เก็บแค่ผลถูก/ผิดใน AnswerLog
- response ของ API ต้องส่งเฉพาะ field ที่หน้าเว็บใช้จริง (ใช้ Prisma select)
  ห้ามส่ง email ของคนอื่น, id ภายใน, token หรือ field ที่ไม่จำเป็น
- error ที่ส่งกลับ client ต้องเป็นข้อความทั่วไป ห้ามส่ง stack trace, SQL error หรือ path ของไฟล์
- localStorage เก็บได้แค่ข้อมูลความคืบหน้าระหว่างที่ยังไม่ login และค่าตั้งค่า UI
  ห้ามเก็บ token หรือข้อมูลส่วนตัว
- หน้า /dev/* และ /api/dev/* ต้อง return 404 ใน production
  (เช็กทั้งใน middleware และใน route เอง) และไม่ถูก bundle ไปฝั่ง client ของ production

### ฝั่ง Server / API
- ทุก API ที่แก้ไขข้อมูลต้องเช็ก session ก่อนทำงาน และใช้ userId จาก session เท่านั้น
  ห้ามรับ userId จาก request body หรือ query (กันการแก้ข้อมูลของคนอื่น)
- ผู้ใช้แต่ละคนเห็นและแก้ได้เฉพาะข้อมูลของตัวเองเท่านั้น
- validate input ทุก request ด้วย zod (ชนิด ความยาว ช่วงค่า)
- ตรวจความสมเหตุสมผลฝั่ง server: XP, คะแนนเกม, เวลาเรียน, ค่าความสนิท ห้ามเชื่อค่าจาก client ตรงๆ
  (เช่น activeSeconds ต่อการ sync ห้ามเกินเวลาที่ผ่านไปจริง)
- ตรวจสิทธิ์เข้าสถานที่และบทสนทนาฝั่ง server ด้วย (stage + ระดับความสนิท)
  ไม่ใช่แค่ซ่อนปุ่มฝั่ง client
- ทำ rate limit ที่ API สำคัญ (sync progress, answer log, relationships, เรียก Pixabay)
- ตั้ง security headers ใน next.config: Content-Security-Policy (อนุญาตโดเมน media ของ R2),
  X-Content-Type-Options, Referrer-Policy, Permissions-Policy (อนุญาต microphone เฉพาะ self),
  X-Frame-Options/frame-ancestors
- cookie ของ session ต้องเป็น httpOnly, secure, sameSite=lax (Auth.js ตั้งไว้ให้ ห้ามปิด)
- AUTH_SECRET ต้องสุ่มใหม่ ยาวพอ และใช้ค่าต่างกันระหว่าง dev กับ production
- ใน Google OAuth ให้ตั้ง Authorized redirect URI เฉพาะโดเมนจริงกับ localhost เท่านั้น
- GOOGLE_TTS_API_KEY ให้จำกัดสิทธิ์ใน Google Cloud ให้ใช้ได้เฉพาะ Text-to-Speech API

### เช็กลิสต์ก่อน push (scripts/predeploy-check.ts รันด้วย npm run predeploy)
1. รัน gitleaks สแกนทั้ง repo และประวัติ commit
2. เช็กว่าไม่มีไฟล์ .env* (ยกเว้น .env.example) ถูก track ใน git (git ls-files)
3. build production แล้ว grep ไฟล์ใน .next/static หาค่า secret, ชื่อตัวแปร secret
   และคำว่า PIXABAY_API_KEY, DATABASE_URL, AUTH_SECRET, R2_SECRET_ACCESS_KEY, GOOGLE_TTS_API_KEY ต้องไม่เจอ
4. เช็กว่าไม่มีไฟล์ .map ใน .next/static
5. เช็กว่า /dev/image-picker และ /api/dev/* ตอบ 404 ใน production build
6. รัน npm audit และแจ้งช่องโหว่ระดับ high/critical
7. รัน lint + typecheck + test ให้ผ่านทั้งหมด
8. เช็กว่าไม่มีไฟล์ภาพ/เสียงเนื้อหาอยู่ใน public/ หรือ build output (ขนาด public/ ต้องไม่เกิน 10 MB)
9. รัน check-assets ว่าไฟล์สื่อที่ content อ้างถึงมีอยู่บน R2 ครบ (รวมไฟล์เสียง slow และไฟล์ของสถานที่)
10. เตือนถ้า commit ล่าสุดยังเป็น wip: (จะไม่ถูก deploy)
11. สรุปผลเป็นรายการ ✅/❌ ถ้ามี ❌ ให้บอกผมว่ายังไม่ควร push
- ทดสอบด้วย npm run build && npm start ในเครื่องให้ผ่านก่อนผม push ทุกครั้ง
- ตั้งค่า env จริงใน Vercel dashboard เท่านั้น ไม่อัปโหลดไฟล์ .env

## UI/UX
- เรียบ อ่านง่าย ทันสมัย mobile-first รองรับ dark mode
- แนวหน้าตา (ผู้ใช้เลือก 2026-12-06 — ภาพตัวอย่างที่ผู้ใช้ OK: claude.ai artifact "หน้าตาใหม่ เว็บเรียนอังกฤษ — แนวสนุก สดใส"):
  สนุก สดใส แบบแอปเกม แต่ทันสมัยและไม่ใหญ่เกิน · ออกแบบเอง ห้ามเลียนหน้าตาแอปหรือเกมใด
  - พื้นเทาอมฟ้าอ่อน · การ์ดขาวขอบบาง 1px มุมโค้ง 20–28px เงานุ่ม · ปุ่มหลักสูง 48px มุมโค้ง 14–16px มีขอบล่างเข้มบางๆ แบบกดยุบ
  - สีตามหน้าที่: ฟ้า = ปุ่มหลัก/ฟัง · ส้มปะการัง = พูด · เหลือง = XP/ดาว · เขียว = ถูก/จบแล้ว · แดง = ผิด · ม่วง = บททบทวน/ทบทวน ·
    การ์ดเด่น (บทถัดไป, หัวหน้าจบบท) ใช้พื้นฟ้าไล่เฉดอ่อนได้
  - หัวข้อ 20–28px · เนื้อหา 16px · ข้อความรอง 14px (ไม่ต่ำกว่าเกณฑ์ "หลักการใช้งาน")
- เมนู (ผู้ใช้กำหนด 2026-12-06): คอม = sidebar ซ้าย (หน้าหลัก, Stage, แผนที่เมือง, มินิเกม, ทบทวนประจำวัน, ฉัน/ตั้งค่า +
  กล่องเล็กล่างสุด: เรียนต่อเนื่อง, XP, เวลาวันนี้) · มือถือ = แถบเมนูลอยด้านล่าง 5 ปุ่ม (หน้าหลัก, Stage, เมือง, มินิเกม, ฉัน) ·
  หน้าบทเรียน/เกม/จบบท = โหมดเต็มจอ (ไม่มีเมนู) มีปุ่มออก (กากบาท) มุมซ้ายบน
- เมนู Stage 2 ชั้น (ผู้ใช้กำหนด 2026-12-06): (1) รายการ Stage ทั้ง 8 — แต่ละ Stage มีภาพถ่ายตามช่วงวัย (Pixabay: ทารก /
  เด็กหัดเดิน / ตัวต่อ / อ่านหนังสือ / เขียนดินสอ / นักเรียน / คุยกันในห้องเรียน / เดินทางที่สนามบิน) + ชื่อ, ทักษะ, ช่วงอายุ, จำนวนบท,
  ความคืบหน้า, กุญแจถ้ายังล็อก · Stage ที่กำลังเรียนเป็นการ์ดเด่นพร้อมปุ่ม "ดูเส้นทางบท" (คอม: แถบเด่นเต็มกว้าง + การ์ด Stage อื่น 4 คอลัมน์)
  (2) กด Stage → แผนที่เกาะของ Stage นั้น: ทะเล + บทละเกาะ เส้นทางคดซ้ายขวา (จบแล้ว = เส้นเขียว, ยังไม่ถึง = จุดขาว) ·
  บทจบแล้ว = วงเขียวเครื่องหมายถูก · บทถัดไป = วงฟ้าใหญ่ลอยขึ้นลงเบาๆ + กล่อง "บทถัดไป" ปุ่ม "เริ่มเรียน" · ล็อก = วงเทากุญแจ ·
  บททบทวน = เพชรม่วง · ชื่อบทบนป้ายขาว · คลื่น/เมฆ/เรือขยับช้าๆ (ปิดเมื่อ prefers-reduced-motion) · ปุ่ม "ทุก Stage" ย้อนกลับ
- ใช้ไอคอน (lucide-react) เท่านั้น ห้ามใช้อิโมจิใน UI ทั้งหมด รวมถึงข้อความในไฟล์ i18n
  ไอคอนที่ใช้ประกอบข้อความต้องมี aria-hidden และปุ่มที่มีแต่ไอคอนต้องมี aria-label
- ฟอนต์: Noto Sans Thai + Inter มุมโค้ง สีสดใสแต่ไม่ฉูดฉาด
- หน้าหลัก: (2026-12-06 ย้ายแผนที่ stage ไปหน้า Stage แล้ว) แสดง streak/XP ด้านบน
  และปุ่มเด่นปุ่มเดียว "เรียนบทถัดไป" (ดู "หลักการใช้งาน" ข้อ 3)
  การ์ดบทถัดไป (ผู้ใช้เพิ่ม 2026-12-04): ชื่อบท + Stage/บทที่ + ปุ่ม (ยังไม่เคยเรียน = "เริ่มบทแรก" · จบบทแล้ว = "เรียนบทถัดไป"
  พาไปบทถัดไปที่ยังไม่จบ) + รูปบทอยู่ฝั่งขวา — รูปบท = ภาพของคำแรกในบทที่มีภาพ (ไม่มีเลย = ไอคอน) ไม่เพิ่มช่องรูปใน content
  การ์ด stage แสดง: ภาพ, "Stage n · ช่วงอายุ – ทักษะ", คำอธิบายสั้น, ป้ายทักษะ, progress x/y บท
  (แสดงจำนวนบททั้งหมดแม้ยังล็อก)
  และการ์ดภารกิจประจำวัน 3 อัน + ปุ่มทบทวนประจำวัน + ความคืบหน้าเวลาเรียนเทียบกับเป้า
- แผนที่เมือง: grid การ์ดสถานที่ (ภาพ, ชื่อ, ป้ายสถานะเป็นไอคอน กุญแจ/หู/พูด, "[ไอคอนหู] Stage x · [ไอคอนพูด] Stage y")
  สถานที่ที่ล็อกเป็นสีจาง + ไอคอนกุญแจ
- หน้าสถานที่: ภาพปก, แบนเนอร์สถานะ, การ์ดคนประจำที่ (รูป, ชื่อ, บทบาท, ระดับความสนิท + progress),
  รายการเรื่องที่คุยได้ (ล็อกบอกเหตุผล), วลีที่ใช้ที่นี่, เกมเฉพาะสถานที่
- หน้าบทเรียน: progress bar, ตัวจับเวลา, การ์ดคำศัพท์
  (ภาพใหญ่เป็นจุดเด่น, คำ, ปุ่มไอคอนลำโพง (ปกติ), ปุ่มไอคอนเต่า (ช้า), ปุ่มไมค์พูดตาม)
- ปุ่มไมค์เปลี่ยนสี/ไอคอนตามสถานะ (รอ → พร้อม → กำลังฟัง → ตรวจ) ชัดเจน มีเสียง sfx สั้นๆ ตอนพร้อมพูด
  และแยกสีให้เห็นชัดระหว่างโหมด check กับโหมด repeat ("พูดตาม")
- มี animation ตอบถูก/ผิด และ confetti เมื่อจบบท
- ปุ่มสลับภาษา TH/EN ใน navbar

### หลักการใช้งาน (ทุกหน้าต้องผ่าน — แชททดสอบตรวจตามข้อนี้ตั้งแต่เฟส 6 · หน้า /dev/* ไม่อยู่ในเกณฑ์นี้)
ช่วงตรวจ: component/หน้าใหม่ตั้งแต่ 6.1 ต้องผ่านตั้งแต่แรก (ปุ่ม ≥ 44px, ตัวอักษรปุ่ม ≥ 16px) ·
ของเดิมทั้งเว็บ (navbar, เมนู, footer, ปุ่มภาษา/ธีม/ออกจากระบบ, หน้าแรก, credits) แก้และตรวจใน 6.6
ใครใช้: คนทุกวัย (เด็ก วัยทำงาน ผู้สูงอายุ) ที่พอรู้ภาษาอังกฤษแต่ใช้จริงไม่ได้ และอยากเริ่มใหม่แบบเด็กเจ้าของภาษา
เป้าหมาย: เรียนจบแล้วเอาไปสื่อสารได้จริง ไม่ใช่แค่จำคำ · คนที่ไม่ถนัดเทคโนโลยีเปิดมาต้องรู้ทันทีว่าทำอะไร
1. เข้าใจง่าย
   - ภาษาไทยสั้น ง่าย ไม่มีศัพท์เทคนิค
   - เปิดครั้งแรก: ตั้งเป้าเวลาต่อวัน (ดู "เวลาเรียน") → แนะนำปุ่มลำโพง (ฟัง) / เต่า (ฟังช้า) / ไมค์ (พูด) สั้นๆ → เข้าบทแรก
     กดข้ามได้ และเปิดดูซ้ำได้จากหน้าตั้งค่า
2. เห็นภาพชัด
   - ภาพใหญ่เป็นตัวหลัก (ดู "หลักการภาพ") · คำสั่งในเกมมีภาพหรือไอคอนประกอบข้อความ (เด็กที่ยังอ่านไม่คล่อง)
   - เกม Stage 1 (ห้ามมีตัวหนังสือในเกม — ดู "เกม"): ห้ามตัวหนังสือภาษาอังกฤษ · คำสั่งเป็นเสียง + ไอคอน ·
     คำที่ผิดแสดงเป็นรูป + ปุ่มฟัง · ข้อความไทยของ UI (ปุ่ม, ผลเกม, ถูก/ผิด) แสดงได้
   - ปุ่มสำคัญมีทั้งไอคอนและข้อความ — ไอคอนอย่างเดียวใช้ได้เฉพาะปุ่มที่เข้าใจทั่วไป
     (ลำโพง, เต่า, ไมค์, ปิด, เมนู, สลับโหมดสว่าง/มืด) และต้องมี aria-label + tooltip
     · เพิ่ม (ผู้ใช้เลือก 2026-12-04): ปุ่มย้อนกลับ (ลูกศร) ในแถบล่างของหน้าบทเรียน — ไอคอนอย่างเดียว + กรอบสีหลักให้เห็นชัดว่าเป็นปุ่ม
   - ถูก/ผิดและสถานะต่างๆ บอกด้วยสี + ไอคอน + ข้อความพร้อมกัน ไม่พึ่งสีอย่างเดียว
3. ใช้ง่าย ตอบโจทย์
   - 1 หน้าจอ = 1 งานหลัก มีปุ่มเด่นปุ่มเดียว (หน้าหลัก = "เรียนบทถัดไป" พาไปบทถัดไปทันที —
     ไม่ใช้คำว่า "เรียนต่อ" เพราะซ้ำกับปุ่มในป๊อปอัปพัก)
   - จากหน้าหลักถึงเริ่มเรียนไม่เกิน 2 คลิก
   - บอกตลอดว่าอยู่ตรงไหน เหลืออีกเท่าไร (progress)
   - ไม่ข้ามไปข้อถัดไปเองจนกว่าผู้ใช้กด "ต่อไป" — ใช้กับข้อในบทเรียน · ยกเว้นเกม (ผู้ใช้กำหนด 2026-12-06): ตอบถูกแล้ว
     แสดง "ถูกต้อง" + เส้นนับถอยหลังสั้นๆ (~1.5 วิ) แล้วไปข้อถัดไปเอง (ตอบผิดยังเลือกใหม่ได้) ·
     เกมจับเวลาไปข้อถัดไปเองระหว่างรอบได้ แต่ต้องหยุดรอที่หน้าผลเกม
4. เหมาะกับทุกวัย
   - ตัวอักษรเนื้อหาและปุ่ม ≥ 16px · ข้อความรอง (ป้าย/คำอธิบายสั้น) ≥ 14px · คำศัพท์บนการ์ดตัวใหญ่
   - ตั้งขนาดตัวอักษรได้ (เล็ก/กลาง/ใหญ่) ในหน้าตั้งค่า — เก็บใน localStorage ต่ออุปกรณ์ · ขนาดใหญ่สุดต้องไม่ล้นจอ ไม่ต้องเลื่อนแนวนอน
   - ปุ่ม/พื้นที่กดอย่างน้อย 44×44px มีระยะห่างกันกดผิด · ปุ่มในเกม Stage 1–2 ≥ 48px
     · ยกเว้นลิงก์ที่อยู่ในประโยค (inline) ตาม WCAG 2.5.8 — ลิงก์ที่อยู่บรรทัดของตัวเองต้อง ≥ 44px (6.6.1)
   - สีตัดกันตาม WCAG AA (ตัวอักษรปกติรวมข้อความสีเทา ≥ 4.5:1, ตัวใหญ่/ไอคอน ≥ 3:1)
   - มีปุ่มฟังช้าเสมอ
   - เกมที่มีเวลา (Tap the Picture, Speed Tap, Speed Order) จับเวลาตามปกติ ไม่มีโหมดปิดเวลา (ผู้ใช้เลือก 2026-12-03)
     · Stage 1–2 ให้เวลาเผื่อมาก และหมดเวลาไม่หักคะแนนแรง (ตรงกับ "ทันเวลาแบบไม่กดดัน" ในส่วน "เกม")
     · ตัวนับเวลาเรียน (study-timer) นับขึ้น · ไมค์หมดเวลา 8 วินาทีไม่นับเป็นผิด แสดง "ไม่ได้ยินเสียง" + ลองใหม่
   - ข้อพูด (โหมด check) — ผู้ใช้กำหนด 2026-12-03:
     · ต้องพูดอย่างน้อย 1 ครั้งก่อน ปุ่ม "ข้าม" จึงจะแสดง
     · พูดแล้วคะแนน fuzzy match ถึงเกณฑ์ = ผ่าน (พูดใหม่ได้หลายครั้ง · เกณฑ์เป็นเปอร์เซ็นต์ กำหนดใน 6.4)
     · ข้อที่ไม่ผ่าน → เข้าทบทวนประจำวันของวันพรุ่งนี้ (ฝึกแบบพูด) เฉพาะข้อที่ไม่ผ่าน · ไม่ได้ XP/ค่าความสนิทของข้อนั้น
       ข้อจะ "ไม่ผ่าน" เมื่อ (ก) พูดแล้วไม่ถึงเกณฑ์แล้วกดข้าม หรือ (ข) พูดครบ 3 ครั้งแล้วยังไม่ถึงเกณฑ์ —
       ครบ 3 ครั้งแล้วแสดงคำที่ถูก + ปุ่มฟัง + ปุ่ม "ไปต่อ" (ยังพูดซ้ำเพื่อฝึกได้ แต่ข้อนั้นนับเป็นไม่ผ่านแล้ว)
     · ยกเว้น: เบราว์เซอร์ไม่รองรับ / ไม่อนุญาตไมค์ / ไม่มีไมค์ → ข้ามได้ทันที (ไปโหมดกดเลือกคำตอบ ตามส่วน "การพูด") ไม่ให้ค้าง
5. ผิดพลาดแล้วไม่ตกใจ
   - ข้อความไทยบอกสาเหตุ + วิธีแก้ + ปุ่ม "ลองใหม่" และย้อนกลับได้เสมอ
   - การกระทำที่ย้อนไม่ได้ (รีเซ็ตความคืบหน้า, ออกจากระบบ) ต้องยืนยันก่อน
6. กันเบื่อด้วยเกมหลังจบบท
   - เกมเป็นส่วนหนึ่งของบท (ผู้ใช้กำหนด 2026-12-04 — แทน "ปุ่มเด่น เล่นเกม ที่หน้าจบบท"): เรียนส่วนฟัง/พูดครบ → ไปเกมต่อในหน้าบทเดิม
     (progress bar เดียวกัน) · บทนับว่า "เรียนจบ" และปลดล็อกบทถัดไปเมื่อเล่นเกมครบแล้วเท่านั้น
   - เกมต้องครบตามที่เรียน: เรียนกี่รายการ เกมก็เล่นกี่ตา (เช่น ฟังดูภาพ 10 คำ → เกม 10 ตา ครบทุกคำ)
   - แบบเกมฟัง (Stage 1 ตัวอย่างจากผู้ใช้): ฟังเสียง → เลือกรูปที่ถูกจาก 4 รูป · เลือกผิด → ขึ้น "เลือกใหม่" ให้เลือกจนถูก ·
     มีนับถอยหลัง หมดเวลา = ไปข้อถัดไปเอง · ข้อที่ตอบผิด (แม้เลือกใหม่จนถูก) หรือหมดเวลา → เข้าทบทวนพรุ่งนี้
   - จำนวนเกมต่อบท (ผู้ใช้เลือก 2026-12-08 — แทน "3 เกมต่อบท" ของ 2026-12-04): บทปกติเล่น 1 เกม · บททบทวน 2 เกม ·
     เลือกจากรายการเกมของบท (lesson.games) แบบสลับตามเลขบท (บท 1 เกมแรก · บท 2 เกมที่สอง · … วนกลับ — ไม่เบื่อเกมเดิมทุกบท) ·
     ทุกคำถูกทดสอบ 1 ครั้งพอดี (บทปกติ 10 คำ = 10 ข้อในเกมเดียว · บททบทวน 40 คำ = 20/20) · อยากเล่นเกมอื่นของบท → หน้ามินิเกม
   - เกมรูปต้องมีภาพครบทุกคำในบท — เตรียมภาพ Stage 1 ให้ครบก่อนขั้น 7.2 (ผู้ใช้เลือกผ่าน /dev/image-picker)
   - (เดิม) เรียนจบบท → พาเข้าเกมของบทนั้นทันที — ปุ่ม "เล่นเกม" ที่หน้าจบบทใน 6.5 เปลี่ยนเป็นเข้าเกมต่อในบทใน 7.1
   - รายการเกมของบท (lesson.games) มีอย่างน้อย 3 เกม ไม่ซ้ำแบบกัน ตรงกับทักษะของ stage (ใช้สลับเกมตามบท) · เล่นจริงบทละ 1 เกม (บททบทวน 2) รอบละประมาณ 1–3 นาที
   - จบเกมเห็นผลทันที (ดาว, XP, คำที่ผิด) + ปุ่ม "เล่นอีกครั้ง" / "บทถัดไป" — วิธีคิดดาวกำหนดใน 7.1 (game_scores ยังไม่มีดาว) · ผิด/หมดเวลาทุกข้อ = 0 ดาว (ผู้ใช้สั่ง 2026-12-08)
   - เกมใช้เฉพาะคำของบทนั้นและบทก่อนหน้า · กลับมาเล่นเกมของบทที่จบแล้วได้ทุกเมื่อจากหน้าบทเรียน
7. การเข้าถึง (accessibility)
   - ใช้คีย์บอร์ดได้ทุกอย่าง เห็น focus ชัด · screen reader อ่านได้ (label, alt, role=status/alert)
   - เกมแบบลากวาง (Word Builder, Sentence Order, Phrasal Verb Match ฯลฯ) ต้องมีทางเลือกแบบกด/คีย์บอร์ด ไม่บังคับลาก
   - prefers-reduced-motion: ปิด animation และ confetti

## ลำดับการทำ (ทำทีละเฟส แต่ละเฟสแบ่งเป็นขั้น — จบ 1 ขั้นหยุดรอผม commit, รอผมยืนยันก่อนขึ้นเฟสถัดไป)
ถ้าโปรเจกต์มีโค้ดอยู่แล้ว ให้สำรวจในเฟส 0 แล้วระบุใน progress.md ว่าแต่ละขั้นด้านล่างทำไปแล้วหรือยัง
ขั้นที่มีอยู่แล้วและตรง spec ให้ติ๊กว่าเสร็จ ขั้นที่มีแต่ไม่ตรง spec ให้แก้เป็นขั้นแยก ไม่ต้องเริ่มใหม่จากเฟส 1

### เฟส 0 — เก็บสถานะงาน
0.1 สร้างกราฟด้วย /graphify . (ตรวจไฟล์ ignore ก่อน / ถ้าผมยังไม่ได้ติดตั้ง graphify ให้บอกแล้วข้ามไปก่อน)
0.2 สำรวจโปรเจกต์ที่มีอยู่ (ใช้กราฟ) เทียบกับ spec
0.3 สร้าง docs/spec.md
0.4 สร้าง docs/progress.md (กรอกสถานะจริง + checklist ขั้นของทุกเฟส)
0.5 สร้าง CLAUDE.md

### เฟส 1 — ตั้งโปรเจกต์
1.1 .gitignore + .env.example + .env.local (ค่าว่าง) + docs/api-keys.md
1.2 gitleaks + husky pre-commit hook
1.3 lib/env.ts (zod, serverEnv/clientEnv)
1.4 โครงโฟลเดอร์ตาม spec + README ในโฟลเดอร์หลัก
1.5 design system (Tailwind theme, ฟอนต์, shadcn/ui)
1.6 layout (navbar, sidebar, footer)
1.7 i18n TH/EN + ปุ่มสลับภาษา

### เฟส 2 — Login และฐานข้อมูล
2.1 Prisma schema ทุกตาราง + migration (ขั้นเสี่ยง: เตือนผม commit + tag ก่อน)
2.2 Auth.js + Google login
2.3 API บันทึกความคืบหน้า + sync
2.4 merge localStorage เข้า DB ตอน login
2.5 security headers

### เฟส 3 — Content
3.1 zod schema ของ content ทุกชนิด
3.2 stages.ts (8 stage ใหม่)
3.3 voices.json + characters.json + places.json
3.4 script migrate-stages + รัน --dry-run แล้วสรุปผลให้ผมดู
3.5 รัน migration จริง (ขั้นเสี่ยง: เตือนผม commit + tag before-migrate-stages ก่อน)
3.6 เนื้อหา Stage 1 ให้ครบ 20 บท

### เฟส 4 — ระบบหาภาพ
4.1 Pixabay client ฝั่ง server + cache + rate limit
4.2 หน้า /dev/image-picker (UI ค้นและเลือกภาพ)
4.3 ดาวน์โหลด + แปลงด้วย sharp + บันทึก image-manifest
4.4 หน้า /credits

### เฟส 5 — เสียง
5.1 TTS provider abstraction
5.2 Google TTS provider
5.3 Kokoro provider
5.4 script generate-audio (normal/slow, เลือกเสียงตามบริบท, จำกัดโควตา)
5.5 สร้างเสียง Stage 1 และทดสอบฟัง

### เฟส 6 — หน้าบทเรียน
6.1 audio player (normal/slow, หยุดเสียงซ้อน)
6.2 การ์ดคำศัพท์
6.3 ปุ่มไมค์: state machine + แถบระดับเสียง
6.4 ปุ่มไมค์: โหมด check/repeat + fuzzy match + จัดการ error
6.5 flow หน้าบทเรียน (ลำดับส่วน ฟัง/พูด/อ่าน/เขียน, progress bar, จบบท → ปุ่ม "เล่นเกม")
6.6 flow ครั้งแรก (เป้าหมายต่อวัน → แนะนำปุ่ม) + ตั้งค่าขนาดตัวอักษร (localStorage)
    + ปรับของเดิมทั้งเว็บ (ไม่นับ /dev/*): ปุ่ม/พื้นที่กด ≥ 44px (button default/icon/sm 40px ลงไป, ปุ่มเมนู, ธีม,
      ออกจากระบบ, login, ปิด sheet) · ตัวอักษรปุ่ม ≥ 16px (ตอนนี้ text-sm) · ข้อความรอง ≥ 14px (text-xs ใน navbar,
      nav-links, footer, ปุ่มภาษา, หน้าแรก, credits) — ดู "หลักการใช้งาน" ใน UI/UX
6.7 หน้าหลักแบบแรก: การ์ดบทถัดไป (รูปบทฝั่งขวา, "เริ่มบทแรก"/"เรียนบทถัดไป") จากความคืบหน้าที่บันทึกไว้
    — เวลาเรียนเทียบเป้า ภารกิจ 3 อัน (ระบบสุ่ม) และปุ่มทบทวนประจำวัน เว้นที่ไว้ เติมในเฟส 10
6.8 ปรับหน้าตาใหม่ทั้งเว็บ (ผู้ใช้สั่ง 2026-12-06 — ทำก่อน 7.2 · ตาม "แนวหน้าตา" ใน UI/UX · ทุกขั้นมีทั้งมือถือ/คอม/dark mode)
    6.8.1 ชุดสี ตัวอักษร มุมโค้ง เงา + ปุ่ม/การ์ดพื้นฐาน
    6.8.2 เมนู: sidebar คอม + แถบลอยล่างมือถือ + โหมดเต็มจอในบท/เกม
    6.8.3 หน้าหลักแบบใหม่
    6.8.4 ภาพ Stage 8 ภาพ (Pixabay + เครดิต) + หน้ารายการ Stage
    6.8.5 หน้าแผนที่เกาะของ Stage
    6.8.6 หน้าบทเรียน: การ์ดคำ ปุ่มฟัง/ช้า/พูดตาม ปุ่มไมค์
    6.8.7 หน้าจบบท + ตั้งค่า + แนะนำครั้งแรก
    6.8.8 กรอบเกม + หน้าผลเกม (แบบใหม่) — การไปข้อถัดไปเองทำพร้อมเกมแรกใน 7.2

### เฟส 7 — เกม
7.1 game-shell + game-result + registry
7.2 เกม Stage 1–2 (ก่อนเริ่ม: ภาพ Stage 1 ครบ 160 คำ — ผู้ใช้เลือกผ่าน /dev/image-picker · คำนามธรรมทำเครื่องหมายภาพ AI)
7.3 เกม Stage 3–4
7.4 เกม Stage 5–6
7.5 เกม Stage 7–8 + speed-order
7.6 หน้ามินิเกม (เมนู sidebar): ทบทวนคำที่เรียนแล้ว + เกมฝึกใช้จริง + ท้าทายความเร็ว (ดู "มินิเกม" ในส่วนเกม)

### เฟส 8 — บทสนทนา
8.1 dialogue player (bubble, เสียง, ปุ่มฟังซ้ำ/ช้า/แปล/คำอ่าน)
8.2 ตรวจคำตอบ + feedback + คำตอบที่เป็นธรรมชาติกว่า
8.3 ใส่บทสนทนาเข้าหน้าบท (หลังเรียนคำ ก่อนเกม) + loader content/dialogues (ผู้ใช้ตกลง 2026-12-09)

### เฟส 9 — แผนที่เมือง
9.1 logic สถานะ locked/listen/speak + ตรวจสิทธิ์ฝั่ง server
9.2 หน้าแผนที่เมือง + แบนเนอร์
9.3 หน้าสถานที่
9.4 คนประจำที่ + ระดับความสนิท
9.5 toast ปลดล็อก

### เฟส 10 — ภารกิจ ทบทวน เวลาเรียน
10.1 AnswerLog + algorithm หารายการผิดบ่อย
10.2 หน้าทบทวนประจำวัน
10.3 ภารกิจประจำวัน
10.4 นับเวลาเรียน (idle, visibilitychange, sync)
10.5 แจ้งเตือนพัก + streak

### เฟส 11 — ไฟล์สื่อบน R2
11.1 R2 client
11.2 script upload-media
11.3 script check-assets
11.4 เปลี่ยนการเรียกไฟล์สื่อเป็น media-url จาก R2

### เฟส 12 — ความปลอดภัย
12.1 rate limit API สำคัญ
12.2 script predeploy-check
12.3 ตรวจความปลอดภัยทั้งระบบตามหัวข้อ "ความปลอดภัย" แล้วแก้ทีละข้อ (1 ข้อ = 1 ขั้น)

### เฟส 13 — เติมเนื้อหา Stage 2–8 (ทำทีละ stage)
ต่อ 1 stage แบ่งเป็นขั้น:
13.X.1 รายการคำศัพท์ของ stage (ตรวจไม่ซ้ำข้าม stage)
13.X.2 บทเรียน (ครั้งละ 10 บท = 1 ขั้น)
13.X.3 บทสนทนาในบท + บทสนทนาของสถานที่ที่ปลดล็อกใน stage นี้
13.X.4 ภาพ (ผ่าน /dev/image-picker)
13.X.5 เสียง + upload ขึ้น R2 + check-assets
จบแต่ละ stage รัน npm run predeploy ก่อนผม push

- จบแต่ละขั้น: ตรวจผ่าน → อัปเดต progress.md → รายงาน + เสนอข้อความ commit → หยุดรอผม
- จบแต่ละเฟส: รัน npm run build (และ npm run predeploy ตั้งแต่เฟส 12) → สรุปให้ผมดู → ผม push
