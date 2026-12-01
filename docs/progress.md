# Progress — สมุดบันทึกงาน

## อัปเดตล่าสุด
2026-12-01 (ขั้น 1.7.2 — ขั้นสุดท้ายของเฟส 1)

## เฟสปัจจุบัน
เฟส 1 — ตั้งโปรเจกต์ (ทุกขั้นเสร็จ รอ commit 1.7.2 + ผู้ใช้ push จบเฟส) → ถัดไป: เฟส 2 — Login และฐานข้อมูล

## ขั้นของเฟสนี้ (เฟส 1)
- [x] 1.0 สร้างโปรเจกต์ Next.js 16.4.6 (App Router, TS strict, ESLint, Tailwind v4 พื้นฐาน, src/) + script typecheck
- [x] 1.1 .gitignore + .env.example + .env.local (ค่าว่าง) + docs/api-keys.md (+ .graphifyignore)
- [x] 1.2 gitleaks + husky pre-commit hook
- [x] 1.3 lib/env.ts (zod, serverEnv/clientEnv)
- [x] 1.4 โครงโฟลเดอร์ตาม spec + README ในโฟลเดอร์หลัก (แตกเป็น 2 ขั้น เพราะ README 20 ไฟล์)
  - [x] 1.4.1 README: content/, scripts/, docs/, media/images/, media/audio/ (+ .gitignore ให้ README ใน media ขึ้น Git)
  - [x] 1.4.2 README: src/features/ (ภาพรวม) + 14 ฟีเจอร์
- [x] 1.5 design system (Tailwind theme, ฟอนต์, shadcn/ui)
- [x] 1.6 layout (navbar, sidebar, footer)
- [x] 1.7 i18n TH/EN + ปุ่มสลับภาษา (แตกเป็น 2 ขั้น)
  - [x] 1.7.1 next-intl + routing /[locale] + proxy + metadata/lang ตามภาษา
  - [x] 1.7.2 ย้ายข้อความ UI ทั้งหมดไป messages/{th,en}.json + ปุ่มสลับภาษาใน navbar

## เสร็จแล้ว
- เฟส 0: docs/spec.md, docs/progress.md, CLAUDE.md (commit d0523ba)
- 0.1: graphify สร้างกราฟอัตโนมัติผ่าน commit hook — ตรวจแล้ว graphify ใช้ .gitignore เป็นค่าเริ่มต้น (กราฟมีแค่ไฟล์ที่ track) + เพิ่ม .graphifyignore กันซ้ำ
- 1.0: package.json, tsconfig.json, next.config.ts, eslint.config.mjs, AGENTS.md, src/app/*, public/* (commit 7c8f065)
- 1.1: .gitignore (ครบตาม spec), .graphifyignore, .env.example, .env.local (ไม่ขึ้น Git), docs/api-keys.md (commit 7577212)
- 1.2: husky 9 (`prepare: husky`), .husky/pre-commit (gitleaks git --pre-commit --staged --redact — block ถ้าเจอ secret หรือไม่มี gitleaks),
  .husky/post-commit + post-checkout (ส่งต่อไป hook ของ graphify ใน .git/hooks เพราะ husky เปลี่ยน core.hooksPath) (commit 0dc9891 — แชททดสอบผ่าน 11/11)
- 1.3: zod 4 + server-only · src/lib/env-validation.ts (parseEnvGroup + EnvError, ไม่มี side effect) ·
  src/lib/env.ts (clientEnv) · src/lib/env.server.ts (serverEnv.database/auth/pixabay/tts/r2 — ตรวจแบบ lazy ต่อฟีเจอร์,
  error บอกชื่อ key โดยไม่แสดงค่า) · แก้ตามแชททดสอบ: KOKORO_URL ต้องเป็น http(s), ข้อความ custom ชนะ "ยังไม่ได้ใส่ค่า",
  serverEnv ไม่พังตาม clientEnv (commit a305a2b — แชททดสอบผ่าน)
- 1.4.1: content/README.md, scripts/README.md, docs/README.md, media/images/README.md, media/audio/README.md
  + .gitignore: `/media/**` แต่ยกเว้น `!/media/**/README.md` (commit ac5f6fe — แชททดสอบผ่าน)
- 1.4.2: src/features/README.md + README ของ auth, curriculum, vocab, dialogue, city-map, games, speech, audio,
  media, daily-quests, daily-review, study-timer, progress, image-picker (โฟลเดอร์ย่อยของเกมสร้างตอนเฟส 7) (commit 2f13eac)
- 1.5: shadcn/ui (preset base-nova, Base UI, components.json) + button · next-themes (dark mode ตามระบบ/เลือกเอง) ·
  src/app/globals.css (ธีมฟ้าสดใส, success/warning, radius 0.875rem, light/dark) · src/app/layout.tsx (Inter + Noto Sans Thai) ·
  src/components/layout/theme-provider.tsx, theme-toggle.tsx · src/app/page.tsx = หน้าตัวอย่าง design system ชั่วคราว
  แก้ตามแชททดสอบ: contrast ปุ่ม/สีความหมาย ≥ 4.5:1 ทั้ง light/dark (primary L 0.52, destructive 0.53, success 0.52,
  เพิ่ม destructive-foreground) · ขยายปุ่ม default 40px / lg 48px / icon 40px สำหรับมือถือ (แก้ใน components/ui/button.tsx)
  (commit 19186f9 — แชททดสอบผ่าน)
- 1.6: src/components/layout/: site-navbar (sticky, skip link, ปุ่มธีม), mobile-nav-sheet (ลิ้นชักเมนูมือถือ),
  app-sidebar (จอ md+), nav-links (ไฮไลต์หน้าปัจจุบัน, เมนูที่ยังไม่ทำ = "เร็วๆ นี้"), site-footer,
  navigation.constants.ts (ข้อความชั่วคราว) · ui/sheet.tsx (shadcn + prop closeLabel, ปุ่มปิด 40px) ·
  layout.tsx ประกอบ shell + lang="th" + title · page.tsx = หน้าต้อนรับชั่วคราว · ลบ svg ตัวอย่างใน public/
  แก้ตามแชททดสอบ: <main tabIndex={-1}> ให้ skip link ย้าย focus ได้จริง · focus ring ทึบ ring-2 + offset-2
  (contrast ≥ 3:1 ตาม WCAG 1.4.11) ที่ลิงก์เมนู, ชื่อเว็บ และ buttonVariants (ui/button.tsx) + outline พื้นฐานใน globals.css
  (commit cddf162 — รวมการแก้ spec เรื่องไอคอน · แชททดสอบผ่าน)
- 1.7.1: next-intl 4.16 · src/i18n/routing.ts (th ค่าเริ่มต้น, en, localePrefix always, localeDetection ปิด) ·
  src/i18n/request.ts · src/i18n/navigation.ts (Link/usePathname ที่รู้ locale) · src/i18n/messages/{th,en}.json (metadata) ·
  src/proxy.ts (Next 16 proxy = middleware เดิม) · next.config.ts (plugin) · ย้าย layout/page → src/app/[locale]/
  (generateStaticParams + setRequestLocale, lang/title ตามภาษา) · nav-links/site-navbar ใช้ Link จาก @/i18n/navigation
  แก้ตามแชททดสอบ: localeCookie: false (ไม่มี Set-Cookie บนหน้า static) · poweredByHeader: false (ไม่ส่ง X-Powered-By)
  (commit dd01a1a — แชททดสอบผ่าน 7/7)
- 1.7.2: messages/{th,en}.json (metadata, layout, nav, languageSwitcher, homePlaceholder) ·
  src/i18n/i18n.types.ts (key ของข้อความเป็น type + บังคับ th/en มี key ตรงกัน — ขาดฝั่งไหน typecheck error บอกชื่อ key) ·
  navigation.constants.ts เหลือแค่ NAV_ITEMS (labelKey) · nav-links, mobile-nav-sheet, site-navbar, site-footer, page.tsx ใช้ข้อความจาก i18n ·
  src/components/layout/language-switcher.tsx (TH/EN, อยู่หน้าเดิม, lang/hrefLang, ไม่ใช้อิโมจิธง)
  แก้ตามแชททดสอบ: ปุ่มภาษาใช้ <a href> โหลดหน้าใหม่ (เดิมใช้ Link แล้วธีมกลับเป็นค่าเก่า + error script ของ next-themes
  เพราะ <html> อยู่ใน [locale]/layout และ cacheComponents เก็บ tree ภาษาเดิมไว้) · ชื่อปุ่ม "TH ภาษาไทย" (WCAG 2.5.3) ·
  ปุ่มภาษาสูง 40px · sidebar w-64 + ชื่อเมนู truncate + ป้าย "Coming soon" ไม่ตัดบรรทัด

## กำลังทำค้าง
- ไม่มี

## ขั้นต่อไป
1. (ผู้ใช้) commit 1.7.2 → push จบเฟส 1 (build ผ่านแล้ว) · ถ้าจะต่อ Vercel ทำตอนนี้ได้ (ดู docs/api-keys.md หัวข้อ Vercel)
2. (ผู้ใช้) เลือก Supabase หรือ Neon + ทำ docs/api-keys.md ข้อ 1–3 (DATABASE_URL, AUTH_SECRET, Google OAuth) ใส่ใน .env.local
3. เฟส 2 เริ่มที่ 2.1 Prisma schema ทุกตาราง + migration (ขั้นเสี่ยง: ผู้ใช้ commit + git tag before-prisma-schema ก่อน)
4. เขียน checklist ขั้นย่อยของเฟส 2 ลง progress.md ก่อนเริ่ม

## ปัญหาที่ยังไม่แก้
- npm (11.19) ไม่รัน install script ของ @parcel/watcher และ @swc/core (มากับ extractor ของ next-intl ที่เราไม่ใช้)
  — ตั้งใจไม่ approve (ทั้งสองมี binary สำเร็จรูปผ่าน optional deps) · ถ้าภายหลังมี error เกี่ยวกับ 2 ตัวนี้ค่อยพิจารณา
- ถ้า typecheck/build error ใน .next/dev/types หลังย้ายไฟล์ route → ลบ .next/dev (cache ของ dev server เก่า) แล้วรันใหม่
- หน้า 404 (/th/อะไรก็ได้) ยังเป็นหน้ามาตรฐานของ Next — ทำหน้า not-found ตามภาษาพร้อม route group ในเฟสถัดไป
- route group (marketing)/(learn) ยังไม่ได้สร้าง (sidebar ยังขึ้นทุกหน้า) — ทำตอนสร้างหน้า login/หน้าหลักในเฟส 2–3
- ทุกเครื่องที่จะ commit ต้องติดตั้ง gitleaks เอง (`winget install Gitleaks.Gitleaks`) ไม่งั้น pre-commit จะ block
  และหลัง clone ต้องรัน `npm install` (prepare → husky ตั้ง core.hooksPath ให้) + `graphify hook install` ถ้าต้องการกราฟอัตโนมัติ
- ยังไม่ได้ทดสอบ `git commit` จริงที่ถูก block ผ่าน husky ใน repo นี้ (ทดสอบ hook script ตรงๆ แล้วผ่าน) → ผู้ใช้ต้องลองเอง
- script นอก Next.js (เฟส 5, 11) ที่ใช้ serverEnv ต้องรันด้วย `tsx --conditions=react-server` (ไม่งั้น server-only จะ throw)
- ยังไม่มี test framework (spec ต้องการ `test` ใน predeploy) — ขั้น 1.3 ทดสอบด้วย script ชั่วคราว 11 กรณี; ควรเพิ่ม vitest ก่อนเฟส 12
- next.config.ts เปิด cacheComponents + partialPrefetching (ค่าเริ่มต้นของ Next 16.4) — ต้องคำนึงถึงตอนทำหน้าที่ใช้ session/DB
- รอตัดสินใจ: ขั้น 3.4/3.5 (migrate-stages) — ไม่มีเนื้อหา/ผู้ใช้เดิมในโปรเจกต์นี้ เสนอให้ทำ 3.4 เป็น script ที่รองรับ --dry-run (ไม่มีอะไรให้ย้าย) และข้าม 3.5
- รอตัดสินใจ: เลือก Supabase หรือ Neon สำหรับ PostgreSQL (ต้องรู้ก่อนเฟส 2)

## ส่วนที่ต่างจาก spec
- เพิ่มขั้น 1.0 (สร้างโปรเจกต์ Next.js) ซึ่ง spec ไม่ได้เขียนแยกไว้ แต่จำเป็นก่อน 1.3 เป็นต้นไป
- ไฟล์นอกโครงสร้าง spec ที่มากับเครื่องมือ: AGENTS.md (Next.js สร้างเอง), .gitattributes + .claude/settings.json + .claude/CLAUDE.md (graphify install), .graphifyignore (เพิ่มเพื่อกันไฟล์ลับ), .husky/ (husky ต้องใช้ — spec กำหนดให้ใช้ husky)
- .gitignore ใช้ pattern `*service-account*.json`, `*credentials*.json`, `gcloud-*.json` แทน "ไฟล์ service account ทุกชื่อ" (ignore *.json ทั้งหมดไม่ได้) — ถ้าดาวน์โหลด key ของ Google มา ให้ตั้งชื่อตาม pattern นี้
- Tailwind v4 ติดตั้งพื้นฐานมาตั้งแต่ 1.0 (theme/ฟอนต์/shadcn ทำใน 1.5)
- env แยกเป็น 3 ไฟล์: src/lib/env.ts (clientEnv — import จาก client ได้) + src/lib/env.server.ts (serverEnv — server-only)
  + src/lib/env-validation.ts (ตัวช่วยร่วม) เพราะถ้ารวมไฟล์เดียวที่มี server-only ฝั่ง client จะใช้ clientEnv ไม่ได้
  และ serverEnv ต้องไม่พังตาม clientEnv (spec เขียนไว้แค่ lib/env.ts)
- shadcn สร้าง src/lib/utils.ts (re-export `cn` จาก package `cn` ของ shadcn) — ชื่อกว้างแต่เป็น convention ของ shadcn
  (components.json อ้าง alias นี้) จึงคงไว้ · package `shadcn` อยู่ใน dependencies เพราะ globals.css import shadcn/tailwind.css
- src/i18n/i18n.types.ts — ไฟล์ type เพิ่มเติม (ไม่อยู่ในรายการโครงสร้าง spec) ใช้ตรวจ key ของข้อความตอน typecheck
- layout ตอนนี้ใส่ navbar + sidebar + footer ใน src/app/[locale]/layout.tsx ทุกหน้า — ตอนทำ route group
  (marketing)/(learn) ให้ sidebar อยู่เฉพาะ (learn) ตาม spec
- i18n: ไม่เดาภาษาจากเบราว์เซอร์ (localeDetection ปิด) เข้า / จะไป /th เสมอ · URL มี /th หรือ /en นำหน้าทุกหน้า
- ไฟล์ src/i18n/routing.ts, request.ts, navigation.ts และ src/proxy.ts ไม่อยู่ในรายการโครงสร้างของ spec แต่เป็นไฟล์ที่ next-intl/Next 16 กำหนด
- ลิงก์ภายในทุกที่ต้องใช้ Link/usePathname/useRouter จาก @/i18n/navigation (ไม่ใช่ next/link, next/navigation)
  ยกเว้นปุ่มสลับภาษา: ใช้ <a href={getPathname(...)}> โหลดหน้าใหม่โดยตั้งใจ (ห้ามเปลี่ยนเป็น Link — ธีมจะเพี้ยน)
- เมนูแผนที่เมือง/ทบทวน/ตั้งค่า แสดง "เร็วๆ นี้" (ไม่ลิงก์) จนกว่าจะสร้างหน้า
- media/ ไม่ขึ้น Git ตาม spec แต่ยกเว้น README.md เพื่อให้เห็นโครงโฟลเดอร์ทุกเครื่อง → upload-media/check-assets ต้องข้าม README.md
  (บน Windows core.ignorecase=true ทำให้ readme.md ตัวเล็กก็หลุดขึ้น Git ได้ — ยอมรับ ผลกระทบต่ำ, check-assets จะเตือน)
- หัวข้อ "ย้ายจากโครงสร้างเดิมของเว็บ" ยังไม่มีผล เพราะเริ่มโปรเจกต์ใหม่ (ไม่มีโปรเจกต์เดิม)

## Checklist ทุกเฟส
### เฟส 0 — เก็บสถานะงาน
- [x] 0.1 graphify
- [x] 0.2 สำรวจโปรเจกต์
- [x] 0.3 docs/spec.md
- [x] 0.4 docs/progress.md
- [x] 0.5 CLAUDE.md

### เฟส 1 — ตั้งโปรเจกต์
- [x] 1.0 สร้างโปรเจกต์ Next.js + TypeScript strict + scripts (dev/build/lint/typecheck)
- [x] 1.1 .gitignore + .env.example + .env.local (ค่าว่าง) + docs/api-keys.md
- [x] 1.2 gitleaks + husky pre-commit hook
- [x] 1.3 lib/env.ts (zod, serverEnv/clientEnv)
- [x] 1.4 โครงโฟลเดอร์ตาม spec + README ในโฟลเดอร์หลัก (1.4.1 ✓, 1.4.2 ✓)
- [x] 1.5 design system (Tailwind theme, ฟอนต์, shadcn/ui)
- [x] 1.6 layout (navbar, sidebar, footer)
- [x] 1.7 i18n TH/EN + ปุ่มสลับภาษา

### เฟส 2 — Login และฐานข้อมูล
- [ ] 2.1 Prisma schema ทุกตาราง + migration (ขั้นเสี่ยง: commit + tag ก่อน)
- [ ] 2.2 Auth.js + Google login
- [ ] 2.3 API บันทึกความคืบหน้า + sync
- [ ] 2.4 merge localStorage เข้า DB ตอน login
- [ ] 2.5 security headers

### เฟส 3 — Content
- [ ] 3.1 zod schema ของ content ทุกชนิด
- [ ] 3.2 stages.ts (8 stage ใหม่)
- [ ] 3.3 voices.json + characters.json + places.json
- [ ] 3.4 script migrate-stages + --dry-run (ดู "ปัญหาที่ยังไม่แก้")
- [ ] 3.5 รัน migration จริง (ขั้นเสี่ยง: tag before-migrate-stages)
- [ ] 3.6 เนื้อหา Stage 1 ครบ 20 บท

### เฟส 4 — ระบบหาภาพ
- [ ] 4.1 Pixabay client ฝั่ง server + cache + rate limit
- [ ] 4.2 หน้า /dev/image-picker
- [ ] 4.3 ดาวน์โหลด + sharp + image-manifest
- [ ] 4.4 หน้า /credits

### เฟส 5 — เสียง
- [ ] 5.1 TTS provider abstraction
- [ ] 5.2 Google TTS provider
- [ ] 5.3 Kokoro provider
- [ ] 5.4 script generate-audio
- [ ] 5.5 สร้างเสียง Stage 1 และทดสอบฟัง

### เฟส 6 — หน้าบทเรียน
- [ ] 6.1 audio player
- [ ] 6.2 การ์ดคำศัพท์
- [ ] 6.3 ปุ่มไมค์: state machine + แถบระดับเสียง
- [ ] 6.4 ปุ่มไมค์: check/repeat + fuzzy match + error
- [ ] 6.5 flow หน้าบทเรียน

### เฟส 7 — เกม
- [ ] 7.1 game-shell + game-result + registry
- [ ] 7.2 เกม Stage 1–2
- [ ] 7.3 เกม Stage 3–4
- [ ] 7.4 เกม Stage 5–6
- [ ] 7.5 เกม Stage 7–8 + speed-order

### เฟส 8 — บทสนทนา
- [ ] 8.1 dialogue player
- [ ] 8.2 ตรวจคำตอบ + feedback

### เฟส 9 — แผนที่เมือง
- [ ] 9.1 logic สถานะ + ตรวจสิทธิ์ฝั่ง server
- [ ] 9.2 หน้าแผนที่เมือง + แบนเนอร์
- [ ] 9.3 หน้าสถานที่
- [ ] 9.4 คนประจำที่ + ระดับความสนิท
- [ ] 9.5 toast ปลดล็อก

### เฟส 10 — ภารกิจ ทบทวน เวลาเรียน
- [ ] 10.1 AnswerLog + algorithm หารายการผิดบ่อย
- [ ] 10.2 หน้าทบทวนประจำวัน
- [ ] 10.3 ภารกิจประจำวัน
- [ ] 10.4 นับเวลาเรียน
- [ ] 10.5 แจ้งเตือนพัก + streak

### เฟส 11 — ไฟล์สื่อบน R2
- [ ] 11.1 R2 client
- [ ] 11.2 script upload-media
- [ ] 11.3 script check-assets
- [ ] 11.4 เปลี่ยนเป็น media-url จาก R2

### เฟส 12 — ความปลอดภัย
- [ ] 12.1 rate limit API สำคัญ
- [ ] 12.2 script predeploy-check
- [ ] 12.3 ตรวจความปลอดภัยทั้งระบบ (แตกเป็นข้อย่อยตอนเริ่มเฟส)

### เฟส 13 — เติมเนื้อหา Stage 2–8
แต่ละ stage: .1 คำศัพท์ / .2 บทเรียนครั้งละ 10 บท / .3 บทสนทนา / .4 ภาพ / .5 เสียง + R2
- [ ] 13.2 Stage 2
- [ ] 13.3 Stage 3
- [ ] 13.4 Stage 4
- [ ] 13.5 Stage 5
- [ ] 13.6 Stage 6
- [ ] 13.7 Stage 7
- [ ] 13.8 Stage 8

## บันทึกการแก้ spec
- 2026-12-01 (ผู้ใช้สั่ง): UI ใช้ไอคอน (lucide-react) แทนอิโมจิ — เพิ่มกฎในหัวข้อ UI/UX ("ห้ามใช้อิโมจิใน UI ทั้งหมด
  รวมข้อความ i18n, ไอคอนประกอบข้อความ aria-hidden, ปุ่มไอคอนต้องมี aria-label") และเปลี่ยนจุดที่เคยระบุอิโมจิเป็นไอคอน:
  ปุ่มฟังปกติ/ช้า (ลำโพง/เต่า), สถานะไมค์ preparing/ready, สถานะสถานที่ locked/listen/speak (กุญแจ/หู/พูด),
  ตัวจับเวลา "หยุดนับชั่วคราว", ข้อความแจ้งเตือนพัก 4 ข้อ (ตัดอิโมจิออกจากข้อความ ไอคอนแสดงในป๊อปอัปแทน),
  placeholder ภาพ (ไอคอนรูปภาพ + ชื่อคำ), หัวข้อ UI/UX แผนที่เมือง/หน้าบทเรียน
  — ไม่แตะ ✅/❌ ใน predeploy-check (แสดงใน terminal ไม่ใช่ UI) · แก้ตามแล้ว: src/app/page.tsx (👋 → HandIcon), src/features/vocab/README.md
