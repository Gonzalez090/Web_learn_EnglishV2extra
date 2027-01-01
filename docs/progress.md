# Progress — สมุดบันทึกงาน

## อัปเดตล่าสุด
2026-12-10 (10.3 ภารกิจประจำวัน ผ่าน)

## เฟสปัจจุบัน
เฟส 10 — ภารกิจ ทบทวน เวลาเรียน (ผู้ใช้ยืนยัน 2026-12-09 "ทำต่อ") · เฟส 9 จบ 2026-12-09 · เฟส 8 จบ 2026-12-09

## ขั้นของเฟสนี้ (เฟส 6)
- [x] 6.0 เพิ่ม "หลักการใช้งาน" ใน spec (UI/UX) — ผู้ใช้สั่ง 2026-12-03: ใส่ตามพรอมต์ ยกเว้น "โหมดไม่จับเวลาในเกม" (เกมจับเวลาตามปกติ)
- [x] 6.1 audio player (normal/slow, หยุดเสียงซ้อน) + mediaUrl + /api/dev/media + หน้า /dev/audio-check
- [x] 6.2 การ์ดคำศัพท์ (+ ย้ายหน้า dev/audio-check → dev/ui-preview)
- [x] 6.3 ปุ่มไมค์: state machine + แถบระดับเสียง
- [x] 6.4 ปุ่มไมค์: check/repeat + fuzzy match + error
- [x] 6.5 flow หน้าบทเรียน (+ ปุ่ม "เล่นเกม" ตอนจบบท) — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น)
  - [x] 6.5.1 route หน้าบทเรียน + หน้าแนะนำบท + ส่วนฟัง (progress bar, ตัวจับเวลา, ต่อไป/ย้อนกลับ) + จบบท + บันทึกผล
  - [x] 6.5.2 ส่วนพูด (SpeechCheck ต่อข้อ + โหมดกดเลือกเมื่อไมค์ใช้ไม่ได้) + confetti + ลองใน /dev/ui-preview
- [x] 6.6 flow ครั้งแรก + ตั้งขนาดตัวอักษร + ของเดิมทั้งเว็บ: ปุ่ม ≥ 44px / ตัวอักษรปุ่ม ≥ 16px / ข้อความรอง ≥ 14px
      (ตอนนี้ button default/icon 40px, sm 32px, xs 24px, ตัวอักษรปุ่ม text-sm · text-xs ใน navbar/nav-links/footer/ปุ่มภาษา/หน้าแรก/credits)
  - [x] 6.6.1 ปุ่ม/พื้นที่กด ≥ 44px + ตัวอักษรปุ่ม ≥ 16px + ข้อความรอง ≥ 14px ทั้งเว็บ (+ ค้างจาก 6.5.2 a, b)
  - [x] 6.6.2 หน้าตั้งค่า: ขนาดตัวอักษร เล็ก/กลาง/ใหญ่ (localStorage) + เป้าเวลาต่อวัน · ออกจากระบบมีข้อความ + ยืนยันก่อน
    (ปุ่ม "ดูแนะนำซ้ำ" ย้ายไป 6.6.3 พร้อม flow ครั้งแรก)
  - [x] 6.6.3 flow ครั้งแรก: เลือกเป้าเวลา → แนะนำปุ่มลำโพง/เต่า/ไมค์ → เข้าบทแรก (กดข้ามได้) + ปุ่มย้อนกลับในบทเป็นไอคอน (ผู้ใช้สั่ง)
- [x] 6.7 หน้าหลักแบบแรก: การ์ดบทถัดไป + รูปบท (ผู้ใช้เพิ่ม 2026-12-04) — เวลาเรียน/ภารกิจ/ทบทวนเว้นที่ไว้เติมเฟส 10
  · 6.0 แชททดสอบผ่าน (มีข้อเสนอ 6 ข้อ → ทำแล้ว: ช่วงตรวจ (ของใหม่ผ่านตั้งแต่ 6.1, ของเดิมตรวจ 6.6) · เกม Stage 1 ไม่มีตัวหนังสือ
    อังกฤษ แต่ข้อความไทยของ UI ได้ · ไม่ข้ามเองใช้กับบทเรียน/เกมไม่จับเวลา, เกมจับเวลาหยุดที่หน้าผล · Stage 1–2 เวลาเผื่อมาก ·
    ข้อพูด (ผู้ใช้กำหนด): ต้องพูดก่อน 1 ครั้งปุ่มข้ามจึงแสดง · ถึงเกณฑ์ % = ผ่าน · ข้าม หรือพูดครบ 3 ครั้งไม่ถึงเกณฑ์ = ไม่ผ่าน → ทบทวนพรุ่งนี้เฉพาะข้อที่ไม่ผ่าน ·
    ยกเว้นไม่มี/ไม่อนุญาตไมค์ ข้ามได้ทันที · เกณฑ์ % กำหนดใน 6.4 · ดาวกำหนดใน 7.1 ·
    ปุ่มหน้าหลัก "เรียนบทถัดไป" · 6.6 ครอบคลุมปุ่ม/ตัวอักษรทั้งเว็บ · "ตัวนับเวลาเรียน")

## ขั้นของเฟส 5 (จบแล้ว)
- [x] 5.1 TTS provider abstraction (src/lib/tts/tts-provider.ts)
- [x] 5.2 Google TTS provider (Chirp 3 HD — ลองเรียกจริงตอน 5.5)
- [x] 5.3 Kokoro provider + createTtsProvider (ยังไม่ได้ลองกับ Kokoro จริง — ไม่มี Docker)
- [x] 5.4 script generate-audio (normal/slow, เลือกเสียงตามบริบท, จำกัดโควตา) — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น)
  - [x] 5.4.1 tsx + แผนไฟล์เสียง (audio-plan) + ยอดใช้รายเดือน (.cache/tts-usage.json) + `npm run audio:generate -- --dry-run`
  - [x] 5.4.2 สร้างจริง: provider (หน่วง + retry) → ffmpeg-static (mono 48kbps/ตัดเงียบ/normalize) → media/audio + audio-manifest
        + ใส่ audioWord/... ในไฟล์คำศัพท์ + บวกยอดทีละไฟล์ + หยุดก่อนเกินโควตา + Ctrl+C หยุดได้
- [x] 5.5 สร้างเสียง Stage 1 และทดสอบฟัง — ใช้ Kokoro (ผู้ใช้ไม่มีบัตร สมัคร Google Billing ไม่ได้) · 640 ไฟล์ · ไม่เสียเงิน

## ขั้นของเฟส 4 (จบแล้ว)
- [x] 4.1 Pixabay client ฝั่ง server + cache 24 ชม. + rate limit + route /api/dev/pixabay (dev-only)
- [x] 4.2 หน้า /dev/image-picker (เลือก stage/บท/สถานที่ → รายการคำที่ยังไม่มีภาพ → ค้น → แสดง 6–9 ภาพ → แก้คำค้นได้)
- [x] 4.3 ดาวน์โหลด + sharp + บันทึกภาพ + image-manifest (แบ่ง 3 ขั้นย่อย)
  - [x] 4.3.1 ปุ่ม "เลือกภาพนี้" → POST /api/dev/images → ดาวน์โหลด largeImageURL → sharp webp → media/images + image-manifest
  - [x] 4.3.2 ใช้ภาพที่มีอยู่ร่วมกัน (reuse) + ทำเครื่องหมาย "ต้องใช้ภาพ AI" + ข้อเสนอจาก 4.3.1 (ชนิดไฟล์/redirect/stream/เตือน 60KB)
  - [x] 4.3.3 เพศคนในภาพ → อัปเดต voice ของคำใน content/vocab + reuse เฉพาะภาพคำศัพท์
- [x] 4.4 หน้า /credits (เครดิตภาพจาก manifest + เครดิตเสียง TTS)

## ขั้นของเฟส 3 (จบแล้ว)
- [x] 3.1 zod schema ของ content ทุกชนิด (แบ่ง 2 ขั้นย่อย — เกิน ~10 ไฟล์/300 บรรทัด)
  - [x] 3.1.1 ชิ้นส่วนร่วม + stage + lesson + vocab (+ progress ใช้ skill/lesson slug/stage จากที่เดียวกัน)
  - [x] 3.1.2 dialogue + characters + voices + places + place-dialogues + image/audio manifest
- [x] 3.2 stages.ts (8 stage ใหม่)
- [x] 3.3 voices.json + characters.json + places.json
- [-] 3.4 script migrate-stages — ข้าม (ไม่มีเนื้อหา/ผู้ใช้จากโครง stage เดิมให้ย้าย · ผู้ใช้ให้ตัดสินใจเอง 2026-12-02)
- [-] 3.5 รัน migration จริง — ข้าม (เหตุผลเดียวกัน)
- [x] 3.6 เนื้อหา Stage 1 ครบ 20 บท (แบ่งตามแบบ 13.X)
  - [x] 3.6.1 คำศัพท์ Stage 1 (content/vocab/01-baby.json 160 คำ)
  - [x] 3.6.2 บทเรียน 001–010
  - [x] 3.6.3 บทเรียน 011–020

## ขั้นของเฟส 2 (จบแล้ว)
- [x] 2.1 Prisma schema ทุกตาราง + migration (ขั้นเสี่ยง — tag before-prisma-schema แล้ว)
  - [x] 2.1.1 ติดตั้ง Prisma 7.10.1 + prisma.config.ts + prisma/schema.prisma (16 ตาราง) + DIRECT_URL — validate/generate เท่านั้น ไม่แตะ DB
  - [x] 2.1.2 ผู้ใช้อนุมัติ schema → `prisma migrate dev --create-only` → เพิ่ม SQL: เปิด RLS ทุกตาราง (รวม _prisma_migrations)
        + CHECK settings.daily_goal_minutes IN (5,10,15,20) + CHECK daily_quests.slot BETWEEN 0 AND 2
        + CHECK progress.stage / review_items.stage BETWEEN 1 AND 8, daily_quests.goal > 0 AND progress >= 0,
          xp_events.amount <> 0, game_scores.score BETWEEN 0 AND max_score, study_time.active_seconds BETWEEN 0 AND 86400
        → migrate จริงบน Supabase (ถ้า migrate dev ขอ reset DB เพราะ drift → หยุดถามผู้ใช้ก่อน)
  - [x] 2.1.3 src/lib/db.server.ts (PrismaClient + @prisma/adapter-pg, DATABASE_URL pooler, singleton ตอน dev) + ทดสอบ query
- [x] 2.2 Auth.js + Google login (ต้องมี AUTH_GOOGLE_ID/SECRET)
- [x] 2.3 API บันทึกความคืบหน้า + sync
- [x] 2.4 merge localStorage เข้า DB ตอน login
- [x] 2.5 security headers

## เสร็จแล้ว
- เฟส 1 — ตั้งโปรเจกต์: ครบ 1.0–1.7 (commit ล่าสุด 21ea797, push แล้ว) · รายละเอียดด้านล่าง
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
  ปุ่มภาษาสูง 40px · sidebar w-64 + ชื่อเมนู truncate + ป้าย "Soon" (en) ไม่ตัดบรรทัด (commit 21ea797 — แชททดสอบผ่าน)
- 2.1.1: Prisma 7.10.1 (ตรึงเวอร์ชัน — tag latest ของ CLI ชี้ 8.0.0-rc ไม่ใช้) + @prisma/client + @prisma/adapter-pg ·
  prisma.config.ts (โหลด .env.local ด้วย @next/env, datasource = DIRECT_URL เฉพาะเมื่อมีค่า → generate บน Vercel ได้) ·
  prisma/schema.prisma: Auth.js (User, Account, Session, VerificationToken) + Settings, Streak, Progress, WordMastery,
  GameScore, XpEvent, StudyTime, DailyQuest, AnswerLog, ResidentRelationship, PlaceVisit (ตาราง snake_case, cascade ตาม user) ·
  Prisma Client generate ไป prisma/generated/client (ไม่ขึ้น Git) · scripts: postinstall=prisma generate, db:migrate/deploy/status/studio ·
  .env.example + docs/api-keys.md ข้อ 1 (Supabase 2 URL)
  แก้ตามรีวิวแชททดสอบ: Progress unique รวม stage · ตารางใหม่ ReviewItem (สถิติผิดบ่อยทุกชนิดรายการ, ถูก 3 วันต่างกัน = mastered)
  และ WordMastery เหลือแค่ SRS · DailyQuest.slot 0–2 + unique(userId,date,slot) (ไม่เกิน 3 อัน/วัน) ·
  XpEvent.idempotencyKey + unique(userId,idempotencyKey) (กัน XP ซ้ำ — key ซ้ำ = error P2002 ให้ถือว่าให้ไปแล้ว) ·
  Settings.timeZone (server คำนวณวันเอง, ตรวจด้วย zod + Intl) · AnswerLog @@index([createdAt]) (ลบตามอายุ)
  หน้าที่ของ lastSeenAt: WordMastery = ตารางเวลาทบทวนแบบ SRS · ReviewItem = รายการผิดบ่อย/ไม่ได้เจอนาน
  → ตอนบันทึกคำตอบของคำ อัปเดต AnswerLog + ReviewItem + WordMastery ใน transaction เดียวกัน (commit 23589b2)
- 2.1.2: prisma/migrations/20261201124955_init/migration.sql (สร้างจาก `migrate diff --from-empty` + เพิ่ม RLS 17 ตาราง
  รวม _prisma_migrations + CHECK 9 ตัว) + migration_lock.toml → `prisma migrate deploy` บน Supabase สำเร็จ ·
  ตรวจแล้ว: migrate status up to date · diff DB↔schema = No difference · RLS ON ทุกตาราง (0 policy) ·
  พิสูจน์ RLS: owner เห็น 1 แถว anon เห็น 0 แถว, anon insert ถูกบล็อก (42501) · ไม่มีข้อมูลทดลองค้าง ·
  package.json: db:migrate → db:diff (migrate dev ต้องใช้ shadow DB ซึ่งใช้ผ่าน pooler ของ Supabase ไม่ได้)
  แก้ตามแชททดสอบ (ผ่าน 5/6, CHECK 24 กรณีถูกต้อง): migration ที่ 2 `20261201125717_revoke_data_api_grants` — REVOKE ALL
  table/sequence/function ใน public จาก anon, authenticated + ALTER DEFAULT PRIVILEGES (ตารางใหม่ไม่ได้สิทธิ์อัตโนมัติ)
  เพราะ TRUNCATE ไม่ผ่าน RLS · ตรวจแล้ว: grant เหลือ NONE, anon select → 42501, postgres ยังใช้ได้, diff ว่าง (commit 65bcc5a)
- 2.1.3: src/lib/db.server.ts — `db()` คืน PrismaClient (lazy + เก็บใน globalThis) ผ่าน @prisma/adapter-pg ใช้ DATABASE_URL
  (transaction pooler 6543, ตัด ?pgbouncer / sslmode ออก, pool max 5) · SSL ตรวจ certificate เต็มด้วย
  src/lib/supabase-ca.constants.ts (Supabase Root 2021 CA, sha256 80:70:25:AD…, หมดอายุ 2031-04-26 — ดาวน์โหลดจาก dashboard
  ด้วยความยินยอมผู้ใช้) · ทดสอบ: ระบบ CA ปกติของ Node ต่อไม่ได้ (SELF_SIGNED_CERT_IN_CHAIN) / ไม่ตั้ง ssl = ไม่เข้ารหัส →
  จึงต้องใช้ CA · ทดสอบ db() จริง: user.count, $queryRaw, interactive $transaction ผ่าน pooler ได้ · log แค่ warn/error
  แก้ตามแชททดสอบ (5/6, พิสูจน์แล้วว่า CA ผิดต่อไม่ได้): DATABASE_URL รูปแบบผิด → error เดิมพก URL+รหัสใน property input
  → env.server.ts เพิ่ม URL.canParse + db.server.ts ครอบ new URL() ด้วย EnvError (ไม่ส่ง error เดิม) · ทดสอบแล้วไม่มีรหัสหลุด
  (commit 5f0c9e2)
- 2.2: next-auth 5.0.0-beta.32 + @auth/prisma-adapter 2.11.3 (ตรึงเวอร์ชัน) · src/lib/auth.server.ts (NextAuth lazy config,
  Google provider, session strategy database, adapter ครอบ linkAccount ตัด token ทิ้ง, profile() ไม่เก็บรูป, session.user.id) ·
  src/app/api/auth/[...nextauth]/route.ts · src/features/auth/: auth.actions.ts (server action signIn/signOut + zod กัน open redirect),
  user-menu.tsx (ปุ่ม login/logout ใน navbar ใต้ Suspense — มือถือเป็นไอคอน), auth.types.ts · i18n "auth" th/en ·
  ตรวจแล้ว: /api/auth/providers callback ถูก, session=null ตอนยังไม่ login, POST signin → 302 accounts.google.com
  พร้อม PKCE S256 + scope openid profile email + redirect_uri localhost:3000, cookie HttpOnly + SameSite=Lax
  (login จริงต้องให้ผู้ใช้กดยอมรับบน Google เอง — Google OAuth client "Web Learn English (dev)" ใน project english-town)
  แก้ตามแชททดสอบ (ข้อ 1,3,4 ผ่าน, regex กัน redirect 22 กรณี): error "crypto.getRandomValues() while prerendering" ทุก request
  → user-menu.tsx `await connection()` ก่อน auth() (cacheComponents) · ตรวจ production log สะอาด · ชื่อเว็บจอ < sm ใช้
  layout.appNameShort ("เรียนอังกฤษ"/"Learn English") ส่วน screen reader อ่านชื่อเต็ม
  แก้รอบ 2 (ผู้ใช้ login จริงแล้ว: accounts ไม่มี token ทั้ง 7 ช่อง, users.image NULL, logout ลบ session ✔):
  session callback คืน object ใหม่ { expires, user: { id, name, email } } (เดิมส่ง emailVerified/createdAt/updatedAt เกิน) +
  auth.types.ts ตัด image · จอ < 380px (รวม Android 360px) ย้ายปุ่มธีมไปไว้ในลิ้นชักเมนู + ชื่อเว็บ text-sm
  (แชททดสอบตรวจ: session มีแค่ expires + user{id,name,email} ✔ · 320px ✔ · เดิมตั้ง 360px แล้ว /en 360–371px ยังถูกตัด → ย้ายเป็น 380px)
  (commit ad69ff2 — แชททดสอบผ่าน 14/14 ขนาดจอ)
- 2.3: src/lib/api-guard.server.ts (requireUser / requireUserForMutation: connection() + auth(), บังคับ Content-Type JSON,
  ตรวจ Origin เว็บเดียวกัน, jsonOk/jsonError ข้อความทั่วไป + Cache-Control: private, no-store, readJsonBody จำกัด 10 KB) ·
  src/features/progress/: progress.schema.ts (zod strict: stage 1–8, lessonSlug "001-xxx", skill, score 0–100),
  progress.constants.ts (ผ่านที่ 60 คะแนน, 10 XP ครั้งแรกที่ผ่านต่อบทต่อทักษะ), progress.server.ts (summary + record ใน transaction,
  XP ผ่าน idempotencyKey + skipDuplicates) · src/app/api/progress/route.ts (GET/POST) · ตรวจแล้ว (ไม่ login): GET/POST 401,
  form/text 415, Origin อื่น 403, cookie ปลอม 401, ทุก response no-store, log สะอาด
  แก้ตามแชททดสอบ (5/6, validation 30+ กรณี, XP ครั้งเดียวแม้ส่งพร้อมกัน ✔): bestScore ผิดเมื่อส่งพร้อมกัน (lost update:
  ได้ 65 แทน 99) → recordLessonResult ใช้ SQL คำสั่งเดียว INSERT … ON CONFLICT DO UPDATE (GREATEST best_score,
  COALESCE completed_at, attempts+1) ผ่าน $queryRaw แบบ parameter · readJsonBody เช็ก Content-Length + นับเป็น byte
  (commit 247c73c — แชททดสอบผ่าน, ลบข้อมูลทดสอบแล้ว)
- 2.4: src/features/progress/local-progress-store.ts (localStorage "wle.progress.v1" = { version 1, entries[] } เก็บคะแนนสูงสุด
  ต่อบท/ทักษะ, อ่านผ่าน zod ทิ้งข้อมูลเสีย, กัน storage error) · merge-local-progress.tsx (client, ไม่มี UI, ใส่ใน UserMenu ตอน
  login แล้ว → POST ครั้งเดียว → สำเร็จค่อยล้าง) · progress.schema.ts mergeLocalProgressSchema (≤ 2400, strict) ·
  progress.server.ts mergeLessonResults (dedupe คะแนนสูงสุด → SQL เดียว unnest + ON CONFLICT, completed_at = เวลา server,
  XP idempotencyKey เดียวกับ 2.3) · src/app/api/progress/merge/route.ts · ยังไม่มีหน้าที่เรียก recordLocalResult (เฟส 6)
  แก้ตามแชททดสอบ (7/7): readLocalProgress ตรวจทีละรายการ (รายการเสียไม่ทำให้รายการดีหาย) + โครงเสียล้าง key ·
  MergeLocalProgress "จอง" ก่อนส่ง (ย้ายออกจาก localStorage → กัน 2 แท็บ merge ซ้ำ) · 400 ไม่คืน (กันส่งซ้ำไม่จบ) ·
  error อื่นคืนกลับรวมกับผลใหม่ · body สูงสุด 400 KB (≥ ขนาดสูงสุดที่ schema อนุญาต ~330 KB)
  ทดสอบซ้ำผ่าน 6/6 (2,400 รายการ 324 KB → 200) · เคสขอบ: โครงถูกแต่ทุกรายการเสีย → key ค้าง → แก้: กรองแล้วเขียนกลับเฉพาะ
  ที่ใช้ได้ ไม่เหลือเลยล้าง key
  หมายเหตุ dev: หลังแก้ route/feature หลายไฟล์ dev server อาจค้าง module เก่าจาก HMR (500 ปลอม) → restart dev
  (commit 95c27e7 — แชททดสอบผ่าน 6/6 + เคสขอบ 4/4, ลบข้อมูลทดสอบแล้ว)
- 2.5: src/lib/security-headers.ts + next.config.ts headers() ทุก path: CSP (default/script/style/img/media/font/connect
  'self', img/media เพิ่ม origin ของ NEXT_PUBLIC_MEDIA_BASE_URL ถ้าตั้ง, object-src 'none', base-uri 'self',
  form-action 'self' + accounts.google.com, frame-ancestors 'none') · X-Content-Type-Options nosniff ·
  Referrer-Policy strict-origin-when-cross-origin · Permissions-Policy microphone=(self) ปิด camera/geolocation/payment/usb/
  browsing-topics · X-Frame-Options DENY · Cross-Origin-Opener-Policy same-origin · ตรวจ next start: header ครบทั้งหน้าและ API
  เพิ่มทีหลัง: หน้า /dev/image-picker (เฟส 5) ต้องเพิ่ม img-src ของ Pixabay เฉพาะ dev
  แชททดสอบผ่าน 6/6 (dev + production, ไม่มี CSP violation, login Google ได้, ฝัง iframe ถูกบล็อก)
  กฎ: CSP มี 'unsafe-inline' จึงกัน inline XSS ไม่ได้ → ห้ามใช้ dangerouslySetInnerHTML กับข้อมูลจากผู้ใช้/DB (ตรวจซ้ำใน 12.3)
  ตอน deploy: ตรวจว่า Vercel ส่ง Strict-Transport-Security ให้โดเมนจริง
  (commit 785c76a — จบเฟส 2, push แล้ว)
- 3.1.1: src/features/curriculum/curriculum.constants.ts (STAGE_MIN/MAX, STAGE_SLUGS, บททบทวนทุก 5 บท, 5–8 นาที, ≥ 3 เกม)
  · content.schema.ts (contentId kebab-case, skill, stage, lesson slug, ข้อความ 2 ภาษา, path ภาพ images/…/*.webp และเสียง
  audio/…/*.mp3 ใส่ .v2 ได้, findDuplicates) · stage.schema.ts (stage + ทั้ง 8 stage เรียงลำดับ, slug ตรงเลข, ชื่อ stage อยู่ใน i18n)
  · lesson.schema.ts (เลขบทตรง slug, บทที่หาร 5 ลงตัว = review ต้องมี reviewOf, ห้ามซ้ำ) · src/features/vocab/vocab.schema.ts
  (field ตาม spec, imageId/เสียงไม่ใส่ได้จนกว่าจะสร้าง, ไฟล์ต่อ stage ห้าม id/คำซ้ำ, stage ของคำตรงไฟล์)
  · progress.schema ใช้ skill/lesson slug/stage จาก curriculum (ลบ STAGE_MIN/MAX จาก progress.constants)
  ตรวจข้ามไฟล์ (คำซ้ำข้าม stage, คำ/เกม/ภาพมีจริง) ทำใน loader/check script ภายหลัง
  แชททดสอบผ่าน 5/5 (69 เคส) → เพิ่มตามข้อเสนอ: level ตรงเลข stage (1–6 communicate, 7–8 fluent) · reviewOf ต้องเป็น
  บทก่อนหน้าในช่วงเดียวกัน (บท 10 → 6–9) · audioWord/…Slow/audioSentence/…Slow ต้องอยู่ในโฟลเดอร์ของช่องนั้น (audioInFolder)
  ทดสอบซ้ำผ่าน (65 เคส) → audioInFolder ห้ามโฟลเดอร์ย่อยซ้อน (audio/words/normal/x/dog.mp3 ไม่ผ่าน)
  (commit 25501e5)
- 3.1.2: content.schema เพิ่ม gender/ageGroup · src/features/audio/voice.schema.ts (voices.json: ชื่อเสียง Google + Kokoro ทุกตัว,
  ต้องมี female-main/male-main ให้คำศัพท์) · dialogue/character.schema.ts (characters.json) · dialogue/dialogue.schema.ts
  (เทิร์น character/learner, ตัวละครพูดก่อน, ต้องมีเทิร์นผู้เรียน ห้ามติดกัน, characterId อยู่ใน characters, คำตอบไม่ซ้ำ,
  เสียง = audio/dialogues/<stage-slug>/<lesson>/<turn-id>.mp3) · city-map/city-map.constants.ts (11 สถานที่, ระดับความสนิทตาม Prisma)
  · city-map/place.schema.ts (places.json ครบ 11 แห่งไม่ซ้ำ, speakStage ≥ unlockStage, minStage ของ topic/phrase ≥ unlockStage,
  place-dialogues: characters ต้องมี residentId, เสียง audio/places/<place>/<topic>/) · media/media-manifest.schema.ts
  (ภาพ: ชื่อไฟล์ = id, กว้าง ≤ 1000, ที่มา pixabay ต้องมี pageUrl ของ pixabay.com + author / ai / own / other ·
  words map ชี้ภาพที่มีจริง · เสียง: path ไม่ซ้ำ, slow อยู่ในโฟลเดอร์ slow ของคำ/ประโยคเท่านั้น)
  แชททดสอบผ่าน 8/8 (79 เคส) → เพิ่มข้อความ error ไทยของ pageUrl
- 3.2: content/stages.ts (8 stage ตาม spec: อายุ, จำนวนบท 600, คำ 6,000, skills · parse ด้วย stagesSchema ตอน import
  · findStageByNumber/findStageBySlug) · stage.schema เพิ่ม skillRules (ทักษะที่ไม่ได้ใช้ทุกบท: fromLesson / lessonCount
  — Stage 4 เขียนตั้งแต่บท 61, Stage 7–8 พูด 60 บท เขียน 50 บท; skill ต้องอยู่ใน skills, ไม่เกินจำนวนบท)
  · i18n stages.* (title, ageRange/agePlus, lessonCount, wordCount, levels, name/focus/description ทั้ง 8 stage)
  · i18n.types.ts: MissingStageNames (slug ไหนไม่มีชื่อใน th.json → typecheck error)
  Stage 2 ตัวหนังสือเป็นตัวเลือกเสริม → skills = LISTEN, SPEAK (ไม่นับ READ) · ทดสอบ script ชั่วคราว 35 เคสผ่าน
  แชททดสอบผ่าน 7/7 (106 เคส) → แก้ตามข้อสังเกต: lessonCount/wordCount ใช้ {count, number} ให้มีคอมมา (~1,500 คำ)
  ทดสอบซ้ำผ่าน (113 เคส) (commit 30a4f6d)
- 3.3: content/voices.json (10 เสียง: female/male-main, female/male-2, child/teen/elder ชาย-หญิง · Google Neural2 US
  + elder-male ใช้ en-US-Wavenet-B เพราะ Neural2 US มีเสียงชายแค่ 4 ตัว · Kokoro af_/am_) · content/characters.json
  (20 ตัว: ครอบครัว 6 + คนประจำที่ 14, ยังไม่มี imageId) · content/places.json (11 แห่ง unlock/speakStage ตาม spec,
  topics 3 เรื่อง/แห่ง บางเรื่องมี minStage/minRelationship, phrases ว่างไว้ก่อน → เติมพร้อมบทสนทนาสถานที่ใน 13.X.3,
  store มีเกม speed-order) · ฟังก์ชันตรวจข้ามไฟล์ findCharacterVoiceIssues / findPlaceResidentIssues
  (คนประจำที่อยู่ได้สถานที่เดียว) · ทดสอบ script ชั่วคราว 38 เคสผ่าน
  ข้อควรรู้: Google/Kokoro ไม่มีเสียงเด็กจริง — child-* ใช้เสียงผู้ใหญ่ที่เสียงสูง/เบา ต้องฟังจริงและอาจปรับ pitch ในเฟส 5.5
  แชททดสอบผ่าน 8/8 (264 เคส) → เพิ่มตามข้อสังเกต: voicesFileSchema ห้ามชื่อเสียง google/kokoro ซ้ำ + Kokoro af_/bf_ = หญิง
  am_/bm_ = ชาย ต้องตรง gender · findSharedVoiceIssues (ตัวละครในบทสนทนาเดียวกันห้ามใช้ voiceId เดียวกัน — เช่น Max/Leo/Noah
  ใช้ child-male ร่วมกัน ห้ามอยู่บทเดียวกัน) → ต้องเรียกใน loader/check script ตอนมีบทสนทนา (13.X.3 / 11.3)
  ทดสอบซ้ำผ่าน (291 เคส) (commit adf8372)
- 3.4/3.5: ข้าม — ไม่มีเนื้อหาหรือผู้ใช้จากโครง stage เดิม (โปรเจกต์เริ่มใหม่) · ถ้าภายหลังจะนำเนื้อหาเก่าเข้ามา
  ให้ทำ scripts/migrate-stages.ts (+ --dry-run) ตอนนั้น ตาม spec "ย้ายจากโครงสร้างเดิมของเว็บ"
- 3.6.1: content/vocab/01-baby.json — 160 คำ (16 บทสอน × 10 คำ, ~150 ตาม spec) usage active ทั้งหมด, ยังไม่มี imageId/เสียง,
  voice: คำเพศชัด (mom/grandma/sister = female, dad/grandpa/brother = male) คำกลางๆ สลับหญิง/ชายในบท,
  searchQuery ใส่ให้คำที่ภาพต้องเป็นฉาก/คน · สร้างด้วย generator ใน scratchpad (array อยู่บรรทัดเดียว) · ตรวจ 58 เคสผ่าน
  แผน 20 บท (slug ที่คำศัพท์อ้างถึง — 3.6.2/3.6.3 ต้องใช้ชื่อนี้):
  001-meet-the-family · 002-my-face · 003-my-body · 004-animal-sounds · 005 ทบทวน 1–4 ·
  006-bath-time · 007-meal-time · 008-toy-time · 009-sleepy-time · 010 ทบทวน 6–9 ·
  011-getting-dressed · 012-sounds-at-home · 013-going-outside · 014-feelings · 015 ทบทวน 11–14 ·
  016-moving-my-body · 017-big-and-small · 018-little-words · 019-baby-things · 020 ทบทวน 16–19
  เกม Stage 1: listen-and-pick-picture, sound-memory, tap-the-picture (ฟังล้วน ห้ามตัวหนังสือ) · skills ["LISTEN"]
  แชททดสอบ: ข้อ 1–5, 8 ผ่าน (1,659 เคส) · แก้ตามรีวิวเนื้อหา: searchQuery come/hard/dry/hello/big/small ไม่ให้ภาพชนคำอื่น,
  fast/full/button/tired ประโยคตัวอย่าง, teeth ลบ substitutes, uh-oh IPA /ˈʌʔoʊ/ · คำอ่านไทยยึด US (mom มาม, body บา-ดี้,
  doll ดาล, block บลาก, socks ซากส์, hot ฮาท, clock คลาก, frog ฟราก, bottle บา-เดิ้ล, water วอ-เด้อร์) — กฎอยู่ใน content/README.md
  · tag look-alike-* (smiling, crying, affection, singing, waving, bed) ให้เกมเลี่ยงตัวเลือกภาพคล้าย → ทำใน 7.1
  · บท 019 เปลี่ยนเป็น 019-baby-things (pacifier, bib, crib, high chair, rattle, nap, lullaby, swing, playpen, burp)
    ตรงหัวข้อ Stage 1 กว่า — ตัวเลข one/two/three และสี red/blue/yellow/green/white/black/pink ย้ายไปใส่ Stage 2 (13.2.1)
  · ค้าง (check script 11.3): ตรวจคำซ้ำข้าม stage แบบ word family (teeth↔tooth, shoes↔shoe) — schema ตอนนี้เทียบตัวสะกดตรงเท่านั้น
    อาจเพิ่ม field headword ภายหลัง
  ทดสอบซ้ำผ่าน (1,711 เคส) → แก้เล็ก: playpen เข้า look-alike-bed, nap searchQuery "baby napping on sofa",
  คำแปล rattle, pacifier substitutes ["binky"] (US) · เช็กรอบสุดท้ายผ่าน (1,712 เคส) (commit c1cfde3)
- 3.6.2: content/lessons/01-baby/001–010 (10 ไฟล์) — บทสอน 6 นาที vocab = คำที่สอนในบทนั้นตาม vocab file (10 คำ),
  บททบทวน 005/010 8 นาที reviewOf 4 บทก่อนหน้า + vocab ทุกคำของ 4 บทนั้น (40 คำ = เพดาน schema) · skills ["LISTEN"]
  · games 3 เกมฟัง (id ยังไม่มีใน registry — ตรวจใน 7.1) · situation ไม่ซ้ำกัน · สร้างด้วย generator อ่าน id จาก vocab
  (กันพิมพ์ผิด) · ตรวจ 97 เคสผ่าน
  แชททดสอบผ่าน 8/8 (322 เคส) → แก้ถ้อยคำ situation บท 001 (มี bye), 008 (เล่นกับลูกน้อย), 009 (แสงจันทร์ผ่านหน้าต่าง)
  · ค้าง (check script 11.3): ตรวจข้ามไฟล์ของบทเรียน — skills ของบท ⊆ skills ของ stage (+ skillRules), vocab id มีจริง
    ใน vocab/<stage>.json, game id มีใน registry และ minStage/skills ของเกมตรงกับ stage
  เช็กรอบสุดท้ายผ่าน (commit a2d37b5)
- กฎ commit ใหม่ (2026-12-02): Claude commit ในเครื่องเองหลังแชททดสอบผ่าน (1 ขั้น = 1 commit, gitleaks ยังทำงาน)
  ผู้ใช้ push ตอนจบเฟส + สร้าง tag ก่อนขั้นเสี่ยง — รายละเอียดใน CLAUDE.md และ spec "วิธีทำงานเป็นขั้นและ commit"
- 3.6.3: content/lessons/01-baby/011–020 (10 ไฟล์) แบบเดียวกับ 3.6.2 — บททบทวน 015 (11–14), 020 (16–19)
  · ตรวจครบ 20 บท 191 เคสผ่าน (ทุกคำ 160 คำถูกสอนในบทของตัวเอง, situation ไม่ซ้ำทั้ง stage) → จบเฟส 3 (commit ac7fb54, push แล้ว)
  แชททดสอบผ่าน 8/8 (612 + 328 เคส) → แก้ถ้อยคำ: 017 แม่ชี้ให้ดู (ไม่ให้ทารกจับของร้อน), 018 th มี please,
  012 en "hears", 015 title en "going outside"
- 4.1: src/lib/rate-limit.server.ts (sliding window ในหน่วยความจำ ต่อ key + blockUntil — 12.1 ใช้ต่อได้ แต่หลาย instance นับแยก)
  · image-picker/pixabay.schema.ts (คำค้น q 1–100 ตัว, imageType photo|illustration, page 1–20 · ผลจาก Pixabay ตรวจด้วย zod
  แบบไม่ strict, URL ต้อง https) · pixabay-client.server.ts (createPixabayClient รับ fetch/cacheDir/now/limiter ได้เพื่อทดสอบ ·
  per_page 9, safesearch, lang en · cache .cache/pixabay/<sha256 ของพารามิเตอร์ไม่รวม key>.json {savedAt, result} 24 ชม.
  เขียนผ่านไฟล์ tmp + rename · ≤100/นาที · 429 หรือ remaining 0 → block ตาม X-RateLimit-Reset · error ไม่มี URL/key/cause
  · client ตัวเดียวเก็บใน globalThis ตอน dev) · app/api/dev/pixabay/route.ts GET (production → 404 — build ทำเป็นไฟล์ static 404,
  400 คำค้นผิด, 429 + Retry-After, 502 Pixabay พัง, 500 + log ชื่อ key ถ้ายังไม่ใส่) · api-guard เพิ่ม not_found / too_many_requests /
  bad_gateway + Retry-After · ตรวจด้วย fetch ปลอม 36 เคสผ่าน · bundle ฝั่ง client ไม่มีโค้ด/ชื่อ key ของ Pixabay
  ยังไม่ได้ทดสอบกับ Pixabay จริง: .env.local มี PIXABAY_API_KEY= แต่ยังว่าง (ผู้ใช้ต้องใส่ — docs/api-keys.md ข้อ 4)
  แชททดสอบผ่าน 6/7 (138 เคส + dev 400/500 + production 404) — ข้อ 6 เรียก Pixabay จริงรอ key → ทดสอบพร้อม 4.2
  · 4.2 ต้องทำ: CSP img-src ยังไม่มีโดเมน Pixabay → ภาพ preview ใน /dev/image-picker จะถูกบล็อก (เพิ่มเฉพาะ dev ตามบันทึก 2.5)
  (commit a3ed000) · ผู้ใช้ใส่ PIXABAY_API_KEY แล้ว → ค้นจริงได้ 9 ภาพ, ครั้งที่ 2 มาจาก cache
- 4.2: app/[locale]/dev/image-picker/page.tsx (production → 404 แบบ static · อ่าน searchParams ใน Suspense ตาม cacheComponents ·
  noindex) · image-picker/image-picker-data.server.ts (อ่าน content ตอน request: stage ที่มีบท, บท, สถานที่ · คำของบท
  (บททบทวน = คำของบทที่ทบทวน) · ภาพสถานที่ id <place>-cover / <place>-<topic> · มีภาพแล้ว = imageId ของคำ หรือใน
  image-manifest.json (ยังไม่มีไฟล์ = ว่าง) · slug จาก URL ต้องตรงกับที่มีจริงก่อนใช้เป็น path) · image-search-panel.tsx
  (client: ค้นอัตโนมัติด้วย searchQuery/word, แก้คำค้น, ภาพถ่าย/ภาพวาด, 9 ภาพต่อหน้า, หน้าก่อน/ภาพเพิ่ม ≤ หน้า 20,
  ยกเลิกคำค้นเก่าที่มาช้า, ข้อความ error 429/400/500/502/เน็ต, ป้าย "จาก cache") · CSP img-src เพิ่ม cdn.pixabay.com +
  pixabay.com เฉพาะ dev (header อ่านตอนเปิด server — ต้องรีสตาร์ต npm run dev) · i18n devImagePicker (th/en)
  · ยังไม่มีปุ่มเลือกภาพ (4.3) · ยังไม่รองรับภาพฉาก (scenes) และตัวละคร (characters) — ทำเพิ่มเมื่อมีเนื้อหาที่ต้องใช้
  แชททดสอบผ่าน 8/9 — ข้อ 5 ภาพไม่แสดงเพราะ dev server port 3000 ยังใช้ CSP เก่า (ต้องรีสตาร์ต) → ดูด้วยตาใน 4.3
  · ทำใน 4.3: alt ใช้ 3–5 tags แรกไม่ซ้ำ (ตอนนี้ยาว), ภาพแรก loading="eager" (LCP warning),
    webformat/largeImageURL ของ Pixabay หมดอายุ ~24 ชม. = เท่ากับ cache → ตอนดาวน์โหลดถ้าลิงก์หมดอายุให้ค้นใหม่แบบข้าม cache
  ทดสอบซ้ำข้อ 5 หลังรีสตาร์ต dev: ภาพขึ้น 9/9 ไม่มี CSP error → ผ่านครบ 9/9 (commit b14a639)
- 4.3.1: sharp 0.35.6 เป็น dependency ตรง (เดิมมากับ next — เวอร์ชันเดียวกัน) · save-image.schema.ts (body: target vocab/place,
  itemId, pixabayId, search — ไม่รับ URL ภาพจาก client กัน SSRF) · save-image.server.ts (หาภาพจาก pixabayId ในผลค้น/cache →
  ดาวน์โหลดเฉพาะ https *.pixabay.com (เช็ก redirect ด้วย) ≤ 20MB, timeout 20 วิ · ลิงก์หมดอายุ 403/404/410 → ค้นใหม่แบบ fresh
  แล้วโหลดอีกครั้ง · sharp: หมุนตาม EXIF, กว้าง 600 (ปกสถานที่ 1000) สูง ≤ 2000 ไม่ขยายภาพเล็ก, webp q75 → ลดทีละขั้นถึง 50
  ถ้า > 60KB · ไฟล์ media/images/<folder>/<id>.webp — มีแล้ว → .v2/.v3 (เขียนแบบ wx ห้ามทับ) · manifest: ตรวจ schema ก่อนเขียน,
  เขียนผ่าน tmp + rename, 1 บรรทัดต่อภาพ เรียงตาม id, คำ → words map (สถานที่ไม่ใส่ words), manifest เขียนไม่ได้ → ลบไฟล์ภาพทิ้ง
  · ทำทีละคำขอ (คิวในหน่วยความจำ) กันกดพร้อมกันแล้วทับกัน) · folder ของคำ = vocab/<tag แรก>, สถานที่ = places/<place>
  · route POST /api/dev/images (dev-only 404 · rejectCrossSiteJson: ต้องเป็น JSON + Origin เดียวกัน กันเว็บอื่นยิงมาเขียนไฟล์ ·
  หาคำ/สถานที่จาก content จริง · 409 image_not_found, 413 too_large, 422 invalid_image, 502 download_failed, 429)
  · api-guard: แยก rejectCrossSiteJson ออกจาก requireUserForMutation (ใช้ร่วมกัน) · pixabay client: search(q, { fresh })
  · panel: ปุ่ม "เลือกภาพนี้" + ข้อความผล/ข้อผิดพลาด + router.refresh() ให้รายการคำขึ้น "มีภาพแล้ว" · alt = 3 tags แรกไม่ซ้ำ ·
  3 ภาพแรก loading="eager" · i18n saveErrors · turbopackIgnore ทุก path ไฟล์แบบ dynamic (ไม่งั้น build จะรวมทั้งโปรเจกต์
  รวม media/ เข้า output ของ server — ตรวจ .nft.json แล้วไม่มี media/.cache/.env)
  · ตรวจ: fake fetch + ภาพที่สร้างเอง 32 เคสผ่าน · บันทึกจริงผ่าน dev 1 ครั้ง (mom → 600×400, 15KB) แล้วลบไฟล์ทดสอบทิ้ง
  แชททดสอบผ่าน 7/7 (70 เคส + route 15 เคส + กดจริงใน Chrome 3 ครั้ง → ลบไฟล์ทดสอบแล้ว)
  · ทำใน 4.3.2: รับเฉพาะ image/jpeg|png|webp (ตอนนี้รับ svg ด้วย) · fetch แบบ redirect "manual" ตรวจ Location ก่อนตาม ·
    อ่าน body แบบ stream ตัดที่ 20MB · ภาพที่บีบยากอาจเกิน 60KB ที่ q50 (ปก 1000px ทดสอบ noise ได้ 118KB) → เตือนใน UI
  (commit 00aab9e)
- 4.3.2: media-manifest.schema เพิ่ม needsAi?: id[] (ห้ามซ้ำ, ไม่บังคับ — manifest เดิมยังผ่าน) · image-manifest-store.server.ts
  (ย้ายการอ่าน/เขียน manifest มาที่เดียว: update() = คิวต่อไฟล์ (Map ตาม path) → ตรวจ schema → tmp(uuid) + rename,
  rollback ได้ · formatManifest 1 บรรทัดต่อรายการ เรียงตาม id, needsAi เขียนเมื่อมีรายการ) · image-actions.server.ts
  (reuse: เฉพาะคำศัพท์ → words[คำ] = ภาพที่มีอยู่ + เอาออกจาก needsAi · setNeedsAi: เพิ่ม/ลบ ทำซ้ำได้ผลเดิม)
  · route POST /api/dev/images/actions (dev-only 404, rejectCrossSiteJson, หา item จาก content จริง · 409 image_not_found,
  422 not_vocab) · save-image: ใช้ store กลาง, บันทึกภาพแล้วเอาคำออกจาก needsAi, รับเฉพาะ image/jpeg|png|webp,
  redirect: "manual" ตรวจ Location ก่อนตามทีละขั้น (≤ 3), อ่าน body แบบ stream ตัดที่ 20MB
  · data loader อ่าน manifest ผ่าน store + needsAi ต่อรายการ + loadExistingImages() · panel: เลือกภาพที่มีอยู่ให้ใช้ร่วม
  (เฉพาะคำศัพท์ และไม่แสดงภาพปัจจุบันของคำ), ปุ่มทำเครื่องหมาย/ยกเลิกภาพ AI (aria-pressed), เตือนเมื่อไฟล์ > 60KB
  · รายการคำ: ไอคอน "รอภาพ AI" · i18n · ทดสอบ temp dir 30 เคส (+ ชุดเดิม 32/36 ยังผ่าน) — เจอบั๊กคิวแยกกันเมื่อมี store หลายตัว
  ชี้ไฟล์เดียวกัน → แก้แล้ว · ลองจริงผ่าน dev + Chrome แล้วลบไฟล์ทดสอบ
  · ข้อควรรู้: แก้ schema หลายไฟล์ระหว่าง dev แล้ว route ได้ module เก่า (500 "safeParse of undefined") → รีสตาร์ต npm run dev
  แชททดสอบผ่าน 7/7 (63 เคส + route 14 เคส + Chrome) → ลบไฟล์ทดสอบแล้ว
  · ทำใน 4.3.3: ช่อง reuse ให้เลือกเฉพาะภาพคำศัพท์ (images/vocab/ — ตอนนี้มีภาพปกสถานที่ด้วย และ API ก็รับ)
  · ภายหลัง: thumbnail ในช่อง reuse ต้องมีทางเสิร์ฟไฟล์ใน media/ ตอน dev (ยังไม่มี)
- 4.3.3: vocab-voice.server.ts (setVoice: คิวต่อไฟล์ → แทนค่าเฉพาะ "voice" ของคำนั้นในข้อความไฟล์ (รูปแบบเดิมคงอยู่ diff 1 บรรทัด)
  → parse + vocabFileSchema + เทียบว่าข้อมูลอื่นเหมือนเดิมทุกอย่าง → เขียน · ค่าเดิมอยู่แล้ว = ไม่เขียน changed:false)
  · atomic-write.server.ts (tmp + rename, ลองใหม่เมื่อ EPERM/EACCES/EBUSY — Windows rename ทับไฟล์ที่ request อื่นเปิดอ่าน
  อยู่แล้วพัง, ลบ tmp เมื่อพัง) ใช้ทั้ง vocab และ image-manifest · action "voice" ใน POST /api/dev/images/actions
  (เฉพาะคำศัพท์ — สถานที่ 422 not_vocab · stage ใช้ได้เพราะหา item จากบทจริงก่อน) · reuse รับเฉพาะภาพ images/vocab/
  (422 not_vocab_image) + รายการ reuse ไม่แสดงภาพสถานที่ (loadVocabImages) · panel: ปุ่ม ชาย/หญิง (aria-pressed = เสียงปัจจุบัน)
  แสดงเมื่อคำมีภาพแล้ว · i18n · ทดสอบ API 8 เคส + ยิงพร้อมกัน 24 ครั้ง (ก่อนแก้เจอ 500 + tmp ค้าง → แก้แล้ว) + manifest ชั่วคราว
  → คืนไฟล์ทดสอบแล้ว
  แชททดสอบผ่าน 9/9 (UI + API 7 เคส + ยิงพร้อมกัน 20 ครั้ง) → ลบภาพ/manifest ทดสอบแล้ว
- 4.4: หน้า src/app/[locale]/(marketing)/credits/page.tsx (ไม่ต้อง login, prerender ตอน build) · features/media/image-credits.server.ts
  (อ่าน image-manifest ด้วย readFileSync — Cache Components: readFile แบบ async ทำ build พัง "uncached data during prerendering"
  · ไม่มีไฟล์ = ยังไม่มีภาพ · จัดหมวดตามโฟลเดอร์ vocab/scenes/places/characters/อื่นๆ เรียงตาม id)
  · แสดงตามที่มา: pixabay (ผู้สร้าง + ลิงก์หน้าภาพ), ai (เครื่องมือ), own, other (ผู้สร้าง + ลิงก์ + license) + หมายเหตุ Pixabay license
  · เครดิตเสียง: Google Cloud TTS + Kokoro-82M (Apache 2.0) — ตอนนี้แสดงทั้ง 2 ระบบที่รองรับ
  · ลิงก์ "เครดิตภาพและเสียง" ใน footer · i18n · build ผ่าน
  · ทำใน 5.4: generate-audio บันทึก provider ที่ใช้จริงลง audio-manifest แล้วให้ /credits แสดงเฉพาะระบบที่ใช้จริง
  · ข้อควรรู้: เพิ่ม/เปลี่ยนภาพแล้ว production ต้อง build ใหม่หน้า /credits ถึงจะอัปเดต (dev เห็นทันที)
  แชททดสอบผ่าน 8/8 (ลิงก์ footer + คีย์บอร์ด, ว่าง/5 ภาพทุกที่มา, en, มือถือ 375px + dark, contrast AA, manifest เสีย → 500, build)
  · ค้างตรวจภายหลัง (ของเดิม ไม่ใช่ 4.4): dev overlay เตือน "Encountered a script tag while rendering React component" จาก theme-provider.tsx
- 5.1: src/lib/tts/tts-provider.ts — สัญญากลาง TtsProvider { id, synthesize(request, {signal}) → { data: Uint8Array, mimeType: "audio/mpeg" } }
  · TtsRequest { text (อังกฤษล้วน ไม่ใช่ SSML), voice (จาก voices.json — provider เลือกชื่อเสียงของตัวเอง), speakingRate }
  · ค่าคงที่ NORMAL 1 / SLOW 0.8 / MIN 0.75, MAX_TTS_TEXT_LENGTH 500 (= audio-manifest) · parseTtsRequest (trim, ว่าง/ยาวเกิน/ตัวควบคุม/
  rate นอก 0.75–1 → TtsError invalid_request) · TtsError code: invalid_request/auth/quota_exceeded/rate_limited/unavailable/
  bad_response (retryable เฉพาะ rate_limited/unavailable + retryAfterMs) · billableCharacters (นับ code point หลัง trim)
  · synthesizeWithRetry (ตรวจก่อนส่ง, backoff เท่าตัว + retryAfterMs, เพดาน 30 วิ, abort, onRetry, sleep ฉีดได้ตอนทดสอบ)
  · env.server ใช้ TTS_PROVIDERS จากที่เดียวกัน · ไม่มี server-only/secret และ import alias แบบ type เท่านั้น
  → ทดสอบด้วย node (type stripping) ตรงได้ · ห้ามใช้ parameter property ในไฟล์นี้ (node ตัด type ไม่ได้)
  · ทดสอบเอง 19 เคส (scratchpad)
  แชททดสอบผ่าน (มีข้อเสนอ 3 ข้อ → ทำแล้ว: speakingRate ที่ไม่ใช่ตัวเลขบอกเหตุผลเป็นไทย · retryAfterMs ที่เป็น NaN ไม่ทำให้รอ NaN ·
  กันตัวควบคุม Unicode, zero-width และตัวขึ้นบรรทัด U+2028/U+2029 ด้วย) → สคริปต์ของแชททดสอบผ่าน 52/52 ·
  ข้อความ Stage 1 (คำ + ประโยคตัวอย่าง 320 ข้อความ) ผ่านการตรวจทั้งหมด
  · ข้อควรรู้: เครื่องมือแก้ไฟล์แปลง backslash-u ในข้อความเป็นตัวอักษรจริง — regex ที่มี escape แบบนี้ให้เขียนผ่านสคริปต์แล้วตรวจ byte
  · ตัดสินใจใน 5.2: spec "Tech stack" ระบุเสียง Google Chirp 3 HD แต่ voices.json ใช้ Neural2/WaveNet — ผู้ใช้เลือก "เอาที่ฟรี" (ดู 5.2)
  · ข้อควรรู้: เปลี่ยน voice หลังสร้างเสียงแล้ว (เฟส 5) ต้องสร้างเสียงคำนั้นใหม่ — ให้ generate-audio ตรวจ voice เทียบกับ audio-manifest
- 5.2: ผู้ใช้สั่ง "เอาที่ฟรี + ตรวจตอนเสร็จว่าใช้ไม่เกินโควตาฟรี" → ใช้ Chirp 3 HD (ตรงกับ spec/api-keys.md · แหล่งข้อมูลราคาตรงกันว่าฟรี
  1 ล้านตัวอักษร/เดือน เกินแล้ว ~30 USD/ล้าน · WaveNet/Neural2 ตัวเลขฟรีแต่ละแหล่งไม่ตรงกัน และ WaveNet เป็นรุ่นเก่า)
  · ประมาณการ: Stage 1 = 12,876 ตัวอักษร (160 คำ + ประโยค × ปกติ/ช้า) · ทั้งคอร์ส 6,000 คำ ≈ 0.48 ล้าน + บทสนทนา
  → TTS_MONTHLY_CHAR_LIMIT 900,000 ต่ำกว่าโควตาฟรี · 5.4 ต้องนับยอดสะสมต่อเดือน (รวมทุกครั้งที่รัน) ไม่ใช่แค่ต่อครั้ง
  · voices.json: เปลี่ยนชื่อเสียง Google ทั้ง 10 เป็น en-US-Chirp3-HD-* เพศเดิม (Aoede/Charon/Kore/Puck/Leda/Fenrir/Zephyr/
  Umbriel/Gacrux/Sadaltager) — Chirp 3 HD ไม่มีเสียงเด็กจริง ชื่อเด็ก/วัยรุ่น/ผู้สูงอายุเลือกจากลักษณะเสียง → ให้ผู้ใช้ฟังตัดสินใน 5.5
  · src/lib/tts/google-tts.server.ts: POST v1/text:synthesize (key ใน header X-Goog-Api-Key ไม่อยู่ใน URL, languageCode จากชื่อเสียง,
  MP3 + speakingRate, timeout 30 วิ) · แปลง error: API_KEY_INVALID/401/403 → auth, 429 → rate_limited (+Retry-After),
  5xx/network/timeout → unavailable, 400 อื่น → invalid_request, ไม่มี audioContent/ไม่ใช่ MP3/ใหญ่ผิดปกติ → bad_response ·
  ผู้ใช้สั่งหยุด (signal) → AbortError ไม่ใช่ TtsError · ข้อความ error ไม่มี key · fetch ฉีดได้ (ทดสอบไม่ต้องมี key)
  · เครดิตเสียงในหน้า /credits เปลี่ยนเป็น "Chirp 3: HD" · docs/api-keys.md เพิ่มตัวเลขโควตา + ประมาณการ
  · ทดสอบเอง 17 เคส (fetch จำลอง ผ่าน jiti ที่มีใน node_modules: alias "@" + "server-only" → ไฟล์ว่าง)
  · ยังไม่ได้ลองเรียก Google จริง (GOOGLE_TTS_API_KEY ยังว่าง) → ลองจริงตอน 5.5 หลังผู้ใช้ใส่ key
  · ข้อมูลจากเว็บ (ธ.ค. 2026) บอกว่า Chirp 3 HD รองรับ speakingRate แล้ว แต่บางหน้าของ Google ยังเขียนว่าไม่รองรับ → ยืนยันตอนลองจริง
  แชททดสอบผ่าน (มีข้อเสนอ 2 ข้อ → ทำแล้ว: ปิด key เป็น *** ถ้า Google ส่ง key กลับมาในข้อความ error · ผู้ใช้สั่งหยุดระหว่างอ่าน
  body → AbortError ไม่ใช่ bad_response/TtsError) → สคริปต์ของแชททดสอบผ่าน 42/42 + เคสใหม่ 3 เคส
- 5.3: src/lib/tts/kokoro-tts.server.ts — Kokoro-FastAPI POST {KOKORO_URL}/v1/audio/speech body { model: "kokoro", input, voice
  (voice.kokoro.voice), response_format: "mp3", speed, stream: false } (ค่าเริ่มต้นของ stream คือ true → ต้องส่ง false)
  → ตัวไฟล์ MP3 ตรงๆ · timeout 90 วิ (CPU ช้า) · error: 401/403 → auth, 429 → rate_limited, 5xx/ต่อไม่ติด/หมดเวลา → unavailable
  (ข้อความบอกให้เปิด Docker), 400/404/422 → invalid_request (ดึง detail ของ FastAPI มาแสดง), ไม่ใช่ MP3/ว่าง/ใหญ่เกิน 5MB → bad_response
  · ย้าย looksLikeMp3, retryAfterMsFrom, MAX_TTS_AUDIO_BYTES ไป tts-provider.ts ให้ Google/Kokoro ใช้ร่วม
  · src/lib/tts/tts.server.ts createTtsProvider(env = serverEnv.tts) เลือกตาม TTS_PROVIDER
  · ข้อมูล API อ่านจาก README + schemas.py ของ Kokoro-FastAPI (ธ.ค. 2026) · โมเดล Kokoro-82M ใช้ Apache 2.0
  · ทดสอบเอง 16 เคส (fetch จำลอง) + HTTP server จำลองจริง + พอร์ตที่ปิด · ชุดทดสอบ 5.1/5.2 เดิมยังผ่าน
  · ยังไม่ได้ลองกับ Kokoro จริง (เครื่องนี้ไม่มี Docker) — ถ้าจะใช้ Kokoro ต้องติดตั้ง Docker Desktop ก่อน
  แชททดสอบผ่าน (มีข้อเสนอ 1 ข้อ → ทำแล้ว: อ่านไฟล์เสียงทีละ chunk หยุดทันทีเมื่อเกิน 5MB + cancel body ก่อนโยน error ·
  body ขาดกลางทาง → unavailable) → สคริปต์ของแชททดสอบ 5.3 ผ่าน 34/34, 5.2 42/42, 5.1 52/52 + เคส stream ใหม่ 4 เคส
- 5.4.1: ผู้ใช้อนุมัติเพิ่ม tsx (devDependency ^4.23.15 — lock +519 บรรทัดเพราะ esbuild ทุกแพลตฟอร์ม) · npm script
  `audio:generate` = tsx --conditions=react-server --env-file-if-exists=.env.local scripts/generate-audio.ts
  · src/features/audio/audio-plan.ts (pure): planVocabAudio (คำละ 4 ไฟล์ audio/{words,sentences}/{normal,slow}/<word-id>.mp3,
  voiceId ตาม field voice → female-main/male-main) · diffAudioPlan เทียบ audio-manifest: ไม่มี → new, ตรงแต่ไฟล์หาย → missing
  (path เดิม), ข้อความ/เสียง/speed เปลี่ยน → changed เป็น version ใหม่ (.v2, .v3 — ไม่เขียนทับ ตาม spec R2 immutable), ที่ไม่อยู่ในแผน
  → orphans (รายงานเฉย ไม่ลบ) · checkMonthlyQuota (เท่ากับ limit พอดีผ่าน)
  · src/lib/tts/tts-usage.server.ts: ยอดสะสม .cache/tts-usage.json { "YYYY-MM": { google, kokoro } } เดือนตามเวลาแปซิฟิก
  (Google นับรอบเดือนแบบนั้น) · นับเฉพาะเครื่องนี้ → ยอดจริงดูที่ Google Cloud Billing
  · env.server: แยก ttsSettingsSchema (ไม่บังคับ key) ให้ --dry-run ทำงานได้แม้ยังไม่มี key (แสดงเหตุผลที่ยังสร้างจริงไม่ได้)
  · ย้าย atomic-write.server.ts → src/lib/ (ใช้ร่วม image-picker + ยอดใช้ TTS)
  · scripts/generate-audio.ts: --dry-run [--stage 1|01-baby] แสดงจำนวนไฟล์ตามสถานะ, ตัวอักษร, ยอดเดือนนี้/limit, หลังรันเหลือ/เกิน
  · exit 0 ปกติ, 2 = จะเกินโควตา, 1 = error/ไม่ใส่ --dry-run (สร้างจริงมาใน 5.4.2) · Kokoro ไม่นับโควตา
  · ผล dry-run ตอนนี้: Stage 1 = 640 ไฟล์ 12,876 ตัวอักษร · 0/900,000 → เหลือ 887,124
  · ข้อควรรู้: package.json ไม่ใช่ ESM → tsx แปลง .ts เป็น CJS, top-level await ใช้ไม่ได้ (ทดสอบใช้ .mts)
  · ทดสอบเอง: unit 10 เคส + สคริปต์ 9 สถานการณ์ (manifest/usage ชั่วคราวแล้วลบ) · build ผ่าน
  แชททดสอบผ่าน (มีข้อเสนอ → ทำแล้ว: tts-usage add() มีคิวต่อไฟล์ — เดิมเรียกพร้อมกัน 10 ครั้งยอดเหลือ 1 · ตอนนี้ 20 ครั้งจาก 2 store
  = 20) → unit ของแชททดสอบ 39/39 · หมายเหตุ: ไม่ใส่ --dry-run ตอนยังไม่มี key จะเห็น EnvError ก่อนข้อความ "มาใน 5.4.2" (exit 1 เหมือนกัน)
- 5.4.2: ผู้ใช้เลือก ffmpeg-static (devDependency 5.3.0, ffmpeg 6.1.1, GPL — ใช้ในเครื่อง dev เท่านั้น · binary ~80MB ใน node_modules)
  · src/lib/tts/audio-postprocess.server.ts normalizeMp3: ffmpeg ผ่าน stdin/stdout · silenceremove หัว + areverse + silenceremove
  (= ตัดท้าย) เหลือ 50ms · loudnorm I=-16 TP=-1.5 LRA=11 · mono 24kHz 48kbps · ลบ metadata/ID3 · timeout 30 วิ · abort ได้ ·
  ผลไม่ใช่ MP3 → AudioProcessError · ลองแล้ว: 1.83s (เงียบ 0.5 + เสียง 0.6 + เงียบ 0.7) → 0.74s, -16.5 LUFS
  · src/features/vocab/vocab-audio-fields.ts applyVocabAudioFields: แทนค่า/แทรกบรรทัด audio* ก่อน "stage" ของคำนั้น (ย่อหน้าเดิม)
  + ตรวจ parse/schema/ข้อมูลอื่นเหมือนเดิม (เทียบแบบเรียง key)
  · audio-plan: vocabFieldForPath, currentVocabAudio (เฉพาะไฟล์ที่มีจริง), formatAudioManifest (1 บรรทัด/ไฟล์ เรียง path), upsertAudioEntry
  · atomic-write รับ Uint8Array ได้ · scripts/generate-audio.ts สร้างจริง: เช็กโควตาก่อนเริ่ม + ก่อนทุกไฟล์ → synthesizeWithRetry →
  บวกยอดทันที (provider คิดเงินแล้ว) → ffmpeg → เขียน media/audio + manifest ทีละไฟล์ → จบรอบ/หยุด: ใส่ path ลงไฟล์คำศัพท์
  · ข้อผิดพลาด: auth/quota_exceeded/ลองใหม่ครบแล้วยังล่ม → หยุดทั้งรอบ · invalid_request/ffmpeg พัง → ข้ามไฟล์นั้น รายงานท้ายรอบ
  · --limit N (ลองฟังก่อน) · --delay ms (ค่าเริ่มต้น 250) · Ctrl+C หยุดหลังไฟล์ปัจจุบัน (กดซ้ำออกทันที) · exit 0/1/2/130
  · ทดสอบเองด้วย server ปลอมแบบ Kokoro (TTS_PROVIDER=kokoro): --limit 8 (503 ครั้งเดียว → ลองใหม่สำเร็จ) · เต็ม 632 ไฟล์ (422 ที่
  ประโยค grandma → ข้าม 2 ไฟล์ exit 1) · รันซ้ำเหลือ 2 · แก้ข้อความใน manifest → mom.v2.mp3 + ไฟล์คำศัพท์ชี้ .v2 · ลบไฟล์ → สร้างที่ path เดิม
  · ไฟล์คำศัพท์ +638 บรรทัด (audio* เท่านั้น) ผ่าน schema · google ไม่มี key → EnvError ไม่เรียกเน็ต · คืนไฟล์ทดสอบทั้งหมดแล้ว
  · ยังไม่ได้ทดสอบ Ctrl+C อัตโนมัติ (Windows ส่ง SIGINT จากสคริปต์ไม่ได้) → ลองด้วยมือตอน 5.5
  แชททดสอบผ่าน 10/10 (server ปลอมของเขาเอง · Ctrl+C จำลองด้วย process.emit("SIGINT") → หยุด 8/161 exit 130 · ยังไม่ได้ลองกดซ้ำ)
  มีข้อเสนอ 2 ข้อ → a ทำแล้ว: ไฟล์คำศัพท์ลบ field เสียงที่ชี้ไฟล์ที่ไม่มีจริง (หาย/สร้างไม่สำเร็จ/หยุดกลางคัน) — applyVocabAudioFields
  รับ null = ลบบรรทัด · ลองแล้ว: ลบ 2 ไฟล์ + server ล่ม → 2 บรรทัดหาย ไฟล์ยังผ่าน schema → server กลับมา → บรรทัดกลับมา
  · b ไม่ทำ: เงียบหัวท้ายรวม ~0.14s (เหลือ 50ms ตั้งใจกันพยัญชนะขาด + encoder delay ของ mp3) ฟังแล้วไม่ต่าง
- 5.5: Google TTS ใช้ไม่ได้ — Free Trial บังคับใส่บัตร (ผู้ใช้ไม่มีบัตรเครดิต/เดบิต) → ผู้ใช้เลือก Kokoro (เทียบ ElevenLabs แล้ว:
  ฟรี 10k credit/เดือน ห้ามเชิงพาณิชย์ ไม่พอแม้ Stage 1) · โค้ด Google ยังอยู่ — มีบัตรเมื่อไรสลับ TTS_PROVIDER=google แล้วสร้างใหม่ได้
  · ติดตั้ง Docker Desktop 4.101.0 แบบ All-users (Per-user ล้มเพราะไม่มี Virtual Machine Platform) + WSL 3.0.5 (ผู้ใช้ติดตั้งเอง)
  · Kokoro: docker run -d --name kokoro -p 127.0.0.1:8880:8880 --restart unless-stopped ghcr.io/remsky/kokoro-fastapi-cpu:latest
  (ผูก 127.0.0.1 เท่านั้น · เปิดเองเมื่อเปิด Docker Desktop) · มีเสียง 72 ตัว ครบ 10 ตัวที่ voices.json ใช้
  · .env.local: TTS_PROVIDER=kokoro (แก้บรรทัดเดียว)
  · ผู้ใช้ฟัง mom 4 ไฟล์แล้ว "โอเค" → สร้างเต็ม Stage 1: 640/640 ไฟล์ ไม่มี retry/ไม่สำเร็จ · ~4 ไฟล์ใน 8 วิ · รวม 6.8 MB
  · content/audio-manifest.json (ใหม่ 640 บรรทัด) · content/vocab/01-baby.json +640 บรรทัด (audio* ทุกคำ) · dry-run ซ้ำ = ต้องสร้าง 0
  · ยอดใช้: Kokoro 12,876 ตัวอักษร (ฟรี ไม่มีโควตา) · Google 0 → ไม่มีค่าใช้จ่าย (ตอบคำสั่งผู้ใช้ "ตรวจว่าไม่เกินที่ฟรี")
  · เว็บจริง (Vercel) ไม่ต้องใช้ Docker/Kokoro — เล่นไฟล์ mp3 จาก R2 (เฟส 11) · ต้องเปิด Docker เฉพาะตอนสร้างเสียงใหม่
  · หน้าฟังตรวจ 160 คำ: ไฟล์ HTML ชั่วคราวใน scratchpad (ไม่อยู่ในโปรเจกต์)
  แชททดสอบผ่าน 9/9 (ตรวจครบ 640 ไฟล์) + ข้อเสนอความดังไม่เท่ากัน (-23.8 ถึง -15.9 LUFS, ±1 LU แค่ 267 ไฟล์ เพราะ peak ของ Kokoro สูง
  → loudnorm ชนเพดาน TP) → ทำแล้ว: ใส่ acompressor (threshold -24dB ratio 4 makeup 2) ก่อน loudnorm + เพิ่ม --force
  (สร้างใหม่ทับ path เดิม เฉพาะก่อนอัปโหลด R2) → สร้างใหม่ 640 ไฟล์: -21.5 ถึง -15.6 เฉลี่ย -16.8, ±1 LU 486, เบากว่า -20 เหลือ 3
  (ประโยค tummy/peekaboo/wet) · ทดสอบซ้ำผ่าน · ลอง compressor แรงกว่า (-30dB ratio 6) ดีขึ้นแค่ ~1.5 dB แต่เสียงแบน → ไม่ใช้
  · ข้อเสนอรอบ 2 ทำแล้ว: comment ตรงผลจริง · loudnorm TP -1.5 → -2 (mp3 ทำ peak เพิ่ม ~0.7 dB · ตอนนี้ไม่มี clipping จึงไม่สร้างใหม่ —
  มีผลกับไฟล์ที่สร้างรอบถัดไป) · ยอดใช้ Kokoro เดือนนี้ 25,752 ตัวอักษร (2 รอบ) · Google 0
  · ค้าง: ถ้าผู้ใช้ฟังแล้ว tummy/peekaboo/wet เบาชัดเจน ค่อยแก้เฉพาะ 3 ไฟล์ (หน้าเทียบก่อน/หลังใน scratchpad)
- 6.1: ผู้ใช้อนุญาตสร้างโฟลเดอร์นอกโครงสร้าง 2 ที่ (dev-only — บันทึกใน spec แล้ว): src/app/api/dev/media/[...path]/ และ src/app/[locale]/dev/audio-check/
  · features/media/media-url.ts mediaUrl(path) (base R2 → /api/dev/media ตอน dev → null ใน production ที่ยังไม่ตั้ง) + isMediaPath
  · route GET /api/dev/media/<path>: production 404 · รับเฉพาะ images|audio/…/<id>.webp|mp3 + ตรวจอยู่ใต้ media/ · Range (206/416)
    · Cache-Control no-store
  · features/audio/audio-player.ts: <audio> ตัวเดียวทั้งหน้า · play() หยุดเสียงเดิม (pause + ลบ src + load) แล้วเล่นตั้งแต่ต้น ·
    generation + activeSrc กัน event/AbortError ของเสียงเก่า · error: not_allowed/not_found/network/unknown · stop()/stopAllAudio()
    (ให้ปุ่มไมค์ 6.3 เรียก) · rate + preservesPitch (บทสนทนา 0.85) · use-audio-player.ts (useSyncExternalStore)
  · audio-button.tsx: ลำโพง/เต่า 48px รูปวงกลม, aria-label "ฟัง: <คำ>"/"ฟังช้า: <คำ>" + title, spinner ตอนโหลด
    (motion-reduce หยุดหมุน), ปุ่มสีเข้มตอนเล่น, error = ไอคอน + ข้อความไทย role=alert, ไม่มีไฟล์ → disabled
  · หน้า /dev/audio-check: 8 คำ (หญิง 4 ชาย 4) คำละ 4 ปุ่ม + แบบบทสนทนา 0.85 + ไฟล์ที่ไม่มี + ไม่มี path + ปุ่มหยุดทั้งหมด/สถานะ
  · i18n audio.* + devAudioCheck.* · ทดสอบเอง: unit ตัวเล่น 14 เคส (ตัวปลอม) + route 10 เคส + หน้า th/en · build ผ่าน
  แชททดสอบผ่าน 11/11 (route + Range/traversal หลายแบบ, คลิกจริงใน Chrome, ไม่ซ้อน, คีย์บอร์ด, contrast AA, unit 29 เคส)
  ข้อเสนอ → ทำแล้ว: (a) ปุ่มไม่มีไฟล์ aria-label = "ยังไม่มีไฟล์เสียง: <คำ>" (b) ฟัง event pause จากนอกโค้ด (หูฟังหลุด/ปุ่ม media/
  สายเข้า) → idle — ไม่นับ pause ตอนเล่นจบ (el.ended) และตอนเปลี่ยนเสียง (paused = false แล้ว) (c) not_found บอก "กดอีกครั้งเพื่อลองใหม่"
  · (d) CSP media-src/img-src ใส่โดเมนจาก NEXT_PUBLIC_MEDIA_BASE_URL ให้อยู่แล้ว (security-headers.ts) — เฟส 11 แค่ตั้ง env
  · หลังแก้: unit ของผม 17/17 + ของแชททดสอบ 29/29
- 6.2: ผู้ใช้เลือก (1) Stage 1–3 การ์ดซ่อนตัวหนังสือ กด "ดูคำ" ได้ · Stage 4+ (มี READ) แสดงเลย (2) ใช้หน้า dev เดิม → ย้าย
  src/app/[locale]/dev/audio-check → dev/ui-preview (git mv · i18n devAudioCheck → devUiPreview · spec โครงสร้างแก้แล้ว)
  · vocab-card-data.ts: VocabCardData (id, word, thaiMeaning, thaiPhonetic, exampleSentence, audio 4 path, image path/ขนาด) — ไม่ส่ง
  field ที่ไม่แสดง (ipa, tags …) · ภาพจาก word.imageId หรือ manifest.words[id] · vocabTextMode(stage)
  · vocab-cards.server.ts loadVocabCards(stage, ids?) (readFileSync, เรียงตาม ids, id ไม่มีจริงข้าม, path.basename กันออกนอก content/vocab)
  · vocab-card.tsx: ภาพ 4:3 (next/image unoptimized จาก mediaUrl) / placeholder ไอคอน + "ยังไม่มีภาพ" (+ คำ เฉพาะตอนแสดงตัวหนังสือ —
    spec ให้ placeholder มีคำ แต่โหมดซ่อนต้องไม่เฉลย) · ปุ่มฟังคำ ลำโพง/เต่า · ปุ่ม "ดูคำ/ซ่อนคำ" (lg 48px, aria-expanded/controls)
    · คำ text-4xl lang=en · ประโยคตัวอย่าง + ปุ่มฟัง · ช่อง actions (ไมค์ 6.3) · key={card.id} รีเซ็ต "ดูคำ" เมื่อเปลี่ยนคำ
  · หน้า /dev/ui-preview: การ์ด mom (โหมดซ่อน) + dad (โหมดแสดง) + ส่วนปุ่มฟังเดิม · i18n vocab.* + devUiPreview.*
  · ข้อควรรู้: เพิ่ม namespace ใน messages แล้ว dev server เก่าค้างข้อความเก่า (MISSING_MESSAGE) → ปิด process เก่าแล้วเปิดใหม่
  · ทดสอบเอง: unit data/loader + หน้า th/en (ข้อความครบ, ซ่อน/แสดงถูก) · build ผ่าน
  แชททดสอบรอบแรก "ไม่ผ่าน": โหมดซ่อนยังเฉลยคำ/ประโยคผ่าน tooltip (title/aria-label) ของปุ่มฟัง → แก้: ตอนซ่อนใช้ป้ายกลาง
  "ฟัง: คำนี้" / "ฟัง: ประโยคตัวอย่าง" · alt ภาพตอนซ่อน "ภาพคำศัพท์" · คำใน placeholder lang=en · loadVocabCards ตัด id ซ้ำ
  → ทดสอบซ้ำผ่าน (DOM ของการ์ดนอกส่วน hidden ไม่มีคำ/ประโยค) · ยังไม่ได้ลองบนมือถือจริง (จำลองกว้าง 375/320 ไม่ล้น)
- 6.3: features/speech — speech-recognizer.ts (abstraction เผื่อ Azure · Web Speech: en-US, interimResults, continuous false,
  maxAlternatives 3 · error no-speech/not-allowed/audio-capture/network → no_speech/not_allowed/no_mic/network · aborted ไม่รายงาน ·
  onEnd ครั้งเดียว · start ใหม่ abort อันเก่า) · mic-state.ts (reducer: idle → requesting-permission → preparing → ready → listening →
  processing → result | error · event ผิดจังหวะถูกทิ้ง · END ไม่มีข้อความ = no_speech) · use-speech-recognition.ts (stopAllAudio ก่อน
  · getUserMedia (สิทธิ์ + แถบระดับเสียง) · onaudiostart → +300ms → บี๊บ (Web Audio) → ready · เงียบ 1.5 วิหลังข้อความล่าสุด → stop ·
  ready แล้วไม่พูด 8 วิ → no_speech · ทีละ instance ทั้งหน้า (module-level abort) · unmount → abort + ปิด track) ·
  mic-level-meter.tsx (AnalyserNode RMS, 7 แท่ง, role=meter) · mic-button.tsx (72px: idle ไมค์ขอบ primary · ขอสิทธิ์/ตรวจ = หมุน ·
  เตรียม = นาฬิกาทราย · พูดได้เลย = เขียว · กำลังฟัง = primary + pulse (motion-safe) + แถบระดับ + ข้อความ interim · ผล "ได้ยินว่า …"
  · error ไทย + ไอคอน · กดระหว่างฟัง = หยุดแล้วตรวจ · onResult ส่ง transcript + alternatives ให้ 6.4)
  · หน้า /dev/ui-preview: ไมค์ในการ์ด mom + ส่วน "ปุ่มไมค์ (6.3)" แสดงผลที่ส่งออกมา · i18n speech.*
  · ทดสอบเอง: unit 19 เคส (reducer + recognizer ตัวปลอม) · หน้า th/en · พูดจริงต้องใช้ไมค์ → ผู้ใช้/แชททดสอบลองเอง
  แชททดสอบรอบแรก "ไม่ผ่าน" (ใช้ getUserMedia/SpeechRecognition ปลอมในหน้า): ปุ่ม disabled ตอน busy ทำ focus หลุดไป body
  → กดหยุดด้วยคีย์บอร์ดไม่ได้ → แก้: aria-disabled + onClick return ตอน busy (ห้ามใช้ disabled กับปุ่มที่สถานะเปลี่ยนระหว่างใช้งาน)
  · ข้อเสนอทำแล้ว: audio-player onBeforeAudioPlay → กดฟังเสียงระหว่างไมค์เปิด = ยกเลิกไมค์ก่อน · แถบระดับเสียงตั้งแต่ "พูดได้เลย" ·
  NotReadableError → mic_busy ("ไมค์ถูกโปรแกรมอื่นใช้อยู่") · ค้างไป 6.4: Activity เก็บผลเก่าไว้เมื่อกลับมาหน้าเดิม → RESET ตอนซ่อน
  → ทดสอบซ้ำผ่าน · ยังรอผู้ใช้ลองพูดจริง/กด Block/ดูไอคอนไมค์บนแท็บ
- 6.4: fuzzy-match.ts — normalize (ตัวเล็ก, ตัด ' และเครื่องหมาย, เลข 0–20 → คำ) · คะแนน = max ของ: ความเหมือนตัวอักษร
  (Levenshtein, เทียบแบบตัดช่องว่างด้วย: peekaboo = peek-a-boo), Soundex ทุกคำตรง → 85 (mom/mum/mam), มีคำเป้าหมายในสิ่งที่พูด → 90
  · ใช้ทุก alternatives (3) × คำตอบที่ยอมรับ · เกณฑ์ผ่าน 80% (SPEECH_PASS_THRESHOLD) — ผู้ใช้ยืนยัน 2026-12-03
  · speech-check-state.ts (pure): attempts, last, outcome passed/failed/unavailable, skipped · กติกาตาม spec ข้อ 4
  · speech-check.tsx: feedback ถูก (เขียว ✓ "ถูกต้อง! ได้ x%") / ผิด (แดง ✕ "ยังไม่ตรง" + ระบบได้ยิน vs คำที่ถูก + ปุ่มฟังที่ถูก ปกติ/ช้า)
    · "พูดแล้ว n/3 ครั้ง" · ปุ่ม "ข้ามข้อนี้" · ครบ 3 ครั้ง/ข้าม → "จะไปอยู่ในทบทวนพรุ่งนี้" · ไม่มีไมค์ → ข้าม = unavailable (6.5 ไปโหมดกดเลือก)
    · "ไปต่อ" → onDone({ outcome, attempts, score }) ไม่ข้ามเอง · repeat: ไมค์สีฟ้า ไม่ตรวจ → "ไปต่อ" (practiced)
  · MicButton: mode (check primary / repeat sky), onError, onStart · use-speech-recognition RESET ตอน unmount/ซ่อน (Activity)
  · การบันทึกข้อที่ไม่ผ่านเข้าทบทวนพรุ่งนี้: ผู้เรียกทำจาก onDone (6.5 เก็บผล · AnswerLog/ทบทวน เฟส 10)
  · หน้า /dev/ui-preview: การ์ด mom มีข้อพูดคำ "mom" · ส่วน "ข้อพูด (6.4)" = ประโยค dad แบบตรวจ + แบบพูดตาม + log onDone
  · ทดสอบเอง: fuzzy 17 คู่ + กติกา 12 เคส + ชุดเดิม (mic 19, แชททดสอบ 35) · หน้า th/en
  แชททดสอบรอบแรก "ไม่ผ่าน" 2 จุด → แก้: (1) fuzzy หลวมเกิน (man/money/date/coat ผ่านด้วย Soundex 85 · "mom dad baby" ผ่านด้วย contains ·
  เปลี่ยนคำหลักในประโยคยังได้ 92) → เขียนใหม่: เสียงพ้องเฉพาะยาวเท่ากัน + ตัวแรกตรง + ต่าง 1 ตัว + Soundex ตรง · contains ได้คำเกิน ≤ 1 ·
  ประโยค = weighted word edit distance (คำเนื้อหาผิด/หาย 1.5, คำเล็ก 0.3, คำต่างกัน < 60% หักเต็ม, คำเกิน 0.5) · ยังยอม did/dad, cut/cat
  (ต่างแค่สระ) (2) สีโหมดพูดตามฟ้าเหมือนโหมดตรวจ → ม่วง (violet-700) + ไอคอน MicVocal
  · ข้อเสนอทำแล้ว: (a) การ์ดโหมดซ่อนไม่เฉลย "คำที่ถูก" ในกล่อง feedback (revealAnswer = showText, ป้ายปุ่มฟัง "คำตอบที่ถูก") —
  VocabCard มี prop speak แสดงข้อพูดเอง (ผู้ใช้ยืนยัน 2026-12-03) (b) โหมดตรวจ idle
  "กดไมค์แล้วพูด" (c) จบข้อ → focus ไป "ไปต่อ" (d) โหมดตรวจไม่แสดง "ได้ยินว่า" ซ้ำ (showResult=false) (e) ครั้งที่ 3 ผิดไม่มี
  "ลองอีกครั้ง" (f) onDone ส่งคะแนนสูงสุดก่อนตัดสินผล (bestScore) ไม่ใช่ครั้งที่ฝึกต่อ · ยืนยัน: ผิดแล้วไมค์ถูกบล็อกแล้วข้าม = failed
  → ทดสอบซ้ำผ่าน (มีข้อเสนอ) → ทำแล้ว: ป้าย preview "สีม่วง" · เสียงพ้องในประโยคหัก 0.15 × น้ำหนัก (think you → thank you = 93)
  · รอผู้ใช้ตัดสิน: คำเดี่ยวที่ต่างแค่สระ/th→t (did/dad, cut/cat, three/tree, yummy/tummy, bandana/banana) ตอนนี้ผ่าน — เข้มหรือยืดหยุ่น?
    และจะยอมรับ substitutes ของคำ (เช่น mom ← mommy) ไหม
  · 6.5 ต้องทำ: หลังกด "ไปต่อ" ย้าย focus ไปข้อถัดไป (ตอนนี้ไป body)
- 6.4 แก้ต่อ (fix): ผู้ใช้เลือก "ตรวจแบบเจ้าของภาษา" → คำเดี่ยว: ตรง/ตัดช่องว่างตรง 100 · รูปคำ s/es/ed/d/ing 90 · คำเป้าหมาย + เกิน ≤ 1 คำ 90 ·
  คำอื่น (แม้สะกดคล้าย) ≤ 70 ไม่ผ่าน (ตัด Soundex/เสียงพ้อง: mum/did/cut/tree/tommy/yummy/bandana ไม่ผ่านแล้ว) · ประโยค: รูปคำหัก 0.15 × น้ำหนัก,
  คำอื่นหักเต็ม (ตัด partial ตามความเหมือน) · การ์ดส่ง substitutes เป็น accepted (mom ← mommy, mother) · spec "การพูด" บันทึกกติกาแล้ว
  · soundex() ยังอยู่ (export) แต่ไม่ได้ใช้ตรวจแล้ว
  แชททดสอบผ่าน (มีข้อเสนอ) → ทำแล้ว: คำเกินต้องเป็นคำเล็ก ("mom dad" ไม่ผ่าน) · รูปคำพยัญชนะซ้ำ (running, hugged) + y→ies/ied (cries, babies)
  · ok = okay · maxAlternatives 3 → 5 · ค้างไว้: (a) ต่อ -d/-ed เฉพาะกริยา, -s เฉพาะนาม/กริยา (ต้องส่ง partOfSpeech — hated→hat, bed→be ยังผ่าน
  ตอนนี้ Stage 1 ไม่มีคู่ชนกัน) · รูปผิดปกติ (ran/sat) ใส่ substitutes · mum ใน substitutes ของ mom? (ผู้ใช้ยังไม่ตัดสิน) · เฟส 10 ดูอัตราผ่านต่อคำ
  จาก AnswerLog ถ้าคำไหนตกผิดปกติ (ปัญหา ASR) เพิ่ม accepted
- 6.5.1: route src/app/[locale]/(learn)/stage/[stageSlug]/lesson/[lessonSlug]/page.tsx (ตามโครงใน spec · static ทุกบท 20×2 ภาษา ·
  slug ไม่มีจริง → 404 เพราะ Cache Components ใช้ dynamicParams ไม่ได้ · ยังไม่บังคับ login — คนไม่ login เก็บผลใน localStorage)
  · curriculum/lessons.server.ts: listLessonSlugs/listLessonRoutes/loadLesson (+ nextLessonSlug · slug ตรวจกับชื่อไฟล์จริงก่อนเปิด ·
    stage/slug ในไฟล์ไม่ตรงตำแหน่ง = throw) · lesson-steps.ts (pure: ลำดับส่วน LISTEN → (SPEAK 6.5.2) → READ/WRITE เมื่อมีเนื้อหา Stage 4+)
  · lesson-player.tsx: หน้าแนะนำบท (Stage/บทที่, ป้ายบททบทวน, สถานการณ์, นาที/จำนวนคำ/ทักษะ, ปุ่ม "เริ่มเรียน") → ทีละคำ
    (VocabCard + progress bar role=progressbar + "คำที่ x จาก y" + ตัวจับเวลานับขึ้น หยุดตอนสลับแท็บ + ย้อนกลับ/ต่อไป/จบบท) ·
    เปลี่ยนข้อ = stopAllAudio + focus หัวข้อใหม่ (ข้อค้างจาก 6.4) · ไม่ข้ามเอง · ลิงก์ "ออกจากบทเรียน" → หน้าแรก
  · lesson-finish.tsx: ถ้วยรางวัล + "ฟังครบ n คำ · ใช้เวลา m:ss" + สถานะบันทึก (role=status) + "เล่นเกม" (aria-disabled + ป้าย "เร็วๆ นี้"
    จนถึง 7.1) + บทถัดไป / เรียนบทนี้อีกครั้ง / กลับหน้าหลัก
  · progress/save-lesson-result.ts: POST /api/progress → ไม่ login/ล้มเหลว → recordLocalResult (score ส่วนฟัง = 100)
  · หน้าแรกชั่วคราว: ปุ่ม "เริ่มบทแรก" · i18n lesson.* + homePlaceholder.startFirstLesson
  · ทดสอบเอง: typecheck/lint/build ผ่าน · curl th/en 200, slug ผิด/stage ผิด 404 · Chrome: กดครบ 10 คำ, ย้อนกลับ, focus ไปหัวข้อ,
    จบบท → localStorage มี { stage 1, 004-animal-sounds, LISTEN, 100 } (ล้างแล้ว) · ยังไม่มีเล่นเสียงอัตโนมัติตอนเปิดการ์ด (ผู้ใช้กดลำโพงเอง)
  แชททดสอบรอบแรก "ไม่ผ่าน" ข้อ 13: ลิงก์ที่หน้าตาเป็นปุ่ม (ออกจากบทเรียน/บทถัดไป/กลับหน้าหลัก) ตัวอักษร 14px — buttonVariants() ไม่ผ่าน
  tailwind-merge (text-sm ฐานชนะ text-base ของ lg) → ห่อ cn(buttonVariants(...)) ทุกที่ที่ใช้กับ Link (ข้อควรรู้: ใช้ buttonVariants ตรงๆ ต้องห่อ cn เสมอ)
  · ข้อเสนอทำแล้ว: (a) page อ่าน params ใน <Suspense> (dev Insight instant-shell-url-data หายแล้ว) (d) เวลาในหน้าจบ "ใช้เวลา 0:16" ไม่มีคำว่านาที /
    EN "Time spent" (e) ระหว่างเกมยังไม่มา "บทถัดไป" = ปุ่มเด่น, "เล่นเกม" = outline จาง (7.1 สลับกลับ) (f) แถบย้อนกลับ/ต่อไปติดขอบล่างจอ (sticky)
    (g) หัวข้อที่รับ focus มี ring ตอน focus-visible · ค้างไว้: (b) หน้า 404 ตามภาษา (เดิมอยู่ใน "ปัญหาที่ยังไม่แก้") (c) ไม่ login ยังยิง POST แล้วได้ 401
    ก่อนเก็บในเครื่อง (ฝั่ง client ไม่รู้ session บนหน้า static — ยอมรับได้) · ฝั่ง login ผู้ใช้ต้องลองเอง
  แชททดสอบรอบสอง "ไม่ผ่าน": (B) slug ผิดได้ HTTP 200 (soft 404) — <Suspense> ทำให้ส่ง shell ก่อน notFound() · ลองแล้ว: production (next start)
  ได้ 200 แม้ไม่มี Suspense (Cache Components ส่ง shell ก่อนเสมอ — docs loading.md "Status codes" ให้เช็คใน Proxy) → แก้: ถอด Suspense +
  export const instant = false (ปิด Insight) + src/proxy.ts เช็คบทก่อน next-intl: stage ไม่อยู่ใน STAGE_SLUGS / slug ผิดรูปแบบ / ไม่มีไฟล์
  content/lessons/<stage>/<slug>.json → rewrite ไป /<locale>/stage/_not-found (ไม่มี route → 404) · ไม่เห็นโฟลเดอร์ content (เช่นตอน deploy)
  → ไม่เช็ค (soft 404 + noindex) · ผล: dev และ next start ได้ 404 ทั้งบทผิด/stage ผิด, บทจริง 200 · ข้อจำกัด: URL ที่มีจุด (..%2F) ไม่ผ่าน proxy
  (matcher ข้ามไฟล์ที่มีนามสกุล) → production ได้ 200 + noindex (loader กัน path traversal อยู่แล้ว) · ตอน deploy Vercel ต้องเช็คว่า proxy เห็น content/
  (A) ปุ่มที่ได้ focus จาก Tab ถูกแถบติดล่างบัง (WCAG 2.4.11) → ระหว่างเรียนตั้ง scroll-padding-bottom 6rem ที่ <html> (ลบเมื่อออกจากส่วนเรียน)
  → แชททดสอบรอบสามผ่านทุกข้อ (dev + next start: 40 URL บทจริง 200, บท/stage ผิด 404, Tab ที่ 375×640 ปุ่มอยู่เหนือแถบ, scrollPadding คืนค่า)
  · ข้อสังเกต: ออกกลางบทแล้วกด back ของเบราว์เซอร์ กลับมาที่คำ/เวลาเดิม (Next เก็บ state ไว้ — ใช้ได้) · ฝั่ง login ผู้ใช้ยังต้องลองเอง
- 6.5.2: lesson-steps.ts ส่วน SPEAK (ฟังทุกคำก่อน → พูดทุกคำ) + positionInSection ("คำที่ x จาก y" ของส่วนนั้น · progress bar ทั้งบท
  aria-valuetext "ข้อ x จาก y ของบท") + SpeakResult/summarizeSpeak/speakSectionScore (% พูดผ่านจากคำที่ได้พูดจริง · ไม่ได้พูดเลย = ไม่บันทึกทักษะพูด)
  · lesson-player: ข้อพูด = VocabCard speak (SpeechCheck) → "ไปต่อ" ของข้อพูดพาไปข้อถัดไป (แถบล่างเหลือ "ย้อนกลับ" ในส่วนพูด ·
    ข้อพูดข้อแรกของบทที่ไม่มีส่วนฟังซ่อนแถบ) · ผล unavailable (ไมค์ใช้ไม่ได้ + กดข้าม) → ข้อนี้และข้อพูดที่เหลือเป็นโหมดกดเลือก + focus หัวข้อ ·
    เรียนใหม่ = ล้างผล/สถานะไมค์ · prop saveResults=false (หน้า dev)
  · speak-choice.tsx: ใช้ไมค์ไม่ได้ → ฟังคำ (ลำโพง/เต่า) แล้วเลือกความหมาย 3 ตัวเลือก (ภาพ + คำไทย ไม่มีตัวอังกฤษ · ความหมายไม่ซ้ำกัน ·
    สุ่มครั้งเดียวต่อข้อ) · ตอบครั้งเดียว · ถูก/ผิด = สี + ไอคอน + ข้อความ (role status/alert) · focus ไป "ไปต่อ" · ผลกดเลือกไม่นับคะแนนพูด
  · lesson-finish: confetti (lesson-confetti.tsx CSS ล้วน 40 ชิ้น ~2.5 วิ · keyframes confetti-fall ใน globals.css · motion-reduce:hidden ·
    pointer-events-none · aria-hidden) + สรุปพูด "พูดผ่าน x จาก y คำ" / "n คำจะไปอยู่ในทบทวนพรุ่งนี้" / "ตอบแบบกดเลือก n คำ (ใช้ไมค์ไม่ได้)"
    — การเก็บคำที่ไม่ผ่านเข้าทบทวนจริงทำเฟส 10 (AnswerLog/ReviewItem)
  · /dev/ui-preview: "บทจำลอง: ฟัง + พูด" (mom/dad/baby · stage 2 โหมดซ่อนคำ · ไม่บันทึกผล) — Stage 1 จริงมีแต่ฟัง
  · ทดสอบเอง: typecheck/lint/build ผ่าน · lesson-steps 10 เคส · หน้า th/en 200 ไม่มี MISSING_MESSAGE · คลิกใน Chrome ให้แชททดสอบทำ
    (session นี้มองไม่เห็นแท็บของแชททดสอบ และกติกาใหม่ห้ามเปิดหน้าต่างใหม่)
  แชททดสอบรอบแรก "ไม่ผ่าน" 2 จุด → แก้: (1) confetti ค้างเป็นจุดที่ขอบบน — @keyframes นอก @theme ถูก Tailwind v4 ตัดทิ้ง (อ้างแค่ใน inline style)
  → ย้ายเข้า @theme (--animate-confetti-fall + keyframes) + ใช้ class animate-confetti-fall (inline แค่ duration/delay) · ตรวจใน build แล้วมี keyframes ·
  ถอด overlay ออกหลัง 3.8 วิ (ข้อควรรู้: keyframes ใหม่ต้องอยู่ใน @theme) (2) เบราว์เซอร์ไม่รองรับ (Safari/Firefox) ต้องกดไมค์ก่อนจึงข้ามได้ →
  SpeechCheck ตรวจ isSpeechRecognitionSupported ตอน mount (แสดง "ข้ามข้อนี้" ทันที) + บทเรียนรู้ตั้งแต่ "เริ่มเรียน" → ข้อพูดเป็นโหมดกดเลือกเลย
  (ข้อความ "แนะนำให้ใช้ Chrome หรือ Edge") · ไม่ตรง spec: ข้ามตอนไมค์ใช้ไม่ได้ต้องกด "ไปต่อ" อีกครั้ง → ข้าม (ยังไม่ได้พูด) = onDone unavailable ทันที
  · ข้อเสนอทำแล้ว: (a) โหมดกดเลือกหัวข้อ "เลือกความหมาย" + คำแนะนำของตัวเอง (b) ปุ่มตัวเลือก h-full สูงเท่ากัน (c) กดเลือกผิด = ไม่ผ่าน →
  ทบทวนพรุ่งนี้ (บอกในข้อ + นับในสรุป review = พูดไม่ผ่าน + กดเลือกผิด — Claude ตัดสินตาม spec "ข้อที่ไม่ผ่านเข้าทบทวน") (d) ฝึกพูดถูกหลังครบ 3 ครั้ง =
  "พูดถูกแล้ว — แต่ข้อนี้ยังไปอยู่ในทบทวนพรุ่งนี้" (ไม่ใช่ "ถูกต้อง!") · หมายเหตุ: แชททดสอบเปลี่ยน theme ใน localStorage เป็น light ระหว่างทดสอบ
  → แชททดสอบรอบสองผ่านทุกข้อ (confetti ตกจริง + overlay หายใน 4 วิ, ไม่รองรับ/ปฏิเสธสิทธิ์ → กดเลือกทันที, สรุปตรง, ถดถอยผ่าน)
  · ค้างไปทำใน 6.6 (เล็ก ไม่บล็อก): (a) โหมดกดเลือกมีคำแนะนำซ้ำ 2 บรรทัด (ใต้หัวข้อ + h2 ในการ์ด) → เหลือบรรทัดเดียว
    (b) ฝึกพูดถูกหลังครบ 3 ครั้ง ข้อความทบทวนพรุ่งนี้ขึ้น 2 ครั้ง → correctPractice ตัดท้ายเหลือ "พูดถูกแล้ว (x%) — ฝึกเพิ่มได้ดี"
    (c) ยังไม่ได้ดูจอ 375/320 ด้วยตา (ตัวเลือก grid-cols-1 บนจอแคบ) · พูดใส่ไมค์จริงผู้ใช้ต้องลองเอง
- 6.6.1: ui/button.tsx ทุกขนาด ≥ 44px (default/sm/xs h-11, icon/icon-sm/icon-xs size-11, lg 48px) + ตัวอักษรปุ่ม text-base (เดิม text-sm,
  xs text-xs, sm 0.8rem) → ปุ่มเมนู/ธีม/ออกจากระบบ/login/ปิด sheet ได้ 44px ตาม · nav-links แถว min-h-11 text-base + ป้าย "เร็วๆ นี้" text-sm ·
  ชื่อเว็บใน navbar text-base (เดิม text-sm ที่ <380px) · ปุ่มภาษา h-11 min-w-11 text-base (เดิม h-10 text-xs) · login ไม่ล็อก h-10 แล้ว ·
  ที่ว่างรอ session size-11 · sheet ข้อความ text-base · ข้อความรองที่เหลือเป็น text-sm (14px) ได้ตามเกณฑ์ (footer, credits, หน้าแรก)
  · ค้างจาก 6.5.2: (a) โหมดกดเลือกตัด h2 ในการ์ด (ใช้ aria-label แทน) เหลือคำแนะนำใต้หัวข้อบรรทัดเดียว (b) correctPractice = "พูดถูกแล้ว (x%) — ฝึกเพิ่มได้ดี"
  · ทดสอบเอง: typecheck/lint/build ผ่าน · ไม่เหลือ text-xs นอกหน้า dev · ขนาดจริงบนจอ 320/375 ให้แชททดสอบวัด (ไม่เปิดหน้าต่าง Chrome ใหม่)
  แชททดสอบรอบแรก: ผ่านเกือบทุกข้อ เหลือ (A) ลิงก์ชื่อเว็บใน navbar สูง 24–28px → flex min-h-11 (truncate ย้ายไปที่ span ข้อความ)
  (B) ลิงก์หน้า credits: ลิงก์บรรทัดของตัวเอง (ชื่อระบบเสียง TTS) → ExternalLink standalone min-h-11 · ลิงก์ในประโยค (Pixabay, สัญญาอนุญาต)
  ยกเว้นตาม WCAG 2.5.8 (Claude ตัดสิน — บันทึกใน spec หลักการใช้งาน ข้อ 4) · ลิงก์ footer 14px นับเป็นข้อความรอง (สูง 44 แล้ว)
  → แชททดสอบรอบสองผ่านทุกข้อ (ชื่อเว็บ 44px ทุกจอ, 320px ปุ่ม navbar ไม่ซ้อน, ลิงก์ TTS 44px, /en audit ผ่าน)
- 6.6.2: หน้า /settings (src/app/[locale]/(learn)/settings — ตามโครงใน spec · static ไม่ต้อง login) + เมนู "ตั้งค่า" เปิดใช้ (เลิก "เร็วๆ นี้")
  · components/layout/font-size.ts: small/medium/large = 16/18/20px (font-size ของ <html> 100/112.5/125% → rem ทั้งเว็บขยายตาม) ·
    ค่าเริ่มต้น "เล็ก (ปกติ)" = 16px (Claude ตัดสิน: ต่ำกว่า 16 ไม่ได้ตามเกณฑ์เนื้อหา ≥ 16px) · localStorage wle.fontSize.v1 ·
    สคริปต์ inline ใน <head> ของ layout ตั้ง data-font-size ก่อนวาดหน้า (ไม่กระพริบ) · เปลี่ยนในแท็บอื่น (storage event) ตามทันที ·
    font-size-picker.tsx (ตัวอย่าง "ก Aa" ขนาดคงที่ต่อตัวเลือก)
  · features/study-timer/daily-goal.ts + daily-goal-picker.tsx: 5/10/15/20 นาที ค่าเริ่มต้น 10 · localStorage wle.dailyGoal.v1 —
    DB (Settings.dailyGoalMinutes) sync ในเฟส 10.4 · ใช้ซ้ำใน flow ครั้งแรก 6.6.3
  · components/ui/option-group.tsx: การ์ดตัวเลือกจาก <input type="radio"> จริง (ลูกศรเลื่อน, fieldset/legend) · เลือกแล้ว = กรอบ primary +
    พื้นจาง + ไอคอนถูก · focus ring ที่การ์ด
  · features/auth/sign-out-button.tsx: ไอคอน + "ออกจากระบบ" (จอ ≥ sm · จอแคบเหลือไอคอน + aria-label/title) → AlertDialog ยืนยัน
    ("ออกจากระบบไหม?" + บอกว่าความคืบหน้ายังอยู่ · ยกเลิก / ออกจากระบบ) · user-menu.tsx ใช้ปุ่มนี้
  · i18n settings.* + auth.signOutConfirm*/cancel
  · ทดสอบเอง: typecheck/lint/build ผ่าน · /th/settings, /en/settings 200 ไม่มี MISSING_MESSAGE · ป๊อปอัปออกจากระบบต้อง login → ผู้ใช้ลองเอง
  แชททดสอบรอบแรก "ไม่ผ่าน" 1 จุด: ขนาดใหญ่ที่จอ 320 หน้าบทเรียนระหว่างเรียนล้น 10px (ตัวจับเวลาแถวบน + ปุ่ม "ต่อไป" แถบล่าง) → แถวบน flex-wrap
  (ตัวจับเวลาขึ้นบรรทัดใหม่ได้) · แถบล่าง flex-wrap: "ย้อนกลับ" ไม่หด, "ต่อไป" flex-1 ขึ้นแถวใหม่เต็มกว้างเมื่อไม่พอ · scroll-padding-bottom
  วัดความสูงแถบจริง (ResizeObserver + 16px) แทน 6rem คงที่ · ข้อเสนอ: ใหญ่ + จอ < 360px ซ่อนชื่อเว็บใน navbar (เหลือ "เ…" อ่านไม่ออก —
  ไปหน้าแรกจากเมนูได้) ผ่าน CSS html[data-font-size=large] [data-site-title] · ป้าย "ก Aa" มี aria-hidden อยู่แล้ว
  · ข้อควรรู้: dev server ของแชททดสอบส่ง CSS เก่า (ไม่มีกฎ data-font-size) แม้รีสตาร์ท → ต้องปิด dev แล้วลบ .next/dev ก่อนเปิดใหม่
  แชททดสอบรอบสอง: ผ่านทุกข้อยกเว้นซ่อนชื่อเว็บ (ใหญ่ + < 360px) ไม่ทำงาน — กฎอยู่ใน @layer base แพ้ class "flex" (utilities layer ชนะ base
  ไม่ว่า specificity) → ย้ายกฎออกนอก @layer (ตรวจ CSS ที่ build แล้วว่าไม่อยู่ใน layer) · ข้อควรรู้: CSS ที่ต้องชนะ utility class ต้องอยู่นอก @layer
  · ข้อสังเกตปุ่ม navbar ขนาดไม่เท่ากันทันทีหลังเปลี่ยนขนาด: ปุ่ม ui/button มี transition-all (ขนาดค่อยๆ เปลี่ยน ~150ms) วัดทันทีจึงได้ค่าเก่า
  · ข้อเสนอค้าง: ใหญ่ + 320 แถบล่าง 2 แถวสูง ~166px — ถ้าจะลด ต้องให้ "ย้อนกลับ" เป็นไอคอนอย่างเดียวบนจอแคบ (spec จำกัดปุ่มไอคอนล้วน) → ยังไม่ทำ
  → แชททดสอบรอบสามผ่านทุกข้อ (ซ่อนชื่อเว็บเฉพาะ ใหญ่ + < 360px · ปุ่ม navbar ขนาดตามค่าที่เลือกโดยไม่ต้องโหลดใหม่) · ป๊อปอัปออกจากระบบ: ผู้ใช้ลองเอง
- 6.6.3: components/layout/onboarding-guide.tsx — ป๊อปอัป (Base UI Dialog) 3 ขั้น: (1) "ยินดีต้อนรับ! วันละกี่นาทีดี?" + DailyGoalPicker
  (2) ปุ่มที่จะเจอบ่อย: ลำโพง/เต่า/ไมค์ (ไอคอนในวงกลมกรอบสีหลัก + ชื่อ + ทำอะไร) (3) "พร้อมแล้ว!" → "เริ่มบทแรก" (ลิงก์บท 001) ·
  "ข้าม" (ไอคอน X + ข้อความ) ทุกขั้น + Esc/คลิกนอก = ข้าม · "ย้อนกลับ"/"ถัดไป" · "ขั้นที่ x จาก 3" · เปลี่ยนขั้น focus หัวข้อ ·
  ป๊อปอัปเลื่อนได้เมื่อสูงเกินจอ (max-h 100dvh-2rem) · ไม่ได้สร้างโฟลเดอร์/route ใหม่ (Claude เลือก: ป๊อปอัปบนหน้าแรก)
  · mode auto (หน้าแรก): เปิดเองถ้า localStorage wle.onboarding.v1 ≠ "done" · ปิดทุกทาง (ข้าม/เริ่มบทแรก) = done · server ถือว่า done
    (ไม่ prerender ป๊อปอัป) · mode button (หน้าตั้งค่า): ส่วน "แนะนำการใช้งาน" + ปุ่ม "ดูแนะนำการใช้งานอีกครั้ง" · DB onboardingCompletedAt sync เฟส 10.4
  · ผู้ใช้สั่ง (2026-12-04): ปุ่มย้อนกลับในแถบล่างของบทเรียน = ไอคอนลูกศรอย่างเดียว 48px + กรอบสีหลัก 2px (aria-label/title "ย้อนกลับ")
    → แถบล่างแถวเดียวแม้ตัวอักษรใหญ่ · spec หลักการใช้งาน ข้อ 2 เพิ่มเป็นข้อยกเว้นปุ่มไอคอนล้วนแล้ว
  · i18n onboarding.* + settings.guide.* · ทดสอบเอง: typecheck/lint/build ผ่าน · /th, /en, /th/settings 200 ไม่มี MISSING_MESSAGE
  แชททดสอบรอบแรก "ไม่ผ่าน" 1 จุด: ปุ่ม "ดูแนะนำการใช้งานอีกครั้ง" (nowrap) ล้นจอที่ ใหญ่ + 320 → ปุ่มนี้ h-auto min-h-12 whitespace-normal max-w-full
  · ข้อเสนอทำแล้ว: ปิดป๊อปอัปที่หน้าแรก (ไม่มีปุ่มเปิด) → finalFocus = main → Base UI focus ตัวแรกที่กดได้ (ปุ่ม "เริ่มบทแรก") แทนหลุดไป body · หน้าตั้งค่ากลับปุ่มเดิม
  → แชททดสอบรอบสองผ่าน (ปุ่มไม่ล้นทุกขนาด/จอ · focus หลังปิดถูกต้อง · ถดถอยผ่าน)
- 6.7: หน้าแรก = การ์ดบทถัดไป (features/curriculum/next-lesson-card.tsx) อยู่บนสุด: ป้าย "บทแรก/บทถัดไป · Stage x · บทที่ y" + ชื่อบท +
  ปุ่มเด่น "เริ่มบทแรก" (ยังไม่เคยจบบทไหน) / "เรียนบทถัดไป" (บทแรกตามลำดับที่ยังไม่จบ) + รูปบทฝั่งขวา (96px · 144px จอ ≥ sm · ไม่มีภาพ = ไอคอนหนังสือ)
  · จบครบทุกบท = "เรียนครบทุกบทที่เปิดแล้ว!" · ระหว่างอ่านความคืบหน้า = กรอบว่าง aria-busy (หน้าแรกยัง static)
  · lessons.server.ts listLessonSummaries(locale) — รูปบท = ภาพของคำแรกในบทที่มีภาพ · progress/load-progress.ts loadCompletedLessons():
    localStorage + GET /api/progress (401 = ไม่ login) · จบบท = คะแนนทักษะใดของบท ≥ LESSON_PASS_SCORE (TODO เฟส 7: จบ = เล่นเกมครบ)
  · ลบปุ่มชั่วคราว "เริ่มบทแรก" ของ homePlaceholder · การ์ดต้อนรับเหลือข้อความ + "เร็วๆ นี้: แผนที่ stage ภารกิจ เวลาเรียน ทบทวน" ·
    h1 (sr-only) "หน้าหลัก" + หัวข้อการ์ดเป็น h2 · i18n nextLesson.*
  · ทดสอบเอง: typecheck/lint/build ผ่าน · /th /en 200 (HTML มีกรอบ aria-busy แล้วค่อยแสดงการ์ดฝั่ง browser)
  แชททดสอบรอบแรก: ผ่านตามเกณฑ์ + ข้อแนะนำ → ทำแล้ว: (1) 320px ปุ่ม/ชื่อบทตัดคำแปลก (เหลือที่ ~130px) → ปุ่มย้ายไปแถวล่างเต็มความกว้างการ์ด
  (จอ ≥ sm ชิดซ้ายตามข้อความ) · รูป 64px ที่ < 360px (96 / sm 144) (2) ป้าย "บทแรก" ดูจากบทที่รู้จักเท่านั้น (รายการ storage ที่ไม่ใช่บทจริงไม่นับ)
  (3) กรอบรอโหลด min-h-52 (rem) ใกล้ความสูงการ์ดจริง · ข้อสังเกตปุ่มไม่ขยายที่ขนาดใหญ่: class เป็น rem ทั้งหมด (เช็ค CSS แล้ว) — น่าจะเป็น
  transition-all ของปุ่มตอนหน้าต่างไม่วาดเฟรม (เหมือน 6.6.2) ขอวัดซ้ำ · ภาพจริงในการ์ดยังไม่ได้ทดสอบ (เครื่องทดสอบไม่มีไฟล์ภาพ)
  → แชททดสอบรอบสองผ่านทุกข้อ (ปุ่มขยาย 20px/60 ที่ขนาดใหญ่จริง — รอบก่อนวัดระหว่าง transition)
  · ค้างไว้ (เล็ก ไม่บล็อก): (a) ขนาดตัวอักษรเปลี่ยนตามแท็บอื่นได้เฉพาะหน้าตั้งค่า (ตัวฟัง storage อยู่ใน font-size-picker) → ถ้าต้องการทุกหน้า
    ย้ายตัวฟังไป layout (b) กรอบรอโหลดการ์ดต่างจากการ์ดจริง −38 ถึง +62px ตามจอ → อาจใช้ min-h ต่างกันตามจอ (sm:min-h-64)
    (c) รูปบทจริงในการ์ดยังไม่ได้ทดสอบ (เครื่องทดสอบไม่มีไฟล์ภาพ)

## กำลังทำค้าง
- 7.6.3 Speed Tap — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น) · ผู้ใช้เลือก (2026-12-08): 60 วิ ทำให้ได้มากสุด · XP วันละครั้ง · guest ไม่เก็บสถิติ
  - 7.6.3.1 ตัวเกม + หน้าผล (ยังไม่บันทึก) — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ: การ์ดบอก "สถิติดีสุด" ที่ยังไม่มี → มาใน 7.6.3.2): mini-games.ts SPEED_TAP_* + speedTapWords · speed-tap/speed-tap.tsx (เวลารวม
    นับจากเวลาจริง หยุดตอนแท็บซ่อน · สำรับสุ่มวนไม่ซ้ำติดกัน · ตัวหลอก 3 รูป pickDistractors · ป้ายถูก/ผิด role=status · ปุ่มรูป key ตามตำแหน่ง)
    · speed-tap-result.tsx (ResultHero: ตอบถูก/แตะผิด) · speed-tap-player.tsx (โหลด → หน้าเริ่ม → เล่น → ผล · cleanup ล้าง state แบบ 7.6.1)
    · mini-game-player เลือก SpeedTapPlayer เมื่อ ?game=speed-tap · hub การ์ด "ท้าทายความเร็ว" กดเล่นได้ (จบบทแรก) / ล็อก · i18n miniGames.speed.*
    · แก้ตัว 
 หลงในบรรทัด wrongNoteMini ของ th/en.json (ติดมาจาก commit 7.6.2)
  - 7.6.3.2 บันทึกคะแนน + XP วันละครั้ง (ถูก × 5 สูงสุด 100) + สถิติดีสุด (บัญชีเท่านั้น) — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ)
    · POST /api/progress/games mode "speed" { localDate, answers[] } → { xpAwarded, best, newBest } · GET → { speedTapBest }
    · mini-game-scores.server: แยก completedLessonsForUser + awardDailyMiniXp (ใช้ร่วมกับมินิเกม ก.) · recordSpeedTapResult ตรวจ:
      itemId อยู่ในคำที่มีภาพของบทที่จบ · แตะผิด ≤ 30 · คำตอบ ≤ 120 · วันที่ ±1 วัน (เวลา 60 วิ นับฝั่ง browser — ตรวจได้แค่จำนวน)
      game_scores game_id "speed-tap" lesson_slug "mini:speed" duration 60 · XP key "mini:<วันที่>:speed-tap"
    · หน้าผล: ช่อง XP + "สถิติใหม่!" / "สถิติดีสุดของคุณ x ข้อ" + กล่องเหลืองวันนี้ได้ XP แล้ว + สถานะบันทึก · guest = XP ตามกติกา + "เข้าสู่ระบบเพื่อเก็บ…"
    · หน้าเริ่มแสดงสถิติดีสุด · roundRef กันผลรอบเก่าทับ
    · ข้อเสนอค้าง (รอผู้ใช้): สถิติปั่นได้ด้วย fetch ตรง (ถูก 90 ใน 60 วิ — XP ไม่กระทบ เพดาน 100/วัน) → จำกัดถูกต่อรอบ หรือ token เวลาเริ่มจาก server ·
      guest ยิง GET /api/progress/games ได้ 401 (console แดงเพิ่ม 1 บรรทัด แบบ /api/progress เดิม) · บัญชี dev สถิติค้างที่ 90 จากการทดสอบ
- 7.6.2 บันทึกคะแนน/XP มินิเกม — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ · ล็อกอินจริง + guest · 19 กรณี body ผิดได้ 400) — ผู้ใช้เลือก (2026-12-08): XP วันละครั้งต่อเกม (ตัดวันตามเวลาเครื่อง) · ไม่แก้ Prisma schema
  · POST /api/progress/games รับ body แบบมินิเกม { mode: "mini", gameId, from, localDate, answers } (ใช้ route เดิม ไม่สร้างโฟลเดอร์ใหม่)
  · progress/mini-game-scores.server.ts: บทที่จบอ่านจากตาราง progress · เกมต้องปลดล็อก · from ต้องเป็นบทที่จบ/all · คำไม่ซ้ำ อยู่ในชุดคำที่ใช้ได้
    จำนวน = min(10, คำที่ใช้ได้) · localDate ห่างวันที่ UTC ≤ 1 วัน · game_scores.lesson_slug = "mini:<from>" · XP idempotencyKey "mini:<วันที่>:<gameId>"
    · แชททดสอบเตือน (ก่อนทดสอบ): ส่ง localDate เมื่อวาน/วันนี้/พรุ่งนี้ = XP 3 ครั้ง → วันที่ต้องใหม่กว่าคีย์ XP ล่าสุดของเกมนั้น · th.json คืน line ending LF
  · save-game-results: saveMiniGameResult + localDateKey · mini-game-player บันทึกตอนจบรอบ (กันผลรอบเก่าทับด้วย roundRef)
  · game-result: มินิเกมแสดงช่อง XP · prop xpUsedToday → "วันนี้ได้ XP จากเกมนี้แล้ว…" · i18n game.result.xpUsedToday
  · ข้อที่ผิดเข้าทบทวน → เฟส 10.1 (ต้องรวมมินิเกมด้วย)
  · ข้อเสนอ: กติกาวันที่ ±1 วันเขียนใน spec แล้ว · 0% ได้ 1 ดาว → ผู้ใช้สั่งเป็น 0 ดาว (ข้อถัดไป)
- ผู้ใช้สั่ง (2026-12-08): ผิด/หมดเวลาทุกข้อ (ถูกครั้งแรก 0 ข้อ) = 0 ดาว (เดิมเล่นจบได้อย่างน้อย 1 ดาว) — starsFor ใน game-scoring · ใช้กับทุกเกม — แชททดสอบผ่าน (มีข้อเสนอ: วงแหวน "0%" ยังสีเขียว — รอผู้ใช้ตัดสิน)
- ผู้ใช้สั่ง (2026-12-08): วงแหวน % ตอน 0% ตัวเลขเป็นสีเทา (muted-foreground) — RingStatTile ใช้ทั้งผลเกม + "พูดผ่าน" หน้าจบบท — แชททดสอบผ่าน (contrast สว่าง 5.76 · มืด 7.36 · ช่องพูดผ่านจำลองไม่ได้)
- 7.6.1 หน้ามินิเกม — แชททดสอบผ่าน (รอบ 2 · guest + ข้อมูลจำลอง ยังไม่ทดสอบบัญชีล็อกอิน) — ผู้ใช้เลือก (2026-12-08): เล่นเต็มจอที่ /games/play (โฟลเดอร์ใหม่ games/play/ เพิ่มใน spec แล้ว)
  · features/games/mini-games.ts: ปลดล็อก = เกมที่อยู่ใน games ของบทที่จบแล้ว ≥ 1 บท · คำ = คำของบทที่เลือก/ทุกบทที่จบ (เกมรูปต้องมีภาพ ·
    เกมพูดไม่ใช้คำ passive) · สุ่มรอบละ 10 คำ · ต้องมี ≥ 4 คำ · ตัวหลอก = คำของทุกบทที่จบ · ตัวหนังสือตาม stage สูงสุดที่จบ
  · mini-games.server.ts (บท + คำทั้งหมดตอน build) · vocab-cards.server listPassiveVocabIds · mini-games-hub.tsx (เลือก "ใช้คำจาก" +
    การ์ดเกม + เกมที่ยังล็อก + ข./ค. เร็วๆ นี้) · mini-game-player.tsx (ตรวจ query ฝั่ง browser → ใช้ไม่ได้ = ข้อความ + กลับ)
  · game-result prop mini (กลับหน้ามินิเกม · ไม่แสดง XP จนกว่า 7.6.2 · ข้อความคำผิดไม่บอก "ทบทวนพรุ่งนี้") · ResultHero exitHref + statCount 1
  · เมนู "มินิเกม" เปิดแล้ว · isFocusRoute รวม /games/play · i18n miniGames.* + game.result.backToGames/wrongNoteMini · build ผ่าน
  · แชททดสอบรอบแรก: ผ่าน 9 · ไม่ผ่าน 1 (จบเกม → กลับหน้ามินิเกม → กดเล่นใหม่ = เห็นหน้าผลรอบก่อนค้าง เพราะ cacheComponents/Activity
    เก็บ state) → cleanup ของ effect โหลดข้อมูล ล้าง ready/answers + เพิ่ม run · ข้อเสนอ EN "(3 lessons · random words)" แก้แล้ว → รอบ 2 ผ่าน
- ผู้ใช้ขอ (2026-12-08): ปรับส่วนภาษา/บัญชีให้เป็นแบบ Gmail — แชททดสอบผ่าน (รอบ 2)
  · features/auth/account-menu.tsx (ใหม่): วงกลมตัวอักษรแรกของชื่อ (ไม่ใช้รูป Google — auth.server.ts ตั้งใจไม่เก็บรูป) · ชี้/โฟกัส = tooltip ชื่อ + อีเมล ·
    กด = เมนู (ชื่อ + อีเมล + ออกจากระบบ) → ยืนยันก่อนออก · focus กลับวงกลม · aria-label "บัญชี: ชื่อ" · Base UI Menu/Tooltip/AlertDialog
  · sidebar คอม แถวเดียว: ภาษา + ธีม ซ้าย · วงกลมชิดขวา · ยังไม่ login = ปุ่ม "เข้าสู่ระบบ" เต็มแถว · แถบบนมือถือ: วงกลม / ปุ่มไอคอนเข้าสู่ระบบ
  · ปุ่มภาษา/ธีมเป็นทรงแคปซูล/วงกลมเข้าชุด · ลบ sign-out-button.tsx (ย้ายไปอยู่ใน account-menu) · i18n auth.accountOf (ลบ signedInAs)
  · แชททดสอบรอบแรก: ผ่าน 9 · ไม่ผ่าน 1 (เมนูล้นขอบขวา 22px ที่ 375 + ตัวใหญ่) → เมนูไม่ใช้ scale ตอนเปิด (ตำแหน่งคำนวณจากขนาดที่ย่อ) +
    กว้าง min(18rem, 100vw − 1.5rem) + collisionPadding 12 → รอบ 2 ผ่าน (320/375/คอม ตัวเล็ก/ใหญ่ เมนูในจอ ห่างขอบ ≥ 12px) · ยังไม่ทดสอบสถานะไม่ login (ต้อง logout)
- ผู้ใช้ขอ (2026-12-08): หน้าสรุปรวมตอนจบบท — เรียนครบแล้วเล่นเกมต่อ → หน้าเดียวมีทั้งสถิติการเรียน + ผลเกม — แชททดสอบผ่าน (รอบ 3)
  · game-result รับ prop lesson (LessonRecap: ป้าย Stage/บท · ชื่อบท · จำนวนคำ · เวลาเรียน · ผลพูด) → การ์ดฟ้า "เรียนจบบทแล้ว" + ถ้วย +
    คำที่ฟังครบ / เวลาเรียน / พูดผ่าน % + หมายเหตุการพูด (ทบทวนพรุ่งนี้ / ตอบแบบกดเลือก) แล้วกล่อง "ผลเกม" (ดาว + "ได้ x จาก 3 ดาว" + % ถูก + XP)
    ต่อด้วยคำที่ผิด / สถานะบันทึก / ปุ่มเหมือนเดิม · "เล่นเกมอีกครั้ง" → หน้าผลเกมอย่างเดียว (แบบเดิม)
  · lesson-finish export ชิ้นที่ใช้ร่วม: LessonTrophy, LessonStatTiles, SpeakNoteItems, speakStatShown, hasSpeakNotes · i18n game.result.gameSection
  · แชททดสอบรอบแรก: ผ่าน 7 · ไม่ผ่าน 1 (ดาวว่างในกล่อง "ผลเกม" โหมดมืดแทบมองไม่เห็น) · ข้อเสนอ 2 → แก้ทั้งหมด (รอทดสอบรอบ 2):
    ดาวว่าง onCard = fill-muted-foreground/20 + ขอบ muted-foreground · XP: saveLessonResult คืน { where, xpAwarded } → ช่อง XP หน้าสรุปรวม
    = XP เกม + XP จบบท + บรรทัด "รวม XP จากการจบบท +x" (เดิม +390 แต่บัญชีได้ +400) · result-hero StatGrid: กล่องแคบ (container < 15rem สำหรับ 2 ช่อง /
    19rem สำหรับ 3 ช่อง — จอ 320 ตัวใหญ่) เรียงเป็นแถว ไอคอน + ตัวเลข + ป้าย · ใช้กับหน้าจบบท/ผลเกม/กล่อง "ผลเกม"
  · รอบ 2: A ดาว / B XP ผ่าน (บท 6 +80 = เกม 70 + จบบท 10) · C ไม่ผ่าน: แถวไอคอน+ตัวเลข+ป้ายเรียงข้างกัน ป้ายเหลือ 18–55px →
    StatTile/RingStatTile ห่อ ตัวเลข+ป้าย เป็นคอลัมน์ · แถวแคบ = ไอคอนซ้าย (shrink-0) + คอลัมน์ flex-1 ชิดซ้าย
    → รอบ 3 ผ่านทุกข้อ (320 ตัวใหญ่ ป้าย 1–2 บรรทัด · บทจำลอง "พูดผ่าน" 76×50 จากเดิม 18×225 · 375/คอม ช่องข้างกันเหมือนเดิม · ไม่ล้น)
    · ยังไม่ได้ทดสอบกรณีไม่ login (แชททดสอบเปิดหน้าต่างไม่ระบุตัวตนไม่ได้) — โค้ด: ไม่ login → XP เกมตามกติกา + ไม่มีบรรทัด XP จบบท
- ผู้ใช้เลือก (2026-12-08): 1 เกมต่อบท สลับตามบท · บททบทวน 2 เกม (แทน 3 เกมต่อบท) — แชททดสอบผ่าน (บท 1–4 เกมเดียว 10 ข้อ · บท 5 20+20 · server ปฏิเสธชุดแบบเก่า · บท 2 ได้ XP เกมใหม่ +100)
  · game-scoring GAMES_PER_LESSON { lesson 1, review 2 } + planGameWords(games, words, { number, isReview }): เกมที่เล่นได้จาก lesson.games
    เริ่มที่ (เลขบท − 1) mod จำนวนเกม · บททบทวนเอา 2 เกมติดกัน · คำแบ่งให้เกมที่เลือก (ใช้ทั้งหน้าบทและ server ตรวจคะแนน)
  · Stage 1: บท 1 ฟังแล้วเลือกรูป · 2 จับคู่เสียง · 3 แตะรูปให้ทัน · 4 ฟังแล้วเลือกรูป · 5R จับคู่เสียง 20 + แตะรูป 20 · 6 แตะรูป · …
  · หน้าบทส่ง lessonNumber · game-shell ซ่อน "เกม 1 จาก 1" (แสดงเฉพาะเมื่อมีหลายเกม) · ไม่แก้ไฟล์บท (lesson.games ยังเป็นรายการ 3 เกมให้สลับ)
  · spec: หัวข้อ "เกม" + หลักการใช้งาน ข้อ 6 แก้ตามที่ผู้ใช้เลือก
- ผู้ใช้สั่ง (2026-12-08 ก่อนไปต่อ): เรียนครบทุกคำแล้วเข้าเกมทันที ไม่ต้องผ่านหน้า "เรียนครบทุกคำแล้ว" → lesson-player finish(): มีเกม → startGames(true)
  · หน้า LessonFinish ยังใช้กับบทที่ไม่มีเกมที่เล่นได้ (บันทึกตอนเรียนครบเหมือนเดิม) · บันทึกผลบท/คะแนนเกมหลังเล่นเกมครบ (เหมือนเดิม) — แชททดสอบผ่าน (บท 1 จบบท → เกม 1 ทันที · ออกกลางเกมไม่บันทึก · บท 5 → "ข้อ 1 จาก 14" · บทจำลองยังเป็นหน้าเดิม)
- 7.4.3: games/dictation/dictation.tsx — เริ่มข้อเล่นเสียงประโยคเอง + ปุ่มฟัง/ฟังช้า + textarea (3 แถว · Enter = ตรวจ ไม่ขึ้นบรรทัด · ไม่ตัดระหว่าง IME) +
  ปุ่ม "ตรวจ" · dictationWords: ตัวเล็ก · ตัด ' (lets = let's) · ขีด = ช่องว่าง · ตัดเครื่องหมาย → เทียบคำต่อคำ · ผิด → ตัวช่วยเหนือช่อง (role=status):
  "ถูก n จาก m คำ · แปลว่า … ฟังช้าแล้วแก้ดู (ผิดครั้งที่ x จาก 3)" + เล่นเสียงช้าเอง · ไม่มีแถบผลตอนผิด · แถบไม่ลอย · ผิด 3 → เฉลยในช่อง ไปเอง 3.5 วิ
  · registry dictation (LISTEN+WRITE, minStage 6) + PLAYABLE · lesson-games · /dev · i18n · ทดสอบเอง: typecheck/lint ผ่าน · curl 200 ·
    เทียบคำใน node: "lets …" = "Let's …" · เครื่องหมาย/ขีดไม่สน · พิมพ์ไม่ครบ = ไม่ผ่าน
  → แชททดสอบผ่านทุกข้อ (Shift+Enter ไม่ขึ้นบรรทัด · 320×420 ไม่บัง) · ข้อเสนอ: (1) นับตามตำแหน่งเข้าใจผิด (ขาด "the" = "ถูก 2 จาก 7") → LCS
    (2) ช่อง 3 แถว ที่ 320 ตัวกลาง/ใหญ่ ต้องเลื่อนในช่อง → สูงตามเนื้อหา
  · แก้ข้อเสนอ: matchedWordCount (LCS — "grandma gives baby warm hug" = 5 จาก 7) · textarea [field-sizing:content] (สูงตามเนื้อหา · ไม่รองรับ = rows 3 เลื่อนได้)
    → แชททดสอบผ่าน (LCS ตรงทุกกรณี · 320 ตัวใหญ่ช่องสูงตามเนื้อหาไม่ต้องเลื่อน) · ข้อเสนอค้าง (ไม่บังคับ): 320×420 ตัวใหญ่ + ประโยค 11 คำ ช่องสูง 238px
      ดันตัวช่วยหลุดจอบน 64px → จำกัดสูงสุดช่อง (max-h ~40dvh หรือ 5 บรรทัด) แล้วเลื่อนในช่อง
- 7.4.2: games/sentence-order/sentence-order.tsx — ตัวช่วยความหมาย: รูปของคำ (80–112px) + "ความหมาย: <ไทย>" · แถวคำตอบ (surface · แตะคำ = เอาออก ·
  ช่องเส้นประเท่าคำที่เหลือ · เครื่องหมายจบประโยคคงที่ท้ายแถว) + คำสลับเป็นปุ่ม (min-h-12 · ใช้แล้วจาง · ไม่ตรงลำดับเดิมแน่นอน) + "ลบคำสุดท้าย" ·
  ครบตรวจเอง (เทียบข้อความคำ — คำซ้ำสลับกันได้): ถูก → เล่นเสียงประโยค + ปุ่มฟัง → ไปเอง 2.5 วิ · ผิด → ตัวช่วย role=status "(ผิดครั้งที่ x จาก 3)" + เล่นเสียง
  ประโยค · ผิด 3 ครั้ง → เฉลยในแถว (เหลือง) ไปเอง · registry sentence-order (READ+WRITE, minStage 5) + PLAYABLE · lesson-games · /dev · i18n
  · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  → แชททดสอบผ่านทุกข้อ (960 ข้อ สลับไม่ตรงเดิม · คำซ้ำสลับได้ · 11 คำไม่ล้น) · ข้อเสนอแก้แล้ว: alt รูปเป็น "" (เดิมใช้ข้อความเกมพูด) ·
    จอ < 360px หรือ ตัวใหญ่ + < 480px รูปอยู่เหนือความหมาย (เดิมความหมายแคบ 108px) · คงตัวใหญ่/เครื่องหมายในปุ่มไว้ (ตัวช่วยฝึกสังเกตต้นประโยค)
    → แชททดสอบผ่าน (alt="" · 320 ทุกขนาด + 375 ตัวใหญ่ รูปอยู่เหนือ ความหมายเต็มกว้าง)
- 7.4.1: games/shared/sentence-tools.ts (ฟังก์ชันล้วน) — findWordInSentence (ตำแหน่งคำ/รูปเติมท้ายในประโยค) + pickWordDistractors (ไม่ซ้ำคำ/ความหมาย ·
  ไม่เป็นคำที่ประโยคเอ่ยถึง) · games/fill-in-the-blank: ประโยคตัวอย่างเว้นคำเป็นช่องว่าง (sr-only "ช่องว่าง") + 4 ตัวเลือกคำ (2×2) · ผิด → ขีดฆ่า +
  กากบาท เลือกใหม่ได้ (retried) + ตัวช่วยคำแปลไทยของประโยค · ถูก → เติมคำสีเขียว + เล่นเสียงประโยค + ปุ่มฟัง/ฟังช้า → ไปเอง 2 วิ · คำรูปเติมท้าย
  (arms, legs) ตัวเลือกถูกแสดงรูปนั้น · ช่องว่างต้นประโยค → ตัวเลือกขึ้นต้นตัวใหญ่ทุกตัว · ลอง 20 บท × 30 รอบ (9,600 ข้อ): หาคำเจอทุกข้อ · ครบ 4 ตัวเลือก ·
  ตัวหลอกที่ประโยคเอ่ยถึง 0 · registry fill-in-the-blank (READ, minStage 5, ไม่ใช้รูป) + PLAYABLE · lesson-games · /dev · i18n
  · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  · แชททดสอบรอบแรก: ไม่ผ่าน 2 → แก้: (1) ตัวหลอกเติมได้ถูกเหมือนกัน ("___ is holding the baby": Mom/Grandma) → แสดงรูปของคำเหนือประโยค
    (alt "รูปของคำที่หายไป") + ตัดตัวหลอกรูปคล้าย · (2) เดาจากรูปเติมท้าย (arms vs hand) → ตัวหลอกผันรูปเดียวกัน (inflectLike: s/es/ies/'s/ing/ed ·
    พหูพจน์ไม่ปกติ feet/teeth/sheep · พหูพจน์อยู่แล้วไม่ผันซ้ำ) + มีรูปเติมท้ายใช้เฉพาะคำชนิดเดียวกัน (vocab-card-data เพิ่ม partOfSpeech) ·
    ไม่มีรูปเติมท้าย: ชนิดคำเดียวกันมาก่อน · วลีหลายคำไม่ผัน (ไม่ใช้เป็นตัวหลอก) · (3) ตัวเลือกล้นปุ่มที่ 320 ตัวกลาง/ใหญ่ → text-lg (sm text-xl) +
    1 คอลัมน์เมื่อ < 360px หรือ ตัวใหญ่ + < 480px · ขีด → ขีดไม่ตัดบรรทัด (U+2011) · (4) ตัวช่วยไทย role=status (อยู่ในหน้าตลอด)
    · จำลองใหม่ 9,600 ข้อ: ครบ 4 ตัวเลือก · ข้อมีรูปเติมท้าย 780 ข้อ ตัวหลอกผันถูกชนิด (eyes, fingers, feet, splash → ไม่มี "horsing")
  · แชททดสอบรอบสอง: ผ่านเกือบหมด · เหลือคำผันแปลก "shoeses", "waters", "milks" → แก้: คำนามนับไม่ได้ (water, milk, hair, juice…) และคำที่เป็นพหูพจน์อยู่แล้ว
    (ลงท้าย s ที่ไม่ใช่ -ss/-us/-is เช่น shoes, pants) ไม่ใช้เป็นตัวหลอกพหูพจน์ · glass → glasses, bus → buses ยังได้ · จำลอง 9,600 ข้อยังครบ 4 ตัวเลือก
    · หมายเหตุข้อมูล: "button" ในประโยค "Dad buttons up your shirt" เป็นกริยา แต่ partOfSpeech เป็นนาม → ตรวจตอนเติมเนื้อหาเฟส 13
  → แชททดสอบรอบสามผ่าน (960 ข้อ · คำผัน 74 แบบไม่มีคำแปลก · ข้อสังเกต: "suns" ถูกหลักแต่แปลกสำหรับเด็ก)
- 7.3.5: games/type-the-word/type-the-word.tsx — รูป + ปุ่มฟัง/ฟังช้า (ตัวช่วย) + ฟอร์ม: label "พิมพ์คำของรูปนี้ (ข้อ x จาก y)" + ช่องพิมพ์ (lang=en ·
  ปิด autocomplete/autocorrect/autocapitalize/spellcheck · enterKeyHint done) + ปุ่ม "ตรวจ" (Enter ส่งได้) · เริ่มข้อ focus ช่องพิมพ์ ·
  ตรวจ normalizeTyped (ตัวเล็ก · trim · ช่องว่างซ้ำ · ’ → ' · – → -) กับคำ + substitutes · ผิด → "ยังไม่ใช่ — คำนี้มี n ตัวอักษร ลองแก้ดู" ·
  ผิด 3 ครั้ง → เฉลยในช่อง (เหลือง) "คำที่ถูกคือ …" ไปเอง · ถูก → ไปเอง · ผล correct/retried/missed · ไม่จับเวลา
  · registry: type-the-word (READ+WRITE, minStage 4) + lastLessonsOfStage 20 → gameProblemForLesson ตรวจเลขบท (Stage 4 มี 80 บท → บท 61 ขึ้นไป ·
    ลองแล้ว: บท 1/60 = ผิด · 61/80 = ได้) · PLAYABLE + lesson-games (type บังคับให้มี component ครบ) · /dev เกมจริง · i18n
  · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  → แชททดสอบผ่านทุกข้อ (พิมพ์จริง · คำแทน/ตัวพิมพ์/ช่องว่าง/ขีดยาว ถูกหมด · ขอบช่อง 3.37:1) · ข้อเสนอค้าง (ไม่บล็อก): (ก) ตอนเฉลยช่องยังมี aria-invalid
    (ข) ปุ่มตรวจสูง 48 กับช่อง 54–60 ไม่เท่ากันตอนตัวกลาง/ใหญ่ (ค) วลี: บอก "มี 2 คำ n ตัวอักษร" แทน "n ตัวอักษร" (ง) "uh oh"/"uhoh" ไม่ผ่าน — ให้ช่องว่าง/ขีด
    เทียบเท่า (จ) คำรูปคล้าย (hello/bye) เดายากจากรูปอย่างเดียว → ตัวช่วยหลังผิดครั้งแรก (เล่นเสียงเอง/ความหมายไทย)
  · ผู้ใช้สั่งแก้ข้อเสนอทั้งหมดก่อนไปต่อ (2026-12-07): (ก) เฉลย → aria-invalid หาย (ข) ช่องพิมพ์ h-14 + ปุ่มตรวจ min-h-14 (rem — สูงเท่ากันทุกขนาด)
    (ค)+(จ) ผิดแล้วข้อความ "ยังไม่ใช่ — แปลว่า "<ไทย>" มี n ตัวอักษร ลองฟังแล้วแก้ดู" (วลี: "มี 2 คำ n ตัวอักษร") + เล่นเสียงคำให้เอง
    (ง) normalizeTyped: ขีดทุกแบบ = ช่องว่าง → "uh oh" = "uh-oh" · "uhoh" ยังไม่ผ่าน (ตั้งใจ — ติดกันถือว่าสะกดผิด)
  · แชททดสอบผ่านทั้ง 5 ข้อ · ข้อสังเกตใหม่: แถบผล sticky สูง 145–175px (ตัวใหญ่) + คีย์บอร์ดมือถือ → บังช่องพิมพ์/ปุ่มตรวจ/ตัวช่วย → แก้: game-shell prop
    stickyFeedback (false = แถบอยู่ใต้กระดาน) · เกมพิมพ์: ตัวช่วยเต็มอยู่ใต้ช่องพิมพ์ (กรอบแดง · aria-describedby ของช่อง) · แถบผลตอนผิดสั้น
    "ยังไม่ใช่ — ลองแก้ตัวอักษรดู" · แถบไม่ลอย
  → แชททดสอบผ่าน (320×420 ไม่บังเลย · เกมอื่นยังลอย) · ข้อเสนอค้าง (เล็ก): (ก) ตัวช่วยไว้เหนือช่องพิมพ์ (คีย์บอร์ดจริงเลื่อนช่องชิดคีย์บอร์ด → ตัวช่วยใต้ช่อง
    อาจถูกบัง) (ข) screen reader ไม่ได้ยินความหมายไทยตอนผิด (focus อยู่ในช่อง) → ตัวช่วย role=status หรือข้อความเต็มในแถบ aria-live
  · ผู้ใช้สั่งแก้ (ก)(ข): ตัวช่วยย้ายไประหว่าง label กับช่องพิมพ์ · กล่อง role=status อยู่ในหน้าตลอด (ว่าง = sr-only) เปลี่ยนแค่ข้อความ → อ่านเองเมื่อผิด
    → แชททดสอบผ่าน (320×420 ช่องชิดล่าง ตัวช่วยอยู่ในจอทั้งกล่อง)
    · ข้อสังเกตต่อ (แก้แล้ว): อ่าน "ยังไม่ใช่" ซ้ำ 2 ที่ → ตอนผิดไม่แสดงแถบผล (ตัวช่วยแทน) · พิมพ์คำผิดเดิมซ้ำแล้ว screen reader เงียบ → ตัวช่วยบอก
      "(ผิดครั้งที่ x จาก 3)" ข้อความเปลี่ยนทุกครั้ง
      → แชททดสอบผ่าน (พิมพ์คำผิดเดิมซ้ำ role=status เปลี่ยนทุกครั้ง · ไม่มีแถบตอนผิด · 320×420 ไม่ถูกตัด)
- 7.3.4: games/word-builder/word-builder.tsx — รูป (max-w-sm) + ปุ่มฟัง/ฟังช้า (ตัวช่วย) + ช่องสะกด (ช่องว่าง/ขีดแสดงคงที่ · แตะช่องที่ใส่แล้ว = เอาออก)
  + ตัวอักษรสลับ (ปุ่ม 48px · ใช้แล้วจาง · ไม่ตรงคำตอบตั้งแต่แรก) + ปุ่ม "ลบตัวสุดท้าย" · ทุกอย่างเป็นปุ่ม (ไม่ลาก) · ใส่ครบตรวจเอง: ถูก → ไปเอง 1.5 วิ ·
  ผิด → แถบแดง ช่องกรอบแดง แก้ได้ · ผิด 3 ครั้ง → เฉลยคำ (แถบเหลือง "คำที่ถูกคือ …") ไปเอง 2.5 วิ · ผล correct / retried / missed · ไม่จับเวลา
  · game-shell prop feedbackText (ข้อความแทนของแถบผล) · registry word-builder (READ+WRITE, minStage 4, needsImages, ไม่จับเวลา) + PLAYABLE ·
    lesson-games · /dev เกมจริง · i18n names/instructions + game.wordBuilder* · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  · แชททดสอบรอบแรก: ผ่าน 7/8 · ไม่ผ่าน: ช่องสะกดขึ้นบรรทัดกลางคำ (hell|o, tooth|brush ทุกจอ) → แก้: ช่องแบ่งกลุ่มต่อคำ (nowrap · ขึ้นบรรทัดใหม่ได้เฉพาะ
    ระหว่างคำ) + กว้างช่อง min(2.75rem, (100cqw − gaps) / จำนวนตัว) ใน @container · ตัวอักษร 60% ของช่อง (สูงสุด 1.5rem) · ช่องเป็นปุ่มรอง
    (มี "ลบตัวสุดท้าย") · ข้อเสนอเล็กทำแล้ว: ข้อความผิด "ยังไม่ใช่ — ลองแก้ตัวอักษรดู" · ช่องตอนถูก/เฉลยไม่มี "แตะเพื่อเอาออก" · ช่องว่าง/ขีดมี sr-only
  · แชททดสอบรอบสอง: ไม่ตัดกลางคำแล้ว · เหลือ (1) 320 + ตัวใหญ่ ช่องเว้นวรรคอยู่คนเดียวเป็นแถวว่าง (teddy | ว่าง | bear) (2) ช่องแคบสุดตัวอักษร ~11px
    → แก้: ช่องว่างไม่เป็นช่องแยก (ใช้ gap ระหว่างกลุ่ม + sr-only "เว้นวรรค" ท้ายคำ) · ระยะในคำ 2px · ตัวอักษรในช่องขั้นต่ำ 14px ·
    สลับตัวอักษรยังตรงคำตอบ (คำสั้น "no") → เลื่อน 1 ตำแหน่ง (ต่างแน่นอน)
  · แชททดสอบรอบสาม: บั๊กใหม่ — คำหลังช่องว่างถูกต่อเข้ากลุ่มคำแรก (all done = กลุ่มเดียว 7 ช่อง) → แก้: ต่อกลุ่มเดิมเฉพาะเมื่อยังไม่มีช่องว่างคั่น ·
    ส่วนอื่นผ่าน (ช่องเล็กสุด 320 ตัวใหญ่ 20px / ตัวอักษร 17.5px · "no" → "on" 30/30)
  → แชททดสอบรอบสี่ผ่านทุกข้อ (วลี 6 แบบแยกกลุ่มต่อคำ · 320 ขึ้นบรรทัดระหว่างคำ ไม่มีแถวว่าง) · ข้อสังเกต: คอมช่องในคำห่าง 2px ชิดไปนิด (gap-0.5 sm:gap-1 + ปรับ calc)
- 7.3.3: picture-choice-game prompt "text" — คำอังกฤษตัวใหญ่ใน surface (lang=en · ตัดบรรทัดได้) แทนปุ่มฟัง · ไม่เล่นเสียง · registry timed false
  → ไม่มีนับถอยหลัง · games/read-and-pick-picture (4 รูป · ไอคอนหนังสือ) · sound-memory prop face "sound" | "word" — word: การ์ดคำคว่ำ (ไอคอน Aa)
  2 คอลัมน์ สูง ≥ 64px · แตะ = เปิดแสดงคำ (ไม่มีเสียง) · จับคู่แล้วแสดงคำ + เครื่องหมายถูก · กติกา/คะแนน/แบ่งชุดเดิม · games/memory-cards (ตัวห่อ)
  · registry: read-and-pick-picture, memory-cards (READ, minStage 4, needsImages, ไม่จับเวลา) + PLAYABLE · lesson-games · /dev เกมจริง ·
    i18n names/instructions + game.wordsLabel/wordCard*/pickWordFirst/findPicture · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  · แชททดสอบรอบแรก: ผ่าน 8/10 · ข้อ 3, 8 ไม่ล้นแต่ตัดกลางคำบนจอแคบ (overflow-wrap:anywhere — "grand|ma", "tooth|brush") → แก้: กล่องคำเกมอ่าน
    text-2xl บนจอ < sm (sm 3xl · md 4xl) · การ์ดคำ 1 คอลัมน์เมื่อจอ < 360px หรือ ตัวใหญ่ + จอ < 480px · ทั้งสองใช้ break-normal + overflow-wrap:break-word
    (ตัดกลางคำเฉพาะคำที่ยาวเกินกล่อง) · ไอคอนการ์ดคำคว่ำ/คำสั่งเป็น CaseSensitive ("Aa" — เดิม T)
  → แชททดสอบรอบสองผ่านทุกข้อ (ทั้ง 160 คำ ที่ 320/375/คอม × 3 ขนาดตัวอักษร ไม่มีคำถูกตัด)
- 7.3.2: speak-picture-game prop prompt "word" | "sentence" — sentence: เล่นเสียงประโยคเองตอนเริ่มข้อ (โหมดไมค์) + ปุ่มฟัง/ฟังช้า "ประโยคนี้"
  เหนือรูป · SpeechCheck ตรวจกับ exampleSentence.en ทั้งประโยค (ไม่ใช้ substitutes · เกณฑ์ 80% เดิม) · ปุ่มฟังเสียงที่ถูก = ไฟล์ประโยค ·
  ไมค์ใช้ไม่ได้ → กดเลือกรูปของคำ (SpeakChoice เดิม) · games/say-the-sentence/say-the-sentence.tsx (ไอคอนพูด) · registry say-the-sentence
  (SPEAK, minStage 3, needsImages, ไม่จับเวลา, ไม่ใช้คำ passive) + PLAYABLE · lesson-games · /dev เกมจริง · i18n names/instructions
  · ทดสอบเอง: typecheck/lint ผ่าน · curl 200 · ยังไม่ได้ลองไมค์จริง
  → แชททดสอบผ่านทุกข้อ (จำลอง: ประโยคเต็ม 100% · ขาด "a" 95% ผ่าน · ผิดคำเนื้อหา 1 คำ 77% ไม่ผ่าน · คำเดียว 0%) · ข้อเสนอค้าง:
    (ก) พูดคำหลักถูกแต่ไม่ครบประโยคได้ 0% → ให้ % บางส่วนตามคำที่ตรง (fuzzy-match — ใช้ร่วมกับบทเรียน) · (ข) หน้าผลเกมนี้ปุ่มคำที่ต้องฝึกเล่นเสียงคำ
    ไม่ใช่ประโยค · (ค) SpeakChoice มือถือคอลัมน์เดียว (เดิม)
- 7.3.1: picture-choice-game prop prompt "word" | "sentence" (sentence = audio.sentence / sentenceSlow · ปุ่ม "ฟัง: ประโยคนี้") ·
  games/listen-and-pick-scene/listen-and-pick-scene.tsx (4 รูป 2×2 · 25 วิ · ไอคอนข้อความ) · registry: listen-and-pick-scene (LISTEN, minStage 3,
  needsImages, timed 25 วิ) + PLAYABLE_GAME_IDS · lesson-games map · ยังไม่มีภาพฉาก → ใช้ภาพของคำที่ประโยคพูดถึง · /dev เกมจริงเพิ่มเกมนี้ (คำของบท Stage 1)
  · i18n game.names/instructions.listen-and-pick-scene + game.thisSentence · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  · แชททดสอบรอบแรก: การทำงานผ่านทุกข้อ · ปัญหาเนื้อหา: ประโยคของคำตอบเอ่ยถึงคำของตัวหลอก 51/960 ข้อ (เช่น "Dad lifts the baby…" มีรูป baby)
    → แก้: picture-rounds ExtraClash (กฎเพิ่มต่อเกม) + sentenceMentions (คำ/คำแทนอยู่ในประโยคแบบทั้งคำ) → เกมฟังประโยคตัดตัวหลอกนั้น ·
    ลอง 20 บท × 50 รอบ (16,000 ข้อ): เอ่ยถึง 0 · ครบ 4 รูปทุกข้อ · ชื่อรูปที่ผิดในเกมนี้ "— ไม่ใช่สิ่งที่ประโยคพูดถึง" (ข้อเสนอเล็ก)
  · แชททดสอบรอบสอง: ผ่าน · เหลือรูปพหูพจน์/กริยา 3 กรณี (hands ↔ hand, plays ↔ play) → sentenceMentions จับคำเติม s/es/'s/ing/ed/d และ y → ies
    (ยังไม่ตรงกับ babysitter) · จำลองใหม่ 16,000 ข้อ: เอ่ยถึง 0 · ครบ 4 รูป
  → แชททดสอบรอบสามผ่านทุกข้อ (1,680 ข้อ เอ่ยถึง 0 · บท 10 เล่นจบ 40 ข้อ)
- 7.2.5: games/shared/speak-picture-game.tsx (SpeakPictureGame) + say-it/say-it.tsx (ไอคอนไมค์) + two-word-talk/two-word-talk.tsx (ไอคอนแชท)
  · ทีละข้อ: รูปใหญ่ (alt "รูปให้พูด: <คำแปลไทย>") + SpeechCheck เดิม (ไมค์ · fuzzy match · ข้าม/3 ครั้ง) → "ไปต่อ" ของข้อ = ข้อถัดไป (เกมพูดไม่ไปเอง —
    ต้องเห็นผลการพูดก่อน) · ผ่านครั้งแรก correct / ผ่านหลังผิด retried / ไม่ผ่าน missed · ไมค์ใช้ไม่ได้ → ข้อนี้และที่เหลือเป็น SpeakChoice
    (เลือกถูก correct / ผิด retried) · textMode reveal (Stage 2–3) ไม่เฉลยตัวหนังสือ · ไม่จับเวลา
  · registry.PLAYABLE_GAME_IDS เพิ่ม say-it, two-word-talk (server ตรวจชุดคำของบท Stage 2 ได้ทันทีเมื่อมีเนื้อหา) · LessonGames ส่ง textMode
  · /dev/ui-preview เกมจริง: "ดูรูปแล้วพูด" ใช้คำของบท Stage 1 ที่เลือก · "พูดสองคำ" ใช้วลีสองคำของ Stage 1 (teddy bear, good night, thank you,
    all done, high chair) · i18n game.speakPicture
  · ค้าง (เฟส 13 เนื้อหา Stage 2): คำ passive ห้ามอยู่ในเกมพูด (registry allowsPassiveWords false) — แผนเกมยังไม่กรองตาม usage → ตอนเขียนบท
    Stage 2 ต้องตรวจ (หรือเพิ่ม usage ในแผน) · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  · แชททดสอบรอบแรก: ผ่านทุกข้อ (จำลองไมค์/การพูด: ผ่าน/ผิดแล้วผ่าน/3 ครั้ง/ข้าม ตรงหน้าผล · ไม่รองรับ → กดเลือกตั้งแต่ข้อ 1) · ทำเพิ่มตามข้อเสนอ:
    คำสั่งโหมดกดเลือก "ฟังเสียง แล้วเลือกรูปที่ถูก" · กดเลือกผิด = missed (0 XP — เดิม retried +5 ทั้งที่เลือกใหม่ไม่ได้)
    · ค้าง (ของส่วนพูดเดิม ใช้ร่วมกับบทเรียน — ไม่แก้ในขั้นนี้): (ก) ไม่ตอบป๊อปอัปขอสิทธิ์ไมค์ของ Chrome → ค้าง "กำลังขออนุญาตใช้ไมค์..." ไม่มีปุ่มข้าม
      → ให้ "ข้ามข้อนี้" โผล่เมื่อรอสิทธิ์เกิน ~5 วิ (SpeechCheck) · (ข) SpeakChoice ที่ 375 เรียง 1 คอลัมน์ ใบละ ~238px → 2–3 คอลัมน์บนมือถือ
    · ยังไม่ได้ลองกับไมค์จริง (เครื่องทดสอบไม่มีไมค์) — ผู้ใช้ลองเอง
  → แชททดสอบรอบสองผ่านทุกข้อ (คำสั่งโหมดกดเลือก · กดเลือกผิด 1 ถูก 9 = +90)
- 7.2.4.2: POST /api/progress/games (route ใต้โฟลเดอร์ progress/ เดิม — ไม่สร้างโฟลเดอร์ api ใหม่) · login เท่านั้น (401) · ข้ามไซต์ 403 ·
  rate limit 30/นาที/ผู้ใช้ · zod recordGameResultSchema (stage, lessonSlug, gameId, answers 1–60 ข้อ {itemId, outcome} strict)
  · progress/game-scores.server.ts recordGameResult: ตรวจ content — บทมีจริง, เกมอยู่ใน lesson.games, itemId เป็นคำของบท ไม่ซ้ำ (ไม่ผ่าน 400) ·
    คิดคะแนน/XP เองด้วย summarizeAnswers · game_scores (score = ถูกครั้งแรก, max_score = จำนวนข้อ, lesson_slug = "<stage>/<slug>") ·
    xp_events GAME ครั้งแรกต่อบทต่อเกม (idempotencyKey game:<stage>/<slug>:<gameId>) — เล่นซ้ำบันทึกคะแนนแต่ XP 0 (10.3.3 เปลี่ยนเป็นได้ส่วนต่างเมื่อดีขึ้น) · ข้อผิด → ทบทวน เฟส 10.1
  · client: progress/save-game-results.ts (ส่งทีละเกม · ไม่ login/ล้มเหลว = ไม่เก็บในเครื่อง) · LessonGames ส่งผลแยกต่อเกม · lesson-player:
    จบเกม → บันทึกผลบท (ถ้าต่อจากการเรียน) + คะแนนเกม · หน้าผล XP = ที่บัญชีได้จริง (game-result prop xpAwarded · ยังไม่ login = XP ตามกติกา) ·
    เล่นเกมอย่างเดียว: สถานะ "บันทึกผลในบัญชีแล้ว" เมื่อบันทึกคะแนนสำเร็จ (ไม่ login = ไม่แสดง)
  · ทดสอบเอง: typecheck/lint/build ผ่าน · curl ไม่ login 401 · Origin อื่น 403 · ยังไม่ได้ลองแบบ login (แชททดสอบ)
  · แชททดสอบรอบแรก: ผ่านเกือบทุกข้อ (บท 4: POST 3 ครั้ง XP 35/30/20 = 85 ตรงหน้าผล · xpTotal 30 → 125 · เล่นซ้ำ XP 0 · 12 แบบข้อมูลผิด 400 ·
    rate limit 429 ครั้งที่ 31) · ไม่ผ่าน 2 → แก้: (1) server รับคำของบทที่ไม่อยู่ในชุดของเกม/ไม่ครบ (ส่ง 1 คำได้ XP ไปก่อน) → registry.PLAYABLE_GAME_IDS
    + game-scoring.planGameWords (แผนเดียวกันทั้งหน้าบทและ server) → server ตรวจ itemId = ชุดคำของเกมนั้นครบพอดี · (2) XP หน้าผลกระโดด (+100 → +0)
    → ระหว่างบันทึกแสดง "…" แล้วค่อยใส่ค่าจริง (ไม่ login/พลาด = XP ตามกติกา) · ข้อมูลบัญชีทดสอบ: XP เกม 1 ของบท 3 ถูกใช้ไป 10 จากการทดสอบ (ไม่แก้)
    · ยังไม่ได้ทดสอบ UI ตอนไม่ login (ต้องให้ผู้ใช้ logout/หน้าต่างไม่ระบุตัวตน)
  → แชททดสอบรอบสองผ่านทุกข้อ (ชุดคำผิด/ไม่ครบ/เกิน 400 · ชุดถูกสลับลำดับ 200 · "…" แล้วค่าจริง ไม่กระโดด · บท 1 ได้ XP เกม 100 ครั้งแรก)
    · บัญชีทดสอบตอนจบ: จบ 4/20 · xpTotal 295 · XP เกมใช้แล้ว บท 1, 3, 4
- 7.2.4.1: features/games/lesson-games.tsx (ใหม่) — planLessonGames(lesson.games, คำของบท): เฉพาะเกมที่มี component (Stage 1 ครบ 3 · เกมพูด
  รอ 7.2.5 → ข้าม) แบ่งคำด้วย splitWordsForGames (ทุกคำ 1 ครั้ง · ช่วงว่างข้าม) · LessonGames เล่นทีละเกม ("เกม x จาก y") รวมคำตอบทุกเกม → onFinish
  · lessons.server.listVocabUpToLesson: คำของบทนี้และบทก่อนหน้าใน stage → หน้าบทส่ง gamePool (ตัวหลอก) + games ให้ LessonPlayer
  · lesson-player: phase ใหม่ games / result · เรียนครบ → หน้าจบบท (หัวข้อ "เรียนครบทุกคำแล้ว เก่งมาก!" + ปุ่มเด่น "เล่นเกม" + "เล่นเกมอีก n เกม
    เพื่อจบบทนี้และปลดล็อกบทถัดไป" · ไม่มี "บทถัดไป" · ยังไม่บันทึก) → เกม → หน้าผลเกม (GameResult: ดาว/XP/คำที่ผิดรวมทุกเกม + บทถัดไป +
    เล่นเกมอีกครั้ง + สถานะบันทึก) — บันทึกผลทักษะ (= จบบท/ปลดล็อก) ตอนนี้ · บทไม่มีเกมที่เล่นได้ = แบบเดิม (บันทึกตอนเรียนครบ)
  · หน้าแนะนำบท: บทที่จบแล้ว (loadCompletedLessons) มีปุ่มรอง "เล่นเกมของบทนี้" → เล่นเกมอย่างเดียว (ไม่บันทึกผลบทซ้ำ) · เล่นอีกครั้ง = ไม่บันทึกซ้ำ
  · คะแนนเกมยังไม่บันทึก (7.2.4.2) · ป้ายผิดเกม 6 รูปขั้นต่ำ 20px (ข้อสังเกต 7.2.3) · i18n lesson.finished.titleLearned/gamesNote,
    lesson.playGamesAgain · ลบ gamesSoon/gamesSoonNote
  · ทดสอบเอง: typecheck/lint ผ่าน · curl หน้าบท 001, 005 (บททบทวน /en), 020, /dev/ui-preview = 200
  · แชททดสอบรอบแรก: ผ่านทุกข้อหลัก (บท 3: ออกก่อนเกมไม่นับจบ · เล่นครบ → จบ 3/20 ปลดล็อกบท 4 · คำ 4/3/3 ไม่ซ้ำ · บท 5 14/13/13) · ข้อเสนอทำแล้ว:
    (1) ข้อสุดท้ายของเกม 1–2 ขึ้น "เกมนี้จบแล้ว — กำลังไปเกมถัดไป…" (เดิม "กำลังไปดูผล") · (2) บทที่จบแล้วแต่เรียนซ้ำ: หน้าจบบท "บทนี้จบแล้ว — เล่นเกมอีก n เกม
    เพื่อทบทวนได้" + ปุ่มรอง "บทถัดไป" (เรียนซ้ำ + เล่นเกมครบ ยังบันทึกผลซ้ำ = attempts +1 ตั้งใจ) · ข้อสังเกต (มีอยู่เดิม): บทที่ล็อกเปิดผ่าน URL ตรงได้
  → แชททดสอบรอบสองผ่านทุกข้อ (บัญชีทดสอบ: จบ 3/20 · บท 4 เรียนคำครบแต่ยังไม่เล่นเกม)
- 7.2.3: ย้ายตัวเกมฟังแล้วแตะรูปไป games/shared/picture-choice-game.tsx (PictureChoiceGame: gameId + layout four/six + instructionIcon)
  · listen-and-pick-picture.tsx = ตัวห่อ (4 รูป 2×2 4:3 · 20 วิ — พฤติกรรมเดิมทุกอย่าง) · tap-the-picture/tap-the-picture.tsx (ใหม่) = 6 รูป 3×2
  สี่เหลี่ยมจัตุรัส เด้งขึ้นทีละรูปตอนเริ่มข้อ (ห่าง 60ms · motion-safe) · 12 วิต่อข้อ (registry) · ไอคอนคำสั่ง = มือ · กติกาเดียวกัน (ผิดเลือกใหม่ได้ =
  retried · ถูก → ไปเอง 1.5 วิ · หมดเวลา → เฉลย missed ไปเอง 2.5 วิ)
  · ลองสร้างข้อแบบ 6 รูป 20 บท × 50 รอบ (16,000 ข้อ): ได้ 6 รูปทุกข้อ ไม่ชน
  · /dev/ui-preview เกมจริง: เพิ่ม "แตะรูปให้ทัน" ในตัวเลือกเกม · ทดสอบเอง: typecheck/lint ผ่าน · curl 200
  → แชททดสอบผ่านทุกข้อ (1,260 ข้อ ไม่ชน · เกมเดิมเหมือนเดิม) · ข้อเสนอค้าง (ทำใน 7.2.4): ป้ายกากบาท/เครื่องหมายถูกบนรูปเกม 6 รูปเป็น rem
    ไม่ย่อตามรูป → 320 + ตัวใหญ่ รูป 68px ป้าย 40–55px บังรูป 35%+ → ย่อป้ายในเกม 6 รูป (size-6 หรือ % ของรูป)
  · ผู้ใช้สั่งแก้ก่อน 7.2.4 (2026-12-07): เกม 6 รูป ป้ายถูก size-[36%] (สูงสุด 56px) · ป้ายผิด size-[26%] (สูงสุด 32px) ไอคอน 60% ของป้าย · เกม 4 รูปเหมือนเดิม
    → แชททดสอบผ่าน (320 + ตัวใหญ่ ป้าย 17/23px บังรูป 6%/11%) · ข้อสังเกต: ป้ายผิดขั้นต่ำ ~20px ให้กากบาทชัดขึ้น (ทำใน 7.2.4.1)
- 7.2.2: games/sound-memory/sound-memory.tsx (ไม่จับเวลา) — แถวบน การ์ดเสียงคว่ำ (ลำโพง · แตะ = ฟังคำ · เลือกอยู่ = พื้นฟ้า) · แถวล่าง
  การ์ดรูปคว่ำ (ลาย + ?) 2 คอลัมน์ · ต้องเลือกการ์ดเสียงก่อนเปิดรูป · ตรง = ทั้งคู่ค้างเขียว (การ์ดเสียงขึ้นรูปเล็ก) · ไม่ตรง = รูปกรอบแดง
  ~1.2 วิ แล้วคว่ำกลับ การ์ดเสียงยังเลือกอยู่ · ปุ่มฟัง/ฟังช้าของการ์ดที่เลือก (ยังไม่เลือก = คำแนะนำ) · ชุดละ ≤ 4 คู่ (คำมาก → หลายชุด
  แบ่งเท่าๆ "ชุดที่ x จาก y") ครบชุด → ชุดถัดไปเอง (1.5 วิ) · ข้อ = คู่ที่จับได้ทั้งหมด
  · คะแนนต่อคำ (เกมจำ): retried เมื่อเปิดรูปผิดทั้งที่ "เคยเห็นรูปที่ถูกแล้ว" (เปิดผิดตอนยังไม่รู้ตำแหน่งไม่นับ) · นอกนั้น correct
  · game-shell: ข้อเสนอค้าง 7.2.1 — แถบผลจอแคบ (< sm) กะทัดรัด: ตัว 16px, padding/ไอคอนเล็กลง (sm ขึ้นไปเหมือนเดิม)
  · /dev/ui-preview เกมจริง: เพิ่มตัวเลือก "เกม" (ฟังแล้วเลือกรูป / จับคู่เสียงกับรูป) · i18n game.boardOf/boardDone/soundsLabel/soundCard*/
    pictureCardHidden/pictureCardMatched/pickSoundFirst + devUiPreview.realGameGame
  · ทดสอบเอง: typecheck/lint ผ่าน · curl /th,/en/dev/ui-preview 200 (ฝั่งทำเว็บไม่เปิด Chrome)
  · แชททดสอบรอบแรก: ผ่าน 11/12 · ไม่ผ่าน 1: คำรูปคล้าย (look-alike) อยู่ชุดเดียวกัน (บท 14 cry+sad 4/5 ครั้ง ฯลฯ) → แก้:
    picture-rounds.groupWithoutClashes — แบ่งชุดละ ≤ 4 โดยคำที่ชน (picturesClash) อยู่คนละชุด · จัดไม่ได้เพิ่มจำนวนชุดทีละ 1 · สุดท้าย best effort ·
    ลอง 20 บท × (ทั้งบท + ช่วงเกมที่ 2) × 100 ครั้ง = 12,200 ชุด ไม่ชนเลย (บท 12/14 ช่วง 3 คำได้ 2/1) + คะแนน: เปิดรูปผิดที่ชนกับคำตอบไม่นับ retried
    · แถบผลจอแคบผ่าน (320 + ตัวใหญ่ 135 → 85px)
  → แชททดสอบรอบสองผ่านทุกข้อ (585 ชุดไม่มีรูปคล้าย/ซ้ำ · คะแนนเกมจำถูกต้อง) · ช่วงคำของเกมในบทจริงตรวจใน 7.2.4
- 7.2.1: features/games/shared/picture-rounds.ts (ฟังก์ชันล้วน) — buildPictureRounds: สลับลำดับคำ + ตัวเลือก 4 รูป (คำตอบ + ตัวหลอก 3 จาก
  คำของบทนี้และบทก่อนหน้าที่มีภาพ) · ห้ามอยู่ข้อเดียวกัน: คำเดียวกัน / ความหมายไทยเดียวกัน / ไฟล์ภาพเดียวกัน / tag look-alike-* เดียวกัน
  (ตัวหลอกไม่ชนกันเองด้วย) · ลองกับ 20 บท × 50 รอบ (16,000 ข้อ): ได้ 4 รูปทุกข้อ ไม่มีคู่ที่ชน
  · vocab-card-data: field lookAlike (tag look-alike-* ของคำ) · content: balloon + love ได้ tag look-alike-balloon (ค้างจากบันทึกภาพ Stage 1)
  · registry: roundSeconds (ฟังแล้วเลือกรูป 20 วิ · แตะรูปให้ทัน 12 วิ — ใช้ใน 7.2.3)
  · game-shell: AUTO_ADVANCE_MS (ถูก 1.5 วิ / หมดเวลา 2.5 วิ) + prop advance → แถบผลมี "กำลังไปข้อถัดไป…" / "ข้อสุดท้ายแล้ว — กำลังไปดูผล…"
    + เส้นหดตามเวลา (ซ่อนเมื่อ reduced motion) · ข้อเสนอ (ก) 6.8.8: ช่องข้อที่ยังไม่ถึง muted-foreground/50 (≈ 2:1 สว่าง · ≈ 2.8:1 มืด)
  · games/listen-and-pick-picture/listen-and-pick-picture.tsx: เริ่มข้อ = focus หัวข้อ + เล่นเสียงคำเอง · ปุ่มฟัง/ฟังช้าแบบมีคำ (ชื่อ "ฟัง: คำนี้"
    ไม่เฉลย — ค้าง (a) 7.1.2) · รูป 2×2 (4:3) ชื่อรูป = "รูป: <คำแปลไทย>" (ทุกรูปมีชื่อ ไม่ใช่การเฉลย) · ผิด = กรอบแดง + กากบาท + จาง
    เลือกใหม่ได้ (retried) · ถูก = กรอบเขียว + เครื่องหมายถูก → ไปข้อถัดไปเอง · หมดเวลา 20 วิ = เฉลย (missed) → ไปเอง ·
    ข้อสุดท้าย → onFinish(answers) · ไม่มีปุ่ม "ต่อไป" (ไปเองตาม spec ข้อ 3)
  · /dev/ui-preview ส่วน "เกมจริง (7.2)": เลือกบท Stage 1 → เริ่มเกม → เล่นครบทุกคำของบท → หน้าผล (ไม่บันทึก) · i18n game.advancing/
    advancingLast/thisWord/pictureOf/pictureWrong/pictureAnswer/picturesLabel + devUiPreview.realGame*
  · ทดสอบเอง: typecheck/lint ผ่าน · curl /th,/en/dev/ui-preview 200 มีส่วนเกมจริง · ฝั่งทำเว็บไม่เปิด Chrome แล้ว (ผู้ใช้ 2026-12-06 —
    แท็บซ้ำกับแชททดสอบ) → การเล่นจริงให้แชททดสอบตรวจ
  · แชททดสอบรอบแรก (เซสชันทดสอบใหม่): ผ่าน 9/10 · ไม่ผ่าน 1: "เสียงตอนขึ้นข้อใหม่เป็นคำของข้อก่อน" (วัดโดยดัก HTMLMediaElement.play)
    → ไล่โค้ดแล้ว effect เล่น src ของข้อปัจจุบัน · สงสัยวัดจาก currentSrc (Chrome ยังคืน URL เก่าตอนเรียก play() หลัง load()) →
    ขอให้วัดใหม่ด้วย this.src / currentSrc ใน event "playing" · ข้อเสนอทำแล้ว: กระดานรูป + ปุ่มฟัง max-w-md กลางจอ (จอคอมรูปสูงจนแถบผลเกือบหลุดจอ)
  · แชททดสอบรอบสอง: เสียงไม่มีบั๊ก (วัดใหม่ด้วย this.src + ตอน play() resolve ตรงทุกข้อ — รอบแรกวัดจาก currentSrc) · จอคอม: ตัวปกติผ่าน
    แต่ 768 + ตัวใหญ่ max-w-md (rem) = 560px แถบผลหลุดจอ → แก้: game-shell ห่อกระดาน + แถบผล + ปุ่ม ให้กว้างเท่ากันกลางจอ
    md:max-w-[min(28rem, max(12rem, (100dvh − 26rem) × 1.33))] (หดตามความสูงจอ · rem คิดรวมขนาดตัวอักษร) · มือถือเต็มกว้างเหมือนเดิม
    (คำนวณ: 711 ตัวปกติ ≈ 659px · ตัวใหญ่ ≈ 652px · 650 ตัวปกติ ≈ 599px · ตัวใหญ่ ≈ 641px — อยู่ในจอทั้งหมด)
  · แชททดสอบรอบสาม: ตัวปกติผ่านทุกขนาด · ตัวใหญ่จอเตี้ย แถบผลตอนตอบถูก (2 บรรทัด + เส้น) เกินจอ 19px (711) / 59px (650) → แก้:
    แถบผล sticky bottom-3 (เนื้อหาสูงเกินจอ → ติดขอบล่างจอ · pointer-events-none ไม่บังการแตะรูป) + สูตรเผื่อ 29rem (เดิม 26)
  → แชททดสอบรอบสี่ผ่านทุกข้อ · ข้อเสนอค้าง: 320 + ตัวใหญ่ แถบผลตอนตอบผิดสูง 135px ลอยทับรูปแถวล่าง ~60% (แตะได้แต่มองยาก) →
    ทำแถบให้กะทัดรัดบนจอแคบ หรือเว้น padding ใต้กระดานเท่าความสูงแถบ (ทำพร้อม 7.2.2/7.2.4)
    · ผู้ใช้ตัดสิน (2026-12-07 "เอาตามนั้น"): บททบทวน 40 คำ คงแบบเดิม — แบ่ง 3 เกม ≈ 14/13/13 ข้อ ทุกคำ 1 ครั้ง (ไม่จำกัดจำนวนข้อ) · /en ชื่อรูปเป็นคำแปลไทย (ตั้งใจ)
- 6.8.8 (หน้าตาเท่านั้น ไม่เปลี่ยนการทำงาน · ตามภาพตัวอย่าง Game/Result ในแคนวาส): components/ui/result-hero.tsx (ใหม่) — ResultHero
  (การ์ดฟ้าไล่เฉด + กากบาทกลับหน้าหลัก + ป้ายน้ำเงินเข้ม rounded-[12px] (ข้อสังเกต 6.8.7) + visual + h1 + subtitle + กล่องสถิติลอยทับ) /
  StatTile / RingStatTile — ใช้ร่วมกันใน lesson-finish (ย้ายโค้ดออก หน้าตาเหมือนเดิม) และ game-result
  · game-result.tsx: ดาว 3 ดวงในการ์ดฟ้า (ดวงกลางใหญ่ยกขึ้น · ดาวว่าง = ขาวจาง) + "ได้ x จาก 3 ดาว" + สถิติ (วงเขียว % ถูกตั้งแต่ครั้งแรก / +XP)
    + "ถูกทุกข้อ" กล่องเขียวอ่อน หรือ คำที่ผิดในการ์ด surface + สถานะบันทึก (ไอคอน) + ปุ่ม (เล่นอีกครั้ง/กลับหน้าหลัก 2 คอลัมน์ตั้งแต่ sm)
  · game-shell.tsx: prop exitHref (กากบาทซ้ายบน "ออกจากเกม") + แถบข้อแบบช่อง (เขียว = ถึงแล้ว, ยังไม่ถึง = bg-input · > 12 ข้อ = แถบเส้นเดียว)
    + การ์ดคำสั่ง surface (ไอคอนในกรอบฟ้าอ่อน 48px + ข้อความ + นับถอยหลังในการ์ด) + แถบผลพื้นทึบ (ถูก เขียว/ผิด แดง/หมดเวลา เหลือง —
    ตัวอักษรคู่สีของ token ≥ 4.5:1 · ไอคอนในวงจาง · เด้งขึ้นเบาๆ motion-safe)
  · i18n: game.exit, game.result.statXp (ใหม่) · ลบ game.result.xp (ไม่ใช้แล้ว) · /dev/ui-preview กระดานจำลองใส่ exitHref="/"
  · ทดสอบเอง: typecheck/lint ผ่าน · ดูจริงใน /dev/ui-preview: แตะผิด/ถูก (แถบแดง/เขียว), ตัวนับถอยหลัง, หน้าผล 1 ดาว + คำผิด, ถูกทุกข้อ 3 ดาว, สว่าง/มืด
  · ยังไม่ทำ (7.2 พร้อมเกมแรก): ไปข้อถัดไปเองเมื่อตอบถูก (แถบนับในแถบผล) · แอนิเมชันบนรูปที่ตอบ · XP ระหว่างเล่นบนแถวบน
  → แชททดสอบรอบแรกผ่านทุกข้อ · ข้อเสนอค้าง (ทำใน 7.2): (ก) ช่องข้อที่ยังไม่ถึงจาง (bg-input 1.35:1 สว่าง / 1.62:1 มืด) →
    ถ้าอยากให้เห็นจำนวนช่องชัดใช้สีที่ได้ ≥ 2:1 (ข) สถานะบันทึกในหน้าผลต้องเลือกตามล็อกอินจริง (กระดานจำลองส่ง "device" ตายตัว)
- 6.8.7 (หน้าตาเท่านั้น ไม่เปลี่ยนการทำงาน · ไม่มีภาพตัวอย่างหน้าตั้งค่า/แนะนำในแคนวาส → ทำตามแนวหน้าตา): lesson-finish.tsx — การ์ดหัวฟ้าไล่เฉด
  (กากบาทมุมซ้ายบน = กลับหน้าหลัก, ป้าย "Stage 1 · บทที่ x", ถ้วยในวงขาวจาง, h1 + ชื่อบท, ของตกแต่งข้างถ้วยเท่านั้น) + กล่องสถิติลอยทับขอบล่าง
  (คำที่ฟังครบ / เวลาเรียน / พูดผ่าน % วงเขียว — ช่องที่ 3 เฉพาะเมื่อได้พูดจริง ≥ 1 คำ) + หมายเหตุ (ทบทวนพรุ่งนี้ = ม่วงอ่อน, ตอบแบบกดเลือก = เทา,
  สถานะบันทึก = ไอคอน + ข้อความเล็ก role=status) + ปุ่ม (บทถัดไป เด่น · เล่นเกม เร็วๆ นี้ · เรียนอีกครั้ง/กลับหน้าหลัก 2 คอลัมน์ตั้งแต่ sm)
  · lesson-player ส่ง stageLabel/title ให้หน้าจบบท · i18n lesson.finished: summary → statWords/statTime
  · หน้าตั้งค่า: การ์ด surface + ไอคอนสีหน้าหัวข้อ (ตัวอักษร ฟ้า / เป้าเวลา เหลือง / แนะนำ ม่วง) — components/ui/icon-tile.tsx (ใหม่)
  · option-group.tsx: prop icon · ข้อเสนอ (ข) 6.8.1: ขอบการ์ดที่ไม่ได้เลือก muted-foreground/75 (≈3.4:1 สว่าง · ≈4.7:1 มืด — border-input แค่ 1.4:1
    จึงไม่ใช้) + ขอบล่าง 4px แบบกดยุบ · ที่เลือก = พื้น primary-soft + ขอบล่าง primary-edge
  · onboarding-guide.tsx: แถบขั้น 3 ช่อง (ตกแต่ง) + ข้อความ "ขั้นที่ x จาก 3" เดิม · ไอคอนประจำขั้น (เป้า เหลือง / ประกาย ฟ้า / จรวด เขียว) ·
    ปุ่มตัวอย่างหน้าตาเหมือนในบท (ฟัง = ฟ้าเต็ม, เต่า = กรอบฟ้า, ไมค์ = สีพูด) · ป๊อปอัปมุม 28px เงาลึก · DailyGoalPicker showIcon=false ในป๊อปอัป
  · ทดสอบเอง: typecheck/lint ผ่าน · ดูจริง: บท 001 จบบท (2 ช่องสถิติ), /dev/ui-preview บทจำลองพูดแบบกดเลือก (หมายเหตุม่วง/เทา),
    /th/settings + ป๊อปอัป 3 ขั้น สว่าง/มืด · ยังไม่ได้เห็นช่อง "พูดผ่าน %" กับไมค์จริง (ต้องพูดจริง)
  · แชททดสอบรอบแรก: ไม่ผ่าน 1 จุด → แก้แล้ว: ป้าย "Stage 1 · บทที่ x" ขาวบน white/15 ได้ 3.97–4.11 → พื้นทึบ #14449a (≈8.6:1) มุม rounded-2xl
    (ขึ้น 2 บรรทัดได้ที่ en + ตัวใหญ่ + 320) · ข้อเสนอทำแล้ว: ตัวเลือกขนาดตัวอักษร 3 คอลัมน์แคบ 64px สูง 149px ที่ 320 + ตัวใหญ่
    → 1 คอลัมน์เมื่อจอ < 360px หรือ ตัวใหญ่ + < 480px · "ก Aa" ไม่ตัดบรรทัด
    · ค้างไว้ (มีอยู่เดิม ไม่ใช่ขั้นนี้): แถบเมนูล่างมือถือที่ 320 + ตัวใหญ่ ชื่อเมนูถูกตัดเป็น … (ช่อง 38px ข้อความ 59px)
  → แชททดสอบรอบสองผ่านทุกข้อ (ป้าย Stage 9.04:1 สว่าง/มืด · ตัวเลือกขนาดตัวอักษร 1/3 คอลัมน์ตามจอและขนาดตัวอักษรถูกต้อง)
- 6.8.6 (หน้าตาเท่านั้น ไม่เปลี่ยนการทำงาน): audio-button.tsx variant "labeled" (สูง 64px มีคำ ฟัง/ฟังช้า — ฟัง = ปุ่มหลักขอบล่าง, ฟังช้า = กรอบ ·
  ชื่อที่อ่านเดิม "ฟัง: …") · vocab-card.tsx: ไม่มีกรอบการ์ดนอกแล้ว — ภาพใหญ่มุม 24px เงา (แนวนอน object-cover / แนวตั้ง contain) + แถบลอยบนภาพ
  "ฟังแล้วลองเดาความหมาย" + ปุ่ม "ดูคำ" สีเข้ม (โหมดซ่อน) · ปุ่มฟังคำ 2 ปุ่มใหญ่ (group aria-label "ฟังคำ") · คำ/คำแปล และประโยคตัวอย่างเป็น surface
  · lesson-player.tsx ระหว่างเรียน: แถวบน = ปุ่มกากบาท (ไอคอน + aria-label/title "ออกจากบทเรียน") + แถบความคืบหน้าสีเขียว + เวลา ·
  ชื่อส่วนเป็นป้าย (ฟัง = ฟ้าอ่อน / พูด = ส้มอ่อน) · ปุ่ม "ต่อไป" สีเข้ม (foreground) · แถบล่างคอมมีเงาลอย · หน้าแนะนำบท surface (ปุ่มออกแบบมีข้อความคงเดิม)
  · mic-button.tsx โหมดตรวจ: สีพูด (speak-foreground — ขอบ/ไอคอน, ฟังอยู่ = พื้นเต็ม) · โหมดพูดตามม่วงเดิม · ไม่ได้เพิ่มปุ่ม "พูดตาม" ในส่วนฟัง (ฟีเจอร์เดิมไม่มี)
  · i18n audio.listen/listenSlow, vocab.guessHint
  · แชททดสอบรอบแรก: ไม่ผ่าน 2 จุด → แก้แล้ว: (1) ปุ่ม "ฟัง" (เด่น) ตอน error แดงบนฟ้า 1.03:1 → พื้นการ์ด + ขอบ/ตัวอักษรแดง ·
    (2) แถบ "ดูคำ" ลอยบังภาพ 44–57% บนจอแคบ → < sm อยู่ใต้ภาพ, sm ขึ้นไปลอยเหมือนเดิม · ข้อเสนอ: en ปุ่มฟังช้า "Listen slowly" (ตรงกับชื่อ
    "Listen slowly: …" — WCAG 2.5.3) · ขอบปุ่มฟังช้า primary/40 · dev server SSR ค้าง (คลาสเก่า) → รีสตาร์ท
- 6.8.5: (learn)/stage/[stageSlug]/page.tsx (static เฉพาะ stage ที่มีบท · อื่น 404 · ลิงก์ "ทุก Stage" + h1 + ทักษะ/อายุ/คำอธิบาย) ·
  features/curriculum/stage-map.tsx (client): progressbar "เรียนแล้ว x จาก y" (y = lessonCount ของ stage) · ทะเล (#cfebfb / มืด #12304a) สูงตามจำนวนบท ·
  ตำแหน่งแนวนอนเป็น % วนทุก 8 บท [50,32,24,32,50,68,76,68] · แนวตั้งบทละ 100px · เส้นทาง SVG viewBox 0..100 × px (preserveAspectRatio none +
  vector-effect non-scaling-stroke) จบแล้ว = เส้นเขียว ที่เหลือ = จุดขาว · เกาะ 3 ชั้น (เงาน้ำ/ทราย/หญ้า, ล็อก = หญ้าจาง, บทถัดไปใหญ่ 1.2) ·
  บทจบ = ลิงก์วงเขียวถูก (เรียนซ้ำได้) · บทถัดไป = ลิงก์วงฟ้าไล่เฉด 68px ลอย (animate-map-bob) + กล่อง "บทถัดไป · บทที่ n" ชื่อบท + ปุ่ม "เริ่มเรียน"
  (กล่อง aria-hidden ปุ่ม tabIndex -1 — วงบทคือลิงก์หลักที่มีชื่อเต็ม) · ล็อก = วงเทากุญแจ / บททบทวน = เพชรม่วง (role=img ชื่อ "… ยังล็อก") ·
  ป้ายชื่อบท (card/95) อยู่ฝั่งที่มีที่ กว้างไม่เกินที่เหลือ (min 15rem, calc) · ฉาก: คลื่น/ต้นมะพร้าว/เมฆ/เรือ ตำแหน่งตายตัว (aria-hidden) ·
  globals.css --animate-map-bob / --animate-map-drift (motion-reduce:animate-none ทุกจุด) · "อีก n บทใน Stage นี้" ถ้าบทที่มีน้อยกว่าแผน ·
  รายการบทเป็น <ol class=contents> · stage-list.tsx ปุ่มการ์ดเด่น → "ดูเส้นทางบท" /stage/<slug> · LessonSummary + kind · i18n stageMap.*, stageList.viewMap
  · ทดสอบเอง: typecheck/lint/build ผ่าน · /th,/en/stage/01-baby 200 · 02-toddler (ยังไม่มีบท) และ slug ผิด 404 · ยังไม่ได้ดูจอจริง (แท็บหลุดกลุ่ม)
  · แชททดสอบรอบแรก: ไม่ผ่าน 2 จุด → แก้แล้ว: (1) ป้าย/กล่องทับกันที่ 320 และตัวอักษรกลาง/ใหญ่ (ระยะ px คงที่) → แนวตั้ง/ระยะป้าย/เกาะ/ฉาก
    เป็น rem (STEP 7rem, ระยะป้าย 2.75rem) + เว้นที่ใต้บทถัดไป 3.5rem + ชื่อบท line-clamp-2 + บททบทวนตัด "ทบทวน:" ออกจากชื่อที่แสดง ·
    (2) วงบทกับเกาะ/ทะเล < 3:1 → ขอบ 3px ทุกวง: จบแล้ว เขียวเข้ม #137a43 + ขอบขาว · ล็อก ขอบ #5b6b86 (มืด #a3aec6) · ทบทวน rounded-lg ขอบ review
    พื้น review-soft · ข้อเสนอที่ทำแล้ว: focus ring สีเข้มทุกวง (ring-foreground) · aria ไม่ซ้ำคำทบทวน · ol/li display:contents คงไว้ (ข้อเสนอ ง)
    · dev server ส่ง CSS เก่าอีกครั้ง (ไม่มี animate-map-*) → รีสตาร์ท
- 6.8.4.2: (learn)/stage/page.tsx (static · ข้อความ stage จาก i18n stages.* + อายุ ageRange/agePlus) · features/curriculum/stage-list.server.ts
  loadStageCards (stages.ts + ภาพ stage-<slug> จาก manifest) · stage-list.tsx (client, อ่านความคืบหน้าครั้งเดียว): Stage ที่กำลังเรียน = stage ของบทถัดไป
  → การ์ดเด่นขอบฟ้า 2px (ภาพ 80/96px + "Stage n · อายุ" + ป้ายกำลังเรียน + ชื่อ · ทักษะ + คำอธิบาย + progressbar + "x/y บท" + ปุ่ม "เรียนบทถัดไป"
  (ดูเส้นทางบทมาใน 6.8.5)) · Stage อื่น = แถว (มือถือ) / การ์ดภาพปก 4 คอลัมน์ (xl) + ป้าย เรียนจบแล้ว / ยังล็อก (sr-only "เรียนจบ Stage n เพื่อปลดล็อก")
  · ปลดล็อก: Stage 1 เสมอ, ถัดไปเมื่อจบครบทุกบทของ Stage ก่อนหน้า · ภาพแนวตั้ง object-position 50% 25% (ข้อเสนอ ก 6.8.4.1) · ล็อก = saturate .75
  · navigation.constants: Stage เปิดแล้ว (ไม่ comingSoon) · i18n stageList.*
- 6.8.4.1: ไม่แก้โครง manifest — ภาพ Stage = รายการใน images (id stage-<slug>, path images/stages/stage-<slug>.webp, source pixabay) ·
  save-image.schema target kind "stage" · image-picker-data.server: loadStageItems (คำค้นเริ่มต้น = แนวภาพที่ผู้ใช้ OK) + stageImageId +
  loadTargetItems (vocab/place/stage — ใช้ใน /api/dev/images และ /actions แทน ternary เดิม) · /dev/image-picker ?covers=stages (ชิป "ภาพทั้ง 8 Stage") ·
  /credits หมวด "ภาพประจำ Stage" (IMAGE_GROUPS stages ขึ้นก่อน vocab) · บันทึกแล้ว 8 ภาพผ่าน POST /api/dev/images: 01 2972221 ทารกยิ้ม ·
  02 2603224 เด็กหัดเดินจูงมือ · 03 2801332 ตัวต่อ · 04 857021 เด็กอ่านหนังสือ (600×899) · 05 1093758 เขียนดินสอ · 06 876543 เด็กนักเรียน ·
  07 4784916 นักเรียนคุยกับครู · 08 2373727 สนามบิน (ไฟล์ใน media/ ไม่ขึ้น Git · manifest ขึ้น)
- 6.8.3: หน้าหลัก ([locale]/page.tsx) — คำทักทาย "สวัสดี" + h1 "วันนี้เรียนต่ออีกนิดนะ" (เดิม h1 sr-only) · next-lesson-card.tsx → HomeLessonOverview
  (อ่านความคืบหน้าครั้งเดียว · grid คอม lg = ซ้าย/ขวา 20rem · มือถือเรียงลงมา): การ์ดบทถัดไปพื้นฟ้าไล่เฉด #1d64d8→#2563eb (มืด #1a4fb3→#1f5cd0)
  ตัวอักษรขาวทั้งหมด + รูปบทกรอบขาวโปร่ง + เวลา/จำนวนคำ (nextLesson.meta) + ปุ่มขาวตัวอักษรฟ้าเข้ม (ปุ่มเด่นปุ่มเดียว) · การ์ด Stage ที่กำลังเรียน
  (วง conic success = % บทที่จบ / lessonCount ของ stage ใน content/stages.ts · stage = ของบทถัดไป) · features/study-timer/daily-goal-tile.tsx
  เป้าเวลาต่อวันจากค่าที่ตั้ง + "การนับเวลา…จะมาเร็วๆ นี้" + ลิงก์เปลี่ยนเป้า → /settings · ส่วน "กำลังจะมา": ภารกิจประจำวัน / เรียนต่อเนื่องและ XP /
  ทบทวนประจำวัน (ไม่มีตัวเลขปลอม) · lessons.server.ts LessonSummary + minutes, wordCount · i18n home.* แทน homePlaceholder.* (ลบ)
  · ระหว่างทำ: แท็บ localhost หลุดจากกลุ่มของแชทนี้ → ไม่เปิดหน้าต่างใหม่ เช็กด้วย curl (200, มีข้อความใหม่) ให้แชททดสอบดูจอจริง
  · แชททดสอบรอบแรก: ไม่ผ่าน 1 จุด → แก้แล้ว: วงตกแต่ง bg-white/10 มุมขวาบนทับป้ายที่จอ 320 (ขาว 4.43) → ย้ายมุมล่างขวา + bg-white/5 ·
    ข้อเสนอที่ทำแล้ว: 2 คอลัมน์เริ่มที่ xl (เดิม lg — คอลัมน์ซ้ายเหลือ 332px ที่ 1024) · "กำลังจะมา" 3 ช่องด้วย container query @xl (กล่อง ≥ 36rem) ·
    มือถือ/จอแคบเรียง บทถัดไป → Stage → เป้า → กำลังจะมา (grid row/col ที่ xl) · กรอบโหลด role=status + sr-only แทน aria-label · min-h-64
    · หมายเหตุ: แชททดสอบจบบท 001, 002 ในบัญชีที่ login ระหว่างทดสอบ
- 6.8.2: navigation.constants.ts — NAV_ITEMS 6 รายการ (หน้าหลัก, Stage, แผนที่เมือง, มินิเกม, ทบทวนประจำวัน, ตั้งค่า) · inDock (มือถือ 5 ปุ่ม
  ไม่มีทบทวน) · comingSoon: Stage (เปิดใน 6.8.4), เมือง, มินิเกม, ทบทวน · isFocusRoute (/stage/<s>/lesson/<l>) · isActiveNav (รวมหน้าย่อย)
  · app-sidebar.tsx คอม (md+): sticky เต็มความสูง w-72 — ชื่อเว็บ + เมนู + ล่างสุด ภาษา/ธีม แถวแรก บัญชีแถวที่สอง (กันล้น)
  · mobile-dock.tsx มือถือ (< md): แถบลอยล่าง 5 ปุ่ม (ไอคอน + ข้อความ 14px, ปุ่มสูง 56px) เมนูที่ยังไม่มีหน้า = จาง aria-disabled ชื่อ "… (เร็วๆ นี้)"
  · site-navbar.tsx เหลือเฉพาะมือถือ (ชื่อเว็บ + ภาษา + ธีม + บัญชี) · ลบ mobile-nav-sheet.tsx (ลิ้นชักเมนูเดิม) · skip link ย้ายไป layout
  · hide-in-focus.tsx: HideInFocus ซ่อน navbar/sidebar/footer/dock ในหน้าบทเรียน (โหมดเต็มจอ) · DockSpacer เว้นที่ล่าง h-24 ให้ dock (มือถือ)
  · button.tsx: แก้ข้อเสนอ (ก) 6.8.1 — ย้าย active:translate-y-px จากคลาสฐานไปทุก variant ยกเว้น default → ปุ่มหลักยุบ 2px เท่าขอบล่าง
  · user-menu.tsx: แถวบัญชี flex-wrap (ชื่อ + ออกจากระบบ ขึ้นบรรทัดใหม่ได้ใน sidebar) · i18n nav.stage / nav.games
  · แชททดสอบรอบแรก: ไม่ผ่าน 1 จุด → แก้แล้ว: ปุ่ม "เร็วๆ นี้" ในแถบลอย text-muted-foreground + opacity-70 = 3.04:1 (มืด 4.33) → เอา opacity ออก
    (เท่า sidebar 5.76/7.77) · ข้อเสนอที่ทำแล้ว: (ก) skip link สูง 44px (min-h-11) · (ข) ปุ่มเร็วๆ นี้ role=link + aria-disabled + ชื่อจากข้อความ
    ข้างใน + sr-only "(เร็วๆ นี้)" แทน aria-label บน span
  · แชททดสอบรอบ 2: ไม่ผ่าน — ปุ่มเร็วๆ นี้หน้าตาเหมือนปุ่มที่กดได้ → ปุ่มกดได้ใช้ text-foreground · ปุ่มเร็วๆ นี้ เทา + กุญแจเล็กที่มุมไอคอน · เอา title ออก
- 6.8.1: globals.css — ชุดสีใหม่ (hex จากภาพตัวอย่าง) light/dark · token ใหม่: primary-edge (ขอบล่างปุ่ม), primary-soft, success-soft,
  warning-soft, warning-text (ตัวอักษร XP บนการ์ด/พื้นเหลืองอ่อน), speak / speak-foreground / speak-soft / speak-edge (พูด),
  review / review-soft (ทบทวน) · shadow-card, shadow-float · @utility surface (การ์ดพื้นฐาน: พื้นการ์ด + ขอบ 1px + มุม ~22px + เงานุ่ม)
  · button.tsx: ตัวอักษร semibold · default มีขอบล่าง 3px สี primary-edge (กดแล้วยุบ) · variant ใหม่ soft · มุม 14px เท่าเดิม
  · /dev/ui-preview: กล่อง "ชุดสี ปุ่ม และการ์ด แบบใหม่ (6.8.1)" (tokens-preview.tsx) · หน้าเดิมทั้งเว็บเปลี่ยนสีตามอัตโนมัติ (ยังไม่จัด layout ใหม่)
  · ระหว่างทำ: dev server ที่รันค้างจากเช้าไม่โหลด globals.css ใหม่ → รีสตาร์ท (npm run dev)
  · ข้อเสนอจากแชททดสอบ (ค้างทำ): (ก) ปุ่มหลักตอนกด: translate-y-px ของคลาสฐานชนะ active:translate-y-0.5 → เลื่อน 1px แต่ขอบล่างหาย 2px
    → ทำใน 6.8.2 (เอา translate ของฐานออกจาก variant default) · (ข) ขอบการ์ดตัวเลือกที่ไม่ได้เลือก (ตั้งค่า/แนะนำครั้งแรก) 1.23:1
    → ใช้ border-input ใน 6.8.7
- 7.1.1 (เสร็จ แชททดสอบผ่าน): src/features/games/registry.ts — GAMES (Stage 1: listen-and-pick-picture, sound-memory, tap-the-picture ·
  Stage 2: say-it, two-word-talk) ต่อเกม: skills, minStage, needsImages, timed, allowsPassiveWords · findGame · gameProblemForLesson
  (ไม่มีใน registry / stage < minStage / ทักษะที่บทยังไม่มี) · lessons.server.ts loadLesson() throw ถ้าเกมของบทใช้ไม่ได้ → build ล้ม
  · shared/game-scoring.ts: ผลต่อข้อ correct (ถูกครั้งแรก) / retried (ผิดแล้วเลือกใหม่จนถูก) / missed (หมดเวลา/ข้าม) ·
  ดาว = สัดส่วนถูกครั้งแรก ≥ 90% → 3 · ≥ 60% → 2 · เล่นจบ → 1 (0 ข้อ = 0) · XP ต่อข้อ 10 / 5 / 0 (หมดเวลาไม่หัก) ·
  คำที่ผิด = retried + missed ไม่ซ้ำ · splitWordsForGames: แบ่งตามลำดับ ช่วงแรกได้ก่อน (10 → 4/3/3 · 2 คำ 3 เกม → 1/1/0 ผู้เรียกข้ามเกมว่าง)
- 7.1.2: features/games/shared/game-shell.tsx — progress bar + "เกม x จาก 3 · ข้อ x จาก y" + ชื่อเกม (h1 รับ ref ไว้ย้าย focus) +
  คำสั่ง (ไอคอน + ข้อความไทย) + นับถอยหลัง (timer: totalSeconds/running/resetKey/onTimeout — หยุดนับตอนแท็บไม่อยู่หน้าจอ ·
  หมดเวลาเรียก onTimeout ครั้งเดียว · เหลือ ≤ 3 วิ แถบแดง + screen reader อ่าน) + แถบผล ถูก/ผิด/หมดเวลา (สี + ไอคอน + ข้อความ ใน role=status)
  + children (กระดานเกม) + footer (ปุ่มของเกม)
  · game-result.tsx — confetti + ดาว 3 ดวง (ดาวเต็มเติมเหลืองขอบเข้ม / ดาวว่างขอบเทา + ข้อความ "ได้ x จาก 3 ดาว") + "+XP" +
  "ถูกตั้งแต่ครั้งแรก x จาก y ข้อ" + คำที่ผิด (รูป + ปุ่มฟังปกติ/ช้า · Stage 1–3 ไม่มีตัวหนังสืออังกฤษ ชื่อปุ่ม/alt = คำแปลไทย ·
  Stage 4+ แสดงคำ) หรือ "ถูกทุกข้อ" + สถานะบันทึก + ปุ่มเด่น "บทถัดไป" (ไม่มีบทถัดไป = "กลับหน้าหลัก") / "เล่นเกมอีกครั้ง" / "กลับหน้าหลัก"
  · i18n game.* (ชื่อ/คำสั่งของ 5 เกม, feedback, result) th/en · /dev/ui-preview มีกระดานจำลอง (game-preview.tsx — ไม่ใช่เกมจริง)
  · ทดสอบเอง: typecheck/lint ผ่าน · ลองใน Chrome: แตะผิด → แถบแดง, แตะถูก → แถบเขียว + กรอบเขียว + ตัวนับหยุด ·
    เปิดนับถอยหลัง → หมดเวลา → แถบ "หมดเวลา" + กรอบเฉลย · จบเกม → 1 ดาว +5 XP คำที่ผิด 2 คำ (รูป + ปุ่มฟัง)
  · แชททดสอบรอบแรก: ไม่ผ่าน 2 จุด → แก้แล้ว: (1) แถบ "ถูกต้อง" ตัวอักษรเขียวบนพื้นเขียวอ่อน 4.36:1 → ตัวอักษรทุกแถบเป็นสีหลัก
    (text-foreground) ไอคอน/ขอบเป็นสีของผล (2) ปุ่มฟังในการ์ดคำที่ผิดยื่นทับการ์ดข้างๆ ตอนจอแคบ + ตัวอักษรกลาง/ใหญ่ → grid
    auto-fill minmax(9rem) (ลดคอลัมน์เองตามขนาดตัวอักษร) + แถวปุ่ม flex-wrap · ข้อเสนอที่ทำแล้ว: (c) total 0 ไม่ขึ้น "ถูกทุกข้อ" ·
    (f) แถบเวลาสี primary เต็ม (เดิม /70 = 2.82:1) · (d) ปุ่ม dev ตัดบรรทัดได้ · ไอคอนนาฬิกาทราย/ขอบดาวเต็มในโหมดมืดใช้ text-warning
  · ค้างทำใน 7.2 (เกมจริง): (a) ปุ่มฟัง/ชื่อรูปในเกมฟังห้ามเฉลยคำตอบ (title "ฟัง: แม่" + aria-label รูป) → ปุ่มฟังเป็น "ฟังคำ"/"ฟังช้า"
    และตัดสินเรื่องชื่อรูปกับ screen reader · (b) หลังกด "ข้อถัดไป"/จบเกม ย้าย focus ไป headingRef (GameShell/GameResult รองรับแล้ว)
## บันทึกภาพ Stage 1 (ก่อน 7.2)
- ภาพ Stage 1 — 2026-12-06 เลือกภาพ 19 คำสุดท้าย (บท 018 little-words, 019 baby-things) → ครบ 160/160
  · ภาพทั้งหมดอยู่ใน media/images/vocab/<หมวด>/ (ไม่ขึ้น Git) · manifest ขึ้น Git · ไม่มีคำที่ต้องใช้ภาพ AI
  · คำนามธรรมใช้ภาพใกล้เคียงที่สุดที่ไม่มีตัวหนังสืออังกฤษ: no = มือเด็กยกห้าม · please = ประนมมือหน้าอ้อนวอน · thank-you = มือยื่นรับของขวัญ ·
    more = เด็กยื่นชามเปล่า · all-done = ชามที่กินหมดเหลือแต่กระดูก · uh-oh = ผู้หญิงทำแก้วหก · oops = ผู้ชายเคาะหัว "พลาดแล้ว" ·
    peekaboo = เด็กโผล่จากผ้าคลุม · look = เด็กชี้ · lullaby = ตุ๊กตาเด็กหลับบนโน้ตเพลง (หัวกระดาษมีตัวหนังสือจางอ่านไม่ออก) ·
    burp = ผู้ชายเอามือปิดปาก (ไม่ใช้ภาพพ่ออุ้มลูกพาดบ่า เพราะคล้ายภาพ hug)
  · เลี่ยงภาพคล้าย: nap = ผู้ชายงีบบนโซฟา (sleep = ทารกหลับ) · crib = เตียงซี่กั้นไม่มีคน · playpen = คอกพลาสติกสีฟ้ามีเด็กหลายคน ·
    oops ไม่ใช้ภาพไอติมหล่น (คล้าย yummy)
  · แชททดสอบรอบแรก: ไม่ผ่าน 1 จุด + ข้อเสนอ 4 ข้อ → แก้แล้ว: oops เดิม (7633351) เป็นท่านิ้วจ่อขมับเหมือนปืน ไม่เหมาะกับเด็ก →
    เปลี่ยนเป็นคนเหยียบเปลือกกล้วยลื่น (6961349 · oops.v2) · (a) love ใช้ภาพเดียวกับ dad → เด็กชายกอดลูกโป่งหัวใจ (1237688 · love.v2) ·
    (b) bed มีกรอบรูปเขียน "me and you" → ห้องนอนเตียงใหญ่ไม่มีตัวหนังสือ (5664221 · bed.v2) ·
    คงไว้: (c) please — หาภาพเด็กแบมือขอแล้วไม่มีภาพที่สื่อ "ขอ" ชัด (ได้แต่ยื่นมือ/ยักไหล่) · ภาพเดิมหน้าอ้อนวอนชัด ต่างจากไหว้ที่หน้าเรียบ ·
    (d) playpen — ค้น play yard / baby fence / illustration แล้วไม่มีคอกกั้นเด็กเล็กที่ชัดกว่า
  · แชททดสอบรอบสองผ่าน (มีข้อเสนอ): love (ลูกโป่งหัวใจแดง) อาจสับสนกับ balloon (ลูกโป่งหลายสี + ประโยค "big red balloon")
    → ค้างทำใน 7.1/7.2: ใส่ tag look-alike ให้ love กับ balloon (ให้เกมไม่เอามาเป็นตัวเลือกพร้อมกัน) พร้อมระบบ look-alike-* ของเกม
  · เพศในภาพ: rattle เป็นเด็กผู้ชาย → voice male + สร้างเสียงใหม่ 4 ไฟล์ (rattle.v2.mp3, Kokoro) · คำอื่นตรงอยู่แล้วหรือดูเพศไม่ออก

## วิธีแก้ตารางครั้งต่อไป (Supabase ใช้ migrate dev ไม่ได้ เพราะต้องมี shadow DB)
1. แก้ prisma/schema.prisma → `npm run db:diff -- -o prisma/migrations/<YYYYMMDDHHMMSS>_<ชื่อ>/migration.sql`
   (diff จาก DB จริง → schema ใหม่) → ตรวจ SQL + เพิ่ม RLS/CHECK ให้ตารางใหม่ → `npm run db:deploy`
2. ห้ามแก้ไฟล์ migration ที่ deploy แล้ว · ขั้นที่แก้ตารางนับเป็นขั้นเสี่ยง (commit + tag ก่อน)
3. ตารางใหม่ต้องใส่ ENABLE ROW LEVEL SECURITY เองใน migration เสมอ (default privileges ของ postgres ปิดสิทธิ์ anon/authenticated แล้ว
   แต่ default ของ role supabase_admin ยังให้สิทธิ์ anon — แก้จาก postgres ไม่ได้ จึงต้องพึ่ง RLS เป็นชั้นที่สอง)

## ขั้นต่อไป
1. 4.3.3 เพศคนในภาพ → voice ของคำ
2. ตอน deploy: เพิ่ม redirect URI โดเมนจริงใน Google client + ตั้ง AUTH_SECRET (ค่าใหม่) / AUTH_GOOGLE_* ใน Vercel

## ปัญหาที่ยังไม่แก้
- npm (11.19) ไม่รัน install script ของ @parcel/watcher และ @swc/core (มากับ extractor ของ next-intl ที่เราไม่ใช้)
  — ตั้งใจไม่ approve (ทั้งสองมี binary สำเร็จรูปผ่าน optional deps) · ถ้าภายหลังมี error เกี่ยวกับ 2 ตัวนี้ค่อยพิจารณา
- ถ้า typecheck/build error ใน .next/dev/types หลังย้ายไฟล์ route → ลบ .next/dev (cache ของ dev server เก่า) แล้วรันใหม่
- ถ้าเพิ่ม key ใน messages/*.json แล้ว typecheck ยังฟ้องว่าไม่มี key → ลบ tsconfig.tsbuildinfo (cache ของ tsc) แล้วรันใหม่
- หน้า error/signin มาตรฐานของ Auth.js (/api/auth/error, /api/auth/signin) เป็นภาษาอังกฤษ ไม่มี i18n — เราข้ามหน้า signin
  ด้วยการเรียก signIn("google") ตรง · หน้า error (เช่นยกเลิก consent/ไม่อยู่ใน Test users) ทำเป็นหน้าในเว็บภายหลัง
- `next start` ในเครื่องต้องตั้ง AUTH_TRUST_HOST=true ไม่งั้น Auth.js ไม่ยอมรับ host (dev และ Vercel ไม่ต้อง)
- หน้า 404 (/th/อะไรก็ได้) ยังเป็นหน้ามาตรฐานของ Next — ทำหน้า not-found ตามภาษาพร้อม route group ในเฟสถัดไป
- route group (marketing)/(learn) ยังไม่ได้สร้าง (sidebar ยังขึ้นทุกหน้า) — ทำตอนสร้างหน้า login/หน้าหลักในเฟส 2–3
- ทุกเครื่องที่จะ commit ต้องติดตั้ง gitleaks เอง (`winget install Gitleaks.Gitleaks`) ไม่งั้น pre-commit จะ block
  และหลัง clone ต้องรัน `npm install` (prepare → husky ตั้ง core.hooksPath ให้) + `graphify hook install` ถ้าต้องการกราฟอัตโนมัติ
- ยังไม่ได้ทดสอบ `git commit` จริงที่ถูก block ผ่าน husky ใน repo นี้ (ทดสอบ hook script ตรงๆ แล้วผ่าน) → ผู้ใช้ต้องลองเอง
- script นอก Next.js (เฟส 5, 11) ที่ใช้ serverEnv ต้องรันด้วย `tsx --conditions=react-server` (ไม่งั้น server-only จะ throw)
- ยังไม่มี test framework (spec ต้องการ `test` ใน predeploy) — ขั้น 1.3 ทดสอบด้วย script ชั่วคราว 11 กรณี; ควรเพิ่ม vitest ก่อนเฟส 12
- next.config.ts เปิด cacheComponents + partialPrefetching (ค่าเริ่มต้นของ Next 16.4) — ต้องคำนึงถึงตอนทำหน้าที่ใช้ session/DB
- ตัดสินใจแล้ว: ใช้ Supabase (project web-learn-english, Singapore, Free) · Data API ของ Supabase เปิดอยู่ แต่จะเปิด RLS
  ทุกตาราง (ไม่มี policy) ใน 2.1.2 ทำให้อ่าน/เขียนผ่าน Data API ไม่ได้ — Prisma ต่อด้วย role postgres (เจ้าของตาราง) จึงไม่ติด RLS
- รหัส DB หลุดในแชท 2026-12-01 (สคริปต์ตรวจของ Claude พิมพ์ URL ตอน error) → ผู้ใช้รีเซ็ตรหัสแล้ว และทดสอบต่อได้ทั้ง 2 URL ·
  สคริปต์ที่อ่าน env ต้อง redact ทุก output รวมถึง error เสมอ
- ตอน deploy ครั้งแรกบน Vercel (Fluid compute): สร้าง pg.Pool เอง (ssl CA, max 5) → new PrismaPg(pool) +
  attachDatabasePool(pool) จาก @vercel/functions เพื่อปิด connection idle ก่อน instance ถูกพัก
- Prisma error codes (Prisma 7 + driver adapter): unique ซ้ำ = P2002 · CHECK constraint = P2039 (ไม่ใช่ P2004) · auth ผิด = P1000
  — ชั้น API ต้อง map เป็นข้อความทั่วไปก่อนส่ง client · log: ["error"] ของ Prisma พิมพ์ "Invalid invocation" ซ้ำ —
  ถ้าจะจัดการ log เองใน API ให้เปลี่ยนเป็น log: [{ emit: "event", level: "error" }] แล้วกรอง
- (12.3) เว็บต่อ DB ด้วย role postgres (bypassrls) — ถ้ามี SQL injection เข้าถึงได้ทุกอย่าง · ทางเลือก: role เฉพาะแอป
  (DML เฉพาะตารางของแอป ไม่มี DDL) ใช้กับ DATABASE_URL ส่วน DIRECT_URL (migrate) ยังใช้ postgres
- รอผู้ใช้: ให้แชททดสอบดู Supabase dashboard (Table Editor/Security Advisor) ในแท็บที่ผู้ใช้เปิดอยู่ไหม (ข้อ 4 ของ 2.1.2)
- แนะนำผู้ใช้ (กดเองใน dashboard): ปิด Data API ของ Supabase (Project Settings → Data API) เพราะเว็บไม่ใช้เลย
  — ปิดช่องทางที่ role supabase_admin อาจให้สิทธิ์ anon กับตารางที่แพลตฟอร์มสร้างในอนาคต
- ต้องทำในขั้นถัดไป (จากรีวิว schema): 2.2 ครอบ adapter.linkAccount ตัด access_token/refresh_token/id_token ทิ้งก่อนบันทึก
  (ใช้ Google แค่ยืนยันตัวตน) · ทุก API ห้ามส่ง id ที่เป็น BigInt (XpEvent, AnswerLog) ไป client · server คำนวณ "วันนี้" จาก
  Settings.timeZone ไม่เชื่อ date จาก client (ยอมห่างจากเวลา server ไม่เกิน ±1 วัน) · กำหนดอายุ AnswerLog (เช่น 180 วัน)
  ตอนทำเฟส 10 แล้วพึ่ง ReviewItem · พิจารณาปิด Data API ของ Supabase ถ้าไม่ใช้เลย
- npm ไม่รัน install script ของ prisma (preinstall) และ @prisma/engines (postinstall) — ไม่จำเป็น: CLI โหลด schema engine เองตอนใช้ครั้งแรก

## ส่วนที่ต่างจาก spec
- เพิ่มตัวแปร DIRECT_URL (ไม่มีในรายการ env ของ spec) — Supabase ต้องใช้ connection แยกสำหรับ migrate
- prisma.config.ts อยู่ที่ root (Prisma 7 กำหนด) · Prisma Client ถูก generate ไป prisma/generated/ (โฟลเดอร์ย่อยใน prisma/ ไม่ขึ้น Git)
- ตาราง "XP" ใน spec ทำเป็น XpEvent (บัญชีรายการ XP แต่ละครั้ง ยอดรวม = sum) เพื่อให้ตรวจย้อนหลังได้ · เพิ่มตาราง Auth.js 4 ตาราง
  (Account, Session, VerificationToken + field ของ User) ที่ @auth/prisma-adapter ต้องใช้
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
- CSP ไม่ใช้ nonce (ใส่ใน next.config ตาม spec): nonce ใช้กับ cacheComponents/Partial Prerender ไม่ได้และบังคับทุกหน้า dynamic
  จึงใช้ script-src 'unsafe-inline' (dev เพิ่ม 'unsafe-eval') · ไม่ใส่ upgrade-insecure-requests (ทดสอบ production ที่ http://localhost
  ไม่ได้ และ Vercel บังคับ https อยู่แล้ว) · เพิ่ม Cross-Origin-Opener-Policy (spec ไม่ได้ระบุ)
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
- [x] 2.1 Prisma schema ทุกตาราง + migration (ขั้นเสี่ยง: commit + tag ก่อน) — 2.1.1 ✓, 2.1.2 ✓, 2.1.3 ✓
- [ ] 2.2 Auth.js + Google login
- [x] 2.3 API บันทึกความคืบหน้า + sync
- [x] 2.4 merge localStorage เข้า DB ตอน login
- [x] 2.5 security headers

### เฟส 3 — Content
- [x] 3.1 zod schema ของ content ทุกชนิด
- [x] 3.2 stages.ts (8 stage ใหม่)
- [x] 3.3 voices.json + characters.json + places.json
- [-] 3.4 script migrate-stages — ข้าม (ดู 3.4/3.5 ใน "เสร็จแล้ว")
- [-] 3.5 รัน migration จริง — ข้าม
- [x] 3.6 เนื้อหา Stage 1 ครบ 20 บท

### เฟส 4 — ระบบหาภาพ
- [x] 4.1 Pixabay client ฝั่ง server + cache + rate limit
- [x] 4.2 หน้า /dev/image-picker
- [x] 4.3 ดาวน์โหลด + sharp + image-manifest
- [x] 4.4 หน้า /credits

### เฟส 5 — เสียง
- [x] 5.1 TTS provider abstraction
- [x] 5.2 Google TTS provider (Chirp 3 HD — ลองเรียกจริงตอน 5.5)
- [x] 5.3 Kokoro provider + createTtsProvider (ยังไม่ได้ลองกับ Kokoro จริง — ไม่มี Docker)
- [ ] 5.4 script generate-audio
- [x] 5.5 สร้างเสียง Stage 1 และทดสอบฟัง (Kokoro)

### เฟส 6 — หน้าบทเรียน
- [x] 6.0 เพิ่ม "หลักการใช้งาน" ใน spec (UI/UX) — ทุกหน้าเฟส 6 ขึ้นไปต้องผ่าน · แชททดสอบใช้เป็นเกณฑ์ตรวจ
- [x] 6.1 audio player
- [x] 6.2 การ์ดคำศัพท์ (+ ย้ายหน้า dev/audio-check → dev/ui-preview)
- [x] 6.3 ปุ่มไมค์: state machine + แถบระดับเสียง
- [x] 6.4 ปุ่มไมค์: check/repeat + fuzzy match + error
- [x] 6.5 flow หน้าบทเรียน (+ ปุ่ม "เล่นเกม" ตอนจบบท) — 6.5.1 ฟัง/จบบท · 6.5.2 พูด
- [x] 6.6 flow ครั้งแรก + ตั้งขนาดตัวอักษร + ปุ่มทั้งเว็บ ≥ 44px
- [x] 6.7 หน้าหลักแบบแรก: การ์ดบทถัดไป + รูปบท
- [x] 6.8 ปรับหน้าตาใหม่ทั้งเว็บ (ผู้ใช้สั่ง 2026-12-06 · ภาพตัวอย่าง https://claude.ai/artifact/Dy5EGcHcyzGVeKqcw2uxxm · ทำก่อน 7.2)
  - [x] 6.8.1 ชุดสี ตัวอักษร มุมโค้ง เงา + ปุ่ม/การ์ดพื้นฐาน — แชททดสอบผ่าน (มีข้อเสนอ)
  - [x] 6.8.2 เมนู: sidebar คอม + แถบลอยล่างมือถือ + โหมดเต็มจอในบท/เกม — แชททดสอบผ่าน (รอบ 3)
  - [x] 6.8.3 หน้าหลักแบบใหม่ — แชททดสอบผ่าน (รอบ 2) · ข้อสังเกต: กรอบโหลดที่ 375 สูงกว่าการ์ดจริง 52px (min-h-52 md:min-h-64 ถ้าจะเนียน)
  - [x] 6.8.4 ภาพ Stage 8 ภาพ + หน้ารายการ Stage (/stage) — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น)
    - [x] 6.8.4.1 ภาพ Stage ในระบบภาพ (/dev/image-picker + /credits) + บันทึก 8 ภาพ — แชททดสอบผ่าน (มีข้อเสนอ)
      · ค้างทำ: (ก) ภาพ 04 แนวตั้ง 600×899 → การ์ดใน 6.8.4.2 ตั้ง object-position ไม่ให้ตัดหัว · (ข) เครดิต stage-07 ชื่อเจ้าของเป็นตัวเลข
        (Pixabay ไม่มีชื่อ) → อาจแสดง "ผู้ใช้ Pixabay #…" · (ค) ตัวหนังสืออังกฤษเล็กๆ ในภาพ 01/07/08 — ไม่ผิดกฎ (ไม่ใช่ภาพคำศัพท์) — ผู้ใช้ตอบ 2026-12-06: ภาพดูออกว่าคืออะไรก็ใช้ได้ มีตัวหนังสือไม่เป็นไร → ใช้ภาพเดิม
    - [x] 6.8.4.2 หน้ารายการ Stage (/stage) + เปิดเมนู Stage — แชททดสอบผ่าน (ข้อเสนอ: กรอบโหลด min-h-64 เตี้ยกว่าหน้าจริงมาก → ทำ 2 ชิ้นถ้าจะเนียน)
  - [x] 6.8.5 หน้าแผนที่เกาะของ Stage (/stage/[stageSlug]) — แชททดสอบผ่าน (รอบ 2 มีข้อเสนอ)
    · ค้างทำ: (ก) 320 + ตัวใหญ่ ป้ายบทกลางแผนที่ (x 50%: บท 1,5,9,13,17) กว้าง 75px อ่านยาก/คำยาวล้นไม่มี … → ย้ายป้ายไปฝั่งกว้างหรือ
      overflow-wrap:anywhere · (ข) มืด: ขอบเพชรทบทวน #b79bff กับทรายเข้ม 2.91 → ทรายมืดเข้มขึ้น/ขอบสว่างขึ้น · (ค) en ตัด "Review:" แล้วตัวแรกเป็นตัวเล็ก
  - [x] 6.8.6 หน้าบทเรียน: การ์ดคำ ปุ่มฟัง/ช้า/พูดตาม ปุ่มไมค์ — แชททดสอบผ่าน (รอบ 2 · ข้อเสนอ: ขอบปุ่มฟังช้า 1.80/2.18 ถ้าอยากชัดใช้ border-primary/70)
  - [x] 6.8.7 หน้าจบบท + ตั้งค่า + แนะนำครั้งแรก — แชททดสอบผ่าน (รอบ 2 · ข้อสังเกต: ป้าย Stage 2 บรรทัดยังเป็นทรงแคปซูล เพราะ rounded-2xl = 31.5px ตอนตัวใหญ่ → ถ้าอยากเป็นมุมการ์ดใช้ rounded-[12px])
  - [x] 6.8.8 กรอบเกม + หน้าผลเกม (การไปข้อถัดไปเองเมื่อตอบถูก ทำพร้อมเกมแรกใน 7.2) — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ)

### เฟส 7 — เกม
- [x] 7.1 game-shell + game-result + registry — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น)
  - [x] 7.1.1 registry + กติกากลาง (แบ่งคำ 3 เกม, ดาว, XP, คำที่ผิด) + loader ตรวจเกมของบท — แชททดสอบผ่าน
  - [x] 7.1.2 game-shell + game-result (UI) + ตัวอย่างใน /dev/ui-preview — แชททดสอบผ่าน (รอบ 2)
  · ต่อเกมเข้าหน้าบท (แทนปุ่ม "เล่นเกม" ตอนจบบท + จบบท = เล่นเกมครบ) ย้ายไปทำพร้อมเกมแรกใน 7.2 — ยังไม่มีเกมจริงให้ต่อ
- [x] 7.2 เกม Stage 1–2 — แบ่ง 5 ขั้นย่อย (เกินขนาดขั้น)
  - [x] ก่อนเริ่ม: ภาพ Stage 1 ครบ 160/160 คำ (Claude เลือกจาก Pixabay ทีละคำ · content/image-manifest.json) — แชททดสอบผ่าน
  - [x] 7.2.1 เกมฟังแล้วเลือกรูป (listen-and-pick-picture) + ตัวเลือกรูปเลี่ยงภาพคล้าย/ซ้ำ + ไปข้อถัดไปเองเมื่อตอบถูก + ลองใน /dev/ui-preview — แชททดสอบผ่าน (รอบ 4)
  - [x] 7.2.2 เกมจับคู่เสียงกับรูป (sound-memory) — แชททดสอบผ่าน (รอบ 2)
  - [x] 7.2.3 เกมแตะรูปให้ทัน (tap-the-picture) — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ)
  - [x] 7.2.4 ต่อเกมเข้าหน้าบท + บันทึกคะแนนเกม — แบ่ง 2 ขั้นย่อย (เกินขนาดขั้น · ไม่แตะ Prisma schema: มี game_scores + XpSource.GAME แล้ว)
    - [x] 7.2.4.1 เรียนครบ → 3 เกมในหน้าบทเดิม → หน้าผลเกม · จบบท (บันทึกผลทักษะ) เมื่อเล่นเกมครบ · บทที่จบแล้วเล่นเกมซ้ำได้ — แชททดสอบผ่าน (รอบ 2)
    - [x] 7.2.4.2 บันทึกคะแนนเกม (POST + ตรวจเกม/คำของบท + คิดคะแนน/XP ฝั่ง server · game_scores + xp_events GAME) — แชททดสอบผ่าน (รอบ 2)
  - [x] 7.2.5 เกมพูด Stage 2: say-it + two-word-talk (เนื้อหา Stage 2 มาเฟส 13 → ลองด้วยคำจำลองใน /dev) — แชททดสอบผ่าน (รอบ 2 · จำลองไมค์ · ยังไม่ได้ลองไมค์จริง)
- [x] 7.3 เกม Stage 3–4 — แบ่ง 7 ขั้นย่อย (8 เกม · เนื้อหา Stage 3–4 มาเฟส 13 → ลองด้วยคำของ Stage 1 ใน /dev)
  - [x] 7.3.1 ฟังประโยคแล้วเลือกรูป (listen-and-pick-scene) — แชททดสอบผ่าน (รอบ 3)
  - [x] 7.3.2 พูดประโยค (say-the-sentence) — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ · จำลองไมค์)
  - [x] 7.3.3 อ่านคำแล้วเลือกรูป (read-and-pick-picture) + จับคู่คำ–รูป (memory-cards) — แชททดสอบผ่าน (รอบ 2)
  - [x] 7.3.4 เรียงตัวอักษร (word-builder — แตะ/คีย์บอร์ด ไม่บังคับลาก) — แชททดสอบผ่าน (รอบ 4)
  - [x] 7.3.5 พิมพ์คำ (type-the-word — เฉพาะ 20 บทท้ายของ Stage 4) — แชททดสอบผ่าน (รอบแรก) · แก้ข้อเสนอ 5 ข้อ + ตัวช่วยใต้ช่อง — แชททดสอบผ่าน
  - [-] 7.3.6 เสียงตัวอักษร (phonics-sound) — เลื่อนไปทำพร้อมเนื้อหา Stage 4 เฟส 13 (ต้องสร้างไฟล์เสียงตัวอักษรด้วย Kokoro/Docker — ผู้ใช้ "ต่อ" 2026-12-07)
  - [-] 7.3.7 บทบาทสมมติสั้น (mini-role-play) — ย้ายไปหลังเฟส 8 (ต้องใช้ตัวเล่นบทสนทนา 8.1)
- [x] 7.4 เกม Stage 5–6 — แบ่งขั้นย่อย (ทำได้จากประโยคตัวอย่างที่มี · ที่เหลือต้องมีเนื้อหาชนิดใหม่)
  - [x] 7.4.1 เติมคำในช่องว่าง (fill-in-the-blank) — แชททดสอบผ่าน (รอบ 3)
  - [x] 7.4.2 เรียงประโยค (sentence-order — แตะ/คีย์บอร์ด ไม่บังคับลาก) — แชททดสอบผ่าน (รอบแรก)
  - [x] 7.4.3 ฟังแล้วพิมพ์ประโยค (dictation) — แชททดสอบผ่าน (รอบแรก · แชททดสอบเปิดใหม่ชื่อ -08)
  - [-] อ่านเรื่องแล้วตอบ (story-quiz) · อ่านป้าย/เมนู (read-the-situation) · ตอบคำถาม (answer-the-question) · บทบาทสมมติ (role-play, mini-role-play)
    — ต้องมีเนื้อหาชนิดใหม่ (เรื่องสั้น ป้าย คำถาม บทสนทนา) → ทำหลังเฟส 8 / พร้อมเนื้อหาเฟส 13
- [-] 7.5 เกม Stage 7–8 + speed-order — ผู้ใช้เลือก (2026-12-08): เลื่อนไปทำพร้อมเนื้อหา · ต้องมีเนื้อหาชนิดใหม่ทั้งหมด:
  Listening Comprehension (บทฟังยาว) · Phrasal Verb Match (คำ phrasal verbs) · Free Role-play / Opinion Speaking / Short Writing
  (คำถาม + บทสนทนา — หลังเฟส 8) · Speed Order (เนื้อหาร้านในแผนที่เมือง — เฟส 9/13) · Speed Tap ทำแล้วในมินิเกม (7.6.3)
- [x] 7.6 หน้ามินิเกม (เมนู sidebar "มินิเกม", route /games — ผู้ใช้อนุญาตโฟลเดอร์ใหม่ 2026-12-04)
  - [x] 7.6.1 หน้า /games (ก. ทบทวนคำที่เรียนแล้ว: เลือกบท/ทุกบท + เกมที่ปลดล็อก · เกมล็อกมีกุญแจ) + เล่นเต็มจอ /games/play + หน้าผล (ยังไม่บันทึก) · ข./ค. "เร็วๆ นี้"
  - [x] 7.6.2 บันทึกคะแนน/XP มินิเกม (server ตรวจว่าคำมาจากบทที่จบแล้ว · กัน XP ซ้ำ)
  - [x] 7.6.3 ท้าทายความเร็ว: Speed Tap + สถิติดีสุดของตัวเอง (7.6.3.1 ตัวเกม · 7.6.3.2 บันทึก/XP/สถิติ)
  - [-] ข. ฝึกใช้จริง (ราคา/เวลา/ป้าย/Speed Order) — รอเนื้อหาเมือง + เสียงตัวเลข (เฟส 9/13)

### เฟส 8 — บทสนทนา
- [x] 8.1 dialogue player — แชททดสอบผ่าน (รอบ 2) — ผู้ใช้เลือก (2026-12-09): บทสนทนาอยู่หลังเรียนคำ ก่อนเกม · Stage 2–3 ซ่อนประโยค กดดูได้ ·
      แบ่งเฟส 8 เป็น 8.1 / 8.2 / 8.3 (spec แก้แล้ว)
  · features/dialogue: dialogue-view.ts (ชนิดข้อมูลฝั่ง browser + DIALOGUE_SLOW_RATE 0.85) · dialogue-bubble.tsx (ภาพฉากทุกเทิร์น/placeholder ·
    ตัวละครซ้าย วงกลมอักษรแรก · ผู้เรียนขวา "คุณ" · ปุ่ม ฟัง / ฟังช้า rate 0.85 / ดูประโยค (reveal) / ดูคำแปล / ดูคำอ่านไทย)
    · dialogue-player.tsx (ทีละเทิร์น role=log · ตัวละครเล่นเสียงเอง · ผู้เรียนไม่เล่นเอง + "ตาคุณ" · แถบล่าง "x / y" + ต่อไป/จบบทสนทนา)
  · แชททดสอบรอบแรก: ผ่าน 7 · ไม่ผ่าน 1 (Tab ไปปุ่มของเทิร์นล่างจอ → แถบ "ต่อไป" บังทั้งปุ่ม · WCAG 2.4.11) → scroll-mb-40 ที่ปุ่ม/ลิงก์ทุกตัวใน log ·
    ข้อเสนอ: alt ภาพฉากเป็นคำแปล (เฉลย) → "ภาพฉากประกอบ" · ชื่อกลุ่มปุ่มผู้เรียน "Buttons for You's line" → toolsLabelYou → รอบ 2 ผ่าน (Tab 25 ปุ่ม ไม่ถูกบัง ทั้งจอใหญ่/375 ตัวใหญ่)
  · /dev/ui-preview "บทสนทนาตัวอย่าง": ประโยคตัวอย่าง Stage 1 (Emma เสียงหญิง · Tom เสียงชาย) · สลับโหมด Stage 2–3 / 4+ · i18n dialogue.*
- [x] 8.2 ตรวจคำตอบ + feedback — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ · จำลองไมค์ ยังไม่ได้ลองไมค์จริง)
  · fuzzy-match: SpeechMatch.matchedIndex (ลำดับใน accepted ที่ตรงที่สุด · 0 = คำตอบหลัก · −1 = ไม่ตรง)
  · speech-check: prop suggestNatural → ผ่านด้วยคำตอบอื่น (matchedIndex > 0) = "ตอบได้แล้ว — แต่เจ้าของภาษามักพูดแบบนี้" + ประโยคหลัก (ถ้าเฉลยได้) + ปุ่มฟัง/ฟังช้า
  · dialogue-player: เทิร์นผู้เรียน = กล่องไมค์ใต้แชท (SpeechCheck ตรวจ text + acceptedAnswers · กติกา 3 ครั้ง/ข้าม/ไมค์ใช้ไม่ได้ เหมือนข้อพูดในบท) ·
    แถบล่างไม่มี "ต่อไป" ระหว่างรอพูด · "ไปต่อ" ในกล่อง → เทิร์นถัดไป · focus: "ตาคุณ" → หลังพูด ปุ่ม "ต่อไป" · onFinish(ผลทุกเทิร์นผู้เรียน)
  · dialogue-bubble: ป้ายผล "พูดผ่าน x%" / "ยังไม่ผ่าน — ทบทวนพรุ่งนี้" / "ข้าม (ไมค์ใช้ไม่ได้)" · dev ตัวอย่าง: acceptedAnswers = คำหลัก + สรุปพูดผ่าน
  · ข้อเสนอค้าง: (ก) ตอนเขียนเนื้อหาจริง (เฟส 13) ใส่คำตอบสั้นที่เป็นธรรมชาติใน acceptedAnswers ด้วย — พูดครึ่งประโยคได้แค่ ~31% แต่คำเดียวที่อยู่ใน
    accepted ได้ 100% · (ข) หน้า dev: ปุ่มเลือกโหมด /en ตัวใหญ่ไม่ตัดบรรทัด (กว้าง 389px ที่ 375) · หลังพูดครบ 3 ครั้งยังกดไมค์ฝึกต่อได้ (ตั้งใจ)
- [x] 8.3 ใส่บทสนทนาเข้าหน้าบท (หลังเรียนคำ ก่อนเกม) + loader content/dialogues — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ) — ผู้ใช้เลือก (2026-12-09): ทดสอบด้วยบทจำลองใน /dev
  · dialogue.server.ts: loadLessonDialogue (ไม่มีไฟล์ = null · schema ผิด / stage-lesson ไม่ตรงชื่อไฟล์ / ตัวละคร-ภาพไม่มีจริง = throw) + toDialogueTurns
    (ชื่อจาก characters.json · ภาพจาก image-manifest) — ตรวจด้วยสคริปต์ + content จำลองใน scratchpad ครบ 5 กรณี
  · lesson-player: phase "dialogue" (มีบทสนทนา → หลังเรียนคำ ก่อนเกม · ไม่มี = flow เดิม) · นับเวลาต่อ · ปุ่ม X + ป้ายบท · focus หัวข้อ "บทสนทนา" ·
    ผลพูดในบทสนทนายังไม่บันทึก (เฟส 10) · dialogue-player รับ headingRef
  · ข้อสังเกตค้าง (รอผู้ใช้): ออกกลางบทด้วย X แล้วกด back กลับมา → บทเดินต่อจากเทิร์นเดิม (Activity เก็บ state · ไมค์/เสียงไม่ค้าง) —
    ต่างจากมินิเกมที่เริ่มใหม่ · หน้า dev: ปุ่มเลือกโหมด /en ตัวใหญ่ยังกว้าง 389px ที่ 375
  · หน้าบทส่ง dialogue={loadLessonDialogue(...)} · dev: sample-dialogue.ts (ใช้ร่วม) · บทจำลองใน /dev/ui-preview มีบทสนทนา + เกมฟังแล้วเลือกรูป · build ผ่าน

### เฟส 9 — แผนที่เมือง
- [x] 9.1 logic สถานะ + ตรวจสิทธิ์ฝั่ง server — แชททดสอบผ่าน (11 การ์ด × 8 stage ผิด 0 · ทดสอบใน Chrome ของผู้ใช้ · จอแคบ 375/320 ผ่านภายหลัง — ทดสอบในหน้าต่างใหม่ของ Chrome ผู้ใช้แล้วปิด ตามที่ผู้ใช้อนุญาต) — ผู้ใช้ยืนยันขึ้นเฟส 9 (2026-12-09 "ทำต่อ")
  · city-map/place-status.ts (ใช้ทั้ง server/browser): reachedStage = stage ของบทแรกที่ยังไม่จบ · จบทุกบทที่มี = stage สุดท้าย + 1 (สูงสุด 8)
    → จบ Stage 1 ครบ = บ้านเปิด (spec "เปิดเมื่อจบ Stage {unlockStage − 1}") · placeStatus locked/listen/speak · statusAtLeast ·
    itemAccess (topic/phrase: ติด stage ก่อน แล้วค่อยความสนิท) · lessonsLeftBefore / nextPlaceToUnlock (แบนเนอร์ 9.2)
  · city-map.server.ts: loadPlaces · stageLessons · placeAccessFor (ไม่แตะ DB) · requirePlaceStatus(userId, slug, listen|speak) → ok / not_found / locked / listen_only
  · progress/completed-lessons.server.ts: completedLessonKeysForUser (แยกจาก mini-game-scores — ใช้ร่วม) · ตรวจด้วยสคริปต์ + content จริงแล้ว
  · city-map/place-status-badge.tsx: PlaceStatusBadge (กุญแจ/หู/ฟองคำพูด + ข้อความ) · PlaceStages ("ฟังได้ Stage x · พูดได้ Stage y")
  · /dev/ui-preview "สถานะสถานที่ (9.1)": เลือก stage + ระดับความสนิท · i18n cityMap.* (ใช้ต่อใน 9.2)
- [x] 9.2 หน้าแผนที่เมือง + แบนเนอร์ — แชททดสอบผ่าน (รอบแรก มีข้อเสนอ)
  · route (learn)/city/page.tsx (static: สถานที่ + ภาพจาก image-manifest ถ้ามี imageId + รายการบทพร้อมลิงก์) · เมนู "แผนที่เมือง" เปิดแล้ว
  · city-map/city-map-view.tsx: stage จากบทที่จบ (บัญชี + ในเครื่อง) · แบนเนอร์ "ตอนนี้คุณอยู่ Stage x" + สถานที่ถัดไป "จะเปิดเมื่อจบ Stage y — เรียนอีก n บท"
    (ไม่มีบทถัดไปแล้ว = "บทเรียนของ Stage ถัดไปกำลังจะมา" · เปิดครบ = ข้อความยินดี) + ปุ่ม "เรียนบทถัดไป" · grid การ์ด (ยังไม่มีภาพ → ไอคอนประจำสถานที่ ·
    ชื่อ · คำอธิบาย · ฟังได้/พูดได้ Stage · ป้ายสถานะ) · ล็อก = ขอบประ + พื้นจาง (ไม่ใช้ opacity ทั้งใบ) · การ์ดยังไม่เป็นลิงก์จนกว่ามีหน้าสถานที่ (9.3)
  · แถม: ปุ่มเลือกโหมดบทสนทนาในหน้า dev ตัดบรรทัดได้แล้ว (ข้อเสนอแชททดสอบ 8.2/8.3) · build ผ่าน
  · ข้อเสนอค้าง: (ก) ปุ่มโหมดหน้า dev ยังกว้างเกินที่ 320 /en (Button มี shrink-0) · (ข) แถบล่างมือถือ ตัวใหญ่: ชื่อเมนูถูกตัด "…"
    (th 375 2 อัน · th 320 4/5 · en ทุกอัน) — ของเดิมตั้งแต่ 7.6.1 รอผู้ใช้ตัดสิน · กรณี "เปิดครบทุกสถานที่" ยังทดสอบไม่ได้ (เนื้อหามีแค่ Stage 1)
- ผู้ใช้สั่ง (2026-12-09) แก้ข้อเสนอค้างของ 9.2 — แชททดสอบผ่าน (รอบ 3 + เช็ก ring-inset): (ก) แถบล่างมือถือ = ลดขนาดตัวอักษรเฉพาะป้าย → ล็อก 14px ไม่โตตามการตั้งค่า
  (ข้อความรองขั้นต่ำ 14px) + ยาวเกินช่องขึ้น 2 บรรทัดแทนตัด "…" (mobile-dock.tsx) · (ข) ปุ่มโหมดหน้า dev: max-w-full min-w-0 shrink
  · แชททดสอบรอบแรก: (ข) ผ่าน · (ก) ไม่ผ่าน: ช่องป้ายแคบ 38–49px (padding/gap เป็น rem โตตามตัวอักษร) + overflow-wrap anywhere → หักกลางคำ "Setting/s"
    → padding/gap/ระยะขอบของแถบเป็น px คงที่ (ช่อง 375 ≈ 66px · 320 ≈ 55px) + hyphens-auto + overflow-wrap break-word (รอทดสอบรอบ 2)
  · รอบ 2: เหลือ "Settings" en ที่ 320 (ช่อง 52px < คำ 54px) → ขอบซ้ายขวาแถบ 8px + gap 0 (ช่อง ≈ 55px) → รอบ 3 ผ่าน
  · ข้อเสนอรอบ 3: gap 0 ทำให้กรอบโฟกัสถูกพื้นปุ่มข้างทับ → focus-visible:ring-inset → ผ่าน
- [x] 9.3 หน้าสถานที่ — แชททดสอบผ่าน (รอบ 2 มีข้อเสนอ · ยังทดสอบสถานะ speak / listen ที่มีบทเหลือ / เกมเฉพาะที่ไม่ได้ — เนื้อหามีแค่ Stage 1)
  · route (learn)/place/[placeSlug]/page.tsx (static ทุกสถานที่ · slug ผิด 404 · ชื่อคนประจำที่จาก characters.json) · การ์ดแผนที่เป็นลิงก์แล้ว (ล็อกก็กดได้)
  · city-map/place-view.tsx: ภาพปก (ไอคอน) + ชื่อ/คำอธิบาย/ป้าย · แบนเนอร์ listen ("…อีก n บท จะพูดคุยได้เต็มที่" / ไม่มีบทถัดไป = "…กำลังจะมา") ·
    speak ("คุณพร้อมคุยที่นี่แล้ว…") · locked (บอกว่าเปิดเมื่อไร + ปุ่มไปบทถัดไป ไม่แสดงเนื้อหา) · คนประจำที่ (ชื่อ — ความสนิท 9.4) ·
    เรื่องที่คุย (ล็อกบอกเหตุผล · เปิด = "บทสนทนาเร็วๆ นี้" — ยังไม่มี place-dialogues) · วลี (ว่าง = ข้อความ) · เกมเฉพาะที่ (speed-order = เร็วๆ นี้)
    · ความสนิทยังไม่มี → ตรวจหัวข้อ/วลีเป็น "เพิ่งรู้จัก"
  · city-map/place-phrases.tsx: ฟัง/ฟังช้า (0.85) · listen = คำแปลไทยตลอด · speak = ซ่อน กดดู · คำอ่านไทยกดดู · ติดเงื่อนไข = กุญแจ + เหตุผล
  · city-map.server: placeImage + cityLessons (ใช้ร่วมแผนที่/หน้าสถานที่) · /dev "วลีของสถานที่ (9.3)" ตัวอย่างจากประโยค Stage 1 · build ผ่าน
  · แชททดสอบรอบแรก: หน้าตา/การทำงานผ่าน · ไม่ผ่าน 1: console error "params accessed outside <Suspense>…" ทุกครั้งที่เข้าหน้าสถานที่
    → export const instant = false (เหมือนหน้าบท) · ข้อเสนอ: ปุ่มในการ์ดวลีไม่ตัดบรรทัด (320 ตัวใหญ่ล้น) → whitespace-normal + หดได้ → รอบ 2 ผ่าน
  · ข้อเสนอค้าง (ของเดิมทั้งเว็บ): slug ผิด = หน้า 404 default ของ Next (อังกฤษ) + console "Encountered a script tag…" (หน้าบทก็เป็น) → ทำหน้า not-found ของเว็บเอง
- [x] 9.4 คนประจำที่ + ระดับความสนิท — แชททดสอบผ่าน (POST สำเร็จทดสอบได้แค่สคริปต์ — ยังไม่มี place-dialogues + บัญชี Stage 1) — ผู้ใช้เลือก (2026-12-09): แสดงผล + บันทึกได้ · เกณฑ์ให้ Claude เลือกแบบเน้นพูด → 2/5/10 ·
      อนุญาตโฟลเดอร์ api/city/relationships
  · place-status: RELATIONSHIP_THRESHOLDS · levelForConversations · nextRelationship · placeRelationshipLevel (สูงสุดในคนประจำที่) · conversationCounts (≥ 60%)
  · progress/daily-xp.server.ts: awardDailyXp + isPlausibleLocalDate (แยกจาก mini-game-scores — คีย์มินิเกมเดิม "mini:<วันที่>:<gameId>")
  · city-map/relationships.server.ts: getPlaceRelationships · loadPlaceDialogue · checkConversation (ไม่แตะ DB · ตรวจด้วยสคริปต์ครบ) · recordConversation
    (speak + หัวข้อ/บทสนทนาเปิด + เทิร์นครบ → นับวันละครั้งต่อหัวข้อ ผูกกับ XP 20 · upsert increment แบบ atomic · ระดับคิดจากจำนวน)
  · api/city/relationships: GET ?place= / POST · place.schema recordConversationSchema · ยังไม่มี place-dialogues → POST = 400 ทุกครั้งจนเฟส 13
  · place-view: การ์ดคนประจำที่ = ระดับ + แถบ "คุยจบแล้ว x/y ครั้ง — อีก n ครั้ง จะเป็น …" · ไม่ login = ชวนเข้าสู่ระบบ · listen = หมายเหตุวิธีเพิ่มความสนิท ·
    หัวข้อ/วลีใช้ระดับจริง · build ผ่าน
- [x] 9.5 toast ปลดล็อก — แชททดสอบผ่าน (รอบ 2 · 2→3 หลายสถานที่พร้อมกันทดสอบได้แค่สคริปต์)
  · place-status: newlyUnlockedPlaces(from, to) → open / speak / openSpeak (ตรวจด้วยสคริปต์: 1→2 บ้านเปิด · 2→3 บ้านพูดได้ + สวนเปิดพูดได้ + ร้าน 2 แห่งเปิด)
  · city-map/city-unlock-notifier.tsx (Base UI Toast — ไม่เพิ่ม dependency): ตรวจตอนเปิดเว็บ + ทุกครั้งที่ออกจากหน้าเต็มจอ (บทเรียน/เกม) ·
    เทียบกับ stage ที่แจ้งล่าสุดในเครื่อง (localStorage "wle.city.seen-stage.v1" เก็บค่าสูงสุด) · ครั้งแรก = จดเฉยๆ ไม่แจ้งย้อนหลัง ·
    toast: ไอคอนสถานที่ (ยังไม่มีภาพ) + หัวข้อ/คำอธิบายตามชนิด + ลิงก์ "ไปดูสถานที่" + ปุ่มปิด · 10 วิ · มือถืออยู่เหนือแถบล่าง
  · layout หลักโหลดข้อมูลย่อสถานที่ + บท (static) · i18n cityMap.unlockToast · build ผ่าน
  · หมายเหตุ: จดในเครื่องต่ออุปกรณ์ (ไม่ใช้ PlaceVisit ใน DB) — เครื่องใหม่จะไม่แจ้งย้อนหลัง
  · แชททดสอบรอบแรก: ทางออกจากหน้าเต็มจอผ่านหมด · ไม่ผ่าน 1: ตรวจตอนโหลดหน้าไม่ทำงาน (ref กันซ้ำ + StrictMode รัน effect 2 รอบ → รอบสองถูกข้าม)
    → เอา ref ออก ใช้ active อย่างเดียว · ข้อเสนอ: กด "ไปดูสถานที่" แล้วปิด toast · ย่อคำอธิบาย (320 ตัวใหญ่ toast สูง ~457px) → รอบ 2 ผ่าน (toast 307px)
- ผู้ใช้สั่ง (2026-12-09 "เรื่องที่ยังรอคุณตอบ ทำมา") — แชททดสอบผ่าน (มีข้อเสนอ):
  · หน้า 404 ของเว็บ: src/app/[locale]/not-found.tsx (ไทย/อังกฤษ · ในเลย์เอาต์ของเว็บ · ปุ่มกลับหน้าหลัก + เลือกบทเรียน) — ใช้กับทุก notFound()
    (slug บท/สถานที่/stage ผิด) · URL ที่ไม่ตรง route ไหนเลย (เช่น /th/abc) ยังเป็นหน้า default (ต้องมี catch-all route — ยังไม่ทำ)
  · แถบความสนิทนับเฉพาะช่วงของระดับปัจจุบัน (3 ครั้ง ช่วง 2→5 = 33%) · ข้อความ "คุยจบแล้ว x ครั้ง — อีก n ครั้ง จะเป็น …" · build ผ่าน
  · ข้อเสนอค้าง: หน้า 404 ไม่ใช้ขนาดตัวอักษรที่ผู้ใช้ตั้ง (html ไม่มี data-font-size) + console "Encountered a script tag…" (สคริปต์ตั้งขนาดตัวอักษรใน <head>
    ถูก render ฝั่ง client ตอนแสดง 404) · title แท็บหน้า 404 เป็นชื่อเว็บ · /th/abc ยังเป็น 404 default (ต้องมี catch-all — รอผู้ใช้)
- ผู้ใช้สั่ง (2026-12-09 "แก้ตามข้อเสนอทั้งหมด") — แชททดสอบผ่าน (รอบ 2): สคริปต์ขนาดตัวอักษรเปลี่ยนเป็น next/script beforeInteractive (แทน <script> ใน <head>)
  + FontSizeSync (ตั้งซ้ำตอน mount — ไม่ใช้ usePathname เพราะ build ล้มใต้ Cache Components) · หน้า 404 generateMetadata ชื่อแท็บ "ไม่พบหน้านี้" ·
  catch-all src/app/[locale]/[...rest]/page.tsx → notFound() (spec โครงโฟลเดอร์แก้แล้ว) · build ผ่าน
  · แชททดสอบรอบแรก: ขนาดตัวอักษร + catch-all ผ่าน · ไม่ผ่าน: ชื่อแท็บถูก metadata ของ layout เขียนทับฝั่ง client · console ยังมี "script tag" +
    catch-all "Could not validate instant" → DocumentTitle (ตั้ง document.title ฝั่ง client) · catch-all instant = false ·
    "script tag" น่าจะมาจาก next-themes (ThemeProvider วาด <script> เอง — React 19 เตือนเมื่อหน้า 404 ถูกวาดฝั่ง client ใน dev) → รอบ 2 ผ่าน: production ไม่มี error เลย ("script tag" เป็นคำเตือนของ dev เท่านั้น) · title ถูกทั้ง dev/production

### เฟส 10 — ภารกิจ ทบทวน เวลาเรียน
- [x] 10.1 AnswerLog + algorithm หารายการผิดบ่อย — ผู้ใช้เลือก (2026-12-09): เก็บครบ (คำในเกม + ข้อพูดในบท + เทิร์นบทสนทนา) · อนุญาต API
      (ใช้ api/answers ตามโครงโฟลเดอร์ใน spec ที่วางไว้แล้ว แทน api/review) · ไม่ต้องแก้ Prisma schema (มี AnswerLog/ReviewItem แล้ว) — แบ่ง 2 ขั้นย่อย
  - [x] 10.1.1 ตัวบันทึก + กติกา + ต่อเข้าเกมทุกแบบ — แชททดสอบผ่าน (รอบ 2)
    · daily-review/review-priority.ts: nextReviewState (ผิด = สตรีค 0 + กลับเข้ารายการ · ถูกต่างวันครบ 3 = จำได้แล้ว · วันเดียวกันไม่นับซ้ำ) ·
      pickReviewItems (อัตราผิด → ผิดล่าสุด → ไม่ได้เจอนาน · ไม่มีรายการผิด = ไม่ได้เจอนานที่สุด) — ตรวจด้วยสคริปต์ครบ
    · daily-review/answer-log.server.ts: recordAnswers(tx) = AnswerLog ทุกข้อ + upsert ReviewItem · answerItemTypeForGame (ประโยค = SENTENCE ·
      say-it/two-word-talk = PRONUNCIATION · อื่นๆ = WORD)
    · ต่อเข้า transaction เดิม: เกมในบท (game-scores — ส่ง localDate เพิ่ม ไม่บังคับ) · มินิเกม ก. · Speed Tap
    · แชททดสอบรอบแรก: เกม 3 แบบบันทึก 200 (0.7–1.5 วิ บน dev) · ผมนับแถว DB ตรง: answer_logs 84 (ผิด 35) · review_items 20 · วันที่ถูกต้อง ·
      ไม่ผ่าน 1: เกมในบทรับ localDate "2026-02-30" ได้ 200 (ถูกแทนด้วยวันที่ UTC — ไม่ได้ลง DB เป็นวันเพี้ยน) → ส่งมาแต่ไม่สมเหตุสมผล = 400 → ผ่าน
  - [x] 10.1.2 api/answers (บันทึกข้อพูดในบท PRONUNCIATION + เทิร์นบทสนทนา DIALOGUE_LINE · ดึงรายการทบทวน) — แชททดสอบผ่าน (มีข้อเสนอ)
    · daily-review/answers.schema.ts (body ต่อบท: stage, lessonSlug, localDate, speak[], dialogue[]) · review.server.ts: recordLessonAnswers
      (ตรวจวันที่ · บทมีจริง · คำอยู่ในบท · เทิร์นเป็นเทิร์นผู้เรียนของบทสนทนาของบท · ไม่ซ้ำ) · speak passed/failed = PRONUNCIATION · กดเลือก = WORD ·
      บทสนทนา = DIALOGUE_LINE ("<stage>/<บท>/<turnId>") · ไมค์ใช้ไม่ได้ = ไม่บันทึก · listReviewCandidates (pickReviewItems · สูงสุด 20)
    · api/answers GET/POST (โฟลเดอร์ตามโครง spec) · save-answers.ts · lesson-player ส่งตอนบันทึกผลบท (ผลบทสนทนาเก็บใน ref) · build ผ่าน
    · บท Stage 1 มีแต่ส่วนฟัง → หน้าบทจริงยังไม่ส่ง (ไม่มีข้อพูด) · บทจำลองใน /dev ไม่บันทึกผล → ทดสอบ API ด้วย fetch
    · ข้อเสนอค้าง (ทำใน 10.2): คำจากมินิเกม from=all / Speed Tap ได้ stage = null → หา stage จาก content ของคำตอนสร้างชุดทบทวน
- [x] 10.2 หน้าทบทวนประจำวัน — แชททดสอบผ่าน (รอบ 2 · บทสนทนายังไม่มีเนื้อหา — DIALOGUE_LINE ข้าม)
  · daily-review/review-session.ts: แผนเกมตามชนิด+stage (WORD → ฟังเลือกรูป ≤ St3 / อ่านเลือกรูป St4+ / เติมคำ St5+ ไม่มีภาพ · PRONUNCIATION → say-it ·
    SENTENCE → ฟังประโยคเลือกรูป ≤ St4 / เติมคำ St5+ · DIALOGUE_LINE ข้ามจนมีเนื้อหา) · stage ของคำจาก content (แก้ข้อเสนอ 10.1.2)
  · review-view.tsx: GET /api/answers → หน้าเริ่ม ("วันนี้ทบทวน n รายการ") → LessonGames → GameResult (+ XP/สถานะบันทึก) · ไม่ login = ชวนเข้าสู่ระบบ ·
    ไม่มีรายการ = ไปเลือกบทเรียน · cleanup ล้าง state (Activity)
  · POST /api/answers mode "review" (รายการต้องมีใน ReviewItem ของผู้ใช้) → recordAnswers + XP วันละครั้ง (ถูก × 5 สูงสุด 100 · คีย์ review:<วันที่>:daily)
  · route (learn)/review/page.tsx · เมนู "ทบทวนประจำวัน" เปิดแล้ว · i18n review.* · build ผ่าน
  · แชททดสอบรอบแรก: ผ่าน (19 รายการ · +80 XP · ReviewItem อัปเดตถูก) · ข้อเสนอ 2 → แก้ (รอเช็ก): ส่งรายการซ้ำในชุดเดียว = 400 (เดิมปั๊ม XP ได้) ·
    ตัวหลอกของเกมรูปใช้เฉพาะคำของบทที่จบแล้ว + คำที่ทบทวน (เดิมเห็นคำของบทที่ยังไม่เรียน) → ผ่าน
- [x] 10.3 ภารกิจประจำวัน — ผู้ใช้เลือก (2026-12-09): XP 20 ต่ออัน + โบนัส 30 · ไม่แก้ schema (มี DailyQuest แล้ว) · แบ่ง 2 ขั้นย่อย
  - [x] 10.3.1 สร้างภารกิจ + api/quests + การ์ดหน้าหลัก — แชททดสอบผ่าน (มีข้อเสนอ · แชททดสอบเปิดใหม่ชื่อ -ca)
    · daily-quests/quests.ts (ค่าคงที่ + chooseQuests ไม่ซ้ำชนิด สูงสุด 3) · quests.server.ts getOrCreateQuests: สร้างครั้งเดียวต่อวันที่ตามเครื่อง
      (createMany skipDuplicates + unique slot/type) · ชนิดที่สุ่มได้ตอนนี้: LEARN_NEW_WORDS (บทถัดไป · 10 คำ) · GAME_SCORE (บทที่จบ/บทถัดไป ≥ 80%) ·
      REVIEW_MISTAKES (มีรายการผิดบ่อย) · PRONOUNCE_WORDS (บทถัดไป Stage 2+) · บทสนทนา/คุยในเมือง รอเนื้อหา
    · api/quests GET ?date= (โฟลเดอร์ตามโครง spec) · daily-quests-card.tsx: 3 อัน ไอคอน/คำอธิบาย/แถบ/✓ + deep link + บรรทัดโบนัส · ไม่ login = ชวนเข้าสู่ระบบ
    · หน้าหลัก: การ์ดภารกิจแทนช่อง "กำลังจะมา" (เหลือ "เรียนต่อเนื่อง" รอ 10.5) · i18n quests.* · build ผ่าน
    · ข้อเสนอค้าง (ทำใน 10.3.2): ภารกิจเกมไม่บอกว่าบทไหน → ต่อท้ายชื่อบท · การ์ดตอนไม่ล็อกอินไม่มีปุ่มเข้าสู่ระบบ
  - [x] 10.3.2 นับความคืบหน้า + XP + โบนัส — แชททดสอบผ่าน (มีข้อเสนอ) — ผู้ใช้สั่งทำข้อเสนอ 10.3.1 ด้วย
    · quests.server applyQuestEvent (ใน transaction เดิม): จบบทครั้งแรก (XP ทักษะฟังเพิ่งได้) = +คำของบท · เกมในบทของบทเป้าหมาย ≥ 80% = ครบ ·
      ทบทวนจบ 1 รอบ (POST review) = ครบ · ข้อพูดผ่าน (POST บท) = +จำนวน · ครบ → XP 20 (quest:<วันที่>:<ชนิด>) · ครบ 3 → โบนัส 30 (quest-bonus:<วันที่>)
      วันที่: localDate ของคำขอ · บันทึกผลบท (ไม่มีวันที่) = ภารกิจชุดล่าสุด
    · ข้อเสนอ: ภารกิจเกม/ออกเสียงต่อท้าย "· บทที่ n ชื่อบท" (api/quests รับ locale) · การ์ดตอนไม่ login มีปุ่ม "เข้าสู่ระบบด้วย Google" ·
      หน้าทบทวนตอนไม่ login ใช้ปุ่มเข้าสู่ระบบแทนลิงก์หน้าตั้งค่า · build ผ่าน
    · แชททดสอบ: ทุกภารกิจนับถูก · XP ภารกิจ 20 ×3 + โบนัส 30 ตรงยอด · ไม่ให้ซ้ำ · ข้อเสนอ: (ก) en "Lesson 3 My body" ไม่มีตัวคั่น → "Lesson 3: My body" (แก้แล้ว)
      (ข) XP เกมในบทได้ครั้งแรกครั้งเดียว — ผู้ใช้ตัดสิน 2026-12-10: เปลี่ยนเป็น XP ตามคะแนนดีที่สุด ได้ส่วนต่างเมื่อดีขึ้น
  - [x] 10.3.3 XP เกมในบทตามคะแนนดีที่สุด — แชททดสอบผ่าน (90 → +5 → 0 · ส่งพร้อมกัน 5 ครั้งได้ครั้งเดียว · บทกติกาเดิม 85 → +15)
    · game-scores.server: รวม XP GAME ที่เคยได้ (sourceRef <บท>:<เกม>) → ได้ส่วนต่างเมื่อ XP รอบนี้มากกว่า · เท่าเดิม/น้อยกว่า = 0 ·
      ครั้งแรกใช้คีย์เดิม game:<บท>:<เกม> · ครั้งต่อไป game:<บท>:<เกม>:upto:<XP> · advisory lock ต่อ ผู้ใช้+บท+เกม กันส่งพร้อมกัน
- [x] 10.4 นับเวลาเรียน — แชททดสอบผ่าน (มีข้อเสนอ: ป้ายหยุดจอแคบดันแถบความคืบหน้า · padding ป้ายในบท · ส่งครั้งแรกได้ 300 + grace 1 วิ/ครั้ง · หลายหน้าต่างยอดไม่ตรงจน sync)
  · study-timer-store (browser, store เดียว): นับเมื่อมีหน้าเรียน mount อยู่ (StudyTimerBadge/StudyTimerActive) · หยุดเมื่อไม่แตะ/กด/พิมพ์ 60 วิ
    หรือซ่อนแท็บ (กลับมาต้องมีการกระทำก่อน) · ส่งยอดเพิ่ม POST /api/study-time ทุก 30 วิ + ซ่อนแท็บ/ออกจากหน้า (keepalive) ·
    ยอดรวมใช้ค่าจาก server · ยังไม่ login (401) = เก็บยอดวันนี้ใน localStorage wle.study-time.v1 (ไม่รวมเข้าบัญชีตอน login) · ข้ามเที่ยงคืนเริ่มวันใหม่
  · server study-time.server: รับวินาทีไม่เกินเวลาจริงตั้งแต่ส่งครั้งก่อน (lastSyncAt ล่าสุดของผู้ใช้) + 1 วิ · ต่อครั้ง ≤ 300 · advisory lock ต่อผู้ใช้ ·
    วันที่ห่างวันนี้เกิน 1 วัน = 400 · rate limit 20/นาที · GET ?date= → { seconds }
  · ป้ายเวลา (ไอคอนนาฬิกา / หยุด + "หยุดนับชั่วคราว"): หัวหน้ามินิเกม ทบทวน สถานที่ และแถบบนตอนเรียนคำในบท (แทนเวลาของบท — หน้าจบบทยังแสดงเวลาบทเหมือนเดิม)
    หน้าเล่นมินิเกมเต็มจอ + ช่วงอื่นของบท = นับแต่ไม่แสดงป้าย · หน้าหลัก/ตั้งค่า/แผนที่เมือง = ไม่นับ
  · หน้าหลัก: การ์ดเป้า แสดง "วันนี้เรียนไป x จาก y นาที" + แถบความคืบหน้า · ครบเป้า = "ครบเป้าวันนี้แล้ว"
  · เป้าเวลายังเก็บในเครื่อง — ย้ายลง DB ใน 10.5 (streak ต้องใช้)
  - [x] 10.4.1 แก้ข้อเสนอ ก ข ค (ผู้ใช้สั่ง) — แชททดสอบผ่าน (จอ 375 ป้ายหยุด 102px แถบคงที่ · ส่งรัว 7/0/0 · นับปกติไม่ถูกตัด)
    · ก) ป้ายในแถบบนของบท (compact): จอ < sm ตอนหยุดแสดงแค่ไอคอนหยุด + เวลา (คำ "หยุดนับชั่วคราว" อยู่ใน sr-only + title) ·
      ข) เลิก px-0 → ตอนหยุดพื้นเหลืองมีระยะซ้ายขวาเหมือนหน้าอื่น ·
      ค) server: ห่างจากส่งครั้งก่อน < 1 วิ = รับ 0 (ไม่มีเผื่อ) · ไม่เคยส่งเลย = รับไม่เกิน 60 วิ (เดิม 300) · (ง) หลายหน้าต่างยอดไม่ตรงจน sync — ปล่อยไว้
- [x] 10.5 แจ้งเตือนพัก + streak
  - [x] 10.5.1 เป้าเวลาลงบัญชี + streak + streak/XP หน้าหลัก — แชททดสอบผ่าน (ข้อเสนอ: title ป้ายไฟ "วันนี้ครบเป้าแล้ว" ขัดกับการ์ดเมื่อเพิ่มเป้าหลังนับแล้ว → ทำใน 10.5.2)
    · Settings.dailyGoalMinutes: PATCH /api/study-time { dailyGoalMinutes 5|10|15|20, localDate } (หน้าตั้งค่า/แนะนำครั้งแรก · login อยู่) ·
      GET คืน goalMinutes (null = ยังไม่ตั้ง → browser ส่งค่าในเครื่องขึ้นไป) · เป้าในบัญชีทับค่าในเครื่อง (ทุกเครื่องเห็นเท่ากัน)
    · streak (progress/streak.server): POST เวลา/PATCH เป้า แล้วยอดวันนี้ ≥ เป้า → วันล่าสุด = เมื่อวาน +1 · ขาด/ไม่เคย = 1 · วันนี้นับแล้ว/วันเก่ากว่า = ไม่เปลี่ยน ·
      longest = สูงสุด · แสดง current เมื่อวันล่าสุด = วันนี้/เมื่อวาน (ไม่งั้น 0) · ทำใน advisory lock เดียวกับเวลาเรียน
    · หน้าหลัก: ป้าย "ไฟ n วัน" (ครบเป้าวันนี้ = สีส้มไฟทึบ · ยังไม่ครบ = เทา) + "x XP" ด้านบนขวา (ยังไม่ login = ไม่แสดง) ·
      ลบส่วน "กำลังจะมา" (เหลือแค่ streak ซึ่งมีแล้ว) · GET คืน xpTotal · หน้าหลักโหลดใหม่ทุกครั้งที่เปิด
  - [x] 10.5.2 ป๊อปอัปแจ้งเตือนพัก — แชททดสอบผ่านรอบ 2 (ตอบผิดลองใหม่ไม่ขึ้น · เปิดเกมตรง 6/6 ไม่ทับข้อ 1 · Speed Tap ขึ้นหลังหมดเวลา)
    · ขั้น: ถึงเป้า (ไอคอนพลุ) / 20 นาที เฉพาะเป้า < 20 (ไฟ) / 30 (ดัมเบล · ปุ่มไปทบทวน) / 40 (พระจันทร์ · จบวันนี้/ขอเรียนอีกนิด) ·
      ข้อความตาม spec ใน i18n breakReminder · ปุ่มรอง พักก่อน/จบวันนี้ → หน้าหลัก · ไปทบทวน → /review · ปุ่มหลัก/Esc/พื้นหลัง = ปิดเรียนต่อ
    · ครั้งเดียวต่อวัน: localStorage wle.study-reminders.v1 + บัญชี study_time.notified_milestones (PATCH /api/study-time { localDate, notified }) ·
      GET คืน notifiedMilestones (แจ้งจากเครื่องอื่นแล้ว = ไม่แจ้งซ้ำ) · ข้ามหลายขั้นพร้อมกัน = แสดงขั้นสูงสุดอันเดียว
    · แสดงเฉพาะตอนอยู่หน้าเรียน + ไม่มีข้อค้าง (markStudyBusy): GameShell ข้อที่ยังไม่ตอบ/กำลังไปข้อถัดไปเอง · ไมค์เตรียม/ฟัง/ประมวลผล · Speed Tap ทั้งเกม
      → ในเกมแสดงตอนรอกด "ต่อไป" หรือหน้าผล · BreakReminderDialog mount ที่ layout
    · ข้อเสนอ 10.5.1: title ป้ายไฟ "วันนี้นับแล้ว" (แทน "วันนี้ครบเป้าแล้ว")
    · แชททดสอบรอบ 1 ไม่ผ่าน 2 บั๊ก → แก้: (1) ตอบผิด "ลองเลือกใหม่" (เวลายังเดิน) นับว่าค้าง (busy เพิ่ม timer.running) + ตัวนับถอยหลังของข้อหยุดระหว่างป๊อปอัปเปิด ·
      (2) ต้องว่างต่อเนื่อง ≥ 1.5 วิ นับจากเข้าหน้า/สถานะค้างเปลี่ยน — กันขึ้นทับข้อแรกตอนหน้าเกมยังโหลด

### เฟส 11 — ไฟล์สื่อบน R2
- ผู้ใช้เลือก (2026-12-10): ยังไม่ได้ตั้ง R2 ใน .env.local → เขียนโค้ดก่อน ทดสอบแบบ dry-run · อัปโหลดจริงทีหลังเมื่อตั้ง R2 แล้ว
- [x] 11.1+11.2 R2 client + script upload-media (รวมขั้น — client อย่างเดียวทดสอบไม่ได้) — แชททดสอบผ่าน (dry-run · ข้อเสนอ: argument ผิดบอกชัดๆ + README บอกให้ใช้ prefix ไม่มี / นำหน้า (Git Bash แปลง path) → ทำใน 11.3)
  · dependency @aws-sdk/client-s3 · src/lib/r2.server.ts: createR2Bucket (serverEnv.r2 · endpoint <account>.r2.cloudflarestorage.com · region auto) ·
    listR2Objects (ทีละ 1,000 → key/etag/size) · putR2Object (Content-Type จากนามสกุล webp/mp3 · Cache-Control immutable 1 ปี · ContentMD5)
  · npm run media:upload -- [--dry-run] [--prefix images/] [--concurrency 4] [--overwrite] · เทียบ MD5 ในเครื่องกับ ETag บน R2 ·
    ใหม่ = อัปโหลด · ไม่ตรง = ข้าม+เตือน (immutable → เปลี่ยนชื่อ .v2) เว้นแต่ --overwrite · ไม่ลบไฟล์บน R2 · ข้าม README.md ·
    ชื่อไม่ตรงรูปแบบ = ไม่อัปโหลด+เตือน · exit 0/1/2 (ไม่ได้ตั้ง R2)/130
  · ทดสอบในเครื่อง (ไม่มี R2): dry-run 822 ไฟล์ 9.6 MB (824 − README 2) · ไม่ dry-run = exit 2 พร้อมบอก key ที่ขาด · build ผ่าน
- [x] 11.3 script check-assets — แชททดสอบผ่าน (เคสผิดพลาดบนสำเนา 4/4 · MP3 644 ไฟล์ 48 kbps mono จริง · ข้อเสนอ: อ่านความกว้างภาพจาก header WebP แทน manifest · catch พิมพ์ข้อความเต็ม = ตั้งใจ ให้เห็นว่า JSON ผิดตรงไหน)
  · npm run media:check -- [--skip-remote] [--strict] · อ่านอย่างเดียว · อ้างอิงจาก content ทุกไฟล์ (string ที่เป็น path สื่อ + imageId) + image/audio-manifest
  · ผิดพลาด (exit 1): ไฟล์ที่อ้างถึงแต่ไม่มี · imageId ไม่มีใน manifest · ชื่อผิดรูปแบบ · เสียงคำชื่อไม่ตรง id · ยังไม่ขึ้น R2 (HEAD ผ่าน NEXT_PUBLIC_MEDIA_BASE_URL — ไม่ใช้ key)
  · คำเตือน: คำไม่มีภาพ/เสียง 4 ไฟล์ · ภาพ Stage · ภาพสถานที่ · เสียงวลี · ภาพตัวละคร · ไฟล์ไม่มีใครอ้างถึง · ภาพ > 60 KB/กว้าง > 600 (สถานที่ 1000) ·
    MP3 ไม่ใช่ mono ≤ 48 kbps (อ่าน frame แรก) · readme ชื่อไม่ตรง · --strict = คำเตือนก็ไม่ผ่าน
  · ผลตอนนี้: ผิดพลาด 0 · คำเตือน 47 (สถานที่ไม่มีภาพ 11 · ตัวละครไม่มีภาพ 20 · ไฟล์เก่าไม่มีใครอ้างถึง 14 เช่น mom.webp (ใช้ mom.v2) / rattle · door.webp 127 KB · grass.webp 60.8 KB)
  · ข้อเสนอ 11.2: argument ผิด (--dryrun) → "argument ไม่ถูกต้อง: Unknown option" + วิธีใช้ exit 1 (ทั้ง 2 สคริปต์) · README บอกให้ใช้ prefix ไม่มี / นำหน้า
- [x] 11.4 เปลี่ยนเป็น media-url จาก R2 — แชททดสอบผ่าน (production :3001 ภาพ/เสียงจาก :4000 ทั้งหมด · /_next/image 0 · CSP ไม่มี violation · dev ยังใช้ /api/dev/media) · build ใหม่แบบปกติแล้ว
  · ค้าง: อัปโหลดขึ้น R2 จริง + ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL — รอผู้ใช้ตั้งบัญชี R2 (docs/api-keys.md ข้อ 7) แล้วรัน npm run media:upload → media:check
  · 2026-12-10 ผู้ใช้สั่งเอาไฟล์ที่เว็บไม่ได้ใช้ออก: ย้ายไฟล์เก่า 14 ไฟล์ (ภาพ 10 ที่มี .v2 แทนแล้ว + rattle.mp3 ×4 ที่ใช้ rattle.v2) ไป .cache/media-unused/
    (ไม่ลบ — media/ ไม่อยู่ใน Git กู้ไม่ได้ · .cache ไม่ขึ้น Git) · media/ 822 → 808 ไฟล์ (−252 KB) · check-assets ไม่มีไฟล์ไม่มีใครอ้างถึงแล้ว
  · ผู้ใช้ถามทางฟรีไม่ต้องใส่บัตร (R2 ต้องผูกบัตร) · ใช้คนเดียวตอนนี้ → ผู้ใช้เลือกเก็บสื่อใน Vercel แทน R2
- [ ] 11.5 ย้ายไฟล์สื่อไป public/media/ เสิร์ฟจาก Vercel (ผู้ใช้เลือก 2026-12-10 · ไม่ได้ tag before-media-vercel — ย้อนกลับใช้ commit b316462 + ย้ายโฟลเดอร์กลับ) — แชททดสอบผ่าน (ทุกหน้า /media/ 200/206 · immutable · /api/dev/media 0 · 808 ไฟล์ · ข้อเสนอ: upload-media ข้อความ "public/media/" แก้แล้ว)
  · mv media/images, media/audio → public/media/ (808 ไฟล์ ~12 MB ขึ้น Git) · README 2 ไฟล์รวมเข้า src/features/media/README.md (ไฟล์ใน public/ เปิดได้จากเว็บ)
  · mediaUrl → /media/<path> ทุกโหมด (ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL = ใช้ base นั้นแทน) · ลบ route /api/dev/media · next.config /media/* Cache-Control immutable 1 ปี
  · สคริปต์ generate-audio / check-assets / upload-media + image-picker (save-image) ใช้ public/media/ · check-assets: ไฟล์ไม่ใช่สื่อ (รวม README) = ผิดพลาด
  · .gitignore เลิก ignore สื่อ (กัน /media/ ที่ root แทน) · .graphifyignore /public/media/ (เดิม "media/" ตัด src/features/media ด้วย)
  · แก้ CLAUDE.md / spec (บันทึกการแก้ spec) / api-keys ข้อ 7 (ไม่ต้องทำตอนนี้) / scripts README · build ผ่าน
  · ตรวจแล้ว: ทุกจุดที่โหลดภาพ/เสียงใช้ mediaUrl (ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL = <base>/<path> · dev ไม่ตั้ง = /api/dev/media · production ไม่ตั้ง = placeholder) ·
    CSP img-src/media-src ใส่ origin ของ base แล้ว · <Image> ทุกตัวมี unoptimized (19 จุด)
  · next.config images.unoptimized = true ทั้งแอป (ไม่มี /_next/image · กันลืม) · check-assets อ่านกว้าง×สูงจาก header WebP จริง + เตือนถ้าไม่ตรง manifest
  · ทดสอบแทน R2: build production ด้วย NEXT_PUBLIC_MEDIA_BASE_URL=http://127.0.0.1:4000 (python http.server เสิร์ฟ media/) → next start :3001
    (ก่อน commit ต้อง build ใหม่แบบปกติ ไม่ให้ .next ค้างค่าทดสอบ)

### เฟส 12 — ความปลอดภัย
- ผู้ใช้ยืนยันขึ้นเฟส 12 (2026-12-10 "next")
- [x] 12.1 rate limit API สำคัญ — แชททดสอบผ่าน (quests 120 แล้ว 429 · merge 5 · progress POST 30 · ไม่ login = 401 · ใช้งานปกติไม่โดน 429 · ข้อเสนอ: หน้าเว็บเรียก GET /api/progress ซ้ำ ~4–5 ครั้งต่อหน้าหลัก)
  · เดิมมีแล้ว: POST answers/relationships/games 30 · study-time POST/PATCH 20 · Pixabay 100 (ต่อนาที/ผู้ใช้)
  · เพิ่ม: GET ทุก API ที่ต้อง login (answers, city/relationships, progress, progress/games, quests, study-time) ใช้ apiReadLimiter ร่วม 120/นาที/route/ผู้ใช้ ·
    POST /api/progress 30/นาที · POST /api/progress/merge 5/นาที · helper limitRequest (429 + Retry-After)
  · limiter ในหน่วยความจำต่อ instance (ตัดสินคงไว้: ผู้ใช้คนเดียว · ที่เก็บกลางต้องเพิ่มตาราง/บริการ) + ล้าง key ที่หมดเวลาทุก 500 ครั้ง (กันหน่วยความจำโต)
  · ไม่ใส่: /api/auth (NextAuth/Google) · /api/dev/* (production 404 · Pixabay มี limiter เอง)
  - [x] 12.1.1 แก้ข้อเสนอ: GET /api/progress ซ้ำ (ผู้ใช้สั่ง) — แชททดสอบผ่าน (หน้าหลัก 5 → 1 ครั้ง · สลับ 12 หน้า 24 → 4 ครั้ง · 401/429 ไม่ค้างผล)
    · load-progress: คำขอที่ค้างอยู่ใช้ร่วมกัน + ใช้ผลซ้ำ 5 วิ · โหลดไม่สำเร็จไม่เก็บ · invalidateAccountProgress() หลังบันทึกผลบทสำเร็จ (save-lesson-result) และหลัง merge สำเร็จ
- [x] 12.2 script predeploy-check — แชททดสอบผ่านรอบ 2 (--skip-build ✅ 12 · พอร์ตถูกใช้ = ❌ ชัดเจน · แบบ build ผู้สร้างรัน ✅ 13)
  · npm run predeploy -- [--skip-build] (scripts/predeploy-check.ts) ตามเช็กลิสต์ spec 10 ข้อ → ✅/❌ · มี ❌ = exit 1 "ยังไม่ควร push"
    1 gitleaks git (ประวัติทั้งหมด) · 2 .env* ใน git · 3 build + ค้นชื่อ/ค่าลับ (จาก .env.local ไม่พิมพ์ค่า) ใน .next/static · 4 ไม่มี .map ·
    5 next start ชั่วคราว 127.0.0.1:3005 → path dev 5 ตัวได้ 404 · 6 npm audit --omit=dev ไม่มี high/critical · 7 lint/typecheck (test: ยังไม่มี script = ข้าม) ·
    8 public/ นอก media ≤ 10 MB + public/media มีแต่ .webp/.mp3 · 9 media:check · 10 commit ล่าสุดไม่ใช่ wip:
  · รันครั้งแรกเจอ npm audit high 3: effect ≤ 3.22.0 (ReDoS) ที่ prisma CLI ใช้ (@prisma/config) → package.json overrides effect 3.22.6
    (ยัง 3.x · prisma validate/generate/migrate status ผ่าน) → npm audit 0 · predeploy ✅ 13 ❌ 0
  · แชททดสอบรอบ 1 ไม่ผ่าน: พอร์ต 3005 ถูกโปรแกรมอื่นใช้ → ข้อ 5 ไปตรวจ server ตัวอื่น (ถือว่าพร้อมเมื่อ /th < 500) → แก้: เช็กพอร์ตว่างก่อน (ไม่ว่าง = ❌ ทันที) ·
    next start ปิดไปก่อน = ❌ · พร้อม = /th ตอบ 200 เท่านั้น · แชททดสอบห้าม build → แบบ build ผู้สร้างรันเอง (✅ 13)
- [ ] 12.3 ตรวจความปลอดภัยทั้งระบบ — ตรวจแล้ว 2026-12-10 (ผู้ใช้ push ถึง 2f6a294 แล้ว) · ข้อที่ต้องแก้ (1 ข้อ = 1 ขั้น):
  - [x] 12.3.1 prisma/migrations/*/migration.sql ไม่อยู่ใน Git (.gitignore "*.sql" กันไฟล์ dump แต่กิน migration ไปด้วย) → ยกเว้น migration.sql แล้ว commit — แชททดสอบผ่าน
        · .gitignore เพิ่ม !/prisma/migrations/*/migration.sql (ไฟล์ .sql อื่นยังถูกกัน) · gitleaks dir prisma/migrations ไม่เจอ · db:status up to date
  - [x] 12.3.2 หน้า/route /dev/* ยังถูก build เข้า production (JS ของ image-picker อยู่ใน .next/static แม้หน้าตอบ 404) + proxy ไม่ได้เช็ก /dev
        → ให้ production ไม่ build ไฟล์ dev เลย (pageExtensions เฉพาะ dev เช่น page.dev.tsx / route.dev.ts) + proxy ตอบ 404
        — แชททดสอบผ่าน (9/9: dev ใช้หน้า dev ได้ · production /dev/* 404, /api/dev/* JSON 404 · predeploy ✅13) · git mv หน้า dev 2 + route dev 3 → page.dev.tsx / route.dev.ts · next.config pageExtensions มี dev.tsx/dev.ts เฉพาะ NODE_ENV=development ·
        props ของหน้า dev เขียนชนิดเอง (production ไม่มี type ของ route) · proxy: production /<locale>/dev/* ตอบ 404 ตรงๆ, /api/dev/* JSON 404 (matcher เพิ่ม /api/dev/:path*) ·
        dev: /api/dev ผ่าน proxy โดยไม่เข้า next-intl · build: หน้า 121 → 112 · ไม่มี JS ของ image-picker ใน .next/static · predeploy ✅ 13
  - [x] 12.3.4 (เจอระหว่าง 12.3.2 · มีมาก่อน) บท/Stage ที่ไม่มีจริงใน production: คำขอแรกหลัง build ได้ 200 (ครั้งต่อไป 404) · /th/stage/<slug ผิด> ได้ 200
        — rewrite ไป /stage/_not-found ของ proxy (6.x) ไม่ได้ 404 เสมอ → ตอบ 404 ให้แน่นอน (ไม่ใช่ความปลอดภัยโดยตรง แต่ status ผิด)
        — แชททดสอบผ่าน (10/10: คำขอแรกหลัง start ได้ 404 · หน้าจริง 200 · predeploy ✅13) · สาเหตุ: /stage/_not-found ตกหน้า Stage ที่ render ตอนมีคำขอ → shell ส่ง 200 ก่อน notFound() ·
        proxy: rewrite ไป /<locale>/_not-found (ตก [locale]/[...rest] ที่ notFound ตอน prerender → 404 ตั้งแต่คำขอแรก + หน้า 404 ของเว็บ noindex) ·
        เพิ่มเช็กแผนที่ Stage (slug ผิด/Stage ยังไม่มีบท → 404) · locale ผิดปล่อย next-intl · ใช้ nextUrl.clone() แทน new URL(…, request.url)
        (เดิม origin เป็น localhost ขณะ next start -H 127.0.0.1 → Next proxy ออกนอกแล้วค้าง) ·
        ลองแล้วไม่ได้: prerender slug _not-found ในหน้า Stage → meta status 404 แต่เป็น shell postponed → คำขอค้าง ·
        build 112 หน้า · next start: บท/Stage ผิด 10 URL → 404 ทุกครั้ง (ครั้งแรกด้วย) · หน้า Stage/บทจริง 200
        · เจอระหว่างทดสอบ (มีมาก่อน · dev เท่านั้น): ทุกหน้า 404 ขึ้นป้าย "1 Issue" — "Encountered a script tag while rendering React component"
          (รวม /th/abc ที่ไม่ผ่านโค้ดใหม่ · น่าจะเป็น script ของธีม · production ไม่มี error) → ยังไม่แก้ ดูภายหลัง
  - [x] 12.3.3 next.config ยังไม่ตั้ง compiler.removeConsole (เว้น error) และ productionBrowserSourceMaps: false แบบชัดเจน (ค่าเริ่มต้นปิดอยู่แล้ว · ตอนนี้ไม่มี console.log ในโค้ด)
        — แชททดสอบผ่าน (7/7: dev ไม่ตัด console · production 0 .map, .js.map 404, chunks ไม่มี console.log/warn/info/debug,
        console.error เหลือแค่ใน library · เล่นบท 001 จบ · predeploy ✅13) · next.config: compiler.removeConsole { exclude: ["error"] } เฉพาะเมื่อไม่ใช่ dev + productionBrowserSourceMaps: false ·
        พิสูจน์กับ Turbopack: ใส่ console.log/warn/error ชั่วคราวใน client component แล้ว build → .next/static ไม่มี log/warn, มี error · ไม่มี .map ·
        ลบโค้ดชั่วคราวแล้ว build ใหม่ · lint + typecheck ผ่าน
  - ผ่านแล้ว: .env ไม่อยู่ใน git · gitleaks pre-commit + ประวัติ · secret ไม่มี NEXT_PUBLIC_ · server-only · ไม่มี .map · API ใช้ userId จาก session + zod ·
    ตรวจ XP/คะแนน/เวลาเรียน/ความสนิทฝั่ง server · ตรวจสิทธิ์สถานที่ฝั่ง server · rate limit · security headers (CSP, nosniff, Referrer, Permissions mic=self, X-Frame DENY) ·
    cookie Auth.js ค่าเริ่มต้น (ไม่ได้ปิด) · AUTH_SECRET ในเครื่องยาว 64 · error ทั่วไป ไม่ส่ง stack · localStorage มีแค่ความคืบหน้า/ตั้งค่า UI/เวลาเรียน · ไม่เก็บเสียงผู้ใช้
  - ผู้ใช้ต้องเช็กเองในหน้าเว็บของผู้ให้บริการ: Google OAuth redirect URI มีแค่โดเมนจริง + localhost · AUTH_SECRET ของ Vercel ต่างจากในเครื่อง ·
    GOOGLE_TTS_API_KEY จำกัดเฉพาะ Text-to-Speech API (ถ้าใช้ Google TTS)
    — เช็กแล้ว 2026-12-13 (ผู้ใช้เปิด 2-Step ของ Google และ 2FA ของ Vercel ก่อน — Google Cloud บล็อกบัญชีที่ไม่มี 2-Step):
    OAuth client ของเว็บนี้ (Web Learn EnglishV2) redirect URI มีแค่ localhost:3000 ✅ · ไคลเอนต์ "English Town Web" = callback ของ Supabase (ไม่ใช่เว็บนี้) ·
    ไม่มี API key ในโปรเจกต์ Google → ข้อ TTS ไม่เกี่ยว ✅ · Vercel ยังไม่มีโปรเจกต์ → ตั้ง AUTH_SECRET ใหม่ (ไม่ใช้ค่าในเครื่อง) + เพิ่ม redirect URI โดเมนจริงตอน deploy ครั้งแรก

### เฟส 13 — เติมเนื้อหา Stage 2–8
แต่ละ stage: .1 คำศัพท์ / .2 บทเรียนครั้งละ 10 บท / .3 บทสนทนา / .4 ภาพ / .5 เสียง + R2
- [x] 13.2 Stage 2 (เริ่ม 2026-12-13 · ผู้ใช้ยืนยันขึ้นเฟส 13 · จบ 2026-12-16 — predeploy ✅13 · ผู้ใช้ push แล้ว cc87275)
  แนวสอน (ผู้ใช้เห็นด้วย 2026-12-13 — อิงพัฒนาการเด็กเจ้าของภาษา): การ์ด = คำใหม่ 1 คำ + ภาพ (บทละ 10 คำ = 320 คำ ผู้ใช้เลือก) ·
  บท 1–10 ช่วงคำเดียว · บท 11–40 ช่วงสองคำ: แต่ละบทมี 1 รูปแบบวลีสองคำของเด็ก (more X, all gone, my X, คน+ทำ, ทำ+ของ,
  ลักษณะ+ของ, ของ+ที่, that X, no X, want X, hi/bye X, go X …) ฝึกพูดวลีในบทสนทนา (13.2.3) ตัวละครพูดต่อเป็นประโยคเต็ม (recast)
  แผน 40 บท (slug ที่คำศัพท์อ้างถึง):
  001-first-foods · 002-more-animals · 003-things-that-go · 004-around-the-house · 005 ทบทวน ·
  006-colors · 007-numbers · 008-action-words · 009-people-around-me · 010 ทบทวน ·
  011-more-please · 012-all-gone · 013-my-things · 014-who-is-doing-it · 015 ทบทวน ·
  016-do-it · 017-what-is-it-like · 018-where-is-it · 019-what-is-that · 020 ทบทวน ·
  021-no-thank-you · 022-i-want · 023-hi-and-bye · 024-lets-go · 025 ทบทวน ·
  026-what-animals-do · 027-ouch · 028-in-the-kitchen · 029-bedtime-routine · 030 ทบทวน ·
  031-at-the-playground · 032-at-the-store · 033-weather · 034-fruits-and-veggies · 035 ทบทวน ·
  036-on-and-off · 037-birthday-party · 038-how-i-feel · 039-helping-at-home · 040 ทบทวน
  - [x] 13.2.1a คำศัพท์บท 1–20 (content/vocab/02-toddler.json 160 คำ) — แชททดสอบผ่าน (รอบ 2 · 4/4) + ทำข้อเสนอเลือกทำ:
        pancake/waffle tag look-alike-pancake-waffle + q "stack of pancakes with syrup" / "waffle closeup grid pattern" (ตรวจ 1,506 เคสผ่าน)
        · สร้างด้วย generator ใน scratchpad (แบบ 3.6.1) · ไม่มีภาพ/เสียง (13.2.4–5) · usage active ทั้งหมด · voice เพศชัดตามคำ คำกลางสลับในบท
        · ตรวจ 1,505 เคสผ่าน: zod · ไม่ซ้ำ Stage 1 (id/ตัวสะกด/word family หยาบ) · บทละ 10 · ประโยคมีคำนั้น · substitutes ไม่ชนคำการ์ดอื่น
          (give เอา "hand" ออก) · look-alike ≥ 2 คำ/กลุ่ม · media:check ผิดพลาด 0
        · ant ↔ aunt ออกเสียง US เหมือนกัน (/ænt/) → ใช้ ladybug แทน ant · สี 10 สี + ตัวเลข 1–10 ย้ายมาจาก Stage 1 ตามแผน 3.6.1
        · look-alike: bag, clean-dirty, mine, hair-tools, new-old, tall-short, cat-box
        · แชททดสอบรอบ 1: โครงสร้างผ่านหมด · แก้เนื้อหา 31 ข้อ: on อาน · bite/this ประโยคใช้คำผิดหน้าที่ · ลบ substitutes ที่แทนในประโยคไม่ได้
          (all gone/candy/noodles/grapes/police) · searchQuery+tag ภาพคล้ายในบทเดียวกัน (man-uncle, woman-aunt, mess, old-broken, pointing,
          tall giraffe, stack of plates, saltine crackers, spaghetti, toddler shrugging, baby rattle) · คำแปลไทย 8 จุด ·
          002-zoo-animals → 002-more-animals (fish/rabbit/mouse ไม่ใช่สัตว์สวนสัตว์) · this/that/what/where tags[0] = question-words
          (picker ใช้เป็นโฟลเดอร์ภาพ) · popcorn/candy → waffle/muffin (เด็ก 1–3 ปีเสี่ยงสำลัก) · cut/carry ให้ภาพตรงประโยค
        · หมายเหตุ: image-picker เลือกภาพ Stage 2 ได้หลังมีไฟล์บท (13.2.2) — picker ดึงคำจาก lesson.vocab
  - [x] 13.2.1b คำศัพท์บท 21–40 (160 คำ — รวม Stage 2 = 320) — แชททดสอบผ่าน (รอบ 2 · 5/5) + ทำข้อเสนอสุดท้าย:
        confetti "เคิ่น-เฟ-ดี้" (flap t) · look-alike-pig (oink, piggy-bank) · crown เข้า look-alike-party (ตรวจ 3,029 เคสผ่าน)
  - [x] 13.2.2a บทเรียน 001–010 (content/lessons/02-toddler/ 10 ไฟล์) — แชททดสอบผ่าน (รอบ 2 · 5/5: บท 001/005 จบได้ บันทึกลงบัญชี ·
        เกม Stage 1 ยังเล่น/บันทึกได้ · console สะอาด · predeploy ✅13 รอบ 1)
        · generator อ่าน id จาก vocab (แบบ 3.6.2) · บทสอน 6 นาที vocab = 10 คำของบท · บททบทวน 005/010 8 นาที reviewOf 4 บทก่อน + 40 คำ
        · skills ["LISTEN","SPEAK"] · games: listen-and-pick-picture, say-it, sound-memory, tap-the-picture (ช่วงคำเดียว — ระบบเลือก 1 เกม/บท, 2 เกม/บททบทวน)
        · ตรวจ 340 เคสผ่าน (schema, เกมเล่นได้ใน stage/ทักษะ, vocab มีจริงและตรงบท, reviewOf, situation ไม่ซ้ำ)
        · dev: /th/stage/02-toddler + บท 001/005/010 → 200 · บท 011 → 404
        · แชททดสอบรอบ 1: บท 001 พูดครบแล้วค้างหน้าว่าง ไม่บันทึกผล — เกมรูปที่คำยังไม่มีภาพ (Stage 2 ยังไม่ทำภาพ) กรองแล้วไม่เหลือข้อ
          → features/games/lesson-games.tsx planLessonGames ตัดเกม needsImages ที่ช่วงคำไม่มีภาพเลยออก (แผนว่าง = จบบทได้ บันทึกผลปกติ)
          · การแบ่งคำเดิม (server ตรวจด้วย planGameWords ชุดเดียวกัน) · ค้าง: บทที่มีภาพบางคำ เกมเล่นเฉพาะคำที่มีภาพแต่ server คาดคำครบช่วง
            → ผลเกมอาจถูกปฏิเสธ (มีมาก่อน — Stage 1 ภาพครบจึงไม่เจอ) ระวังตอน 13.2.4 เลือกภาพไม่ครบ
          · situation บท 002 → เปิดหนังสือภาพสัตว์ (คำไม่ใช่สัตว์สวนสัตว์แล้ว)
  - [x] 13.2.1c วลีสองคำบนการ์ด (โค้ด · ขั้นเสี่ยง — ผู้ใช้ tag before-13.2.1c แล้ว) — แชททดสอบผ่าน (รอบ 2 · 2/2 · ตัวทดสอบ 29 ข้อ)
        · ผู้ใช้ให้เลือกแบบที่ดีที่สุด (2026-12-13) → เพิ่มวลีให้การ์ด (ไม่ใช้ say-it ซ้ำ): vocab.schema phrase? {en ≥ 2 คำ, th, thaiPhonetic}
          + audioPhrase/audioPhraseSlow (audio/phrases/normal|slow · มีเสียงวลีแต่ไม่มี phrase = error)
        · audio-plan: คำที่มี phrase → +2 ไฟล์ (วลีปกติ/ช้า เสียงเดียวกับคำ) · vocab-audio-fields + check-assets + manifest schema รู้จัก phrases
        · vocab-card-data: phrase + audio.phrase/phraseSlow · speak-picture-game prompt "phrase": เล่นเสียงวลีก่อน + ปุ่มฟัง/ฟังช้า "วลีนี้"
          → พูดวลี (ไม่รับคำแทน) · การ์ดไม่มีวลี = พูดคำ · two-word-talk ใช้ prompt phrase · i18n thisPhrase + คำสั่งเกมใหม่
        · dev ui-preview: two-word-talk ใช้การ์ด Stage 1 milk/ball/dog + วลีตัวอย่าง (ยังไม่มีเสียงวลี)
        · spec "ข้อมูลคำศัพท์"/"เกม" + content/README.md · ตรวจ: lint/tsc ผ่าน · ทดสอบโค้ดด้วยข้อมูลจำลอง 13 ข้อผ่าน ·
          audio:generate --dry-run --stage 2 = 1,280 ไฟล์ (ยังไม่มีวลี) · media:check ผิดพลาด 0
        · แชททดสอบรอบ 1: 7/7 ผ่าน (predeploy ✅13) + จุดเสี่ยง: คำที่ลบ phrase ออกภายหลัง → sync ใส่เสียงวลีเก่ากลับ → schema error
          → generate-audio syncVocabAudioFields: คำไม่มี phrase = ลบ field เสียงวลี · ไม่ทำ (ข้อเสนอเลือกทำ): ยอม "please" ท้ายวลี
          (please เป็นคำการ์ด Stage 1 — ถ้าเป็น function word พูดผิดอาจผ่าน) · ข้อความ orphan ของ --stage (มีมาก่อน)
        · ถัดไป 13.2.1d: ใส่ phrase ให้ 240 คำของบท 11–40
  - [x] 13.2.1d วลีสองคำของบท 11–19 (80 คำ · ส่วนบท 21–40 = 13.2.1e) — แชททดสอบผ่าน (รอบ 2 · 3/3)
  - [x] 13.2.1e วลีสองคำของบท 21–39 (160 คำ — ครบ 240 คำของช่วงสองคำ) — แชททดสอบผ่าน (รอบ 2 · 3/3)
        · หลักเดียวกับ 13.2.1d (ตามรูปแบบบท · มีคำการ์ด · ถูกไวยากรณ์ · คำอ่านตรงการ์ด) · วลีบางอันยาว 3–4 คำเมื่อจำเป็นต่อไวยากรณ์
          (I want juice, dig a hole, make a wish, at the park, guests are here)
        · ตัวตรวจคำอ่านเจอ 3 จุด → books บุ๊คส์, guests เกสท์ส์, play dough: แก้คำอ่านการ์ดเป็น "เพลย์-โดว์" ให้ตรงการ์ด play (S1)
        · 4,468 เคสผ่าน · audio:generate --dry-run --stage 2 = 1,760 ไฟล์ (+480 เสียงวลี) · media:check ผิดพลาด 0
        · แชททดสอบรอบ 1: ระบบผ่าน · แก้: what's your name · at the restaurant · th ไม่มี "ค่ะ" (ภาษากลาง) · not now "ตอนนี้ยังไม่ได้นะ" ·
          เลือกทำ: puppy digs (สัตว์เป็นผู้ทำ) · ลด big X: dinosaur roars, sleepy yawn, fluffy cloud, scary storm · th มีด/เตาอบ + "ระวังนะ"
        · ค้าง (โค้ดตัวตรวจการพูด รวมกับ 13.2.1d): รูปเต็มของ contraction ตกหนัก ("i am hungry" 10, "do not touch" 10) ·
          ASR "hi five"/"zip up"/"see ya" · คำการ์ด phrasal ขาด particle ยังผ่าน ("come please" 87) → ต้องทำก่อน Stage 2 ใช้งานจริง
        · generator ใส่ phrase ต่อจาก substitutes (รันซ้ำได้) · ตามรูปแบบบท: more X · หมดแล้ว/เก็บกวาด · my X · ใคร+ทำ · ทำ+ของ ·
          ลักษณะ+ของ · ที่ไหน · this/that/what/where · วลีต้องมีคำของการ์ด + ถูกไวยากรณ์ (ผู้เรียนพูดตาม — ไม่ใช้ "me climb",
          "where ball" → "I climb", "where's Daddy"; รูปเด็กที่ถูกต้องยังใช้ เช่น more milk, under bed)
        · ตัวตรวจเพิ่ม: วลีมีคำการ์ด · เฉพาะบท 11+ · ไม่ซ้ำ · ทุกคำในบทที่มีวลีต้องมีวลี · รายการคำในวลีที่ไม่ใช่คำการ์ด → 3,589 เคสผ่าน
        · audio:generate --dry-run --stage 2 = 1,440 ไฟล์ (+160 เสียงวลี) · media:check ผิดพลาด 0
        · แชททดสอบรอบ 1: ระบบผ่าน · แก้: คำอ่านในวลีให้ตรงคำอ่านการ์ด (ตัวตรวจใหม่: คำในวลีที่เป็นการ์ดต้องมีคำอ่านเดียวกัน — เจอ 10 จุด) ·
          more pancakes/waffles/muffins/pretzels (นับได้ = พหูพจน์) · Grandpa fixes it · Baby falls down (มีผู้ทำตามบท 014) ·
          in box (เข้าชุดบท 018) · find keys (ลด shoe ซ้ำ) → 3,723 เคสผ่าน
        · ค้าง (โค้ดตัวตรวจการพูด — แชททดสอบเสนอ): รูปเต็มของ 's ("that is mine" 78, "what is that" 65) ไม่ผ่าน · เติม the ในวลี 2 คำ
          ("on the table" 77) ไม่ผ่าน · ASR "me to" · audio:generate บรรทัดรายย่อยไม่นับเสียงวลี (1,280 vs รวม 1,440)
        · ค้างตัดสินใจก่อน 13.2.2b (บท 11–20): เกม two-word-talk ให้พูด "คำบนการ์ด" (shared/speak-picture-game) แต่การ์ด Stage 2 เป็นคำเดี่ยว
          (แนวที่ผู้ใช้เลือก) → ในบท 11–40 จะเหมือน say-it — ต้องเลือก: ใช้ say-it ต่อ / เพิ่มวลีสองคำให้การ์ด + ให้เกมพูดวลี (แก้ schema+โค้ด)
        · generator ต่อท้ายไฟล์เดิม · ตรวจ 3,018 เคสผ่าน (ทั้ง 320 คำ)
        · เลี่ยง: buy (= bye ของ Stage 1 /baɪ/) → shop · pool (คำอ่านซ้ำ pull "พูล") → restaurant · roar/fly (ภาพชน lion/over) → tweet/dig ·
          popcorn/candy ไม่ใช้ (สำลัก) · coat ไม่ใช้ (ชน raincoat)
        · แก้คำเดิม 3 คำ: hairbrush ลบ substitutes "brush" (เป็นการ์ดใหม่) · carry + look-alike-basket · off + look-alike-dressing
        · look-alike ใหม่: door, hurt, cough-sneeze, stir-mix, pot-pan, sand, cart-basket, basket, money, puddle-boots, storm, dressing,
          cake, present, funny, broom, bee (+ groceries เข้า bag)
        · แชททดสอบรอบ 1: โครงสร้างผ่าน · แก้ 26 ข้อ: คำอ่านไทยชนกัน card/cart → crown, party/potty → confetti, peach/peas → blueberries,
          three "ทรี" (= tree S1) → "ธรี", put on อาน · coin → piggy bank (เด็กกลืนเหรียญ) · name ประโยค Max (เสียงชาย) ·
          ลบ substitutes boot/mitten/pea/zip · searchQuery + tag ภาพคล้าย (wave, stop, turn-wait, oven, knife, in-bed, book, checkout,
          party, hide, sink, laundry, dog, berries; คำเดิมเพิ่ม tag: cut, read, hide, grapes) · medicine/funny/better/proud/mop/dishes/
          hungry/go/turn/bake/neighbor q ใหม่ · oink ออยงค์, restaurant รานท์ · ตรวจ 3,028 เคสผ่าน
  - [x] 13.2.1f ตัวตรวจการพูดรองรับวลี Stage 2 (โค้ด — งานค้างจาก 13.2.1d/e) — แชททดสอบผ่าน (รอบ 2 · 2/2)
        · ค้าง (ข้อสังเกตแชททดสอบ — มีตั้งแต่ก่อนขั้นนี้): required แค่เพิ่มน้ำหนัก ไม่บังคับ → ประโยคยาว 8+ คำไม่พูดคำการ์ดเลยยังผ่าน
          36/434 ประโยค (80–86 เช่น lion, bear, zebra) · ข้อเสนอ: คำใน required ไม่อยู่ในสิ่งที่ได้ยิน (ยอมรูปคำ) → คะแนนไม่เกิน 70
  - [x] 13.2.1g คำการ์ดต้องพูดจริงในประโยค/วลี (โค้ด — ต่อจากข้อสังเกต 13.2.1f) — แชททดสอบผ่าน (2/2 · tester-speech-g 2,257 เคส)
        · ข้อสังเกต (รับได้ ไม่ทำ): พูดคำแทน (substitutes) แทนคำการ์ดในประโยค ตอนนี้ไม่ผ่าน 3 เคส (night-night, motorbike, hey —
          เดิมผ่านเพราะประโยคยาว) — โหมดประโยคไม่รับ substitutes อยู่แล้ว · ถ้าจะให้ผ่าน: missesRequired นับ substitutes เป็นคำการ์ด
  - [x] 13.2.2b บทเรียน Stage 2 บท 011–020 (ช่วงสองคำ) — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: 013 "เนิร์สเซอรี่" · 016 situation เพิ่ม "กินขนม" (ครอบคลุม bite/pour)
        · ข้อสังเกตสำหรับ 13.2.4 (หาภาพ): คำนามธรรม my/mine/your/me/you/this/that/what/where/here/there/out/off/over วาดภาพยาก
          → เกมเลือกภาพอาจกำกวม · ถ้าไม่ใส่ภาพ ตัวกรอง 13.2.2a ตัดออกเอง (แต่ระวังค้างเดิม: server คาดคำครบช่วง)
  - [x] 13.2.2c บทเรียน Stage 2 บท 021–030 — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: 026 ร้องเพลงสัตว์กับยาย (ไม่ซ้ำหนังสือภาพสัตว์บท 002) · 023 เพิ่มทักเพื่อนบ้าน (คำ neighbor)
        · ไม่แก้: slug 021-no-thank-you ไม่ตรงชื่อบท "เล่นด้วยกันดีๆ" — มาจาก field lesson ของ vocab 10 คำ · เห็นแค่ใน URL
  - [x] 13.2.2d บทเรียน Stage 2 บท 031–040 (ครบ 40 บท) — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: 035 สวนสนุก (ไม่ซ้ำงานวันเด็กบท 010) · 033 ชื่อ "สภาพอากาศ" · 032 เพิ่มกระปุกออมสิน/กระเป๋าสตางค์
  - 13.2.3 บทสนทนา Stage 2 — แบ่ง: a บท 001–010 · b 011–020 · c 021–030 · d 031–040 · e สถานที่ "บ้าน" (family-greetings, meal-time)
        · ค้าง (ขั้นโค้ดก่อน 13.2.5): generate-audio + check-assets ยังไม่รู้จักเสียงบทสนทนา (audio/dialogues/…, audio/places/…)
  - [x] 13.2.3a บทสนทนาบท 001–010 (ช่วงคำเดียว) — แชททดสอบผ่าน (รอบ 2 · 3/3)
        · content/dialogues/02-toddler/<lesson>.json (โครงตาม spec เดิม) · generator gen-dialogues-02 (scratchpad)
        · 7–9 เทิร์น · ตัวละครครอบครัว (Emma/Tom/Lily/Max) ตามสถานการณ์ของบท · ผู้เรียนตอบ 3–4 เทิร์นด้วยคำการ์ดของบท (ไม่ซ้ำ)
          + acceptedAnswers (a/an, it's …, คำตอบเลือกได้) · ยังไม่มีภาพฉาก/เสียง
        · คำอ่านไทยประกอบจากคำอ่านการ์ด Stage 1–2 + พจนานุกรมคำเล็ก (ตรงกับวลีการ์ด: อะ/เดอะ/ทู/อิท/เล็ทส์ …) · คำคั่นด้วยช่องว่าง
        · ตัวตรวจ check-dialogues-02 (schema + loadLessonDialogue จริง + ตัวละครมีจริง + คำตอบหลัก = คำ/วลีการ์ดของบท + คำอ่านตรงการ์ด +
          คำตอบทุกแบบผ่านตัวตรวจการพูด 100) → 390 เคสผ่าน · dev: บท 001/005/010 → 200 มีชื่อตัวละคร
        · แชททดสอบรอบ 1: ทำงานหลักผ่าน · แก้ UX: (A) คำใบ้ "เจ้าของภาษามักพูดแบบนี้" ขึ้นทุกคำตอบอื่น (รวมตัวเลือก bread/cereal)
          → speech-check แสดงเฉพาะเมื่อคำตอบสั้นกว่าคำตอบหลัก (ห้วน) + ไม่มีเสียง = แสดงตัวหนังสือคำตอบหลัก/ซ่อนปุ่มฟัง ·
          (B) ข้อความ "ตาคุณ" ชี้ปุ่มฟังที่กดไม่ได้ → learnerHintNoAudio เมื่อเทิร์นไม่มีเสียง · (C) placeholder ภาพฉาก 4:3 ทุกเทิร์น → แถบเล็ก
        · แก้เนื้อหา: 004 ถามใช้อะไรเปิดประตู (ตอบ Key) · 008 "Push or pull?" · ตัด accepted "help"/"here" ที่หลวม · sweetie สวี-ดี้ ·
          009 "โอ้ ดูสิ" · การ์ด good-morning + วลี: กุด → กู๊ด (ตรง good night) → check-vocab-02 4,465 ผ่าน · บทสนทนา 388 ผ่าน
  - [x] 13.2.3b บทสนทนาบท 011–020 (ช่วงสองคำ) — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: ตัด accepted "more please" · 019 ถาม "What do you see?" (accepted a red ladybug / ladybug) · cutting คั-ดิ้ง ·
          013 daycare แทน nursery (US · บท 013 situation "ก่อนไปศูนย์เด็กเล็ก" ด้วย) · 011 ตัด "for breakfast" + scoop "อีกลูกเดียว" · 020 "What do you want to do with it?"
        · ผู้เรียนตอบด้วยวลีของการ์ด (ตรงวลีบนการ์ด · คำอ่านตรงวลี) · ตัวละครเพิ่ม Grandma Rose (014)
        · บางเทิร์นยอมรับคำตอบที่สั้นกว่า ("all gone", "mine", "broken", "red", "snail", "pretty", "there") → ได้คำใบ้คำตอบเต็ม
          (ทดสอบกรณีไม่มีเสียง = แสดงตัวหนังสือ ที่ค้างจาก 13.2.3a ได้)
        · คำอ่านคำใหม่ในบทสนทนาใช้แบบเดียวกับวลีการ์ด (pancakes/hands/mommy/daddy/puppy/teddy …) · ตรวจ 771 เคสผ่าน (20 ไฟล์) ·
          dev: บท 011/015/020 → 200 มีชื่อตัวละคร
  - [x] 13.2.3c บทสนทนาบท 021–030 — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: blocks บลากส์ (ตรงการ์ด block · แก้ 007 ด้วย) · 022 ถาม "What do you need?" (accepted crayon) · 024 "whose books are these?" ·
          was วัซ (US) · flour ฟลาว-เวอร์ (= flower) · generator เพิ่มตัวกัน: คำพหูพจน์ใน EXTRA ต้องขึ้นต้นด้วยคำอ่านการ์ดคำฐาน → เจอ balloons บะ-ลูนส์ (แก้ 010)
        · ตัวละครเพิ่ม: Leo (เพื่อน 021) · Ms. Anna (ครูศูนย์เด็กเล็ก 022) · Grandpa Joe (025) · หลักเดียวกับ 13.2.3b
        · คำตอบที่ไม่มีคำการ์ดไม่ใส่ใน accepted (ตามข้อเสนอ 13.2.3a/b) · คำอ่านคำใหม่ตรงวลีการ์ด (barks/moos/hops/quacks/hurts/cookies/books/dreams/be/feel)
        · ตรวจ 1,170 เคสผ่าน (30 ไฟล์) · dev: 021/022/025/030 → 200 มีชื่อตัวละคร
  - [x] 13.2.3d บทสนทนาบท 031–040 (ครบ 40 บท) — แชททดสอบผ่าน (2/2)
        · แก้ตามข้อเสนอ: 036 "แว่นของคุณตา" · ประโยคท้าย "You look so cool!" · คง Jake เป็นแคชเชียร์ (ตัวละครซ้ำให้จำได้ในเมือง)
        · ตัวละครเพิ่ม Jake (แคชเชียร์ 032 — คนประจำร้านสะดวกซื้อในเมือง) · หลักเดียวกับ 13.2.3b–c (accepted ต้องมีคำการ์ด)
        · ตรวจ 1,583 เคสผ่าน (40 ไฟล์) · dev: 032/035/040 → 200 มีชื่อตัวละคร
  - [x] 13.2.3e บทสนทนาสถานที่ "บ้าน" (family-greetings แม่ Emma · meal-time พ่อ Tom) — แชททดสอบผ่าน
        · แก้ตามข้อเสนอ: meal-time เรียงเทิร์นใหม่ (ร้อน → เป่า/อยากได้อีก → ชามว่าง/กินเสร็จ) · family-greetings ตัด "Did you sleep well?" ·
          ทดสอบ 13.2.3f ต้องไม่ใช้บัญชีจริง (บัญชีผู้ใช้ยังไม่จบ Stage 1 → บ้านล็อก) — ใช้ ui-preview / บัญชีทดสอบ
  - [x] 13.2.3f ตัวเล่นบทสนทนาในสถานที่ (โค้ด) — แชททดสอบผ่านฝั่งหน้าจอ (listen + speak ด้วย API จำลอง)
        · server จริงกับบัญชี (ผู้ใช้ยืนยันกับแชททดสอบ 2026-12-14) ผ่าน 4/4: นับ +20 XP · ซ้ำวันเดียวกันไม่นับ · <60% ไม่นับ (ไม่กินโควตาวันละครั้ง) · GET ตรงหน้าจอ
        · ข้อมูลทดสอบในบัญชี (ล้างตอนจบงานทดสอบทั้งหมด): progress LISTEN S1 008–020 + S2 001–040 (53) · XP +590 (530 บท + 20 เควสต์รายวัน QUEST + 40 คุย) ·
          ความสนิท home emma 1 / tom 1 + XP รายวันของหัวข้อ · study time 2026-12-14 · ข้อมูลจริงที่ห้ามลบ: S1 001–007 · XP เดิม 980
  - [x] 13.2.3g เสียงบทสนทนาใน audio:generate + media:check (โค้ด) — แชททดสอบผ่าน (รอบ 2 · 3/3)
        · ตอนสร้างจริง (13.2.5): ฟังเทียบ 008/040 Lily (af_sky) กับผู้เรียน (af_kore) — ถ้าคล้ายเกินไป เปลี่ยน child-female-2 เป็น af_aoede
  - 13.2.4 ภาพคำศัพท์ Stage 2 (320 คำ) — Claude เลือกจาก Pixabay (หลักเดียวกับ Stage 1: ภาพดีที่สุด · ไม่มีตัวหนังสืออังกฤษ · เลี่ยงภาพคล้าย ·
        เพศคนในภาพตรงเสียง) ทีละ 4 บท · เครื่องมือ scratchpad pix.mjs (ค้นผ่าน /api/dev/pixabay → แผ่นดู 3×3 · บันทึกผ่าน /api/dev/images)
  - [x] 13.2.4a ภาพบท 001–004 (40 คำ) — แชททดสอบผ่าน (รอบ 3)
        · อาหาร: juice เทน้ำส้มใส่แก้ว (ไม่มีผลส้ม — เลี่ยงสี orange) · cookie กองคุกกี้ช็อกชิป · bread ขนมปังแถว · egg ไข่ในถ้วยไข่ ·
          cheese ชีสเหลืองมีรู · rice ข้าวขาวในถ้วย · cracker แครกเกอร์สี่เหลี่ยม · grapes องุ่นเขียว (ไม่ใช่ม่วง — กันคล้าย blueberries) ·
          carrot แครอทในตะกร้า · cereal ซีเรียลห่วงสี
        · สัตว์ 10 ตัวเต็มตัว · ยานพาหนะ: bus = ภาพวาดรถโรงเรียนเหลือง (ภาพถ่ายมีคำ SCHOOL BUS) · helicopter กู้ภัยแดงขาว (ไม่ใช้ทหาร) ·
          rocket กระสวยอวกาศ · airplane เครื่องบินโดยสาร (โลโก้เล็ก)
        · บ้าน: chair/table/box/bag ชิ้นเดียวพื้นเรียบ · stairs บันไดไม้ในบ้าน · tv เด็กชายดูทีวี → voice tv: female → male (เพศคนในภาพ)
        · couch/boat เกิน 60 KB → บีบ webp q45 (57.9/56.9 KB) · media:check ผิดพลาด 0 · บท 001–005 เกมรูปเล่นได้แล้ว (บท 006+ ยังข้าม)
        · แชททดสอบรอบ 1: ไม่ผ่าน → tv บันทึกผิดภาพ (อ่านเลขแผ่นผิด: เลือกเด็กชายดูทีวี #7 แต่บันทึก #4 แล็ปท็อป) → tv.v2 403582 ·
          เปลี่ยน mouse (ดูเป็น rat ปิดหน้า → หนูน้ำตาลตัวเล็กเห็นหน้า · ไม่ใช้ภาพหนูกับชีส เพราะ cheese อยู่บททบทวนเดียวกัน) ·
          table (เหมือนสตูล → ภาพวาดโต๊ะกลมไม้ · ไม่ใช้โต๊ะที่มีเก้าอี้ดำคล้ายภาพ chair) · stairs (มืด น่ากลัว → บันไดขาวสว่าง) ·
          boat (ครึ่งลำในหญ้า → เรือขาวทั้งลำบนหาด) · couch (ถูกตัดขอบ → โซฟาฟ้าพื้นเรียบ · ไม่ต้องบีบแล้ว) · ไฟล์ภาพเก่าที่ไม่ได้ commit ลบทิ้ง
        · เกมฟังเล่นไม่ได้เพราะยังไม่มีเสียงคำ (ต้องเดา + คำเข้าทบทวนผิดๆ) → registry needsAudio (word: listen-and-pick/sound-memory/tap ·
          phrase: two-word-talk · sentence: listen-and-pick-scene/say-the-sentence) · planLessonGames ข้ามเกมที่ช่วงคำไม่มีเสียงนั้นเลย ·
          มินิเกม: คำที่ไม่มีเสียงไม่เข้ารอบ · Speed Tap ต้องมีทั้งภาพ+เสียงคำ
        · แชททดสอบรอบ 2: needsAudio ผ่าน (บท 001 ข้ามเกม · 005 เล่นแค่ say-it · มินิเกมไม่มีคำ S2 · S1 ปกติ) · stairs.v2 เป็นครัว (ชน kitchen) →
          บันไดไม้ราวจับเต็มกรอบ (347318 · stairs.webp) · ข้อสังเกต: เสียงไม่ครบบางคำ (--limit) คำนั้นยังต้องเดาในเกม → 13.2.5 สร้างเสียง S2 ครบในรอบเดียว + media:check ไม่มีเสียงขาดก่อนทดสอบ
  - [x] 13.2.4b ภาพบท 006–009 (38/40 คำ · close/drop = needsAi) — แชททดสอบผ่าน (รอบ 2 · 4/4 · + tag look-alike-give-help)
        · สี: ชุดหยดสีเดียวกัน (Pixabay 866082–87: black/green/yellow/blue/red) · ส่วนที่ชุดไม่มี ใช้ของที่เป็นสีนั้นทั้งชิ้นและไม่ใช่คำการ์ดใกล้ ๆ:
          pink นกฟลามิงโก · orange ผลส้ม · purple มะเขือม่วง · brown ช็อกโกแลตแท่ง · white นกยูงขาว
        · ตัวเลข: two–nine = เทียนตัวเลขสีครีมชุดเดียวกัน (ไม่ใช้ชุดฟ้า/แดง เพราะบททบทวน 010 มีทั้งสีและตัวเลข — "2" สีฟ้าจะชน blue) ·
          one = มือชูนิ้วเดียว · ten = มือสองข้างกางนิ้ว (ชุดเทียนไม่มี 1 และ 10 ตัวเดียว)
        · กริยา: open เด็กชายเปิดกล่องของขวัญ · push เด็กชายดันรถหัดเดิน · pull เด็กหญิงลากรถ · give มือยื่นของขวัญ · carry เด็กหญิงทูนตะกร้า ·
          throw เด็กชายยกบอลเหนือหัว (ไม่ใช้ภาพเสื้อมีเลข 3 — ชนตัวเลขในบททบทวน) · kick เด็กชายเตะบอล → voice kick: female → male (ตรงภาพ+ประโยค He kicks) ·
          help เด็กชายช่วยเช็ดกระจกรถ · close/drop ค้นหลายแบบไม่เจอภาพที่สื่อการกระทำ → needsAi (รอภาพ AI)
        · คน: boy/girl/man/woman คนเดียวชัด · friend เด็กสองคนจูงมือ · aunt ผู้หญิงอ่านหนังสือกับเด็ก · uncle ผู้ชายให้เด็กขี่คอ ·
          doctor หมอหญิงฟังเสียงเด็ก → voice doctor: male → female · firefighter ฉีดน้ำดับไฟ · police-officer ตำรวจหญิง (ตรง voice)
        · โค้ด: imageFitClass ใน vocab-card-data — ภาพแนวตั้งใช้ object-contain ทั้งการ์ดและเกมรูป (picture-choice/speak-picture/sound-memory/
          speed-tap/game-result) · เดิมเกมใช้ cover ทุกภาพ → ภาพแนวตั้ง (เทียน 1:2, ยีราฟ, ลิง) ถูกตัดเหลือกลางภาพ
        · ระวัง: บททบทวน 010 เกม sound-memory (ช่วงคำ actions+people) มี close/drop ไม่มีภาพ → หลังมีเสียง เกมเล่นเฉพาะคำที่มีภาพแต่ server
          คาดคำครบช่วง (ค้างเดิมจาก 13.2.2a) → ต้องได้ภาพ AI หรือแก้ server ก่อน 13.2.5 ทดสอบเกม
        · แชททดสอบรอบ 1: imageFitClass ผ่าน · แก้: pink ฟลามิงโกในน้ำเขียว (เด็กอาจตอบ green) → กลีบกุหลาบชมพูเต็มภาพ ·
          help เด็กเช็ดกระจก (อ่านเป็น wipe) → ภาพวาดเด็กชายช่วยเด็กหญิงเก็บหนังสือ · one/ten (มือ) ชน hand/finger S1 ในมินิเกม "ทุกบท" →
          tag look-alike-hand (one, ten, hand, finger) · aunt/uncle ดูเป็น mom/dad → เพิ่ม mom ใน look-alike-woman-aunt · dad ใน look-alike-man-uncle
        · แก้ค้างเดิม server คาดคำครบช่วง: game-scoring playableGameWords(gameId, cards) = กรอง needsImages + needsAudio ·
          planLessonGames ใช้ตัดคำ/ข้ามเกม · game-scores.server ใช้ loadVocabCards หาชุดคำที่ต้องตอบครบ (กติกาเดียวกัน) →
          ภาพ/เสียงขาดบางคำบันทึกผลได้ · บท 010: say-it 20 คำ · sound-memory ตอนนี้ 0 (ไม่มีเสียง → ข้าม) · หลังมีเสียง 18 (ไม่มี close/drop)
  - [x] 13.2.4c ภาพบท 011–014 (39/40 คำ · fall = needsAi) — แชททดสอบผ่าน (รอบ 2)
        · 011 อาหาร: yogurt ถ้วยโยเกิร์ตขาว (ไม่ใช้ซอฟต์เสิร์ฟ — ชน ice cream) · pancake ราดน้ำเชื่อม · noodles เส้นม้วนส้อม · soup ถ้วยขาว ·
          sandwich · pizza ทั้งถาด · ice cream โคน · waffle · muffin · pretzel ชิ้นเดียว
        · 012: all-gone แก้วเปล่า (juice all gone) + tag look-alike-all-gone กับ all-done (S1) · plate กองจาน · napkin · mess หน้าเปื้อนช็อกโกแลต ·
          wipe มือเช็ดผ้า · spill แก้วล้มน้ำหก · sticky เด็กหญิงสายไหม · clean ล้างมือ · dirty เด็กหญิงเปื้อนโคลน · crumb คุกกี้แตกมีเศษ ·
          tag ใหม่: dirty เข้า look-alike-mess · look-alike-cookie (cookie, crumb)
        · 013 (คำนามธรรม ใช้ภาพตามวลี): my เท้าเด็กหญิงใส่รองเท้า (my shoes · look-alike-shoes กับ shoes S1) · mine เด็กหญิงกอดหมี
          (that's mine · voice male → female) · your เด็กหญิงสองคนแบ่งเครื่องดื่ม (your turn) · me เด็กชายชูนิ้ว (me too) ·
          you แม่หอมแก้มลูก (love you · look-alike-woman-aunt) · backpack · comb · hairbrush · lunchbox · sticker แผ่นสติกเกอร์
        · 014 (ตามวลี): dance นักบัลเลต์ · swim ผู้ชาย · climb เด็กหญิงปีนต้นไม้ · cook ผู้ชายหั่นผัก · read ผู้หญิงอ่านคนเดียว (ไม่ใช้แม่อ่านให้ลูก — ชน aunt) ·
          draw เด็กวาดรูป · ride เด็กหญิงสามล้อ (ไม่ใช้จักรยาน — ชน bike) · hide แมวใต้ผ้า (cat S1 เข้า look-alike-hide) · fix คุณตากับหลาน ·
          fall ค้นหลายแบบไม่เจอ → needsAi
        · check-vocab-02 นับกลุ่ม look-alike ข้าม stage (4,477 ผ่าน) · media:check ผิดพลาด 0 (needsAi: close, drop, fall)
        · แก้ตามแชททดสอบ: backpack → ภาพวาดกระเป๋าเป้ใบเดียว (เดิมมีตัวละคร/โลโก้) · spill → นมหกรอบแก้ว · crumb → เศษขนมปังบนโต๊ะ
          (เดิมคุกกี้หัวใจ) · comb → หวีฟันถี่สีแดง (เดิมหวีแอฟโฟร) · tag: me + look-alike-hand · look-alike-kitchen (cook, kitchen) ·
          look-alike-bread (bread, crumb) แทน look-alike-cookie · look-alike-milk (milk S1, spill) · ตรวจ 4,479 ผ่าน
  - [x] 13.2.4d ภาพบท 016–019 (38/40 คำ · off, roll = needsAi) — แชททดสอบผ่าน (รอบ 3)
        · 016: cut เด็กหญิงสองคนตัดกระดาษ · pour รินนมใส่แก้ว · build เด็กหญิงต่อตึกบล็อก · find เด็กชายส่องแว่นขยายหาของ ·
          touch เด็กหญิงจับลูกหมา · bite เด็กชายกัดแอปเปิล · blow เด็กหญิงเป่าฟองสบู่ · shake เด็กชายถือของเล่นเขย่า ·
          roll เด็กกับแม่กลิ้งลูกโบว์ลิ่ง (ใกล้สุดที่หาได้) · pick-up เด็กชายก้มเก็บของ
        · 017: new รองเท้าผ้าใบใหม่ · old ตุ๊กตาหมีเก่า · pretty เด็กหญิงถือดอกไม้ · yucky เด็กชายทำหน้าเบ้ · tall ยีราฟสูงกลางม้าลาย ·
          short ต้นไม้เตี้ยกลางทุ่ง · long งูการ์ตูนตัวยาว · heavy ผู้ชายยกบาร์เบล · broken รถพัง · round ลูกบอลบนหญ้า
        · 018: in แมวนั่งในกล่อง (เปลี่ยนจากภาพแรกที่กล่องมีตัวหนังสือ) · on แมวบนโต๊ะ · under หมาใต้โซฟา · out ประตูเปิดออกไปสวน ·
          here เด็กเดินมาหา (พ่อจับมือ) · there ผู้หญิงชี้ไปทางโน้น · behind แพนด้าแดงโผล่หลังต้นไม้ · next-to เด็กหญิงยืนข้างหมา ·
          over หมากระโดดข้ามรั้ว · off (hat off) ค้นหลายแบบไม่เจอภาพถอดหมวกชัดๆ → needsAi
        · 019: this เด็กหญิงกอดของเล่น · that เด็กชายชี้ไปไกล · what เด็กหญิงมองนอกหน้าต่าง · where เด็กหญิงแบมือ "อยู่ไหน"
          (voice male → female) · bug ด้วงเขาตัวใหญ่ · butterfly · ladybug เต่าทองแดง · spider แมงมุมบนใย · worm ไส้เดือน · snail หอยทาก
        · tag ใหม่ (ข้าม stage): apple(bite) · dog(touch, under, next-to, over) · shoes(new) · teddy(old, mine) · flower(pretty) ·
          giraffe(tall) · tree(short, behind) · car(broken) · ball(round) · door(out) · window(what) · walk(here) · jump(over) ·
          milk(pour) · hide(in, on) · pointing(that, there) · bug(bug, ladybug) · ลบ look-alike-cat-box (out ไม่ใช่ภาพแมวแล้ว)
        · บีบ worm/find ให้ต่ำกว่า 60 KB · check-vocab-02 4,489 ผ่าน · media:check ผิดพลาด 0 (needsAi: close, drop, fall, off)
        · แก้ตามแชททดสอบ: heavy → ภาพวาดบีเวอร์ลากซุงหนัก (เดิมผู้ชายยกบาร์เบลในยิม) · pretty → เด็กหญิงดมดอกไม้พื้นหลังเรียบ
          (เดิมมีเครื่องบินด้านหลัง ชน airplane) · roll → เด็กหญิงนั่งกับลูกบอลบนพื้น (เดิมโบว์ลิ่ง) · tag เพิ่ม: block(build) · bubble(blow) ·
          rattle(shake) · box(in) · table(on) · couch(under) · toy+teddy(this) · zebra(tall · แยกจาก giraffe เพื่อให้ยีราฟกับม้าลายยังเป็นตัวเลือกคู่กันได้) ·
          ball(+roll) · ตรวจ 4,497 ผ่าน
        · รอบ 2: roll ยังอ่านเป็น "ถือบอล" → เอาภาพออกจาก manifest + needsAi (ตามแชททดสอบ) · pink เข้า look-alike-flower (ภาพกลีบกุหลาบ ↔ pretty)
  - [x] 13.2.4e ภาพบท 021–024 (36/40 คำ · not, come-in, name, neighbor = needsAi) — แชททดสอบผ่าน (รอบ 3)
        · 021: stop เด็กหญิงยกมือห้าม · wait เด็กชายนั่งรอบนม้านั่ง · dont ป้ายห้ามจับ (รูปมือ ไม่มีตัวหนังสือ) · share เด็กหญิงสองคนแบ่งแตงโม ·
          turn เด็กชายถึงตาตีเบสบอล · sorry แม่กอดลูกสาวหน้าชนกัน · okay คุณตาหอมหัวหลานปลอบ · gentle เด็กหญิงลูบจมูกม้าเบาๆ ·
          nice เด็กชายชูนิ้วโป้ง · not ("not now") ไม่เจอภาพที่สื่อได้ → needsAi
        · 022: want เด็กหญิงถือแก้วน้ำ · puzzle จิ๊กซอว์ชิ้นสุดท้าย · crayon สีเทียนแดง+หัวใจที่วาด · kite เงาเด็กชายเล่นว่าว ·
          robot ภาพวาดหุ่นยนต์ (ภาพแรกมีคำ ROBOT บนอก → เปลี่ยน) · dinosaur ตุ๊กตาไดโนเสาร์อ้าปาก · scooter เด็กหญิงไถสกู๊ตเตอร์ ·
          puppet โรงหุ่นมือ · play-dough กระปุกแป้งโดว์หลายสี (ภาพวาด) · whistle นกหวีดพลาสติกชมพู (ภาพแรกมีชื่อยี่ห้อสลัก → เปลี่ยน)
        · 023: hi เด็กหญิงโบกมือสองข้าง · good-morning นาฬิกาปลุก+แก้ว (เบลอคำ QUARTZ บนหน้าปัด) · high-five เด็กหญิงไฮไฟว์แม่ ·
          visit คุณยายกับหลานชายสองคน · knock ห่วงเคาะประตูหัวสิงโต · welcome แม่กอดลูกสาวหน้าบ้าน · see-you ตุ๊กตากบโบกมือ ·
          come-in / name / neighbor ค้นหลายแบบไม่เจอภาพที่สื่อได้ → needsAi
        · 024: go ครอบครัวเดินในสวน · park ชิงช้าในสวน · store ซูเปอร์มาร์เก็ตมุมสูง · school โรงเรียนหลังเล็กสีแดง · zoo ฝูงเมียร์แคต ·
          beach หาดทรายขาว · farm โรงนาแดง · library ชั้นหนังสือ · home บ้านเปิดไฟ · restaurant โต๊ะจัดในร้านอาหาร
        · tag ใหม่ (ข้าม stage): waving(hi, see-you + hello/bye S1) · grandma(visit) · grandpa(okay) · horse(gentle) · thumbs(nice, yes S1) ·
          mom-hug(sorry, welcome, you) · juice(want, juice, your) · watermelon(share, watermelon) · swing(park, swing S1) · book(library, book S1) ·
          table(+restaurant) · walk(+go) · draw(crayon, draw) · robot(robot, fix) · ride(scooter, ride) · ลบ look-alike-door จาก visit/welcome (ภาพไม่ใช่ประตูแล้ว)
        · บีบ store ให้ต่ำกว่า 60 KB · check-vocab-02 4,508 ผ่าน · media:check ผิดพลาด 0 (needsAi 9: close, drop, fall, roll, off, not, name, neighbor, come-in)
        · แก้ตามแชททดสอบ: school → ห้องเรียนอนุบาลสีสด (เดิมบ้านไม้หลังคาแดงกลางทุ่ง ชน farm) · crayon → ภาพวาดสีเทียนแท่งแดงแท่งเดียว
          (ครอปจากชุดสีเทียน · แก้ width/height ใน manifest เป็น 450×600) · tag เพิ่ม: clock(good-morning) · frog(see-you) · lion(knock) ·
          bench(wait) · sand(+beach) · store(store, shop, shelf, groceries) · palm(stop, high-five, hi) · table(+school) · red(crayon, red) ·
          ลบ look-alike-draw (crayon ไม่ใช่ภาพวาดรูปแล้ว) · ตรวจ 4,514 ผ่าน
        · รอบ 2 (แชททดสอบเจอ): /media ส่ง cache immutable 1 ปี แต่เครื่องมือเลือกภาพใช้ชื่อไฟล์แรกที่ว่าง → พอลบไฟล์เก่า ชื่อเดิมถูกใช้ซ้ำ
          เบราว์เซอร์เลยโชว์ภาพเก่า → แก้ save-image.server.ts ให้ version ใหม่ > version ปัจจุบันใน manifest เสมอ (ไม่ย้อนใช้ชื่อเก่า) ·
          เปลี่ยนชื่อ crayon → crayon.v3.webp และ stairs (commit ไปแล้วใน 13.2.4a) → stairs.v3.webp · school + chair เข้า look-alike-chair
        · ⚠️ ค้างไว้ทำตอนใส่ภาพ AI: id ที่ entry ถูกถอดออกจาก manifest (ตอนนี้มี roll — เคยเสิร์ฟ roll.webp, roll.v2.webp ใน dev) จะเริ่มชื่อที่ <id>.webp ใหม่
          → ภาพ AI ของ roll ต้องเป็น .v3 ขึ้นไป · ก่อนเริ่มงานภาพ AI ให้แก้ให้ปลอดภัยถาวร (เช่น เก็บ version สูงสุดที่เคยใช้ใน manifest หรือใช้ชื่อแบบ hash)
          และภาพ AI ที่ไม่ได้บันทึกผ่าน save-image ต้องใช้กติกาเดียวกัน
  - [x] 13.2.4f ภาพบท 026–029 (37/40 คำ · ouch, boo-boo, better = needsAi) — แชททดสอบผ่าน (รอบ 2)
        · 026 (สัตว์ทำเสียง): bark หมาเห่า · meow ลูกแมวร้อง · moo วัวเงยหน้าร้อง · quack เป็ดอ้าปาก · oink จมูกหมูลอดรั้ว ·
          tweet นกโรบินร้อง · buzz ผึ้งบิน · bee ผึ้งบนรังผึ้ง · hop กบกระโดด · dig ลูกหมาขุดดิน
        · 027: hurt เด็กชายนั่งร้องไห้ · bandage พลาสเตอร์ที่หัวเข่า · sick เด็กชายป่วยบนเตียงอมปรอท (voice female → male) ·
          medicine ยาน้ำรินใส่ช้อน · cough เด็กหญิงไอ (ภาพวาด) · sneeze เด็กชายจามใส่ข้อศอก (ภาพวาด) · tissue กล่องทิชชู ·
          ouch ("ouch hot") / boo-boo ("kiss boo-boo") / better ("feel better") ไม่เจอภาพที่สื่อได้ → needsAi
        · 028: stir มือคนซุปในหม้อ · mix ตะกร้อตีแป้ง · bake มือเด็กแต่งคุกกี้บนถาด · oven คุณยายมองพายในเตาอบ (voice male → female) ·
          pot หม้อสแตนเลส · pan กระทะ · fork ส้อมคันเดียว · knife มีดกับพริกหวาน · fridge ตู้เย็นเปิด · sink ก๊อกน้ำไหลลงซิงก์
        · 029: brush เด็กหญิงแปรงฟัน · toothpaste แปรงสีฟันบีบยาสีฟัน · potty เด็กนั่งกระโถน · bedtime พ่ออ่านนิทานกับลูกสองคนในเต็นท์ผ้าห่ม
          (ภาพแรกมีตุ๊กตา Minecraft → เปลี่ยน) · story แม่อ่านนิทานให้ลูกสาวบนเตียง (ภาพแรกเป็นหนังสือตัวหนังสือเยอะ → เปลี่ยน) ·
          lamp โคมไฟหัวเตียง · dream เด็กหญิงหลับกอดตุ๊กตา · yawn เด็กทารกหาว · wake-up เด็กหญิงตื่นบนเตียง · snuggle แม่กอดลูกชาย
        · tag ใหม่ (ข้าม stage): cow(moo) · duck(quack) · pig(oink, pig S1) · bird(tweet) · frog(+hop) · hide/แมว(+meow) ·
          pot-pan(+stir) · soup(stir, soup) · cookie(bake, cookie) · cutlery(fork, spoon S1) · teeth(brush, toothpaste, teeth/toothbrush S1) ·
          yawn(yawn, tired S1) · in-bed(+sleep S1) · mom-hug(+snuggle) · book(+bedtime, read) · lamp(story, lamp) · crying(+hurt)
        · check-vocab-02 4,524 ผ่าน · media:check ผิดพลาด 0 (needsAi 12)
        · แก้ตามแชททดสอบ: fridge → ภาพวาดตู้เย็นเปิด ของข้างในไม่มีฉลาก (เดิมเห็นขวดโค้ก/เป๊ปซี่) · pot → ภาพวาดหม้อแดงมีฝา (เดิมมีมันฝรั่งเต็มภาพ ชน potato) ·
          potty → ภาพวาดกระโถนสีฟ้าเปล่า (เดิมทารกเปลือย) · tag: story + look-alike-woman-aunt (ชน aunt) · snuggle + look-alike-affection (ชน hug S1)
  - [x] 13.2.4g ภาพบท 031–034 (40/40 คำ) — แชททดสอบผ่าน
        · 031: slide เด็กหญิงบนสไลเดอร์แดง · sandbox ถังหน้ายิ้มบนขอบกระบะทราย · bucket ถังแดงในทราย · shovel พลั่วม่วงปักทราย ·
          seesaw กระดานหกรูปปลา · ladder เด็กหญิงปีนบันไดไม้ (voice male → female) · sand เด็กหญิงขุดทรายชายหาด ·
          tunnel เด็กชายสองคนในอุโมงค์ · bench ม้านั่งในสวนฤดูใบไม้ร่วง · chalk ชอล์กหลายสีบนพื้น
        · 032: shop แม่ลูกเข็นรถเข็น (ภาพวาด · ภาพแรกมีตัวหนังสือบนถุงขนม → เปลี่ยน) · cart รถเข็นเดี่ยว (ลบพื้นโปร่งใส ให้ไฟล์ < 60 KB) ·
          money เหรียญซ้อน · basket ตะกร้าหวาย · pay ลูกค้าจ่ายเงินแคชเชียร์ (การ์ตูน) · piggy-bank กระปุกหมูชมพู ·
          cashier แคชเชียร์ผู้หญิง (ภาพวาด · ภาพแรกมีป้ายร้านและโลโก้ → เปลี่ยน) · shelf ชั้นสินค้ากับรถเข็น · wallet กระเป๋าสตางค์เหลือง ·
          groceries ถุงกระดาษใส่ผัก
        · 033: snow ต้นไม้หิมะ · cloud เมฆปุย · rainbow รุ้งเหนือเนินเขา · puddle เด็กชายยืนข้างแอ่งน้ำ · umbrella ร่มหลากสี ·
          boots บู๊ตยางในแอ่งน้ำ · raincoat เสื้อกันฝนเหลืองวางพื้น · storm เมฆพายุ · thunder ฟ้าผ่าสีม่วง · ice ก้อนน้ำแข็ง
        · 034: strawberry · watermelon แตงโมผ่าครึ่ง · peas ฝักถั่วลันเตา · corn ข้าวโพด · tomato · potato มันฝรั่งในตะกร้า ·
          broccoli · pear ลูกแพร์เขียวบนต้น · blueberries · lemon
        · tag ใหม่ (ข้าม stage): strawberry(strawberry, yogurt) · berries(+muffin บลูเบอร์รี) · apple(+pear) · cold(snow, cold S1) ·
          rain(umbrella, rain S1) · sand(+bucket, shovel) · climb(ladder, climb) · chalk(chalk, crayon) · cart-basket(+shelf) · money(+piggy-bank)
        · check-vocab-02 4,529 ผ่าน · media:check ผิดพลาด 0 (needsAi 12 เท่าเดิม)
        · tag เพิ่มตามแชททดสอบ (ไม่บล็อก): sky(cloud, storm, sky S1) · cold(+ice) · raincoat-jacket / -shirt / -pants (แยกคู่ เพื่อให้ jacket, shirt, pants บท 1/011 ยังเป็นตัวเลือกคู่กันได้) · shoes(+raincoat) ·
          tree(+snow) · ข้อเสนอไม่บังคับ: sandbox ภาพสอนเป็นถังมากกว่าบ่อทราย — มี tag sand กันชนแล้ว · ตรวจ 4,531 ผ่าน
  - [x] 13.2.4h ภาพบท 036–039 (39/40 คำ · guest = needsAi) — แชททดสอบผ่าน (รอบ 3) · ภาพคำศัพท์ Stage 2 ครบ (307/320 · needsAi 13)
        · 036: put-on เด็กหญิงผูกเชือกรองเท้า · take-off เด็กจับหมวก (ใกล้สุดที่หาได้) · skirt เด็กหญิงกระโปรงแดงในหิมะ ·
          mittens ถุงมือถือเกล็ดหิมะ · sweater เสื้อไหมพรมพับ · scarf เด็กหญิงพันผ้าพันคอ (voice male → female) · belt เข็มขัดหนัง ·
          glasses แว่นตาวางเดี่ยว · zipper ซิปเสื้อไหมพรม · sandals รองเท้าแตะเด็ก
        · 037: birthday ม้ายูนิคอร์นปิญาต้า+หมวกปาร์ตี้ · cake เค้กขาวเทียนเล่มเดียว · candle เด็กหญิงเป่าเทียน · present เด็กชายเปิดกล่องของขวัญ ·
          confetti ผู้หญิงเป่าคอนเฟตตี · crown เด็กชายสวมมงกุฎกระดาษ · wrap ริบบิ้น กรรไกร โบว์ห่อของขวัญ · wish เด็กหญิงเป่าดอกแดนดิไลออน ·
          surprise เด็กชายทำหน้าตกใจ · guest ("guests are here") ไม่เจอภาพ → needsAi
        · 038: hungry เด็กหญิงกินก๋วยเตี๋ยว · thirsty เด็กชายดื่มน้ำ · scared เด็กหญิงเอามือปิดปากตกใจ · silly ผู้ชายทำหน้าตลก ·
          funny เด็กหญิงแลบลิ้น · excited เด็กชายดีใจ · proud เด็กหญิงชูเหรียญ (เบลอโลโก้บนเสื้อ) · shy เด็กชายเขินพิงกำแพง ·
          grumpy เด็กชายหน้าบึ้ง (voice female → male) · calm เด็กชายนั่งสมาธิ
        · 039: sweep ผู้หญิงกวาดพื้น · broom หัวไม้กวาด · mop ผู้หญิงถูพื้น · laundry ตะกร้าผ้าหวาย · fold ผ้าขนหนูพับซ้อน ·
          vacuum เครื่องดูดฝุ่น (ภาพวาด) · dishes ผู้หญิงล้างจาน (ภาพวาด) · feed ปลาทอง · sponge ฟองน้ำล้างจาน · apron เด็กชายใส่ผ้ากันเปื้อน
        · tag ใหม่ (ข้าม stage): shoes(+put-on, sandals) · hat(take-off, hat S1) · cold(+skirt, scarf, mittens) · sweater-shirt(sweater, shirt S1) ·
          blowing(blow, wish, candle) · balloon(+birthday) · shocked(surprise, scared) · noodles(hungry, noodles, eat S1) · drink(thirsty, drink S1) ·
          smiling(+excited) · angry(grumpy, angry S1) · funny(+yucky) · basket(+laundry) · towel(fold, towel S1) · fish(feed, fish)
        · check-vocab-02 4,542 ผ่าน · media:check ผิดพลาด 0 · needsAi 13: close, drop, fall, roll, off, not, name, neighbor, come-in, ouch, boo-boo, better, guest
        · รอบ 2 (แชททดสอบเจอ): ภาพ Pixabay เดียวกันถูกบันทึกให้ 2 คำ 11 คู่ (การ์ดสองคำภาพเดียวกันเป๊ะ · เกมเทียบแค่ path จึงไม่กันชน) →
          เปลี่ยนภาพคำ S2 ใหม่: give (มือเด็กยื่นดอกเดซี่) · woman (ผู้หญิงเอเชีย) · shake (กุ๊งกิ๊งเดี่ยว) · out (ประตูหินเปิดสู่ทาง) · that (ภาพมือชี้) ·
          hi (เด็กๆ โบกมือ · voice female → male) · tweet (นกเรนร้อง) · bandage (พลาสเตอร์บนเสื้อ) · lamp (โคมไฟหัวเตียงทรงเหลี่ยม) · ice (น้ำแข็งละลาย) ·
          present (เด็กหญิงเปิดของขวัญ · voice male → female) · ลบไฟล์เก่าที่ไม่มีใครใช้ 12 ไฟล์ (git rm 10) ·
          กันซ้ำถาวร: scripts/check-assets.ts ให้ error เมื่อภาพคำศัพท์ต่าง entry มาจาก pageUrl เดียวกัน (ภาพปก/สถานที่ยกเว้น) ·
          tag: knit(zipper, sweater) · hat(+scarf) · broom(+mop) · kitchen(+apron) · flower(+give) · present(+open) · lamp(+light S1) · pointing(+look S1) ·
          lint/typecheck ผ่าน · check-vocab-02 4,543 ผ่าน · media:check ผิดพลาด 0
        · รอบ 3: shake → ลูกแซกหลากสี (v2 มีชื่อยี่ห้อ) · woman → ผู้หญิงผู้ใหญ่ชุดม่วง (v2 ดูเป็นเด็กสาว ชน girl) · bandage → ภาพวาดพลาสเตอร์ไขว้
          (v2 มีคราบแดงเหมือนเลือด) · ⚠️ ค้างไว้ทำตอนใส่ภาพ AI: guard ภาพซ้ำให้เทียบ hash ไฟล์ด้วย (ภาพ AI ไม่มี pageUrl)
  - [x] 13.2.5 สร้างเสียง Stage 2 ครบ (2,082 ไฟล์) — แชททดสอบผ่าน
        · แชททดสอบ: ถอดรหัสครบ 2,082 ไฟล์ ไม่มีพัง · RMS กลาง -17 dB (S1 -16.8) · ไม่ clip · หัวไม่ขาด · เกมฟัง 2/001, 2/008 tap, 2/010 sound-memory
          (ไม่มี close/drop ตามคาด · server รับ 200) · 2/027 needsAi เล่นเสียง+จบบทได้ · บทสนทนา 008 + สถานที่ home 2 หัวข้อเล่นครบ ·
          pitch ผู้เรียน 180–207 Hz vs Lily 157–166 Hz แยกชัด
        · ⚠️ ข้อเสนอ (ไม่บล็อก · ค่อยทำ): (a) 27 ไฟล์ท้ายเสียงตัดห้วน (S1 ก็มี 9/640 — ลักษณะของ Kokoro) → audio:generate ใส่ fade-out 20–30 ms
          + เงียบท้าย ~50 ms · (b) 18 ไฟล์เบากว่า -21 dB (S1 มี 3) → ปรับ normalize ให้สม่ำเสมอกว่าเดิม · (c) ยังไม่ยืนยัน: ระหว่าง sound-memory 2/010
          รอบแรกหน้าเด้งกลับ /th (สคริปต์แชททดสอบกดการ์ดเสียงซ้ำทุก ~2.7 วิ) รอบสองไม่เกิด → ตรวจว่า sound-memory/LessonGames เรียก
          router.push/exitHref เมื่อกดการ์ดเดิมซ้ำหรือไม่
  - [x] 13.2.5b ปรับเสียง: fade ท้าย + ความดังสม่ำเสมอ + สร้างใหม่ทั้งหมด (S1+S2 2,722 ไฟล์) — แชททดสอบผ่าน
        · แชททดสอบ (no-store ครบ 2,722): RMS ช่วงพูด -17.9 ถึง -13.9 (มัธยฐาน -16.6 · เบากว่า -21 = 0 จากเดิม 18) · peak สูงสุด -1.0 · clip 0 ·
          10ms ท้ายไฟล์ทุกไฟล์ ≤ -146 dB (เดิมห้วน 27) · มี fade ทุกไฟล์ · limiter แตะแค่ไม่กี่ sample ไม่มี pumping · เกม 2/001 เล่นไฟล์ใหม่ครบ ·
          ข้อสังเกต: คำสั้นมาก (bed -13.9, girl, give, eye, cup) ดังกว่ามัธยฐาน 1.5–2.5 dB จากการเติมเงียบตอนวัด — ยังไม่เด่นจนเป็นปัญหา
        · src/lib/tts/audio-postprocess.server.ts (normalizeMp3 API เดิม): ทำ 2 รอบ — วัดความดัง (loudnorm print_format=json) → เร่งเท่ากันทั้งไฟล์ให้ถึง
          -16 LUFS (volume) → alimiter กด peak ที่ -3 dBFS (level=false) · ท้ายเสียง: afade 25ms ตรงท้ายเสียงพูด (ทำตอนกลับด้าน) + apad เงียบท้าย 50ms ·
          ตอนวัดเติมเงียบ 0.5 วิ (EBU R128 วัดช่วงละ 400ms — คำสั้น bed/cup/eye/girl/give เคยได้ -inf)
        · ลองแล้ว: loudnorm 2 รอบแบบ linear ไม่ช่วย (ไฟล์ peak สูงเทียบความดังยังได้ -22 ถึง -23 LUFS เท่าเดิม เพราะชนเพดาน TP) → เปลี่ยนเป็น volume+limiter
        · `npm run audio:generate -- --force` (ชื่อไฟล์เดิม — ยังไม่ deploy · เบราว์เซอร์ที่เคยเล่นต้องล้าง cache) → 2,722/2,722 · dry-run ซ้ำ = 0
        · วัดครบ 2,722 ไฟล์: LUFS -17.6 ถึง -15.5 (เดิม -16.2 ถึง -23.1) · peak ไม่มีไฟล์เกิน -1 dB · เงียบท้ายทุกไฟล์ ≥ 30ms (ส่วนใหญ่ 50–95) ·
          10ms ท้ายเสียงพูดดังกว่า -40 dB เหลือ 6 ไฟล์ (-37 ถึง -40: blanket, jacket … ลงท้าย t มี fade+เงียบตาม)
        · lint/typecheck ผ่าน · media:check ผิดพลาด 0
  - [x] 13.2.5c หน้าเด้งกลับ /th ระหว่าง sound-memory (ตรวจโค้ด — ไม่ต้องแก้) — แชททดสอบทำซ้ำไม่ได้ ปิดเรื่อง
        · แชททดสอบ: ดัก pushState/replaceState + scroll ใน 2/010 แล้วกดการ์ดเสียงซ้ำ (ตาม element) ข้ามการเปลี่ยนชุด 4 ครั้ง → เปลี่ยนหน้า 0 ครั้ง ·
          เหตุครั้งแรกน่าจะมาจากนอกเว็บ (เช่น session อื่นใช้แท็บเดียวกัน)
        · ในเกมไม่มี router.push · จุดเดียวที่ไป /th คือปุ่ม X ออก (lesson-player.tsx:307 exitHref="/") · ชุดใหม่ใน sound-memory focus หัวข้อ
          (headingRef.focus()) → เบราว์เซอร์อาจเลื่อนจอ → สคริปต์ที่คลิกตามพิกัดเดิมโดนปุ่ม X ได้ · การกดการ์ดเสียงซ้ำไม่เปลี่ยนหน้า → ให้แชททดสอบลองซ้ำแบบคลิกตาม element
  - 13.2.6 ภาพ AI 13 คำ (needsAi: close, drop, fall, roll, off, not, name, neighbor, come-in, ouch, boo-boo, better, guest) — ผู้ใช้เลือกทำก่อน Stage 3 (2026-12-15)
        · แบ่ง: a ระบบนำเข้า + กันชื่อ/ภาพซ้ำ (โค้ด · ขั้นเสี่ยง — ผู้ใช้ tag before-13.2.6a แล้ว) · b Claude เขียน prompt → ผู้ใช้สร้างภาพด้วยเครื่องมือ AI → นำเข้า
  - [x] 13.2.6a ระบบนำเข้าภาพ AI (โค้ด) — แชททดสอบผ่าน (มีข้อเสนอ)
        · แชททดสอบ: media:check จริง ผิดพลาด 0 + git ไม่เปลี่ยน · บนสำเนา: import roll → roll.v3.webp + diff manifest/vocab ตรงตามคาด ·
          ไฟล์ซ้ำ/argument ผิด 11 แบบ → exit 1 ไม่เขียนไฟล์ · jpg ใช้ได้ · media:check จับไฟล์ซ้ำ + roll.v2.webp ชน retiredVersions ·
          เบราว์เซอร์: image-picker 2/016 roll "รอภาพ AI" · /credits · เล่นบท 2/016 จบ (roll ไม่มีภาพไม่พัง · เกมรูปข้าม)
        · บัญชีจริง (แชททดสอบเขียน): จบบท 2/016 1 ครั้ง · เกม 3 ดาว 9/9 · XP +100 เกม +10 จบบท
        · ⚠️ ข้อเสนอ → ทำใน 13.2.6b: (a) --id ผิด/ไม่ใส่ แสดง ZodError อังกฤษ → ข้อความไทย (b) --file ไม่มีจริง → "ไม่พบไฟล์ …"
          แทน ENOENT (c) quality 50 แล้วยังเกิน 60 KB → พิมพ์คำเตือนตอนนำเข้า
  - [x] 13.2.6b ภาพ AI 13 คำ (Gemini ฟรี · สไตล์อนิเมะญี่ปุ่นวาดมือ สีน้ำ) — แชททดสอบผ่าน (มีข้อเสนอ) · ภาพคำศัพท์ Stage 2 ครบ 320/320 (needsAi ว่าง)
        · แชททดสอบ: media:check ผิดพลาด 0 · ภาพ 13 สื่อความหมาย ไม่มีตัวหนังสือ/ลายน้ำ ไม่ซ้ำ byte · F0 drop/not/better 193–235 Hz (หญิง) off 116–133 Hz (ชาย) ·
          หัวไม่ขาด ท้าย fade · diff vocab ตรง · สคริปต์ข้อความไทย/คำเตือน 60 KB · บท 008/023/027 การ์ด+เกมรูปมีคำใหม่ · /credits Gemini 13 (รวม 488 ภาพ) ·
          image-picker 10/10 ทุกบท · ไม่มี cache ภาพเก่า · console ไม่มี error
        · บัญชีจริง (แชททดสอบเขียน · ไม่มีไมค์ → กดเลือก): จบ 2/023 ×2 (3 ดาว 100% · XP +110 แล้ว +0) · 2/027 (2 ดาว 70% · XP +80) · 2/008 (2 ดาว 60% · XP +70) ·
          คำเข้าทบทวนพรุ่งนี้ (023 รวม 5 คำ) + คำที่ต้องฝึก (hurt, better, sick, throw, give, kick, help — สคริปต์ตอบไม่ทันเกมจับเวลา)
        · ⚠️ ข้อเสนอ (ค้าง · ไม่บล็อก): (a) ช่วงเลือกความหมาย (ตัวเลือกมีภาพ) ยังขึ้นคำ look-alike เดียวกันพร้อมกัน (027 ouch/boo-boo · 023 neighbor/see-you)
          → ตรวจว่ากฎ look-alike ควรใช้กับช่วงนี้ไหม (ขั้นโค้ด) (b) visit (กอดคุณยาย) กับ neighbor (คุณยาย) บทเดียวกัน → พิจารณา neighbor +look-alike-grandma
          (c) fall (ล้มยิ้ม) ใกล้ oops S1 (ลื่นล้ม) → พิจารณา tag ร่วม
  - [x] 13.2.6c ข้อเสนอจาก 13.2.6b (โค้ด + tag) — แชททดสอบผ่าน
        · แชททดสอบ: diff vocab ตรง · media:check ผิดพลาด 0 · ตัวทดสอบ 48 บท (S1+S2) × ทุกคำ × 400 รอบ = 192,000 ครั้ง ผิด 0 ·
          ชุดตัวเลือกที่มีคู่ชน: ใหม่ 0 / HEAD 27,223 · ข้อมูลสมมติ (tag เดียวกันหมด / ภาพไฟล์เดียวกัน / บท 2 คำ) ผ่าน ·
          เบราว์เซอร์ 2/027, 2/023 โหมดกดเลือก + Two-Word Talk ไม่มีภาพคล้ายขึ้นพร้อมกัน · console ไม่มี error
        · บัญชีจริง (แชททดสอบเขียน): จบ 2/027 (3 ดาว 100% · XP +100) · จบ 2/023 (3 ดาว · XP +0 เล่นซ้ำ) · 2/027 รอบสองค้างไว้ไม่จบ
        · (a) speak-choice pickChoiceOptions (โหมดกดเลือกแทนข้อพูด — ตัวเลือกมีภาพ + คำไทย): ใช้ picturesClash ของเกมรูป
          (tag look-alike-* เดียวกัน / ภาพไฟล์เดียวกัน ไม่อยู่ข้อเดียวกัน) · หาไม่ครบ 2 → เติมแบบเดิม (ความหมายไม่ซ้ำ) · ใช้ทั้งในบทและเกมพูดภาพ (speak-picture-game)
        · (b) neighbor +look-alike-grandma (คู่กับ visit / grandma S1) · (c) fall (S2) + oops (S1) → look-alike-fall ใหม่
        · ตรวจ: tsc + lint ผ่าน · ตัวทดสอบสุ่ม 2,000 รอบ/คำ บท 2/008, 014, 023, 027, 036: ได้ 3 ตัวเลือก มีคำตอบ 1 ความหมายไม่ซ้ำ ไม่มีคู่ชน ·
          ouch ไม่ขึ้นกับ boo-boo/hurt 5,000 รอบ · ทุกคำชนกันหมด → ยังได้ 3 ตัวเลือก · media:check ผิดพลาด 0 · dev 2/023, 2/027, 1/018 → 200
        · ลองให้ Claude วาด SVG เองก่อน (roll/close) → ผู้ใช้อยากได้ลายเส้นอนิเมะ ซึ่ง SVG ทำไม่ถึง → ผู้ใช้สร้างใน Gemini ตาม prompt ที่ Claude เขียน
        · close แม่ทำท่าชู่วปิดประตู ลูกหลับในเปล · drop เด็กหญิงทำตุ๊กตาหมีตก · fall เด็กชายล้มบนสนามหญ้า · roll เด็กหญิงคุกเข่ากลิ้งบอล (roll.v3.webp) ·
          off เด็กชายถอดหมวกแก๊ปแดงโบก · not เด็กหญิงชุดนอนส่ายหัวกอดตุ๊กตา · name เด็กชายชี้ตัวเอง (ป้ายชื่อว่าง) คุยกับเด็กหญิงในสนามเด็กเล่น ·
          neighbor คุณยายโบกมือข้ามรั้วสวน · come-in พ่อเปิดประตูผายมือเชิญ · ouch เด็กหญิงชักมือจากแก้วร้อน · better เด็กหญิงตื่นชูแขนบนเตียง ·
          guest ครอบครัวถือของขวัญมาถึงงานวันเกิด · boo-boo แม่หอมมือลูก (รอบแรกภาพแม่หอมเข่ามีก้อนลอยแปลก + Gemini ปฏิเสธ prompt หอมเข่า → เปลี่ยนเป็นหอมมือ)
        · voice ตามคนในภาพ: drop/not/better male → female · off female → male → `audio:generate -- --stage 2` สร้าง .v2 22 ไฟล์ (Kokoro) · git rm ไฟล์เสียงเก่า 22 ไฟล์ที่ไม่มีใครอ้างถึง
        · tag look-alike เพิ่ม: neighbor/off +waving · off +hat · better/not +in-bed · drop +teddy · close/guest +door · guest +balloon · name +pointing ·
          ouch +kitchen · boo-boo +mom-hug +bench
        · ข้อเสนอจาก 13.2.6a ทำแล้ว: --id ผิด → ข้อความไทย · ไม่พบไฟล์ → "ไม่พบไฟล์ …" · เกิน 60 KB หลังบีบ → คำเตือน (ทดสอบบนสำเนา)
        · ตรวจ: tsc + lint ผ่าน · media:check ผิดพลาด 0 (คำเตือน 33 — ไม่มี needsAi) · ภาพ 13 ไฟล์ 25.6–57.9 KB 600×450 · dev บท 2/023, /th/credits → 200
        · manifest.retiredVersions (ไม่บังคับ · id → version สูงสุดที่เคยใช้ 1–99) · schema ไม่ให้ภาพของ id นั้นใช้ version ≤ ค่านี้ ·
          ใส่ roll: 2 (เคยเสิร์ฟ roll.webp / roll.v2.webp ใน dev — ภาพ AI จะได้ roll.v3.webp) · ประวัติ manifest ใน git ไม่มี id อื่นที่ถูกถอดออก
        · image-file.server.ts ใหม่ (แยกจาก save-image): convertToWebp · nextFreeImagePath (เริ่มเหนือ usedVersion) · writeNewImageFile (wx)
        · image-manifest-store: usedVersion (version ภาพปัจจุบัน / retiredVersions) · withNeedsAi · withImageSaved (เอาออกจาก needsAi + retiredVersions)
          · formatManifest เขียน retiredVersions · save-image + image-actions (reuse/setNeedsAi) เก็บฟิลด์อื่นของ manifest ไว้ (เดิมสร้างใหม่แค่ images/words/needsAi)
        · scripts/import-ai-image.ts + `npm run image:import-ai -- --id --file --tool [--voice] [--dry-run]` · เฉพาะคำศัพท์ · โฟลเดอร์ = tag แรก (เหมือน picker) ·
          source { provider: "ai", tool } · ภาพตรงกับภาพคำศัพท์ที่มีอยู่ทุก byte = ไม่นำเข้า
        · check-assets: ไฟล์ภาพคำศัพท์ต่าง entry ที่ sha256 ตรงกัน = ผิดพลาด (ค้างจาก 13.2.4h — ภาพ AI ไม่มี pageUrl)
        · ตรวจ: tsc + lint ผ่าน · media:check ของจริง ผิดพลาด 0 (ภาพเดิมไม่มีคู่ซ้ำ) · dev: /th/dev/image-picker, บท 2/016, /th/credits → 200 ·
          ทดสอบบนสำเนา content+media ใน scratchpad: import roll → roll.v3.webp + ออกจาก needsAi + retiredVersions หาย + --voice แก้แค่บรรทัดเดียว ·
          ไฟล์เดิมซ้ำให้คำอื่น/คำไม่มีจริง/ไฟล์เสีย/.gif/ไม่มี --tool/--voice ผิด → exit 1 · media:check จับไฟล์ซ้ำ (close, roll) ·
          ตัวทดสอบ store/schema 14 ข้อผ่าน (round-trip manifest เท่าเดิม · reuse/setNeedsAi เก็บ retiredVersions · manifest เดิมไม่มีฟิลด์ใหม่ยัง parse ได้)
        · Docker ใช้ไม่ได้: Virtual Machine Platform ถูกปิด (สงสัย LDPlayer หรืออัปเดต Windows Insider 26300) และเปิดใหม่ไม่ได้เพราะ Windows Update
          ค้างดาวน์โหลด 0% → ผู้ใช้เลือก Kokoro-FastAPI แบบไม่ใช้ Docker (CPU — ตัวเดียวกับ image เดิม)
        · ติดตั้งนอกโปรเจกต์ที่ C:\tools\kokoro-fastapi: git tag v0.10.0 · uv venv Python 3.12 + `uv pip install -e ".[cpu]"` (torch 2.8.0+cpu) ·
          โมเดล Kokoro-82M ผ่าน docker/scripts/download_model.py (ปัก commit HF + ตรวจ sha256) · ลบ inno_tuner (ฟีเจอร์โคลนเสียง ปิดอยู่ ไม่ใช้) ·
          eSpeak NG 1.52.0 (ผู้ใช้ติดตั้ง C:\Program Files\eSpeak NG) · เสียงตัวละครที่ voices.json ใช้ครบ 11 ตัว
        · เปิดเซิร์ฟเวอร์ (ผูก 127.0.0.1 เท่านั้น — สคริปต์ของเขาผูก 0.0.0.0): ใน C:\tools\kokoro-fastapi ตั้ง PHONEMIZER_ESPEAK_LIBRARY=
          "C:\Program Files\eSpeak NG\libespeak-ng.dll", PYTHONUTF8=1, USE_GPU=false, PROJECT_ROOT/PYTHONPATH/MODEL_DIR/VOICES_DIR ตาม start-cpu.ps1 แล้ว
          `.venv\Scripts\python.exe -m uvicorn api.src.main:app --host 127.0.0.1 --port 8880` · .env.local ไม่ต้องแก้
        · เทียบกับไฟล์ Stage 1 เดิม 4 ไฟล์ (dog/mom/ประโยค): ความยาว + ขนาดไฟล์ตรงกันทุกไฟล์ · ผู้ใช้ฟังแล้ว "ok"
        · `npm run audio:generate -- --stage 2`: สำเร็จ 2,082/2,082 (คำศัพท์ 1,760 · บทสนทนาบทเรียน 40 บท 304 · สถานที่ 2 หัวข้อ 18) ·
          อัปเดตไฟล์คำศัพท์ 320 คำ + บทสนทนา 42 ไฟล์ · ตัวอักษร 41,158 (kokoro ฟรี) · dry-run ซ้ำ = 0 · media:check ผิดพลาด 0 (คำเตือน 46 = ภาพเท่านั้น) ·
          public/media/audio รวม 29 MB · ผู้ใช้ฟัง Lily (af_sky) เทียบผู้เรียน (af_kore) บท 008/040 แล้ว "โอเค" → ไม่ต้องเปลี่ยนเป็น af_aoede
        · audio-plan: planDialogueAudio (1 ไฟล์ปกติต่อเทิร์น · ตัวละคร = voiceId ใน characters.json · ผู้เรียน = learnerVoiceForStage:
          Stage 1–6 child-female · 7 teen-female · 8 female-main · สถานที่ใช้ speakStage) · currentDialogueAudio · โฟลเดอร์ audio/dialogues/… audio/places/…
        · generate-audio: โหลดบทสนทนาบทเรียน + สถานที่ (--stage N = บทของ stage N + สถานที่ unlockStage N) · จบรอบ sync field audio ของเทิร์น
          (มีไฟล์ = ใส่ · ไม่มี = ลบ) · บรรทัดราย stage นับจากแผนจริง (02-toddler 1,760 · เดิมแสดง 1,280) · --stage ไม่รายงาน orphan ของ stage อื่น
        · check-assets: ตรวจ schema ไฟล์บทสนทนา + คำเตือน "บทสนทนาที่ยังไม่มีเสียงครบ" (1 บรรทัดต่อไฟล์) + นับเทิร์นในสรุป
        · spec "เสียง (TTS)": เสียงเทิร์นผู้เรียนตามวัยของ stage
        · ตรวจ: lint/tsc ผ่าน · dry-run --stage 2 = 2,082 ไฟล์ (คำ 1,760 + บทสนทนา 304 + สถานที่ 18) · media:check ผิดพลาด 0 (เตือน 42 บทสนทนา) ·
          check-dialogue-audio-plan 931 เคสผ่าน · ยังไม่ได้สร้างเสียงจริง (13.2.5)
        · แชททดสอบรอบ 1: สคริปต์/โค้ดผ่าน · แก้: เสียงผู้เรียน child-female ชน Lily (10/42 บท — 006/019/036 ฟังเหมือนพูดคนเดียว) →
          pickLearnerVoice = เสียงแรกตามวัยที่ตัวละครในบทไม่ได้ใช้ (ใช้หมด = throw) · เพิ่มเสียง child-female-2 (Google Chirp3-HD-Despina · kokoro af_kore)
          สำหรับบทที่มีทั้ง Lily + Max · Stage 2: child-female 30 · child-male 8 · child-female-2 2 · ตัวตรวจ 1,083 เคสผ่าน (เพิ่ม: ไม่ชนตัวละคร)
        · หน้า place: server โหลด place-dialogues ของแต่ละหัวข้อ (loadPlaceDialogue + loadDialogueTurnViews ใหม่ใน dialogue.server —
          toDialogueTurns รับบทสนทนาใดก็ได้ + label) · หัวข้อที่ปลดล็อก + มีบทสนทนา → ปุ่ม "ฟังบทสนทนา" (listen) / "เริ่มคุย" (speak) · ไม่มีไฟล์ = "เร็วๆ นี้" เดิม
        · city-map/place-conversation.tsx ใหม่: DialoguePlayer เดิม · listen = practice (คำแปลไทยแสดงตลอด ไม่มีปุ่มซ่อน · ไมค์ repeat ·
          ไม่มีป้ายผล · ปุ่ม "ต่อไป" ทุกเทิร์น — พูดตามไม่บังคับ) ไม่ส่งผล · speak = check → POST /api/city/relationships → ผล
          (+XP/ความสนิท · ไม่นับ · บันทึกไม่ได้ · เลื่อนระดับ) + โหลดความสนิทใหม่ · ปุ่มคุยอีกครั้ง/กลับ (focus กลับปุ่มหัวข้อ)
        · dialogue-player prop practice · dialogue-bubble prop alwaysShowThai · i18n dialogue.learnerHintPractice + place.topic*/talk*
        · ตรวจ: lint/tsc ผ่าน · dev /th/place/home → 200 (มีบทสนทนาใน payload) · บทเรียน 001/012 → 200 · check-dialogues-02 1,583 ผ่าน
        · content/place-dialogues/home/<topic>.json (โครงตาม placeDialogueSchema เดิม) · generator เดียวกัน (PLACE_DIALOGUES)
        · ตัวตรวจ check-place-dialogues: schema + loadPlaceDialogue จริง + หัวข้อมีใน places.json + ตัวละคร/resident เป็นคนประจำที่ +
          คำอ่านครบ + คำตอบผ่านตัวตรวจการพูด 100 → 60 เคสผ่าน · media:check ผิดพลาด 0
        · พบ: หน้าสถานที่ยังไม่มีตัวเล่นบทสนทนาของหัวข้อ (ขึ้น "บทสนทนาเร็วๆ นี้" ตั้งแต่ 9.x) → ขั้นโค้ดแยก 13.2.3f:
          กดหัวข้อ → เล่นบทสนทนา (listen = คำแปลไทยตลอด + ไมค์ repeat ไม่นับ · speak = check + POST /api/city/relationships ตาม spec)
        · generator เดิม · เกม: Two-Word Talk 031/033/036/038 · เกมฟัง 032 tap · 034 listen-and-pick · 037 sound-memory · 039 tap ·
          ทบทวน 035 two-word + sound-memory · 040 two-word + listen-and-pick
        · แก้ 015 situation: งานวันเกิดเพื่อน → นั่งรถไฟไปเที่ยวกับครอบครัว (ไม่ซ้ำธีมบท 037)
        · ตรวจ 1,506 เคสผ่าน (40 บท) · ทุก lesson ใน vocab มีไฟล์บท · media:check ผิดพลาด 0 · dev: 031/035/040 → 200 · 041 → 404
        · generator เดิม (gen-lessons-02b ต่อรายการ — บท 011–020 ออกมาเหมือนเดิม) · หลักเดียวกับ 13.2.2b
        · เกม: Two-Word Talk 021/023/026/028 · เกมฟัง 022 sound-memory · 024 tap · 027 listen-and-pick · 029 sound-memory ·
          ทบทวน 025 two-word + listen-and-pick · 030 two-word + tap
        · ตรวจ 1,124 เคสผ่าน (30 บท) · dev: 021/025/030 → 200 · 031 → 404
        · ค้าง 13.2.2d: situation บททบทวน 015 (งานวันเกิดเพื่อน) ซ้ำธีมบท 037 birthday-party → เปลี่ยนตอนทำบท 031–040
        · generator gen-lessons-02b (scratchpad · อ่าน id จาก vocab) · บทสอน 6 นาที 10 คำ · บททบทวน 015/020 8 นาที 40 คำ + reviewOf
        · games 5 เกม: two-word-talk, listen-and-pick-picture, say-it, sound-memory, tap-the-picture — ระบบเล่น 1 เกม/บท (ทบทวน 2)
          เลือกตำแหน่ง (เลขบท − 1) mod 5 → จัดลำดับรายการต่อบทให้บทสอนสลับ Two-Word Talk (011/013/016/018) กับเกมฟัง
          (012 listen-and-pick · 014 sound-memory · 017 tap · 019 listen-and-pick) · ทบทวน 015 two-word + tap · 020 two-word + sound-memory
        · situation ใหม่ไม่ซ้ำบท 1–10 · ตรวจ 742 เคสผ่าน (เพิ่ม: เกมไม่ซ้ำ · บท 11+ มี two-word-talk · บททบทวนเล่น two-word-talk ·
          บท 1–10 ไม่มี two-word-talk) · dev: บท 001/011/015/020 → 200 · 021 → 404 · ยังไม่มีภาพ → เกมรูปข้ามทั้งหมด (ตามแบบ 13.2.2a)
        · fuzzy-match sentenceScore: คำ required ที่อยู่ในคำตอบแต่ไม่ได้ยิน (ยอมรูปคำ s/ed/ing · คำประสมติดกัน icecream) → คะแนนไม่เกิน 70
          · คำการ์ดที่ประโยคไม่ได้ใช้ (bedtime: "It is, so let's turn off the light.") ไม่นับ · บทสนทนา (ไม่ส่ง required) ไม่เปลี่ยน
        · ตรวจ: check-speech-f 1,601 ผ่าน · ตัวทดสอบของแชททดสอบ tester-speech-f 1,305/0 · tester-speech-f2 500/1
          (เคส "you are shoes are on" = 68 เท่ากับ HEAD — ไม่เกี่ยวกับขั้นนี้) · lint/tsc ผ่าน
        · speech/fuzzy-match.ts normalizeSpeech (ทั้งสองฝั่ง): คำย่อ → รูปเต็ม (n't/'m/'re/'ve/'ll · 's เฉพาะ it/that/what/where/who/he/she/
          there/here/how/when/why — Daddy's ไม่ขยาย · รูปไม่มี ' ที่ไม่ชนคำจริง dont/im/whats …) · คำพ้องเสียง → ตัวแทน
          (high/hi, too/two/to, four/for, ya/you, by/buy/bye, know/no …) · "zip her" → zipper
        · matchSpeech(heard, accepted, { threshold, required }) · required = คำการ์ดในวลี → ทุกคำนับเป็นคำเนื้อหา
          (come please / wake daddy / put shoes / next dog ไม่ผ่าน) · เติม a/an/the เองหัก 0.05 ("in the box" ผ่าน)
        · SpeechCheck prop required · speak-picture-game โหมด phrase ส่ง card.word · spec "การพูด"
        · ตรวจ 1,583 เคสผ่าน (เคสแชททดสอบ + หลัก Stage 1 did/dad tree/three + คำ/คำแทน/ประโยคทุกคำ = 100 + วลี 240 = 100
          + วลีขาดคำการ์ดทุกคำไม่ผ่าน) · lint/tsc ผ่าน · ยังไม่มีบทสนทนาให้ตรวจ (13.2.3)
        · ไม่ทำ: "zip up" (คนละคำกับ zipper) ยังไม่ผ่าน — ถูกต้องตามหลัก
        · แชททดสอบรอบ 1: ข้อ 1,2,4,5 ผ่าน · เทียบ HEAD ตัดคำทีละคำเจอผ่านง่ายขึ้น 19 เคส + รูปไม่มี ' ถอยหลัง → แก้:
          น้ำหนักคำคิดจากคำที่พูดจริงก่อนแปลงคำพ้องเสียง (two/four = คำเนื้อหา — "has shoes" ไม่พูด two ไม่ผ่าน) ·
          let's = คำเดียว "lets" แบบเดิม + "let us" → lets · ฝั่งที่ได้ยินลองแบบขยายด้วย its/were/well/your/there/their
          (its okay, were here, well go, your nice = 100) · โหมดประโยคส่ง required: card.word ด้วย
          · เหลือผ่านง่ายขึ้น 1: "what's" เฉย ๆ ของวลี what's that = 81 (ขาด that คำเล็ก) · "he has happy" 87 (is/has คำเล็ก)
- [x] 13.3 Stage 3 Preschool – ประโยคสั้น (เริ่ม 2026-12-16 · ผู้ใช้ "ตามที่แนะนำ" · จบ 2026-12-22: คำ 640 · บท 100 · บทสนทนา 100 + สถานที่ 6 · ภาพ 640/640 · เสียง 5,412 + rolePlay 640 · predeploy ✅ — รอผู้ใช้ push)
  แนวสอน: 100 บท = 80 บทสอน × 8 คำ (640 คำ) + บททบทวน 20 (ทุก 5 บท) · 20 หน่วย หน่วยละ 1 รูปประโยคหลัก ·
  การ์ด = คำ + ภาพ + "ประโยคสั้น" 2–7 คำตามรูปประโยคของหน่วย (ใช้ field phrase เดิม — เช่น swing → "Can I play on the swing?") ·
  exampleSentence ยังเป็นประโยคยาวมีบริบท · Say the Sentence + บทสนทนาใช้ประโยคสั้น (ขั้นโค้ดก่อนบทเรียน) · Mini Role-play = ขั้นโค้ดหลังบทสนทนา ·
  สถานที่ที่ปลดล็อก Stage 3: park, store, cafe (9 หัวข้อ) + บ้าน speakStage 3
  แผน 20 หน่วย (บทสอน 4 + ทบทวน 1):
  001–005 กิจวัตรตอนเช้า "I ___ every morning." · 006–010 ที่โรงเรียนอนุบาล "Can I ___?" · 011–015 ความรู้สึก "I feel ___ because ___." ·
  016–020 ร่างกายและสุขภาพ "My ___ hurts." · 021–025 อาหาร "I like / I don't like ___." · 026–030 บ้าน "Where is ___? It's in/on/under ___." ·
  031–035 สัตว์ "It can ___." · 036–040 ธรรมชาติ "Look! There is/are ___." · 041–045 อากาศและฤดู "It's ___ today." ·
  046–050 ของเล่นและการเล่น "Let's play ___." · 051–055 ซื้อของ (store) "Can I have ___? How many?" · 056–060 การเดินทาง "We go by ___." ·
  061–065 อาชีพ "He/She is a ___." · 066–070 เวลา "in the morning / on Monday" · 071–075 เรื่องที่ผ่านมา "I went / I saw / I ate ___." ·
  076–080 บรรยายของ "It's bigger than ___." · 081–085 คำถาม "Why/How ___?" · 086–090 ร้านกาแฟและขนม (cafe) "I'd like ___, please." ·
  091–095 วางแผน (park) "I'm going to ___." · 096–100 ทำเองได้ "I can ___ by myself."
  - [x] 13.3.1a คำศัพท์บท 1–20 (content/vocab/03-preschool.json 128 คำ = บทสอน 16 × 8) — แชททดสอบผ่าน (รอบ 2 · มีข้อเสนอ)
        · บท: 001-morning-routine · 002-getting-dressed · 003-breakfast-time · 004-off-to-preschool · 006-classroom-things · 007-circle-time ·
          008-art-time · 009-snack-time · 011-how-do-you-feel · 012-calming-down · 013-being-kind · 014-making-friends · 016-my-body ·
          017-staying-healthy · 018-at-the-doctor · 019-at-the-dentist
        · ทุกคำมี phrase (ประโยคสั้นตามรูปประโยคของหน่วย) · usage active ทั้งหมด · voice หญิง 66 ชาย 62 (ปรับตามคนในภาพตอนเลือกภาพ) ·
          tag แรก = หมวด/โฟลเดอร์ภาพ (หมวดใหม่: routine, school, art, friends, dentist)
        · generator gen-vocab-03a + ตัวตรวจ check-vocab-03 (scratchpad): schema · ไม่ซ้ำ Stage 1–2 (id + รูปคำ s/ed/ing — ยกเว้น shorts ≠ short) ·
          บทละ 8 คำ ไม่ลงบททบทวน · phrase มีคำการ์ด 2–7 คำ · ตัวตรวจการพูด: พูดตรง = 100 / ขาดคำการ์ด = ไม่ผ่าน · exampleSentence มีคำการ์ด ·
          tag look-alike ต้องมีคำอื่นร่วม (เอาออก 14 tag ที่ยังไม่มีกลุ่ม — ดูอีกทีตอนเลือกภาพ) → 1,250 ข้อผ่าน
        · media:check ผิดพลาด 0 (เตือนเพิ่ม: ภาพ 128 · เสียง 768) · dev: /th, Stage 2, บท 2/027, image-picker, /games → 200 · /th/stage/03-preschool → 404 (ยังไม่มีบท)
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ) · บัญชีจริง: จบ 2/001 (3 ดาว 100% · XP +110) → ทำข้อเสนอ (รอบ 2):
          (a) ใช้รูปประโยคของหน่วยมากขึ้นเท่าที่เป็นธรรมชาติ: หน่วย 1 "every morning" 3 → 21/32 · หน่วย 3 "feel … because" 9 → 13/32 ·
          หน่วย 4 "hurts" 7 → 10/32 (บท 017/019 เป็นนิสัยสุขภาพ ใส่ "hurts" ไม่เป็นธรรมชาติ) · (b) teacher → "I see my teacher every morning." ·
          count → "Can I count the blocks?" · (c) polite th "พูดจาสุภาพ แล้วพูดว่า please นะ" · เอา substitutes hand/since/rubber ออก ·
          (d) look-alike: alarm +clock · get-up/stretch +in-bed · glad +grandma · brave/strong +strong ใหม่ · worried/nervous +worried ใหม่ ·
          snack searchQuery "crackers and cheese snack" (ไม่ชน healthy) · ใส่ tag ให้คำหลักของ Stage 1–2: crayon +crayon · pants +pants · bath +bath · cup +drink ·
          (e) mask ex "over his nose" + voice male (ตรง dentist) · กลุ่มภาพเด็กหลายคน (classmate/partner/together/join/team/meet) ดูตอนเลือกภาพ ·
          check-vocab-03 1,258 ผ่าน · voice หญิง 65 ชาย 63
        · แชททดสอบรอบ 2: ผ่าน · ⚠️ ข้อเสนอ (ความเป็นธรรมชาติ ไม่ใช่ข้อผิด) → ทำใน 13.3.1b: glad "I'm glad because you came." ·
          mug "Dad drinks from his mug every morning." · nervous "I feel nervous at my new school." · sleepy "I'm always sleepy in the morning." ·
          shoelace กลับเป็น "Can you tie my shoelace?" · lonely "I feel lonely because my friend is sick."
  - [x] 13.3.1b คำศัพท์บท 21–40 (+128 คำ — รวม Stage 3 = 256) — แชททดสอบผ่าน (มีข้อเสนอ)
        · บท: 021-lunch-time · 022-cooking-together · 023-tastes · 024-at-the-market · 026-rooms-of-the-house · 027-in-my-bedroom ·
          028-bath-time · 029-cleaning-up · 031-farm-animals · 032-zoo-animals · 033-pets · 034-bugs-and-small-animals · 036-at-the-park ·
          037-in-the-garden · 038-at-the-sea · 039-the-sky-at-night
        · รูปประโยคของหน่วยตั้งแต่แรก: หน่วย 5 "I (don't) like" 31/32 · 6 "where / in / on / under" 25/32 (กริยาเก็บของใช้ประโยคคำสั่ง) ·
          7 "… can …" 30/32 · 8 "Look! There is/are …" 32/32 · ไม่ใช้ flour (เสียงพ้อง flower — ระบบฟังแยกไม่ได้) · ประโยคใช้รูปเอกพจน์เมื่อพหูพจน์ไม่ปกติ
          (leaf ไม่ใช้ "leaves" — ตัวตรวจการพูดนับ leaves ≠ leaf)
        · ข้อเสนอค้างจาก 13.3.1a ทำแล้ว: glad · mug · nervous · sleepy · shoelace · lonely ("I'm lonely because my friend is sick.")
        · look-alike: กลุ่มใหม่ fries, greens, pepper, lemon, egg, banana, yummy, pillow, potty, trash, hanger, sheep, chicken, farm, monkey, bear,
          mouse, worm, butterfly, rabbit, shell, sunset, space + ใช้กลุ่มเดิม · Stage 1–2 แก้แค่ tags 16 คำ (sheep, chicken, banana, yummy, pillow,
          mouse, monkey, bear, worm, butterfly, farm, lemon, egg, potty, trash-can, rabbit) · hanger (13.3.1a) +look-alike-hanger
        · check-vocab-03 2,545 ผ่าน · voice หญิง 128 ชาย 128 · media:check ผิดพลาด 0 (เตือน 1,825 = เดิม 33 + ภาพ 256 + เสียง 1,536)
        · แชททดสอบ: ทุกข้อผ่าน (ตัดคำการ์ดแม้อยู่ในรูปผันแล้วไม่ผ่าน 256/256 · คำผสมพูดไม่ครบไม่ผ่าน · leaves = 54 ยืนยันใช้เอกพจน์) ·
          บัญชีจริง: จบ 2/002 (3 ดาว 100% · XP +110)
        · ⚠️ ข้อเสนอ → ทำใน 13.3.1c: oven-mitt "I like Mom's red oven mitt." · recycle "We recycle the bottles." · hay เอา substitute straw ออก (ชนการ์ด straw)
        · ⚠️ ดูตอนเลือกภาพ: starfish ↔ star (S1) · crocodile ↔ lizard · bat ↔ owl · กลุ่มเด็กหลายคน (classmate/partner/together/join/team/meet)
  - [x] 13.3.1c คำศัพท์บท 41–60 (+128 คำ — รวม Stage 3 = 384) — แชททดสอบผ่าน (มีข้อเสนอ)
        · บท: 041-sunny-and-rainy · 042-hot-and-cold-days · 043-the-four-seasons · 044-what-to-wear · 046-my-toys · 047-pretend-play ·
          048-building-and-making · 049-games-we-play · 051-at-the-store · 052-how-many · 053-at-the-toy-shop · 054-paying ·
          056-vehicles-in-town · 057-on-the-bus · 058-road-safety · 059-places-in-town
        · รูปประโยค: หน่วย 9 "It's … today/now" 30/32 · 10 "Let's …" 28/32 · 11 "Can I/you …? / How many/much" 18/32 ·
          12 "We go by/to …" 12/32 (บท 057 บนรถเมล์ / 058 ความปลอดภัยบนถนน ใช้ประโยคคำสั่งเป็นธรรมชาติกว่า)
        · คำที่สร้างจากคำเดิมด้วย -y (sunny, rainy, cloudy, windy ← sun, rain, cloud, wind): นับเป็นคำใหม่ — spec อ้าง NGSL ซึ่งนับแบบ lemma
          (รูปผันเท่านั้น run/runs/ran) · ไม่ใช้ closed (รูปผันของ close S2) · autumn แทน fall (ชน fall S2)
        · ข้อเสนอค้างจาก 13.3.1b ทำแล้ว: oven-mitt "I like Mom's red oven mitt." · recycle "We recycle the bottles." · hay เอา substitute straw ออก
        · look-alike กลุ่มใหม่: sunny, wind, glasses, numbers, price, emergency, street, chase, win, beads, costume, castle (+sandcastle), doll,
          dinosaur, train, boat, bike, swim, bus (get on/off + bus เท่านั้น — ไม่ให้ทั้งบท 057 ชนกันหมด), crown, corn (+popcorn), proud ·
          Stage 1–2 แก้แค่ tags 12 คำ: wind, doll (S1) · glasses, dinosaur, train, boat, bike, swim, bus, crown, corn, proud (S2)
        · check-vocab-03 3,833 ผ่าน · voice หญิง 195 ชาย 189 · media:check ผิดพลาด 0 (เตือน 2,721 = 33 + ภาพ 384 + เสียง 2,304)
        · แชททดสอบ: ทุกข้อผ่าน · เห็นด้วยคำ -y และคำผสมเป็นคำใหม่ · คำผสม 17 คำพูดไม่ครบไม่ผ่าน · บัญชีจริง: จบ 2/003 (3 ดาว 90% · XP +105)
        · ⚠️ ข้อเสนอ → ทำใน 13.3.1d: customer "Here comes a customer!" · season "What season is it now?" · beep "The machine beeps." ·
          lightning "Look, lightning!" · enough partOfSpeech determiner
        · ⚠️ ดูตอนเลือกภาพ: sun (S1) ↔ sunny group · truck (S2) ↔ fire/garbage truck · brave ↔ superhero · safe ↔ careful · passenger ↔ crowded ·
          game ↔ rules · beep ↔ checkout · weather ↔ sunny/rainy/cloudy
        · ข้อสังเกตแชททดสอบ (เดิม): sound-memory เปิดการ์ดสำรวจผิดไม่นับเป็นผิด — ตั้งใจ (เกมจับคู่ความจำ นับแค่จับคู่ครั้งแรก)
  - [x] 13.3.1d คำศัพท์บท 61–80 (+128 คำ — รวม Stage 3 = 512) — แชททดสอบผ่าน (มีข้อเสนอ)
        · บท: 061-community-helpers · 062-what-do-they-do · 063-at-the-fire-station · 064-grown-up-jobs · 066-day-and-night ·
          067-days-of-the-week · 068-yesterday-and-tomorrow · 069-the-calendar · 071-a-fun-day-out · 072-a-camping-trip ·
          073-a-visit-to-the-city · 074-what-happened · 076-shapes · 077-big-and-small · 078-how-does-it-feel · 079-opposites
        · รูปประโยค: หน่วย 13 "He/She is a …" 16/32 (061/064 ครบ · 062–063 ประโยคการกระทำ) · 14 เวลา 28/32 · 15 อดีต 30/32 · 16 บรรยาย 23/32
        · หน่วย 15: การ์ดเป็นคำนาม กริยาอดีตไม่ปกติ (went/saw/ate/rode/slept) อยู่ในประโยค — ตัวตรวจการพูดจับคู่ went ↔ go ไม่ได้ ·
          ไม่ใช้ building (รูป -ing ของ build S2) → apartment · ไม่ใช้ crowd (ชน crowded) · ไม่ใช้ fair (ชน fair S3) → theme park ·
          หน่วย 16 ไม่ใช้คำเปรียบเทียบของคำการ์ด (-er ตัวตรวจไม่นับ) — ใช้การ์ด than แทน · วันในสัปดาห์ภาพจะสื่อด้วยกิจกรรมของวัน (ไม่ใส่ look-alike กันทั้งบท)
        · ข้อเสนอค้างจาก 13.3.1c ทำแล้ว: customer "Here comes a customer!" · season "What season is it now?" · beep "The machine beeps." (+checkout) ·
          lightning "Look, lightning!" · enough = determiner
        · look-alike กลุ่มใหม่: mail (+post office), tools, fire, hose, airplane, art (+paint, easel), dance, zoo, team (+team S3), moon, calendar,
          rides, tent, city, stairs, huge, small, snail, soft, thick, far, same, left · Stage 1–2 แก้แค่ tags 8 คำ: moon, small, soft (S1) ·
          airplane, dance, zoo, stairs, snail (S2)
        · check-vocab-03 5,106 ผ่าน · voice หญิง 256 ชาย 256 · media:check ผิดพลาด 0 (เตือน 3,617 = 33 + ภาพ 512 + เสียง 3,072)
        · แชททดสอบ: ทุกข้อผ่าน · วันในสัปดาห์ตัวเล็ก/ใหญ่ = 100 · o'clock / oclock / 7 o'clock = 100 · picturesClash ของ tag ใหม่กันจริงทุกคู่
        · บัญชีจริง: ไม่ได้จบบท · บท 2/024 ค้างช่วงพูดคำ (ข้าม 3 คำ — อาจมี go/park/store เข้าคิวทบทวน) · ⚠️ แชททดสอบกดไมค์จริงของเครื่องผู้ใช้
          3–4 ครั้ง (ได้ยินเสียงในห้อง) แล้วหยุดเอง — ไม่มีการเก็บเสียง (spec: ไม่เก็บเสียงผู้ใช้)
        · ⚠️ ข้อเสนอ → ทำใน 13.3.1e: (b) วันจันทร์–อาทิตย์: exampleSentence ให้ตรงกิจกรรมใน phrase + tag วัน ↔ กิจกรรม (tuesday~swim, wednesday~paint,
          thursday~visit, friday~pizza, monday~school, sunday~park) · (c) fluffy searchQuery ให้ตรงเมฆ · huge ให้ตรงปลาวาฬ · (d) dancer ex/searchQuery ให้เป็นผู้ชาย ·
          mail carrier thaiMeaning "พนักงานส่งไปรษณีย์" · (f) photo เอา substitute picture ออก · tool thaiPhonetic "ยู-ซิซ"
        · ⚠️ ขั้นโค้ดค้าง (ก่อนเสียง/เกม Stage 3): normalizeSpeech แปลง "N:00" → "N o'clock" (Web Speech ถอด seven o'clock เป็น 7:00 → ได้ 42 ไม่ผ่าน)
        · ⚠️ ดูตอนเลือกภาพ: fuzzy ↔ juicy (พีช) · left/right ↔ raise · wide ↔ river · diamond ↔ kite · pole ↔ firefighter · job ↔ uniform ·
          later ↔ see-you/bye · now ↔ hurry · show ↔ show-and-tell · yesterday ↔ zoo/zookeeper
  - [x] 13.3.1e คำศัพท์บท 81–100 (+128 คำ — รวม Stage 3 = 640 ครบ) — แชททดสอบผ่าน (มีข้อเสนอ)
        · บท: 081-question-words · 082-why-questions · 083-how-does-it-work · 084-guessing-games · 086-at-the-cafe · 087-snacks-and-treats ·
          088-ice-cream-shop · 089-table-manners · 091-weekend-plans · 092-packing-a-bag · 093-fun-at-the-park · 094-visiting-friends ·
          096-i-can-do-it · 097-taking-turns · 098-helping-out · 099-ready-for-kindergarten
        · รูปประโยค: หน่วย 17 คำถาม 19/32 · 18 "I'd like … please / Can I have" 23/32 · 19 "I'm going to …" 25/32 · 20 "I can … (by myself)" 20/32
        · ไม่ใช้ fishing (รูป -ing ของ fish S1) → hiking · ไม่ใช้ sprinkles (รูปพหูพจน์ของ sprinkle S3) · picnic มีแล้ว (071) → บท 093 เป็นเครื่องเล่นในสวน ·
          chocolate (088) กับ hot chocolate (086) เป็นคนละการ์ด + look-alike-chocolate · ตัวตรวจ: stem ต้องเหลืออย่างน้อย 3 ตัว (ring ≠ red)
        · ข้อเสนอค้างจาก 13.3.1d ทำแล้ว: วันจันทร์–อาทิตย์ exampleSentence ตรงกิจกรรมใน phrase + tag วัน ↔ กิจกรรม
          (monday~school, tuesday~swim, wednesday~art/paint, thursday~grandma/visit, friday~pizza, saturday~outside, sunday~swing/park) ·
          fluffy เมฆ · huge ปลาวาฬ · dancer ผู้ชาย · mail carrier "พนักงานส่งไปรษณีย์" · photo ไม่มี substitute picture (+look-alike-camera) · tool "ยู-ซิซ"
        · Stage 1–2 แก้แค่ tags 6 คำ: bottle, outside (S1) · tv, school, ice-cream, pizza (S2)
        · check-vocab-03 6,389 ผ่าน · voice หญิง 322 ชาย 318 · media:check ผิดพลาด 0 (เตือน 4,513 = 33 + ภาพ 640 + เสียง 3,840)
        · แชททดสอบ: ทุกข้อผ่าน · คู่คำใกล้กันพูดสลับไม่ผ่าน (pack/unpack, chocolate/hot chocolate, help/helper …) · 7 วัน phrase/ex/tag ตรงกัน ·
          ไม่ได้กดไมค์จริง (กติกาใหม่) · บัญชีจริง: ไม่ได้เขียน
        · ⚠️ ขั้นโค้ดถัดไป (13.3.1f · ตัวตรวจการพูด — รวมข้อค้าง o'clock): "7:00" → seven o'clock · gonna → going to (หน่วย 19 ~25 ประโยค) ·
          who's ↔ whose · ตัดเครื่องหมายเสียง (café → cafe ไม่ใช่ "caf") · doughnut → donut + เนื้อหาเล็กน้อย: buckle → "I can buckle my seatbelt." ·
          travel ex ให้เป็นเครื่องบิน · คำอ่านไทย croissant / piano / cafe ให้ใกล้เสียงจริง
        · ⚠️ ดูตอนเลือกภาพ: vanilla/flavor +icecream · donut ↔ bagel · how ↔ maybe · think ↔ wonder · curious ↔ clue · know ↔ question · bring ↔ gift ·
          stay ↔ playdate · arrive ↔ host · whose ↔ turn-wait · machine ↔ dishwasher · cafe ↔ order/menu · chore ↔ dust/rake/clear · idea ↔ lamp
  - [x] 13.3.1f ตัวตรวจการพูด: รูปที่ระบบฟังเสียงถอดต่างจากที่พูด (โค้ด) + เนื้อหาเล็กน้อย — แชททดสอบผ่าน (มีข้อเสนอ)
        · src/features/speech/fuzzy-match.ts: ตัดเครื่องหมายเสียง (NFD — café → cafe เดิมเหลือ "caf") · "N:00" → "N oclock" (ก่อนแปลงเลขเป็นคำ) ·
          NO_APOSTROPHE + gonna → going to, wanna → want to (ทั้งสองฝั่ง) · HOMOPHONES + doughnut → donut ·
          ฝั่งที่ได้ยินลองเพิ่มแบบ who's/whos → whose (ฝั่งคำตอบไม่แปลง — "Who is that?" ยังผ่าน)
        · เนื้อหา: buckle "I can buckle my seatbelt." · travel ex เครื่องบิน · คำอ่าน croissant เคร่อ-ซานท์ · piano พี-แอ-โน่ · cafe แค-เฟ (+ phrase)
        · spec "การพูด": รูปที่ระบบฟังถอดต่าง
        · ตรวจ: tsc + lint ผ่าน · check-vocab-03 6,389 ผ่าน · เทียบ HEAD: คำ/วลี/ประโยคตัวอย่าง/คำตอบบทสนทนา S1–3 3,120 ประโยค + แบบตัดคำทีละคำ
          → คะแนนเปลี่ยน 0 · เคสใหม่ 11 ผ่าน (7:00, gonna, wanna, who's/whos, café, doughnut) · เคสที่ต้องไม่ผ่าน 4 ไม่ผ่าน (who is ≠ whose, 7:30, 8:00, ขาด pack)
        · แชททดสอบ: เทียบ HEAD 63,484 การเทียบ → เปลี่ยนเฉพาะรูปแบบใหม่ ไม่มีผ่าน↔ไม่ผ่านนอกที่ตั้งใจ · เคสใหม่ผ่านครบ (รวม ’ โค้ง, CAFÉ) ·
          เวลาอื่น / gonna ในประโยคผิด ไม่ผ่าน · เบราว์เซอร์ไมค์จำลอง บท 2/004: "The chaír!" 90% (HEAD 44) · "tablé" 100% · fox ≠ box
        · บัญชีจริง: เริ่มบท 2/004 พูดถูก 3 คำแรกแล้วออก (ไม่จบ · ไม่มีข้อข้าม · ไม่ได้ XP) · ไม่ได้ใช้ไมค์จริง
        · ⚠️ ข้อเสนอ → ทำในขั้นถัดไป: NO_APOSTROPHE + whos → who is (HEAD ก็ 72 ไม่ถอยหลัง) · buckle phrase.th ตัด "เอง" (อังกฤษไม่มี by myself)
  - [x] 13.3.1g เกมประโยคใช้ประโยคสั้นของการ์ด Stage 3 (โค้ด) + whos — แชททดสอบผ่าน
        · vocab-card-data: field ไม่บังคับ practiceSentence (ใส่เฉพาะคำ Stage 3 ที่มี phrase — Stage 2 phrase = วลีสองคำ ไม่ใช่ประโยค) ·
          sentencePrompt(card) = ประโยคสั้น ถ้ามี / ประโยคตัวอย่าง (เดิม) · speak-picture-game (Say the Sentence) + picture-choice-game
          (Listen & Pick Scene: เสียง + กันตัวหลอกที่ประโยคเอ่ยถึง) ใช้ sentencePrompt · playableGameWords + mini-games: เกมประโยคต้องมีเสียงของประโยคที่ใช้จริง
          · ทบทวนประจำวัน (listen-and-pick-scene ของคำ stage ≤ 4) ได้ผลเดียวกัน: คำ Stage 3 ประโยคสั้น · คำ Stage 1–2 ประโยคตัวอย่าง
        · fuzzy-match: whos (ไม่มี ') = who is · ฝั่งที่ได้ยินยังลอง whose → ใช้ความหมายที่ตรงกับประโยคที่ต้องพูด (ผู้ใช้: "ถ้าความหมายไม่ใช่ก็ไม่นับ") ·
          whos that ~ Who is that? ผ่าน · whos turn is it ~ Whose turn is it? ผ่าน · whos that ~ Whose turn …? ไม่ผ่าน · who is turn is it ไม่ผ่าน
        · buckle phrase.th "ฉันคาดเข็มขัดนิรภัยได้" (ตัด "เอง")
        · ตรวจ: tsc + lint ผ่าน · ตัวทดสอบ 1,289 ข้อ (S3 640 ใบใช้ประโยคสั้น · S2 ใช้ประโยคตัวอย่าง · ตัวกรองเกม · whos 4 เคส) ·
          เทียบคะแนนพูด HEAD 3,120 ประโยค + ตัดคำ → เปลี่ยน 0 · check-vocab-03 6,389 ผ่าน · dev /th, บท 2/016, /games, ui-preview → 200
        · แชททดสอบ: คำจริง 1,120 คำ issues 0 · ตัวกรองเกม 14 เกม S1–2 = HEAD · S3 จำลอง: มีแค่เสียงประโยคตัวอย่าง → เกมประโยคไม่เล่น ·
          whos 4 เคสตามความหมาย + คลัง 63,489 เทียบ → เปลี่ยนแค่เคส whos · ui-preview เกมประโยค S1 ยังใช้ประโยคตัวอย่าง · ไมค์จำลองเท่านั้น
        · บัญชีจริง: มินิเกม "พูดสองคำ" บท 2/023 10/10 (+100 XP) · ทบทวนประจำวันกดเริ่มแล้วออกข้อ 1 ไม่ได้ตอบ (frog อาจค้างคิว)
        · ข้อสังเกต (เดิม): ข้อแรกของเกมเรียก play() 2 ครั้ง — น่าจะ StrictMode ของ dev
  - [x] 13.3.2a บทเรียน Stage 3 บท 001–010 (content/lessons/03-preschool/ 10 ไฟล์) — แชททดสอบผ่าน (มีข้อเสนอ)
        · บทสอน 6 นาที 8 คำ (ตามลำดับในไฟล์คำศัพท์) · บททบทวน 005/010 8 นาที 32 คำ + reviewOf · skills LISTEN, SPEAK
        · เกม Stage 3 (6): listen-and-pick-scene, say-the-sentence, listen-and-pick-picture, sound-memory, tap-the-picture, say-it ·
          ไม่ใช้ two-word-talk (การ์ด Stage 3 มีประโยคสั้นแล้ว ซ้ำกับ say-the-sentence) · ระบบเล่นตำแหน่ง (เลขบท − 1) mod 6 → generator จัดลำดับให้เกมที่ตั้งใจถูกเล่น:
          001 scene · 002 sentence · 003 sound-memory · 004 sentence · 005 scene + sentence · 006 scene · 007 sentence · 008 tap · 009 sentence · 010 sentence + scene
        · generator gen-lessons-03 + ตัวตรวจ check-lessons-03 (scratchpad · ใช้ lessonSchema / registry / planGameWords จริง): schema · vocab ตรงไฟล์คำศัพท์ ·
          บททบทวนรวมคำครบ · situation ไม่ซ้ำทุกบท S1–3 · เกมเล่นได้ใน Stage 3 · เกมที่เล่นจริงตรงที่ตั้งใจ → 162 ข้อผ่าน
        · dev: /th/stage/03-preschool + บท 001/005/010 → 200 · 011 → 404 · Stage 2, /games, image-picker → 200 · media:check ผิดพลาด 0 · tsc ผ่าน
        · ยังไม่มีภาพ/เสียง/บทสนทนา Stage 3 → เกมรูป/เกมฟังข้าม (ตามกติกา 13.2.2a) · บทสนทนา = 13.3.3
        · แชททดสอบ: schema/vocab/เกม (planGameWords จริง) ตรงทุกบท · situation ไม่ซ้ำ · แผนที่ Stage 3 แสดง 10 บท · การ์ดไม่มีภาพ/เสียงไม่พัง ·
          image-picker มี Stage 3 · บัญชีจริง: ไม่ได้เขียน (เปิดบท 3/001 ดูการ์ดแล้วออก)
        · ⚠️ ข้อเสนอ: (C) title 002 "แต่งตัว / Getting dressed" ซ้ำ Stage 1 บท 011 → แก้ใน 13.3.2b · (A — มีมาก่อน) ล็อก Stage บังคับแค่หน้า /th/stage ·
          เข้า URL ตรงของ stage/บทที่ล็อกได้และเล่นได้ → ถามผู้ใช้ · (B) การ์ดไม่แสดงประโยคสั้น (phrase) — Stage 2 ก็ไม่แสดงวลี → ถามผู้ใช้
        · ผู้ใช้ตัดสิน (2026-12-16): (A) แก้ — หน้าแผนที่/หน้าบทของ stage/บทที่ล็อกไม่ให้เริ่มเรียน + server ไม่บันทึกผลบทที่ล็อก → ขั้นโค้ด 13.3.2b ·
          (B) แสดงประโยคสั้นบนการ์ด (ปุ่มฟังปกติ/ช้า + ตัวหนังสือซ่อนกดดูได้ · Stage 2 แสดงวลีสองคำด้วย) → ขั้นโค้ด 13.3.2c · บทเรียน 011–020 เลื่อนเป็น 13.3.2d
  - [x] 13.3.2b บังคับล็อก stage/บทจริง (โค้ด · ความปลอดภัย) — แชททดสอบผ่าน 2026-12-16 (กติกา 27/27 · API บทล็อก 403 ทุกตัว ข้อมูลไม่เปลี่ยน · merge ตรวจตรรกะผ่าน)
        · curriculum/lesson-lock.ts (ใช้ทั้ง browser/server): stage แรกเปิด · stage ถัดไปเปิดเมื่อจบครบ lessonCount ของ stage ก่อน ·
          บทเปิดเมื่อ stage เปิด และ (เคยจบบทนี้ หรือบทก่อนหน้าใน stage จบหมด) · lessons.server unlockContextFor(stageSlug)
        · server (progress/lesson-access.server.ts): POST /api/progress, /api/progress/games (ผลเกมของบท), /api/answers (คำตอบในบท) → บทล็อก = 403 forbidden ·
          /api/progress/merge รับเฉพาะบทที่ปลดล็อกตามลำดับ (นับบทที่เพิ่งรับเป็นจบ) · ความคืบหน้าเดิมในบัญชีไม่ลบ
        · browser: หน้าบทที่ล็อก = ไม่มีปุ่มเริ่มเรียน แสดง "บทนี้ยังล็อก" + ปุ่มไปแผนที่ (ระหว่างโหลดปุ่มเริ่ม disabled) · แผนที่ stage ที่ล็อก =
          ไม่มี "บทถัดไป" + ข้อความ "Stage นี้ยังล็อก — เรียน Stage N ให้จบก่อน" · /dev/ui-preview ไม่ตรวจล็อก · i18n stageMap.stageLocked, lesson.locked*
        · ผลต่อบัญชีผู้ใช้ (S1 4/20): บท S2/S3 ล็อกทั้งหมดแม้เคยจบ (เล่นซ้ำไม่ได้จนจบ Stage 1) → แชททดสอบใช้ /dev/ui-preview เมื่อต้องเล่นบทที่ล็อก
        · ตรวจ: tsc + lint ผ่าน · ตัวทดสอบกติกา 14 เคส (context จริง S1–3) · dev หน้า stage/บท/ui-preview → 200 · POST ไม่ login → 401
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2c): แผนที่ stage ที่ล็อก บทที่เคยจบยังเป็นลิงก์ "เรียนจบแล้ว เรียนซ้ำได้" → ไม่ให้เป็นลิงก์/เปลี่ยนข้อความ ·
          หน้าบทช่วงตรวจล็อกแสดงปุ่มเริ่ม disabled ~2 วิ → แสดงสถานะกำลังโหลดแทน · (รับได้) isStageUnlocked ดูแค่ stage ก่อน 1 ชั้น
        · บัญชีจริง (แชททดสอบเขียน 1 ครั้ง): POST /api/progress 1/001 LISTEN score 0 → attempts +1 · XP +0
  - [x] 13.3.2c การ์ดแสดงประโยคสั้น/วลีสองคำ + ข้อเสนอ 13.3.2b (โค้ด) — แชททดสอบผ่าน 2026-12-16 (เสียงวลี yogurt ปกติ/ช้าเล่นได้ · โหมดซ่อนไม่เฉลย · แผนที่ S2 บทที่จบไม่เป็นลิงก์ · หน้าบทไม่เห็นปุ่ม disabled แล้ว)
        · vocab-card: การ์ดที่มี phrase มีกล่อง "ประโยคสั้น" (Stage 3) / "วลีสองคำ" (Stage 2) ระหว่างกล่องคำกับประโยคตัวอย่าง ·
          ปุ่มฟังปกติ/ช้า (audioPhrase/audioPhraseSlow · Stage 3 ยังไม่มีเสียง = ปุ่มกดไม่ได้จนถึง 13.3.5) · ตัวหนังสือ (อังกฤษ/คำอ่าน/แปล) ซ่อนจนกด "ดูคำ" ·
          โหมดซ่อน ชื่อปุ่มฟังเป็นชื่อกล่อง ไม่เฉลยประโยค
        · stage-map: stage ที่ล็อก บทที่เคยจบไม่เป็นลิงก์ · aria "เรียนจบแล้ว (Stage นี้ยังล็อก)"
        · lesson-player: ระหว่างตรวจล็อก แสดง "กำลังตรวจความคืบหน้า…" แทนปุ่มเริ่ม disabled
        · ui-preview: เพิ่มการ์ด Stage 2 (yogurt) / Stage 3 (alarm) · i18n vocab.shortSentence/twoWordPhrase, stageMap.doneLockedLabel, lesson.checking, devUiPreview.cardPhrase/cardSentence
        · ตรวจ: tsc + lint ผ่าน · ui-preview th/en, แผนที่, หน้าบท → 200 · SSR โหมดซ่อนไม่มีตัวหนังสือประโยค
        · หมายเหตุแชททดสอบ: console มี warning key ซ้ำใน HomeLessonOverview ค้างจากช่วง HMR (reload แล้วไม่เกิดซ้ำ · ไฟล์ไม่มี .map) → จับตาไว้ · บัญชีจริงรอบนี้ไม่ได้เขียน
  - [x] 13.3.2d บทเรียน Stage 3 บท 011–020 (เนื้อหา) — แชททดสอบผ่าน 2026-12-16 (ตัวตรวจแยก 20 บท ISSUES 0 · แผนที่/หน้าบท th/en ถูก · บัญชีจริงไม่ได้เขียน)
        · หน่วยความรู้สึก/เพื่อน (011–014 + ทบทวน 015) · หน่วยร่างกาย/สุขภาพ (016–019 + ทบทวน 020) · บทสอน 8 คำ 6 นาที · บททบทวน 32 คำ 8 นาที
        · เกมที่เล่นจริง: 011 scene · 012 say-the-sentence · 013 listen-and-pick-picture · 014 say-the-sentence · 015 sound-memory + scene ·
          016 say-it · 017 scene · 018 say-the-sentence · 019 tap-the-picture · 020 say-the-sentence + listen-and-pick-picture
        · แก้ชื่อบท 002 "แต่งตัว / Getting dressed" (ซ้ำ S1 บท 011) → "แต่งตัวไปโรงเรียน / Dressing for school" · ชื่อบทใหม่เลี่ยงซ้ำ S1/S2 (My body, How I feel)
        · ตัวตรวจเพิ่มเช็กชื่อบทไม่ซ้ำ S1–S3 · ตรวจ: 364 จุดผ่าน (schema · คำ = คำของบท · เกมที่เล่นจริงตามตั้งใจ · สถานการณ์/ชื่อไม่ซ้ำ) · media:check ผิดพลาด 0 ·
          แผนที่ /th/stage/03-preschool แสดงชื่อใหม่ · หน้าบท 016 → 200
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2e): situation ไทย 018 "แล้วลูกฉีดยาอย่างกล้าหาญ" → ปรับให้เป็นธรรมชาติ · (รับได้) ชื่อบททบทวนอังกฤษบนแผนที่ตัด "Review:" แล้วขึ้นตัวเล็ก เหมือน Stage 1–2
  - [x] 13.3.2e บทเรียน Stage 3 บท 021–030 (เนื้อหา) — แชททดสอบผ่าน 2026-12-16 (ตัวตรวจแยก 30 บท ISSUES 0 · แผนที่/หน้าบท th/en ถูก · บัญชีจริงไม่ได้เขียน · ข้อสังเกต: dev ช้า hydrate ~8–12 วิ → รีสตาร์ท dev)
        · หน่วยอาหาร (021–024 + ทบทวน 025) · หน่วยบ้าน (026–029 + ทบทวน 030)
        · เกมที่เล่นจริง: 021 say-the-sentence · 022 scene · 023 say-it · 024 tap-the-picture · 025 listen-and-pick-picture + say-the-sentence ·
          026 scene · 027 say-the-sentence · 028 sound-memory · 029 say-the-sentence · 030 say-the-sentence + scene
        · ข้อเสนอ 13.3.2d: situation ไทย 018 → "…คุณหมอฟังเสียงหัวใจ แล้วลูกก็กล้าหาญตอนฉีดยา" (แก้บรรทัดเดียว)
        · ตรวจ: 546 จุดผ่าน (30 บท · ชื่อ/สถานการณ์ไม่ซ้ำ S1–S3)
  - [x] 13.3.2f บทเรียน Stage 3 บท 031–040 (เนื้อหา) — แชททดสอบผ่าน 2026-12-16 (ตัวตรวจแยก 40 บท ISSUES 0 · th/en ถูก · หลังรีสตาร์ท dev ช่วง checking ~1–1.5 วิ · บัญชีจริงไม่ได้เขียน)
        · หน่วยสัตว์ (031–034 + ทบทวน 035) · หน่วยนอกบ้าน/ธรรมชาติ (036–039 + ทบทวน 040)
        · เกมที่เล่นจริง: 031 scene · 032 say-the-sentence · 033 listen-and-pick-picture · 034 say-it · 035 tap-the-picture + say-the-sentence ·
          036 scene · 037 say-the-sentence · 038 tap-the-picture · 039 sound-memory · 040 say-the-sentence + listen-and-pick-picture
        · ตรวจ: 728 จุดผ่าน (40 บท · ชื่อ/สถานการณ์ไม่ซ้ำ S1–S3) · บท 001–030 ไม่เปลี่ยน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2g): 038 "เห็นปูเดินข้างๆ" → "เห็นปูเดินตะแคง" (ตรง sideways) · 031 "ม้ากินหญ้าแห้ง / a horse" → "ลา / a donkey" (คำของบท)
  - [x] 13.3.2g บทเรียน Stage 3 บท 041–050 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ตัวตรวจแยก 50 บท ISSUES 0 · th/en ถูก · 031/038 แสดง situation ใหม่ · บัญชีจริงไม่ได้เขียน)
        · หน่วยอากาศ/ฤดู/เสื้อผ้า (041–044 + ทบทวน 045) · หน่วยเล่น (046–049 + ทบทวน 050)
        · เกมที่เล่นจริง: 041 scene · 042 say-the-sentence · 043 listen-and-pick-picture · 044 say-the-sentence · 045 sound-memory + scene ·
          046 tap-the-picture · 047 scene · 048 say-the-sentence · 049 say-it · 050 say-the-sentence + tap-the-picture
        · ข้อเสนอ 13.3.2f: 031 situation ม้า → ลา / a horse → a donkey · 038 "เห็นปูเดินข้างๆ" → "เห็นปูเดินตะแคง"
        · ตรวจ: 910 จุดผ่าน (50 บท · ชื่อ/สถานการณ์ไม่ซ้ำ S1–S3)
  - [x] 13.3.2h บทเรียน Stage 3 บท 051–060 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ตัวตรวจแยก 60 บท ISSUES 0 · th/en ถูก · บัญชีจริงไม่ได้เขียน)
        · หน่วยซื้อของ/เงิน/นับ (051–054 + ทบทวน 055) · หน่วยในเมือง/รถ/ถนน (056–059 + ทบทวน 060)
        · เกมที่เล่นจริง: 051 say-the-sentence · 052 scene · 053 say-the-sentence · 054 tap-the-picture · 055 say-the-sentence + listen-and-pick-picture ·
          056 say-it · 057 scene · 058 say-the-sentence · 059 sound-memory · 060 scene + say-the-sentence
        · ตรวจ: 1092 จุดผ่าน (60 บท · ชื่อ/สถานการณ์ไม่ซ้ำ S1–S3) · บท 001–050 ไม่เปลี่ยน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2i): 052 เกม scene ไม่ได้ทดสอบความหมาย many/few/enough (ตอบจากคำนาม) → เปลี่ยนเป็น listen-and-pick-picture หรือ say-the-sentence ·
          คำ few: ประโยคพูดถึงองุ่นแต่ searchQuery ภาพเป็นคุกกี้ → ทำให้ตรงกัน · 052 situation "ร้านผลไม้…ไข่หนึ่งโหล" → "ที่ตลาด / at the market"
  - [x] 13.3.2i บทเรียน Stage 3 บท 061–070 + แก้บท 052 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ตัวตรวจแยก 70 บท ISSUES 0 · th/en ถูก · ui-preview การ์ด S3 ปกติ · บัญชีจริงไม่ได้เขียน)
        · หน่วยอาชีพ (061–064 + ทบทวน 065) · หน่วยวัน/เวลา (066–069 + ทบทวน 070)
        · เกมที่เล่นจริง: 061 say-the-sentence · 062 scene · 063 tap-the-picture · 064 say-it · 065 listen-and-pick-picture + say-the-sentence ·
          066 scene · 067 say-the-sentence · 068 say-the-sentence · 069 say-it · 070 say-the-sentence + say-it
          (คำนามธรรมของหน่วยเวลา — later/soon/before/after/month/date — ไม่ใช้เกมเลือกภาพฉาก ตามข้อเสนอ 052)
        · ข้อเสนอ 13.3.2h: 052 เกม scene → listen-and-pick-picture · situation → "ที่ตลาด… ไข่หนึ่งโหล ถุงเท้าหนึ่งคู่…" ·
          คำ few: phrase "Can I have a few grapes?" → "Can I have a few cookies?" (ตรงกับภาพ/ประโยคตัวอย่างคุกกี้ · ไฟล์คำศัพท์เปลี่ยนแค่บรรทัดนี้ · ยังไม่มีเสียง)
        · ตรวจ: บทเรียน 1274 จุดผ่าน (70 บท) · คำศัพท์ 6389 จุดผ่าน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2j): (A) say-it Stage 3 = ดูภาพแล้วพูดคำ (ไม่มีเสียง/ตัวหนังสือ) ไม่เหมาะกับคำนามธรรม →
          069 → say-the-sentence/listen-and-pick-picture · 070 say-it → listen-and-pick-picture · ดู 049 (game/rules/win/lose) ด้วย ·
          (B) คำ first: searchQuery "child first place winner" (ชนะที่หนึ่ง) ขัดกับ phrase/ex (ลำดับขั้น) → ทำภาพแนวลำดับขั้น ·
          (C) tag look-alike: tomorrow + look-alike-calendar · morning ~ sunshine/sunny · few + look-alike-cookie (มินิเกมรวมข้าม stage) ·
          063 "ห้องเรียนไปเที่ยว…" → "ครูพาเด็กๆ ไปเที่ยว…"
  - [x] 13.3.2j บทเรียน Stage 3 บท 071–080 + แก้เกมคำนามธรรม (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ตัวตรวจแยก 80 บท ISSUES 0 · จำลองเกมรูป 36,800 รอบ ภาพคล้ายชนกัน 0 · บัญชีจริงไม่ได้เขียน)
        · หน่วยเที่ยว/เล่าเรื่อง (071–074 + ทบทวน 075) · หน่วยรูปทรง/ขนาด/สัมผัส/ตรงข้าม (076–079 + ทบทวน 080)
        · เกมที่เล่นจริง: 071 say-the-sentence · 072 scene · 073 tap-the-picture · 074 say-the-sentence · 075 listen-and-pick-picture + say-the-sentence ·
          076 say-it (รูปทรงเห็นชัดจากภาพ) · 077 say-the-sentence · 078 tap-the-picture · 079 listen-and-pick-picture · 080 sound-memory + say-the-sentence
        · ชื่อ 077 "ตัวไหนใหญ่กว่า / Which is bigger?" (ตัวตรวจจับ "ใหญ่และเล็ก / Big and small" ซ้ำ S1 บท 017)
        · ข้อเสนอ 13.3.2i: (A) say-it กับคำนามธรรม → 049 say-the-sentence · 069 listen-and-pick-picture · 070 say-the-sentence + listen-and-pick-picture ·
          (B) first searchQuery → "child brushing teeth first step of morning routine" (เอา look-alike-win ออก) ·
          (C) tag: tomorrow + look-alike-calendar · morning + look-alike-sunny · few + look-alike-cookie · game/rules/whose (ภาพเกมกระดานเหมือนกัน) + look-alike-boardgame ·
          063 situation ไทย → "ครูพาเด็กๆ ไปเที่ยวสถานีดับเพลิง…"
        · ตรวจ: บทเรียน 1456 จุดผ่าน (80 บท) · คำศัพท์ 6394 จุดผ่าน
        · หมายเหตุแชททดสอบ (ไว้ตอนเลือกภาพ 13.3.4): 076 say-it — shape (ภาพรวมรูปทรง), corner (มุมห้อง), diamond (ว่าว) อาจเดายาก → เลือกภาพให้ชัด
  - [x] 13.3.2k บทเรียน Stage 3 บท 081–090 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ตัวตรวจแยก 90 บท ISSUES 0 · จำลองเกมรูป 20,800 รอบ tag ร่วมไม่ชน · บัญชีจริงไม่ได้เขียน)
        · หน่วยคำถาม/สงสัย (081–084 + ทบทวน 085) · หน่วยร้านกาแฟ/ขนม/มารยาท (086–089 + ทบทวน 090)
        · เกมที่เล่นจริง: 081 say-the-sentence · 082 listen-and-pick-picture · 083 tap-the-picture · 084 say-the-sentence · 085 say-the-sentence + sound-memory ·
          086 scene · 087 say-it (ขนม — ภาพชัด) · 088 listen-and-pick-picture · 089 say-the-sentence · 090 scene + say-the-sentence
          (คำนามธรรม who/when/why/guess/maybe/think → เกมประโยค · ไม่ใช้ say-it กับคำนามธรรม)
        · ตรวจ: 1638 จุดผ่าน (90 บท · ชื่อ/สถานการณ์ไม่ซ้ำ S1–S3) · บท 001–080 และคำศัพท์ไม่เปลี่ยน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.2l): (A) tag ภาพคล้ายที่ยังขาด: vanilla/flavor/whipped cream ~ ไอศกรีม (look-alike-icecream) ·
          cafe/order/menu (ภาพร้านกาแฟ) · donut ~ bagel · curious/wonder/explain/think · curious ~ clue (แว่นขยาย) · how ~ maybe (เด็กยักไหล่) ·
          (B) 082 → say-the-sentence (คำถาม Why/How ตรงเป้าหน่วย) · ภาพ pudding ให้ชัด (ไว้ตอนเลือกภาพ)
  - [x] 13.3.2l บทเรียน Stage 3 บท 091–100 + tag ภาพคล้าย (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 · บทเรียน Stage 3 ครบ 100 บท (640 คำอยู่ในบทสอนครบ คำละ 1 บท · จำลองเกมรูปทุกบท 90,600 รอบ ภาพคล้ายชน 0 · แผนที่ 100 บทไม่ล้น · บัญชีจริงไม่ได้เขียน)
        · หน่วยวันหยุด/เที่ยว/เยี่ยมเพื่อน (091–094 + ทบทวน 095) · หน่วยหนูโตแล้ว (096–099 + ทบทวน 100)
        · เกมที่เล่นจริง: 091 say-the-sentence · 092 tap-the-picture · 093 scene · 094 say-the-sentence · 095 listen-and-pick-picture + say-the-sentence ·
          096 listen-and-pick-picture · 097 say-the-sentence (patient/again/last นามธรรม) · 098 tap-the-picture · 099 sound-memory · 100 say-the-sentence (096–097) + listen-and-pick-picture (098–099)
        · ข้อเสนอ 13.3.2k: 082 → say-the-sentence · tag ใหม่ look-alike-icecream (vanilla/flavor/whipped cream) · look-alike-cafe (cafe/menu/order) ·
          donut + look-alike-bread (~bagel) · look-alike-thinking (curious/wonder/explain/think) · look-alike-magnifier (curious/clue) · look-alike-shrug (how/maybe)
        · ตรวจ: บทเรียน 1820 จุดผ่าน (100 บท) · คำศัพท์ 6409 จุดผ่าน · media:check ผิดพลาด 0
        · ข้อสังเกตแชททดสอบ (ไม่บล็อก): 099 ชื่อ "พร้อมไปอนุบาลใหญ่" กับคำแปลการ์ด kindergarten "โรงเรียนอนุบาล (ชั้นก่อนประถม)" ใช้คำต่างกันเล็กน้อย
  - 13.3.3 บทสนทนา Stage 3 — แบ่ง: a–j บทละ 10 (001–100) · k สถานที่ที่เปิดใน Stage 3 (บ้าน bedtime · สวน · ร้านสะดวกซื้อ · ร้านกาแฟ) · แล้ว Mini Role-play
  - [x] 13.3.3a บทสนทนาบท 001–010 + ดูบทสนทนาจริงใน ui-preview (เนื้อหา + dev) — แชททดสอบผ่าน 2026-12-17 (รอบ 2 · console ไม่มี error · ตอบด้วย mock ผ่านครบ · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/03-preschool/<lesson>.json (โครงเดียวกับ Stage 2) · generator scratchpad s3/gen-dialogues-03.mjs + dialogues-03a-data.mjs
        · เทิร์นผู้เรียน = ประโยคสั้นของการ์ดในบท (text/คำแปล/คำอ่านตรงการ์ดทุกตัวอักษร · ไม่ซ้ำในบท · บททบทวนใช้คำของบทที่ทบทวน) 3–4 เทิร์น ·
          คำตอบอื่นต้องมีคำการ์ด (เช่น "i stretch", "stretch") · 7–9 เทิร์น · ตัวละคร: ครอบครัว + ครู Anna + Noah (เพื่อนร่วมชั้น)
        · คำอ่านตัวละคร: สไตล์เดียวกับประโยคสั้น Stage 3 (ไอ/ออน/ทู-เดย์ · คำการ์ด Stage 3 อ่านตรงการ์ด · put on = พุท-ออน) · ยังไม่มีเสียง/ภาพฉาก (13.3.4–5)
        · dev: /dev/ui-preview?dialogue=03-preschool/<บท> เล่นบทสนทนาจริงในหัวข้อบทสนทนา (บทที่บัญชีล็อกก็ทดสอบได้) · ไม่ใส่ = บทสนทนาตัวอย่างเดิม
        · ตรวจ: check-dialogues-03 603 เคสผ่าน (schema · loadLessonDialogue จริง · ตัวละครมีจริง · คำตอบหลัก = ประโยคการ์ด · คำตอบทุกแบบได้ 100) · tsc + lint ผ่าน
        · แชททดสอบรอบ 1: เนื้อหาผ่านทั้งหมด (กันพูดสลับ 0 · คำตอบสั้นไม่หลวม) · ไม่ผ่าน: ui-preview console error "encountered runtime data during prerendering"
          (await searchParams ระดับ page · Cache Components) → แก้: อ่าน searchParams ใน DialogueSection ที่ครอบ <Suspense> (docs migrating-to-cache-components) ·
          หัวข้อเป็น "บทสนทนาจริง: …" เมื่อใส่ ?dialogue= · โน้ตเดิมปรับให้บอกวิธีใช้ ?dialogue= · เพิ่ม accepted "picture", "desk", "line up please" · Come on = คัม-ออน
  - [x] 13.3.3b บทสนทนาบท 011–020 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ISSUES 0 · CROSS-PASS 0 · เล่น mock 011/014/018/020 ครบ · บัญชีจริงไม่ได้เขียน)
        · dialogues-03b-data.mjs · หลักเดียวกับ 13.3.3a · ตัวละคร: แม่ Emma · พ่อ Tom · ยาย Rose (011) · Leo (013–015) · Noah (014) · ครู Anna + Dr. Lee (018, 020)
        · 019 หมอฟันไม่มีตัวละคร (characters.json ไม่มีหมอฟัน) → แม่เป็นคนคุย · คำอ่านใหม่ใช้แบบเดียวกับประโยคสั้น S3 (เรน-นิ่ง, โก-อิ้ง, ชี, แฮนด์ส, ลิท-เทิ่ล)
        · ตรวจ: check-dialogues-03 1161 เคสผ่าน (บท 001–020) · บทสนทนา 001–010 ไม่เปลี่ยน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3c): 011 ประโยคการ์ด "ฉันดีใจเพราะเธอมา" พูดกับยาย (เด็กไทยไม่ใช้ "เธอ" กับผู้ใหญ่) → ให้คนที่มาเป็นเพื่อน Leo ·
          accepted เพิ่ม "i'm upset", "i'm bored", "i'm frustrated", "glad you came" (มีคำการ์ด · พูดเป็นธรรมชาติ)
  - [x] 13.3.3c บทสนทนาบท 021–030 + แก้ 011/012 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ISSUES 0 · CROSS-PASS 0 · เล่น mock 011/021/026/030 ครบ · บัญชีจริงไม่ได้เขียน)
        · dialogues-03c-data.mjs · หลักเดียวกับ 13.3.3a · ตัวละคร: ครู Anna + Noah (021) · แม่/พ่อ/Lily/Max · ยาย Rose (024) · Leo (025, 029)
        · ข้อเสนอ 13.3.3b: 011 คนที่มา = Leo (ไม่ใช่ยาย · ประโยคการ์ด "…เพราะเธอมา") · accepted เพิ่ม "i'm upset", "i'm bored", "i'm frustrated", "glad you came"
        · คำอ่านใหม่ตรงประโยคสั้น S3 (blocks บล็อกส์ · food ฟูด · he ฮี · our อาวร์ · room รูม · should ชูด · they เดย์ · try ทราย) —
          หมายเหตุ: blocks ในประโยคสั้น S3 = บล็อกส์ ต่างจากการ์ด S1 block "บลาก" (มีมาตั้งแต่ทำคำศัพท์ S3)
        · ตรวจ: check-dialogues-03 1795 เคสผ่าน (บท 001–030)
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3d): accepted แบบ "the X" ควรรับคำเดี่ยวด้วย (market, hook, garbage, dustpan, garage, drain …) ให้สม่ำเสมอกับบทก่อน ·
          เพิ่ม "it's delicious" (025), "i crack the eggs" (022) · 022 แปล omelet ใส่นม+ชีส → "ออมเล็ต" (ไม่บังคับ)
        · ข้อสังเกต (ไม่ทำในขั้นนี้ · ถามผู้ใช้ภายหลัง): คำอ่าน /ɑ/ การ์ด S1/S2 ใช้ "า" (block บลาก · box บากซ์ · clock คลาก) แต่ประโยคสั้น S3 ใช้ "็อ"
          (บล็อกส์ · ทอย-บ็อกซ์ · ท็อป) — ภายใน stage สม่ำเสมอ · ถ้าจะให้เหมือนกันทั้งโปรเจกต์ควรทำเป็นขั้นแยก
  - [x] 13.3.3d บทสนทนาบท 031–040 + แก้ 021–030 + คำอ่านตรงประโยคสั้น S3 (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ISSUES 0 · CROSS-PASS 0 · diff ไฟล์เดิมตรงรายการ · บัญชีจริงไม่ได้เขียน)
        · dialogues-03d-data.mjs · หลักเดียวกับ 13.3.3a · ตัวละคร: พ่อ/แม่/Lily · Leo (033) · ยาย Rose (037) · ครู Anna + Noah (035)
        · ข้อเสนอ 13.3.3c: accepted รับคำเดี่ยว (market, living room, garage, yard, roof, drawer, curtain, toy box, shampoo, rubber duck, drain,
          hair dryer, dustpan, bedroom, floor, hook, garbage) + "it's delicious" + "i crack the eggs" · 022 ไข่เจียว → ออมเล็ต
        · ตัวตรวจคำอ่านใหม่ (scratchpad audit-extra.mjs / audit-cards.mjs): คำอ่านในบทสนทนา S3 ต้องตรงกับคำในประโยคสั้นการ์ด S3 →
          แก้ EXTRA 10 คำ (that's แดทส์ · does ดัส · has แฮส · of อ็อฟ · that แดท · school สคูล · pretty พริท-ตี้ · carrots แคร์-ร็อทส์ · peaches พี-ชิซ …)
          + คำการ์ด S1/S2 15 คำที่ประโยคสั้น S3 อ่านต่าง (dad แดด · hot ฮ็อท · not น็อท · new นิว · socks ซ็อคส์ · cake เค้ก …) ใช้แบบ S3 →
          บทสนทนา 001–030 เปลี่ยนเฉพาะคำอ่านเทิร์นตัวละคร (+ accepted/คำแปล 022 ตามข้อเสนอ) · ทั้งสองตัวตรวจ = 0
        · ตรวจ: check-dialogues-03 2494 เคสผ่าน (บท 001–040)
        · ข้อสังเกตแชททดสอบ (ทำใน 13.3.3e): 034 "ant" / 038 "shell" คำเดี่ยวยังไม่ผ่าน (77) → เติมคำเดี่ยวให้สม่ำเสมอ
  - [x] 13.3.3e บทสนทนาบท 041–050 (ฟ้าฝน/ฤดูกาล/เสื้อผ้า · ของเล่น/เล่นสมมติ/เกม) + 034 "ant" / 038 "shell" (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ISSUES 0 · CROSS-PASS 0 · ui-preview 4/4 · บัญชีจริงไม่ได้เขียน)
        · dialogues-03e-data.mjs · ตัวละคร: แม่ (041, 044) · พ่อ (042, 043) · ครู Anna + Noah (045, 049) · Leo (046, 050) · Lily + Leo (047) · Lily (048)
        · เลือกการ์ดในบทเดียวกันที่ประโยคไม่ซ้ำโครงกัน (เลี่ยง "It's autumn now" คู่ "It's winter now" · "It's cold, so I wear a coat" คู่ "…I wear earmuffs")
        · EXTRA +53 คำ · คำการ์ด S1/S2 ใช้แบบ S3 เพิ่ม: book บุค · box บ็อกซ์ · four ฟอร์ · audit-extra / audit-cards = 0
        · ตรวจ: check-dialogues-03 3185 เคสผ่าน (บท 001–050) · ไฟล์เดิมเปลี่ยนแค่ 034, 038 (เพิ่ม accepted)
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3f): 045 เทิร์น 7 Noah ยังไม่มีหิมะ แต่ผู้เรียนตอบ "It's snowy" → ให้หิมะตกแล้ว ·
          043/045 เพิ่ม accepted "it's autumn" · รูปแปร "hide and go seek", "let's pretend", "let's stack", "let's knock it down" ·
          044 เทิร์น 3 "warm jacket" → "warm clothes"
  - [x] 13.3.3f บทสนทนาบท 051–060 (ซื้อของ/นับ/ร้านของเล่น/จ่ายเงิน · รถในเมือง/รถเมล์/ข้ามถนน/สถานที่) + ข้อเสนอ 13.3.3e (เนื้อหา) — แชททดสอบผ่าน 2026-12-17 (ISSUES 0 · CROSS-PASS 0 · ui-preview 4/4 · บัญชีจริงไม่ได้เขียน)
        · dialogues-03f-data.mjs · ตัวละคร: แม่ + Jake (051, 054) · แม่ (052, 056, 060) · พ่อ (053, 058) · Leo (055) · ยาย Rose (057) · พ่อ + แม่ (059)
        · ข้อเสนอ 13.3.3e ที่ทำ: 045 Noah "Let's pretend it's winter now. Look, it's snowing!" · 043/045 + "it's autumn" · 044 "warm clothes" ·
          050 + "let's pretend", "let's stack" · ไม่ทำ: "hide and go seek", "let's knock it down" (ไม่มีคำการ์ดตรงตัว → ผิดกติกา accepted)
        · EXTRA +36 คำ · คำการ์ด S1/S2 ใช้แบบ S3 เพิ่ม: grandma แกรนด์-มา · five ไฟฟ์ · audit-extra / audit-cards = 0
        · ตรวจ: check-dialogues-03 3880 เคสผ่าน (บท 001–060) · ไฟล์เดิมเปลี่ยนแค่ 043, 044, 045, 050
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3g): 055 Leo ให้ "two coins" แต่การ์ด "My coin" → ให้เหรียญเดียว · 056 "Nee-naw" (อังกฤษ) → "Wee-oo" ·
          accepted เพิ่ม: 053 "it's cheap"/"that's cheap"/"it's expensive" · 055 "it's in my pocket" · 058 "stay safe" · คำอ่าน shop ชาพ → ช็อป (แนว S3)
        · ⚠ ปัญหาโค้ด (ถามผู้ใช้): matchSpeech ให้ 85–94 เมื่อประโยค ≥4 คำต่างกันแค่คำตรงข้ามสั้นๆ (on/off, in/out, up/down, not)
          เช่น 057 "Let's get off the bus." ผ่านที่เทิร์น get on (92) · 042 "turn off the fan" · 044 "put down your hood" ·
          สแกนทั้งระบบเจอ 197 เคส (S2 17 · S3 180) → เสนอขั้นแยก: ตัดคะแนนเมื่อคำตรงข้ามคู่กันไม่ตรง
  - [x] 13.3.3f2 ตัวตรวจเสียง: คำกลับความหมายไม่ผ่าน (โค้ด · ผู้ใช้เลือกทำเป็นขั้นแยกก่อน 13.3.3g) — แชททดสอบผ่าน 2026-12-17
        (สแกนคำตรงข้าม 197 → 15 ซึ่งเป็นคำตอบที่ตั้งใจ/สคริปต์สร้างผิด 12 · regression 261,152 คู่ คำตอบถูกเสีย 0 · บัญชีจริงไม่ได้เขียน)
        · fuzzy-match.ts flipsMeaning(): ในประโยค ถ้าได้ยินคำตรงข้าม on↔off · in↔out · up↔down · open↔close (นับจำนวนคำ)
          หรือ not มี/ไม่มีไม่ตรงกับคำตอบ (don't/can't/isn't ขยายเป็น not อยู่แล้ว) → คะแนนไม่เกิน 70 · README speech อัปเดต
        · ตรวจ: สแกนสลับคำตรงข้าม/เติม-ตัด not ทุกเทิร์นผู้เรียน S2+S3 153 แบบ → ผ่าน 0 · accepted ทุกคำยัง 100 · cross-pass 0
          · check-dialogues-03 3880 · check-dialogues-02 1583 · place 61 · check-speech-f 5431 → ไม่ผ่าน 0 · spot 11 เคสถูกหมด
          (cannot / can not / do not = รูปเต็มของคำย่อ ยังผ่าน)
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3g): flipsMeaning เทียบแค่คำตอบที่คะแนนสูงสุด → คำตอบสั้นที่ไม่มี in/out
          ทำให้ "out the toy box" (027) · "out the living room" (026) · "blow in the candles" (S2 037) ผ่าน 85–87 → เทียบกับคำตอบหลักด้วย ·
          accepted ลำดับคำสลับ: "turn the fan on" · "put your hood up" · "put your gloves on" (ตอนนี้ 77)
  - [x] 13.3.3g บทสนทนาบท 061–070 (อาชีพ/สถานีดับเพลิง · วัน เวลา ปฏิทิน) + ข้อเสนอ 13.3.3f/f2 (เนื้อหา + โค้ด) — แชททดสอบผ่านรอบ 2 2026-12-17
        (ISSUES 0 · CROSS-PASS 0 · คำตรงข้ามที่ยังผ่าน 0 · regression 261,712 คู่ self-fail 0 · ui-preview ครบ · บัญชีจริงไม่ได้เขียน)
  - [x] 13.3.3h บทสนทนาบท 071–080 (เที่ยว/แคมป์/เมือง/เล่าเรื่อง · รูปทรง/ขนาด/ผิวสัมผัส/คำตรงข้าม) (เนื้อหา) — แชททดสอบผ่าน 2026-12-17
        (ISSUES 0 · CROSS-PASS 0 · regression 262,260 คู่ self-fail 0 · ui-preview 4/4 · บัญชีจริงไม่ได้เขียน)
        · dialogues-03h-data.mjs · ตัวละคร: ครู Anna (071) · ปู่ Joe (072) · แม่ (073, 075, 076) · ยาย Rose (074) · พ่อ (077, 079) · Lily (078) · ครู Anna + Noah (080)
        · การ์ดคู่ที่ประโยคต่างกันคำเดียว (thick/thin · left/right · square/triangle · tent/sleeping bag) ใช้ใบเดียวต่อบท
        · EXTRA +23 คำ · คำการ์ด S1/S2 ใช้แบบ S3 เพิ่ม: egg เอ็ก · stop สต็อป · visit วิซ-ซิท · audit = 0
        · ตรวจ: check-dialogues-03 5258 เคส (001–080) · สแกนคำตรงข้าม 195 แบบ ผ่าน 0 · ไฟล์เดิมไม่เปลี่ยน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3i): accepted เพิ่ม 072 "we went camping" (75) · 071 "i ate cotton candy" ·
          074 "guess what happened" / "i took a photo" / "today was special" · 075 "i saw a ferris wheel" / "i saw a stop sign" ·
          076 "it's a rectangle" / "it's a diamond" / "it's an oval" / "the egg is oval" / "i drew a heart" · 078 "it's smooth" · 079 "the park is near" ·
          074 คำแปลการ์ด "ให้เธอดู" พูดกับยาย → เปลี่ยนคนฟังเป็น Lily · 076 เทิร์น 7 แม่ถามแบบอดีต "What did you draw for Dad?"
  - [x] 13.3.3i บทสนทนาบท 081–090 (คำถาม/ทำไม/เครื่องใช้/ทายปริศนา · ร้านกาแฟ/ขนม/ไอศกรีม/มารยาท) + ข้อเสนอ 13.3.3h (เนื้อหา) — แชททดสอบผ่าน 2026-12-17
        (ISSUES 0 · CROSS-PASS 0 · "I'd like …" สลับกันสูงสุด 65 · regression 262,812 คู่ self-fail 0 · ui-preview 4/4 · บัญชีจริงไม่ได้เขียน)
        · dialogues-03i-data.mjs · ตัวละคร: แม่ (081, 083, 087) · พ่อ (082) · ปู่ Joe (084) · ครู Anna + Noah (085) · พ่อ + Chloe (086) ·
          Chloe (088) · แม่ + Max (089) · Lily (090)
        · ประโยค "I'd like …, please." ต่างกันคำเดียว (086–088, 090) → cross-pass ผ่านตัวตรวจ (ไม่ถึง 80)
        · ข้อเสนอ 13.3.3h ทำครบ: accepted 13 คำ (071, 072, 074, 075, 076, 078, 079) · 074 ผู้ฟังรูปเป็น Lily · 076 แม่ถาม "What did you draw?"
        · EXTRA +27 คำ · audit = 0 · ตรวจ: check-dialogues-03 5948 เคส (001–090) · สแกนคำตรงข้าม 208 แบบ ผ่าน 0
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.3j):
          ก) โค้ด: 081 "i have no idea" ผ่าน 91 → flipsMeaning นับ "no" ด้วย (คำตอบหลักไม่มี no/not แต่ได้ยิน no) · เช็ก "No, thank you" · "no salad"
          ข) "I'd like X" ไม่มี please ได้ 63–70 → accepted "i'd like X" / "X please" (086–088, 090) ·
          ค) คำแปลการ์ด S3 ลงท้าย ค่ะ 11 ใบ / ครับ 5 ใบ (tea lemonade smoothie hot-chocolate cupcake croissant brownie pudding cone vanilla cherry ·
             donut pie bagel scoop chocolate) → ตัดคำลงท้ายให้เป็นกลาง แล้ว sync คำแปลเทิร์นผู้เรียน · ง) 089 Max พูดถึงช้อนตัวเอง ·
          จ) accepted: 089 "don't slurp your soup" / "please don't slurp" · 090 "take a sip" / "can i have seconds" · 082 "why does it float/melt" ·
             083 "it needs a new battery" · 087 "can i have candy" · 088 "i'd like a cherry" · (แจ้ง) 090 "give a little sip" ผ่าน 85 (give/take ไม่อยู่ในคู่ตรงข้าม)
        · dialogues-03g-data.mjs · ตัวละคร: พ่อ (061, 068, 069) · ครู Anna + Noah (062, 064, 065) · ครู Anna (063) · แม่ (066, 067, 070)
        · fuzzy-match.ts: matchSpeech เทียบ flipsMeaning กับคำตอบหลัก (accepted[0]) ด้วย เมื่อคำตอบหลักเป็นประโยค →
          "out the toy box" / "blow in the candles" ไม่ผ่าน (70) · คำตอบสั้นที่ตัด not ได้ ("no salad") ยังผ่าน (allowDroppedNot)
        · ข้อเสนอ 13.3.3f: 055 ราคา four dollars + ทอน "one coin" · 056 "Wee-oo" · accepted 053 it's/that's cheap, it's expensive ·
          055 it's in my pocket · 058 stay safe · shop ช็อป · ข้อเสนอ f2: 042 turn the fan on · 044 put your gloves on / put your hood up
        · EXTRA +51 คำ · คำการ์ด S1/S2 ใช้แบบ S3 เพิ่ม: shop ช็อป · happy แฮป-ปี้ · firefighter ไฟร์-ไฟ-เท่อร์ · sick ซิค · audit = 0
        · ตรวจ: check-dialogues-03 4571 เคส (001–070) · สแกนคำตรงข้าม 179 แบบ ผ่าน 0 · check-dialogues-02 / place / check-speech-f ไม่ผ่าน 0
        · แชททดสอบรอบ 1 ไม่ผ่าน: S2 037 "blow in the candles" ยัง 87 (คำตอบหลัก "Blow candles!" ไม่มี in/out) → เพิ่ม flipsTurn:
          คำในคู่ตรงข้ามที่ไม่มีในคำตอบไหนของเทิร์น แต่คำคู่ของมันมี = กลับความหมาย (≤70) · 012 "breathe in" ยังผ่าน (อยู่ในคำตอบ) ·
          + ข้อเสนอ: 065 เทิร์น 5 "What is he holding?" · 062 + "she's wearing a uniform" · ตรวจซ้ำ 4573 เคส / สแกน 179 / speech-f 5571 → 0
  - [x] 13.3.3j บทสนทนาบท 091–100 (วันหยุด/จัดกระเป๋า/สวน/เยี่ยมบ้านเพื่อน · ทำเองได้/ผลัดกัน/ช่วยงานบ้าน/พร้อมไปอนุบาล) + ข้อเสนอ 13.3.3i ก–จ (เนื้อหา + โค้ด) — แชททดสอบผ่าน 2026-12-17
        (ข้อ 1–6 ผ่าน · เล่นครบ 091–100 console ไม่มี error · "i have no idea" 70 · "i don't know the answer" 70 · คำตอบใหม่ไม่ผ่านเทิร์นอื่น · บัญชีจริงไม่ได้เขียน)
        · dialogues-03j-data.mjs · ตัวละคร: ครู Anna + Noah (091, 097, 100) · แม่ (092, 098, 099) · พ่อ + Leo (093) · แม่ + Leo (094, 095) · พ่อ (096)
        · การ์ดที่ประโยคต่างกันคำเดียวใช้ใบเดียวต่อบท (soccer/basketball/piano · sleepover/playdate · monkey bars/jungle gym · doorbell/ring · swap/trade ·
          write my name/write the number five)
        · ก) fuzzy-match.ts flipsMeaning: ได้ยิน "no" แต่คำตอบไม่มี no/not = กลับความหมาย (≤70) → 081 "i have no idea" ไม่ผ่าน (70) ·
          ดูคำที่ได้ยินจริง (spoken) เพราะ know → no ในคำพ้องเสียง ("I know the answer" ยัง 100) · ตัด no ทิ้งไม่นับ ("Oh no, …") ·
          "No, thank you" / "no salad" (คำตอบหลักมี not) ยังผ่าน · README speech อัปเดต
        · ข) accepted "i'd like X" / "X please" (086–088, 090) · ค) คำแปลประโยคสั้นการ์ด S3 ตัด ค่ะ/ครับ 16 ใบ (เช่น ขอน้ำมะนาวหน่อย ·
          ขอโดนัทหนึ่งชิ้น · ขอสองก้อน) → เทิร์นผู้เรียน 086–090 sync ตามการ์ด · ง) 089 Max "Oh, my spoon is so full. The soup is going to fall!" ·
          จ) accepted 082 why does it float/melt · 083 it needs a new battery · 087 can i have candy · 088 i'd like a cherry ·
          089 don't slurp your soup / please don't slurp · 090 take a sip / can i have seconds · (ไม่แก้) 090 "give a little sip" 85 — give/take ไม่อยู่ในคู่ตรงข้าม
        · EXTRA +17 คำ (bean click drawing gets graduation hundred i'll line missed notebook plates smart squares staying talk their tight) · audit = 0
        · ตรวจ: check-dialogues-03 6680 เคส (001–100) · สแกนคำตรงข้าม 244 แบบ ผ่าน 0 · cross-pass 0 · check-dialogues-02 1583 · check-speech-f 6004 →
          ไม่ผ่าน 0 · self-match การ์ด S1–S3 + คำตอบบทสนทนาทุกตัว 4797 รายการ ได้ 100 หมด (มี no/know 19) · tsc + lint ผ่าน
        · ไฟล์เดิมที่เปลี่ยน: บทสนทนา 082, 083, 086–090 · content/vocab/03-preschool.json (phrase.th 16 ใบ)
        · ข้อสังเกตแชททดสอบ (ไว้ 13.3.3k): 094 "a cake" ได้ 35 — เพิ่มไม่ได้ (accepted ต้องมีคำการ์ด bring) · 093 คำอ่าน Hop ฮาพ (การ์ด S1/S2) vs hopscotch ฮ็อพ-สก็อช → ใช้แบบ S3
        · ถัดไป: 13.3.3k บทสนทนาสถานที่ที่เปิดใน Stage 3 → Mini Role-play
  - [x] 13.3.3k บทสนทนาสถานที่ที่เปิดใน Stage 3 (6 หัวข้อ) + ดูใน ui-preview (เนื้อหา + dev) — แชททดสอบผ่าน 2026-12-17
        (ข้อ 1–7 ผ่าน · เล่นจบ 6 หัวข้อ · พูดผิดเทิร์นสูงสุด 29 · slug ผิด/../ ได้บทตัวอย่าง · บัญชีจริงไม่ได้เขียน)
        · home/bedtime (ยาย Rose + พ่อ) · park/playground (Leo) · park/animals-in-the-park (Olivia) · store/find-items + store/pay-at-the-counter (Jake) ·
          cafe/order-a-drink (Chloe) · dialogues-03k-data.mjs (PLACE_DIALOGUES ใน gen-dialogues-03.mjs)
        · เทิร์นผู้เรียน = ประโยคสั้นของการ์ด S3 (เหมือนบทสนทนาในบท · accepted มีคำการ์ด) · ตัวละครเป็นคนประจำของสถานที่ทุกตัว · ยังไม่มีเสียง (13.3.5)
        · ไม่ทำ cafe/the-usual: ต้องเป็นคนคุ้นหน้ากับ Chloe ก่อน แต่ร้านกาแฟพูดได้ตั้งแต่ Stage 5 → ทำพร้อมเนื้อหา Stage 5
        · dev: /dev/ui-preview?dialogue=place/<สถานที่>/<หัวข้อ> (ไม่บันทึกผล ไม่นับความสนิท) · i18n realDialogueNote th/en บอกวิธีใช้
        · ข้อสังเกต 13.3.3j: คำอ่าน hop → ฮ็อพ (แบบ S3 ตรง hopscotch) → บท 093 เปลี่ยนคำอ่านเทิร์น 5 · "a cake" (094) เพิ่มไม่ได้ (ไม่มีคำการ์ด bring)
        · EXTRA +4 (olivia pop shh hop) · audit = 0
        · ตรวจ: check-place-dialogues 8 ไฟล์ 235 เคส · place-scan (ตรงการ์ด · คำการ์ดใน accepted · คำตรงข้าม · cross-pass) 332 เคส ·
          check-dialogues-03 6680 · self-match 4865 → ไม่ผ่าน 0 · tsc + lint ผ่าน · ui-preview 6 หัวข้อ 200
        · ข้อเสนอแชททดสอบ (ทำขั้นถัดไป): cafe เทิร์น 3 "Here you go. Take your time!" · cafe เทิร์น 1 "สวัสดีค่ะ ยินดีต้อนรับนะคะ เชิญนั่งเลยค่ะ" ·
          store/pay เทิร์น 1 ตัด "Is that all?" · grass แกรส vs grasshopper กราส-ฮ็อพ-เพ่อร์ → ใช้แบบการ์ด S3
        · ถัดไป: Mini Role-play Stage 3 (ตาม spec) → 13.3.4 ภาพ → 13.3.5 เสียง
  - 13.3.6 Mini Role-play Stage 3 (ผู้ใช้เลือก 2026-12-17 "คำถามต่อการ์ด") — a โค้ด · b–f rolePlay การ์ดขั้นละ 20 บท (ใช้ประโยคตัวละครจากบทสนทนาได้ ~350 ใบ) + ใส่เกมในบท
  - [x] 13.3.6a เกม mini-role-play + field rolePlay ของการ์ด (โค้ด · ขั้นเสี่ยง — ผู้ใช้ tag before-13.3.6a แล้ว) — แชททดสอบผ่าน 2026-12-17
        (8/8 · ฉาก 2/2 + ล้างกระดาน · ตอบการ์ดอื่น 0–5% · XP 10/5/0 ตรง · โหมดกดเลือกทั้ง not-allowed/ไม่มี SR · เกมเดิมปกติ · จอ 390px ปุ่ม ≥ 44px)
        · vocab.schema rolePlay { characterId, en, th, thaiPhonetic, acceptedAnswers } (ไม่บังคับ · ต้องมี phrase) · vocab-cards.server ตรวจตัวละครมีจริง (ไม่มี = throw) +
          ส่งชื่อตัวละคร → VocabCardData.rolePlay.speaker · registry needsRolePlay + "mini-role-play" (SPEAK · Stage 3 · ภาพ · ไม่จับเวลา) ·
          playableGameWords / wordsForGame ข้ามการ์ดที่ไม่มี rolePlay (หน้าบท/server/มินิเกมใช้กติกาเดียวกัน) · answer-log นับเป็นเกมประโยค
        · features/games/mini-role-play: ฉากละ 2–3 การ์ด (sceneSizes 8 = 3/3/2 · 4 = 2/2 · ไม่มีฉาก 1 ใบ) · รอบ = bubble ตัวละคร (ภาพการ์ดเป็นใบ้) →
          SpeechCheck ประโยคสั้นของการ์ด (accepted = rolePlay.acceptedAnswers · required คำการ์ด) → bubble ผู้เรียน + ป้ายผล · ฉากใหม่ล้างกระดาน ·
          ไมค์ใช้ไม่ได้ = กดเลือกรูป (SpeakChoice) · ผล correct/retried/missed แบบเกมพูดอื่น · i18n names/instructions/rolePlayScene/rolePlayLog th/en
        · dev: ui-preview "ลองเกมจริง" → บทบาทสมมติสั้น (การ์ด S1 milk ball dog cat + rolePlay ตัวอย่าง · 2 ฉาก × 2) · spec "ข้อมูลคำศัพท์" เพิ่ม rolePlay
        · ยังไม่มีบทไหนใช้เกมนี้ (lesson.games) → เนื้อหาจริงใน 13.3.6b–f · เสียงตัวละครใน 13.3.5
        · ตรวจ: sceneSizes 0–20 · playableGameWords · schema (rolePlay ไม่มี phrase = ไม่ผ่าน) · โหลดการ์ด S3 ปกติ · tsc + lint ผ่าน · ui-preview / /th / /th/games 200
        · ข้อเสนอ 13.3.3k (cafe/store/grass) ย้ายไป 13.3.6b (ขั้นนี้ไฟล์เกิน 10)
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.6b): ก) ป้ายผู้เรียนแยก "ลองใหม่แล้วผ่าน" กับผ่านครั้งแรก · ข) bubble ผู้เรียนในเกมไม่แสดงกล่องภาพฉาก ·
          ค) โหมดกดเลือกซ่อนภาพการ์ดใน bubble ตัวละคร (ไม่งั้นเฉลย) · ง) (ไม่บังคับ) คำตอบสั้นแนะนำประโยคเต็มแบบบทสนทนา ·
          ฉ) แจ้ง: เปิด /th/games ค้าง ตัวนับเวลาเรียนเดิน (~4 นาที ลงบัญชีจริง — พฤติกรรมเดิม)
  - [x] 13.3.6b rolePlay การ์ดบท 001–020 + เกมในบท + ข้อเสนอ 13.3.6a / 13.3.3k (เนื้อหา + โค้ด) — แชททดสอบผ่านรอบ 2 2026-12-17 (11 จุดตรงไฟล์จริง · 388/388 · ข้ามการ์ด 0/2716 · บททบทวน 0/12028 · บัญชีจริงไม่ได้เขียน)
        · roleplay-03a-data.mjs + gen-roleplay-03.mjs (คำอ่านจากพจนานุกรมเดียวกับบทสนทนา · แทรก "rolePlay" ใต้ "phrase" ของการ์ด) · การ์ดสอน 128 ใบ
          · ประโยคตัวละครเข้าใจได้เอง (เกมสุ่มลำดับ) · การ์ดที่พูดกับผู้ใหญ่แต่คำแปลมี "เธอ" ให้คนฟังเป็นเด็ก (because → Leo · heartbeat → Lily · scale → Max)
        · lesson.games บท 001–020 ต่อท้าย "mini-role-play" → เกมสลับตามบทเปลี่ยน (7 เกม: บท 7, 14, 20 เล่นเกมนี้ · บท 1–6 เกมเดิม) ·
          การ์ด S3 ยังไม่มีภาพ → เกมยังข้ามในบทจริงจนถึง 13.3.4 (เหมือนเกมรูปอื่นของ S3)
        · ข้อเสนอ 13.3.6a: ก) ป้าย "ลองใหม่แล้วผ่าน {score}%" (resultPassedRetry) · ข) bubble ผู้เรียนในเกมไม่มีกรอบภาพฉาก ·
          ค) โหมดกดเลือกรูป: bubble ตัวละครไม่แสดงภาพ — DialogueBubble props showScene / retried (บทสนทนาเดิมไม่เปลี่ยน) · ง) ไม่ทำ (คำตอบสั้นในเกมพอแล้ว)
        · ข้อเสนอ 13.3.3k: cafe เทิร์น 1 "สวัสดีค่ะ ยินดีต้อนรับนะคะ เชิญนั่งเลยค่ะ" · เทิร์น 3 "Here you go. Take your time!" ·
          store/pay เทิร์น 1 "Next, please! Let me scan that for you." · grass กราส (บทสนทนา 039, 098 + animals-in-the-park เปลี่ยนตาม)
        · EXTRA +46 คำ · audit = 0 · ตรวจ: check-roleplay-03 (rolePlay ครบ · คำการ์ดใน accepted · พูดเองได้ 100 · คำตรงข้าม · คำตอบการ์ดอื่นในบท
          รวมบททบทวน 32 ใบ ไม่ผ่าน) 16,876 เคส · check-dialogues-03 6680 · place 235 + 332 · self 4865 · speech-f 6072 · S2 1583 → ไม่ผ่าน 0 · tsc + lint ผ่าน
        · ไฟล์ตรวจอ่านง่าย: scratchpad roleplay-13.3.6b.md (ตาราง ตัวละครพูด → ผู้เรียนตอบ)
        · แชททดสอบรอบ 1: โค้ดผ่านทุกข้อ · matchSpeech 388/388 · ข้ามการ์ดผ่านผิด 0/2716 (บท) 0/12028 (บททบทวน) · เนื้อหาแก้ 11 จุด: cover "What do you tell him?" ·
          best-friend "Are we friends?" · argue คำแปล · t-shirt/sneakers/toast/hurry ถามเป็นกิจวัตร (every morning) · whiteboard "Where is Ms. Anna writing?" ·
          thermometer "What do I need?" · dentist "Who do you see today?" · show-and-tell คำแปล · ไม่แก้: heartbeat "เธอ" (คำแปลมาจากการ์ด — Lily เป็นเด็ก ไม่ผิดกติกา) ·
          ข้อสังเกตการ์ด (ไว้ทำภายหลัง ถามผู้ใช้): shorts "I wear shorts today." → "I'm wearing shorts today." · glad "I'm glad you came."
  - [x] 13.3.6b2 แก้ประโยค/คำแปลการ์ด 3 ใบ (ผู้ใช้สั่ง 2026-12-18 · เนื้อหา) — แชททดสอบผ่าน 2026-12-18
        (5/5 · ความหมายตรงข้าม 65–70 ไม่ผ่าน · rolePlay 390/390 · ข้ามการ์ดผ่านผิด 0 · บัญชีจริงไม่ได้เขียน)
        · shorts "I'm wearing shorts today." · glad "I'm glad you came." / "ดีใจจังที่เธอมา" · shiny คำแปล "ฟันฉันเงาวับเลย"
        · ประโยคเดิมยังเป็นคำตอบที่รับได้ ("i wear shorts" · "i'm glad because you came") · บทสนทนา 002, 011, 019 เปลี่ยนตามการ์ด
        · คำถามของ shorts ปรับให้ตรงคำตอบ: บท 002 "It's hot outside! What are you wearing today?" · rolePlay "It's hot today. What are you wearing?"
        · ตรวจ: rolePlay 16,960 · บทสนทนา 6684 · คำตรงข้าม 245 · self 4867 · speech-f 6074 → ไม่ผ่าน 0 · tsc + lint ผ่าน
  - [x] 13.3.6c rolePlay การ์ดบท 021–040 + เกมในบท (เนื้อหา) — แชททดสอบผ่านรอบ 2 2026-12-18
        (คำอ่าน 1,778 ประโยคตรงกัน · matchSpeech 798/798 · ข้ามการ์ดผ่านผิด 0/5586 + 0/24738 · บัญชีจริงไม่ได้เขียน)
        · roleplay-03b-data.mjs · การ์ดสอน 128 ใบ (รวม 256/640) · lesson.games บท 021–040 ต่อท้าย "mini-role-play" → บท 21, 28, 35 (ทบทวน) เล่นเกมนี้
          · การ์ดยังไม่มีภาพ → ข้ามจนถึง 13.3.4
        · หลักเดิม: คำถามเข้าใจได้เอง · ประโยคการ์ดตอบคำถามตรงๆ · สัตว์ = ปู่ Joe/พ่อ/ครู Anna ถามแบบทายสัตว์ ("What animal can …?")
        · EXTRA +28 คำ · audit = 0 · ตรวจ: check-roleplay-03 บท 001–040 (รวมบททบทวน) 34,690 เคส · บทสนทนา 6684 · self 4867 → ไม่ผ่าน 0 · tsc + lint ผ่าน
        · แชททดสอบรอบ 1: เนื้อหาเข้ากันครบ 128 · matchSpeech 408/408 · ข้ามการ์ดผ่านผิด 0 · ไม่ผ่าน: คำอ่าน climb/trees/flower ไม่ตรงประโยคการ์ด →
          เพิ่มตัวตรวจ audit-phonetic.mjs (ทุกคำใน rolePlay/บทสนทนา เทียบประโยคการ์ด S3 ทีละพยางค์) เจอเพิ่ม broken carry pizza medicine sandwich pay → แก้ครบ
          (บทสนทนา 041, 052, 054, 087 + rolePlay upset, strong เปลี่ยนคำอ่าน) · ปรับคำถาม hot-dog, whisk, crocodile ·
          ไม่แก้: สถานที่ home (S2) ใช้คำอ่านแบบ Stage 2 ตามเนื้อหา S2
  - [x] 13.3.6d rolePlay การ์ดบท 041–060 + เกมในบท (เนื้อหา) — แชททดสอบผ่านรอบแรก 2026-12-18
        (คำอ่าน 1,906 ประโยคตรงกัน · matchSpeech 435/435 · ข้ามการ์ดผ่านผิด 0/3045 + 0/13485 · get on/off, cash/card ไม่สลับกัน · บัญชีจริงไม่ได้เขียน)
        · roleplay-03c-data.mjs · การ์ดสอน 128 ใบ (รวม 384/640) · การ์ดที่เป็นคำถาม/คำสั่ง = ตัวละครพูดนำให้ผู้เรียนต้องพูดประโยคนั้น ·
          คำแปลมี "เธอ" (wand, twenty, borrow) คุยกับเด็ก (Leo, Noah)
        · EXTRA +20 คำ · audit-phonetic = 0 (จับ magic แม็จ-จิค ได้ก่อนส่ง) · ตรวจ: check-roleplay-03 บท 041–060 (รวมบททบทวน) 18,842 เคส ·
          บทสนทนา 6684 · self 4867 → ไม่ผ่าน 0 · tsc + lint ผ่าน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.6e): ambulance "Is the ambulance slow?" · season "Look outside! The leaves are red. Ask me a question!" ·
          gas-station คำแปล "รถต้องเติมน้ำมันแล้ว" · icicle Max ไม่เรียกผู้เรียนว่า "หนู" · driver ถามว่าคนขับเป็นยังไง (เดิมถามว่าใคร)
  - [x] 13.3.6e rolePlay การ์ดบท 061–080 + เกมในบท + ข้อเสนอ 13.3.6d (เนื้อหา) — แชททดสอบผ่านรอบแรก 2026-12-18
        (คำอ่าน 2,034 ประโยคตรงกัน · matchSpeech 440/440 · ข้ามการ์ดผ่านผิด 0/3080 + 0/27125 · left/right, thick/thin, He/She ไม่สลับกัน · บัญชีจริงไม่ได้เขียน)
        · roleplay-03d-data.mjs · การ์ดสอน 128 ใบ (รวม 512/640) · บท 071–074 ตัวละครถามเป็นอดีต · คำแปลมี "เธอ" (show) คุยกับ Leo
        · ข้อเสนอ 13.3.6d ทำครบ 5 ใบ: ambulance · season · gas-station (คำแปล) · icicle (คำแปล) · driver "How is the driver?"
        · EXTRA +27 คำ · audit-phonetic = 0 · ตรวจ: check-roleplay-03 บท 041–080 (รวมบททบทวน) 37,898 เคส · บทสนทนา 6684 · self 4867 → ไม่ผ่าน 0 · tsc + lint ผ่าน
        · ข้อเสนอแชททดสอบ (ทำใน 13.3.6f): forget "Do you have your hat?" · ferris-wheel "What big wheel did you see at the theme park?" ·
          calendar "How many days until your party?" (until อัน-ทิล) · rescue "The firefighter is here! What does she do?" ·
          farmer: ผู้ใช้ให้คง "ชาวนา" ถ้ามีภาพ (2026-12-18) → ค้น Pixabay เจอภาพตรง จึงคงคำแปล · rolePlay "He grows rice in the field." · searchQuery "rice farmer" ·
          ภาพที่เลือกไว้สำหรับ 13.3.4: 10386202 (ผู้ชายดำนา) · สำรอง 9939844 (ผู้ชายยืนในนาข้าว), 1822581 (ไถนากับควาย)
  - [x] 13.3.6f rolePlay การ์ดบท 081–100 + เกมในบท + ข้อเสนอ 13.3.6e + farmer (เนื้อหา) — แชททดสอบผ่านรอบแรก 2026-12-18 · Mini Role-play Stage 3 ครบ
        (คำอ่าน 2,162 ประโยคตรงกัน · matchSpeech 442/442 · ข้ามการ์ดผ่านผิด 0/3094 + เฉพาะคู่ chocolate ที่รู้แล้ว 2/27342 — แชททดสอบเห็นด้วยว่าไม่แก้โค้ด ·
        ข้อเสนอ soccer, ring ใส่ตามข้อความของแชททดสอบก่อน commit · บัญชีจริงไม่ได้เขียน · ถัดไป: 13.3.4 ภาพ Stage 3)
        · roleplay-03e-data.mjs · การ์ดสอน 128 ใบ → rolePlay Stage 3 ครบ 640/640 · เกม mini-role-play อยู่ครบ 100 บท (เล่นจริงเมื่อมีภาพ 13.3.4)
        · ข้อเสนอ 13.3.6e ทำครบ: forget · ferris-wheel · calendar (until อัน-ทิล) · rescue
        · ข้อยกเว้นที่รู้แล้ว: การ์ด chocolate (ไอศกรีม) พูด "I'd like hot chocolate, please." ผ่าน 88 (เกินมาหนึ่งคำ — ความยืดหยุ่นเดิมของตัวตรวจ) ·
          ทางกลับกัน 70 ไม่ผ่าน → ไม่แก้โค้ด (กระทบคะแนนทั้งระบบ)
        · EXTRA +8 คำ · audit-phonetic = 0 · ตรวจ: check-roleplay-03 บท 061–100 (รวมบททบทวน) 38,162 เคส · บทสนทนา 6684 · self 4867 → ไม่ผ่าน 0 · tsc + lint ผ่าน
  - 13.3.4 ภาพคำศัพท์ Stage 3 (640 คำ) — Claude เลือกจาก Pixabay (หลักเดียวกับ 13.2.4: ภาพดีที่สุด · ไม่มีตัวหนังสืออังกฤษ · เลี่ยงภาพคล้าย ·
        เพศคนในภาพตรงเสียง · ภาพ Pixabay เดียวกันห้ามใช้ซ้ำสองคำ) ทีละหน่วย (บทสอน 4 บท = 32 คำ) · a–t ·
        เครื่องมือ scratchpad: pix.mjs (บันทึกผ่าน /api/dev/images · กันภาพซ้ำ) · pixm.mjs (หลายคำค้นในแผ่นเดียว) · contact.mjs (แผ่นรวมภาพที่บันทึกจริง ตรวจก่อนส่ง) ·
        apply-meta.cjs (แก้ voice/tag เฉพาะบรรทัด)
        · หมายเหตุ: เกมในบท S3 ที่หมุนมาถึงตอนนี้ต้องใช้เสียงทั้งหมด → ยังข้ามจนถึง 13.3.5 · ภาพเห็นที่การ์ดคำในส่วนเรียน
  - [x] 13.3.4a ภาพบท 001–004 (32/32 คำ) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · ไม่มีภาพซ้ำใหม่ · บัญชีจริงไม่ได้เขียน)
        · 001: alarm นาฬิกาปลุกแดงกำลังดัง · get-up ภาพวาดเด็กชายนั่งขอบเตียงจะลุก (หาว → +look-alike-yawn) · stretch ภาพวาดเด็กชายบิดขี้เกียจบนเตียง
          (voice female → male) · slippers สลิปเปอร์เด็กสีชมพู · bathroom ห้องน้ำมีชักโครก+อ่างล้างมือ · mirror เด็กหญิงชุดแดงส่องกระจกไฟรอบ ·
          shower ฝักบัวน้ำไหลในห้องน้ำขาว · sleepy เด็กเล็กขยี้ตา
        · 002: get-dressed ภาพวาดเด็กชายดึงเสื้อสวม (+look-alike-sweater-shirt) · t-shirt เสื้อยืดขาววางราบ · shorts เด็กชายกางเกงขาสั้นแดงพื้นขาว ·
          jeans ภาพวาดกางเกงยีนส์ · sneakers รองเท้าผ้าใบหุ้มข้อแดง (ไม่มีโลโก้) · shoelace ภาพวาดรองเท้าเชือกแดงยังไม่ผูก
          (ภาพเด็กผูกเชือกที่เลือกก่อน ใช้กับ put-on S2 แล้ว — เครื่องมือกันซ้ำ) · closet ตู้เสื้อผ้าเปิด · hanger ภาพวาดไม้แขวนเสื้อไม้
        · 003: breakfast โต๊ะอาหารเช้า ไข่ดาว แพนเค้ก แก้ว (+look-alike-egg, -bread, -drink) · toast ขนมปังในเครื่องปิ้ง · butter เนยในฟอยล์ ·
          jam ขวดแยมสตรอว์เบอร์รี (+look-alike-strawberry) · honey น้ำผึ้งหยดลงขวด · oatmeal ข้าวโอ๊ตหน้ากล้วย (+look-alike-banana) ·
          sausage ไส้กรอกบนจาน · mug แก้วมัคสองใบพื้นขาว
        · 004: teacher ครูผู้หญิงนั่งเล่นอูคูเลเลกับเด็ก · classmate เด็กอนุบาลนั่งเรียงกันในห้อง · hurry เด็กชายสะพายเป้วิ่ง (voice female → male · +look-alike-bag) ·
          late ภาพวาดผู้หญิงวิ่งแข่งกับนาฬิกา (voice male → female) · early พระอาทิตย์ขึ้นเหนือทุ่งหมอก · bus-stop ภาพวาดศาลาที่พักรถเมล์ ·
          gate ประตูรั้วไม้ในสวน · ready เด็กชายสะพายเป้พร้อมไปโรงเรียน (+look-alike-bag)
        · media:check ผิดพลาด 0 (ภาพขาด 608 = 640 − 32 · คำเตือน >60 KB door/grass เป็นของเดิม) · ภาพที่บันทึกตรวจด้วยแผ่นรวมแล้วตรงคำครบ 32
        · แชททดสอบรอบ 1: ผ่านแบบมีข้อแนะนำ → early ทิวทัศน์พระอาทิตย์ขึ้น (ชน sunrise/morning/sun) → ภาพวาดสัญลักษณ์ตื่นนอนกับนาฬิกาปลุก+ดวงอาทิตย์
          (ใกล้สุดที่หา "ตื่นเช้า" ได้ · +look-alike-in-bed) · gate ประตูไม้ดูเป็นรั้ว → ภาพวาดประตูเหล็กคู่ระหว่างเสาหิน · tag look-alike-fence (gate, fence) ·
          hurry/late คนวิ่ง → tag look-alike-run (hurry, late, run S1) · ข้อสังเกตที่แก้ด้วย: sausage → ไส้กรอกทอดในกระทะ (ตรงประโยคตัวอย่าง) ·
          classmate → ภาพวาดเด็กชาย-หญิงชุดนักเรียนเดียวกัน (ภาพเด็กหญิงสองคนที่หาเจอเป็นภาพปก Stage 5 — เครื่องมือกันซ้ำ) ·
          ไม่แก้: t-shirt (หาเสื้อลายดาวที่ไม่มีของอื่นปนไม่เจอ) · sneakers (โลโก้ถูกเชือกบังเกือบหมด) ·
          เจอของเดิม (ไม่ใช่ขั้นนี้): ภาพปก stage-03-preschool ไฟล์เดียวกับ build (S2) · ลบไฟล์เก่าที่ไม่ได้ใช้ 4 ไฟล์ (ยังไม่เคย commit)
        · แชททดสอบรอบ 2: ผ่าน · แก้ตามข้อแนะนำก่อน commit: sausage.v2 ขาวซีด (อาจอ่านเป็นขนมปัง) → ไส้กรอกสีน้ำตาลทอดในกระทะ (sausage.v3) ·
          early searchQuery → "wake up early alarm sun" (ตรงภาพ) · ข้อสังเกตรับได้: ประโยคตัวอย่าง early เป็นเรื่องมาก่อนเวลา แต่ภาพตรงวลีการ์ดเรื่องตื่นเช้า ·
          หน้าบท S3 ยังล็อกในบัญชีจริง → แชททดสอบจำลองกรอบการ์ด 4:3 แทน (ตัดขอบนิดเดียว ดูรู้เรื่อง)
  - [x] 13.3.4a2 หน้า dev เปิดบทจริงทุก Stage ทุกบท (โค้ด · ผู้ใช้ขอ 2026-12-20 ให้แชททดสอบดูได้ทุกบท) — แชททดสอบผ่าน 2026-12-20 (รอบ 3 · preview ไม่มี POST ใดๆ · หน้าจริง/มินิเกมกลับปลายทางเดิม)
        · /dev/ui-preview ส่วนใหม่บนสุด: ปุ่มเลือก Stage (เฉพาะ stage ที่มีบท) → ?lessons=<stage> รายการบท → ?lesson=<stage>/<บท> หน้าบทจริง
          (LessonPlayer ข้อมูลจริง: การ์ด บทสนทนา เกม · saveResults=false · ไม่ส่ง unlock = ไม่เช็คล็อก · ปุ่มบทถัดไป/แผนที่ วนอยู่ในหน้า preview)
        · ไม่แตะหน้าบทจริงและกติกาล็อก (server ยังปฏิเสธผลบทที่ล็อก) · dev-only (page.dev.tsx — production 404)
        · ไฟล์: ui-preview/real-lesson-section.tsx (ใหม่) · page.dev.tsx · i18n th/en (realLesson*) · lesson-player · lesson-finish · game-result · tsc + eslint ผ่าน ·
          curl: ?lessons=03-preschool 100 ลิงก์ · ?lesson=03-preschool/004 ภาพ early.v2 อยู่ในหน้า · ?lesson=bad/x กลับเป็นรายการ
        · แชททดสอบรอบ 1: ไม่ผ่าน → (1) ข้อความ note ขึ้นเป็นชื่อคีย์ (next-intl UNCLOSED_TAG จาก "<stage>/<บท>") → เลิกใช้ < > ·
          (2) ปุ่มออก/กลับหน้าหลัก (หน้าเริ่มบท กากบาท หน้าจบบท หน้าผลเกม ออกจากเกม) ไป /th → LessonPlayer prop exitHref (ค่าเริ่ม "/")
          ส่งต่อ LessonGames / LessonFinish.homeHref / GameResult.homeHref · หน้า preview ใช้รายการบทของ stage ·
          (3) เวลาเรียนถูกนับ (POST /api/study-time · ~2 นาทีในบัญชีจริง) → saveResults=false ไม่ mount StudyTimerBadge (ไม่ activate ตัวนับ) ·
          ผ่าน: ไม่ติดล็อก · XP/ทบทวน/ความคืบหน้าไม่เปลี่ยน · บทถัดไปอยู่ใน preview · หน้าบทจริงยังล็อก · ส่วนอื่นของ ui-preview ปกติ ·
          ข้อสังเกต (ไม่แก้): หน้าผลใน preview แสดง XP ตามกติกา (+100) แม้บัญชีไม่ได้ — เหมือนบทจำลองเดิม
        · แชททดสอบรอบ 2: เหลือกากบาทมุมบนหน้าสรุป (ResultHero) ไป /th → LessonFinish/GameResult ส่ง exitHref={homeHref} ให้ ResultHero ·
          ผ่าน: note th/en · ออก/กลับ ไปรายการบท · preview ไม่มี POST /api ใดๆ (เวลา/XP/ความคืบหน้าเท่าเดิม) · หน้าบทจริงนับเวลาปกติ · มินิเกมกลับ /games
  - [x] 13.3.4b ภาพบท 006–009 (31/32 คำ · pass = needsAi) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 006: paper กระดาษขาวซ้อน · scissors ภาพวาดกรรไกรม่วง · glue ภาพวาดขวดกาวขาวฉลากแดง (ภาพอื่นมีคำ GLUE/ยี่ห้อ) · pencil ภาพวาดดินสอเขียว ·
          eraser ยางลบชมพูฟ้ามีเศษ · desk ภาพวาดโต๊ะเรียนติดเก้าอี้ (+look-alike-chair) · marker ภาพวาดปากกาเมจิกแดง (ภาพแรกมียี่ห้อ COPIC → เปลี่ยน) ·
          whiteboard ครูผู้หญิงหน้ากระดาน (+look-alike-teacher ร่วมกับ teacher)
        · 007: circle ภาพวาดเด็กจับมือเป็นวง · listen เด็กหญิงใส่หูฟังหลับตาฟัง · raise เด็กชายยกมือในห้องเรียน · line-up เด็กยืนเข้าแถวในสนาม ·
          count เด็กชายนับนิ้ว (voice female → male) · show-and-tell เด็กชายถือตุ๊กตาฉลามให้ดู · partner เด็กหญิงสองคนจูงมือ (ภาพแรกใช้กับ friend S2 แล้ว) ·
          carpet ภาพวาดตัวการ์ตูนม้วนพรมแดง (ภาพพรมลายละเอียดบีบไม่ต่ำกว่า 60 KB → เปลี่ยน) · tag ใหม่ look-alike-holding-hands (friend S2, partner, circle)
        · 008: paint เด็กหญิงถือพู่กัน · paintbrush พู่กันในแก้ว (+look-alike-art) · glitter ขวดกากเพชรหลายสี · tape เทปใส/น้ำตาล · picture ภาพวาดเด็กแบบเด็กวาด (+look-alike-crayon) ·
          color เด็กระบายสีเทียน · easel ผู้หญิงวาดภาพบนขาตั้ง · stamp ตัวปั๊มไม้ · draw (S2) +look-alike-crayon
        · 009: snack ไข่ต้ม+มะเขือเทศรูปเห็ด (+look-alike-egg) · fruit ชามผลไม้ส้ม ลูกแพร์ กีวี (+look-alike-apple, look-alike-orange ใหม่ร่วมกับ orange S2) ·
          raisins ลูกเกดกองพื้นขาว · popcorn ป๊อปคอร์นชามไม้ · straw หลอดหลากสี · tray ถาดขาวใส่ของว่าง (+look-alike-fruit) · lid ขวดแก้วกับฝาแดง ·
          pass ค้นหลายแบบ (ส่งชาม/ส่งถ้วย/ยื่นของ) ภาพที่ใกล้สุดใช้กับ more (S1) และ thank-you (S1) แล้ว → needsAi
        · circle บีบ webp q40 ให้ต่ำกว่า 60 KB · media:check ผิดพลาด 0 (needsAi 1: pass · >60 KB door/grass ของเดิม) · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4b แล้ว ·
          เกมในบท: 007 mini-role-play เล่นได้ 8/8 (เกมแรกของ S3 ที่ครบภาพ) · บทอื่นเกมที่หมุนมาต้องใช้เสียง → ข้ามจนถึง 13.3.5
        · แชททดสอบรอบ 1: ไม่ผ่าน → line-up (เสื้อมีชื่อ/เลข) → ภาพวาดหุ่นยืนเข้าแถว · raise (ยกมือแค่ไหล่) → ภาพวาดเด็กชายยกมือสูงในห้องเรียน (+look-alike-waving) ·
          listen (หูฟัง ชน music/song/sing) → ภาพวาดครูอ่านนิทานให้เด็กฟัง (+look-alike-teacher, look-alike-book) · tape (แกนเทปมียี่ห้อ) → ภาพวาดที่ตัดเทปสีฟ้า
          (ภาพเทปกับกรรไกรที่ลองก่อน กรรไกรเด่นกว่า → ไม่ใช้) · tag: snack + mushroom (S3) look-alike-mushroom ใหม่ (ไข่ต้มแต่งเป็นเห็ด — หาภาพของว่างที่ไม่ชนคำอื่นไม่เจอ) ·
          show-and-tell +look-alike-toy, look-alike-teddy · ไม่แก้: carpet (หุ่น 3D ม้วนพรม — ข้อสังเกตไม่บังคับ) · ผ่าน: การ์ด/needsAi/เสียงตรงเพศ/mini-role-play 007 เล่นจบ ·
          ข้อสังเกตแชททดสอบ: ชิป pass ใน image-picker มีแค่ไอคอน (ไม่มี title/aria) · mini-role-play ไม่มีเสียงต้องกด "ดูประโยค" เอง (แก้ได้เมื่อมีเสียง 13.3.5)
  - [x] 13.3.4c ภาพบท 011–014 (32/32 คำ · ความรู้สึก/เพื่อน) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน · ข้อสังเกต: join.v3 บนการ์ด cover ลูกแก้วถูกตัด)
        · 011: feel ภาพวาดหน้าเด็กหลายอารมณ์ · upset เด็กชายนั่งก้มหน้ากอดเข่า (+look-alike-crying) · worried เด็กหญิงขมวดคิ้ว · bored เด็กชายเท้าคางบนโซฟา (+look-alike-angry · ภาพแรกใช้กับ sad S1) ·
          lonely เด็กหญิงนั่งชิงช้าคนเดียว (+look-alike-swing) · nervous เด็กหญิงเอามือปิดปาก (voice male → female · +look-alike-shocked) · glad เด็กหญิงกอดหอมยาย ·
          because เด็กหญิงสองคนกอดกันยิ้ม (+look-alike-affection)
        · 012: breathe ผู้หญิงนั่งหายใจริมทะเล (+look-alike-calm ใหม่ ร่วมกับ calm S2) · relax เด็กชายนอนเอนสบาย · frustrated เด็กชายเอามือปิดหน้า (+look-alike-hide, look-alike-peekaboo ใหม่ ร่วมกับ peekaboo S1) ·
          mad ภาพวาดหน้าเด็กหญิงโกรธ (ภาพแรกใช้กับ angry S1) · scream เด็กหญิงกรีดร้อง (+look-alike-shocked) · stomp ภาพวาดเด็กหญิงกระทืบเท้า (voice male → female · +look-alike-angry ·
          ภาพแรกเป็นรูปปั้นเด็กเปลือย → ไม่เหมาะ เปลี่ยนก่อนส่ง) · squeeze มือบีบลูกบอลหน้าบึ้ง · tears ตาเด็กมีน้ำตา
        · 013: kind เด็กหญิงลูบหมาจรจัด (+look-alike-dog) · care เด็กหญิงกอดน้องทารก (+look-alike-baby ใหม่ ร่วมกับ baby S1) · polite ภาพวาดเด็กชายไหว้ · invite การ์ดกับซอง ·
          cheer-up เด็กชายทำหน้าตลก · comfort แม่อุ้มทารก (+look-alike-baby) · friendly เด็กชายยิ้มโบกมือ · together มือเด็กซ้อนกัน (+look-alike-team)
        · 014: best-friend เด็กหญิงสองคนกอดกัน · join เด็กวิ่งไปหากลุ่มเพื่อนที่เล่นอยู่ (ภาพแรกกระเป๋ามีตัวอักษร → เปลี่ยน) · meet เด็กชาย-หญิงเจอกัน · ask เด็กชายแว่นแดงมีฟองคำถาม "!?" ·
          team ทีมฟุตบอลเด็กเสื้อเหลือง (มีแค่เลข 2, 7 บนเสื้อ ไม่มีตัวอักษร) · argue เด็กชายสองคนนั่งหันหลังงอนกัน (voice female → male) · make-up ภาพวาดเด็กหญิงสองคนกอดคืนดี (+look-alike-affection) ·
          fair ภาพตาชั่ง (ใกล้สุดที่สื่อ "ยุติธรรม" ได้)
        · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4c แล้ว · เกมในบท: 012, 013 say-it 8/8 · 014 mini-role-play 8/8 · 011, 015 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน → join.v2 (โลโก้ Nike บนกางเกง + ดูเป็นวิ่ง) → ภาพวาดเด็กชายเดินเข้าไปหาเพื่อนที่เล่นลูกแก้ว (join.v3) ·
          tag: glad, care, comfort +look-alike-affection (hug/kiss/love S1) · frustrated +look-alike-crying (คล้าย upset) · feel + face (S1) look-alike-face ใหม่ ·
          relax เอา look-alike-couch ออก (ภาพไม่มีโซฟา) · team (เลข 2, 7 ไม่มีตัวอักษร) แชททดสอบรับได้
          ⚠️ ค้างเช็กใน 13.3.5: say-it / mini-role-play ตอนไมค์ใช้ไม่ได้ → โหมดกดเลือก "ฟังเสียงแล้วเลือกรูป" แต่ S3 ยังไม่มีเสียง ผู้เล่นต้องเดา
          (เล่นได้จริงเฉพาะตอนมีไมค์) → หลังสร้างเสียงต้องทดสอบโหมดกดเลือกซ้ำ ถ้ายังมีคำที่ไม่มีเสียงให้พิจารณาข้ามเกมในโหมดนี้ ·
          ข้อสังเกต (ไม่แก้): หน้าสรุปใน preview บอกว่า "คำเหล่านี้จะกลับมาให้ทบทวนพรุ่งนี้" แม้ไม่บันทึกผล (เหมือน +XP)
  - [x] 13.3.4d ภาพบท 016–019 (31/32 คำ · spit = needsAi · ร่างกาย/สุขภาพ/หมอ/หมอฟัน) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 016: shoulder หลังผู้หญิงจุดแดงที่ไหล่ (voice male → female · ภาพแรกใช้กับ uncle S2) · elbow ผู้หญิงจับข้อศอกจุดแดง (voice male → female) · wrist ข้อมือใส่กำไลยื่นออกไป ·
          ankle ข้อเท้าใส่ผ้ารัด · neck คอยาวยีราฟ (+look-alike-giraffe) · chin เด็กชายเท้าคาง · thumb เด็กชายชูนิ้วโป้ง · eyebrow ผู้ชายเลิกคิ้วตกใจ (voice female → male · +look-alike-shocked)
        · 017: healthy สลัดผักผลไม้ · exercise เด็กชายวิดพื้นบนหญ้า · vegetable ตะกร้าผัก · strong ผู้ชายหน้ากระดานวาดกล้าม (ภาพเด็กแข็งแรงหาไม่เจอ) · germs ภาพวาดเชื้อโรคหลากสี ·
          cover เด็กหญิงเอามือปิดปาก (ตรงวลี "Cover your mouth" · ภาพไอใส่ข้อศอกใช้กับ sneeze S2 แล้ว · +look-alike-shocked ร่วมกับ nervous) ·
          rest ผู้หญิงป่วยนอนพักถือแก้ว (ภาพเด็กนอนใช้กับ dream/wake-up S2 แล้ว) · sweat ภาพวาดเด็กชายเหงื่อตกกลางแดด (+look-alike-hot ใหม่ ร่วมกับ hot S1)
        · 018: nurse พยาบาลหญิงชุดเขียว · checkup หมอฟังหลังเด็กชาย · thermometer ปรอทดิจิทัล · fever เด็กชายอมปรอทมือแตะหน้าผาก (look-alike-thermometer ใหม่: thermometer, fever, sick S2) ·
          shot ฉีดยาที่ต้นแขน · brave ภาพ 3D ซูเปอร์ฮีโร่หญิงบิน (voice male → female) · heartbeat หัวใจแดงกับหูฟังหมอ (+look-alike-affection ร่วมกับ heart/love) · scale เครื่องชั่งในห้องน้ำ
        · 019: dentist หมอฟันหญิงตรวจฟันเด็กชาย (voice male → female · ภาพแรกชุดหมอมีลายซูเปอร์ฮีโร่ลิขสิทธิ์ → เปลี่ยน) · floss ไหมขัดฟัน · rinse ภาพวาดเด็กหญิงแปรงฟันถือแก้วน้ำ ·
          cavity ภาพวาดฟันผุกับแว่นขยาย · sugar น้ำตาลก้อน (+look-alike-cold กันชน ice S2) · shiny เด็กหญิงยิ้มเห็นฟัน · mask มือถือหน้ากากอนามัย ·
          spit ค้นหลายแบบ (บ้วนปาก/บ้วนยาสีฟัน) ไม่เจอภาพที่สื่อได้ → needsAi
        · media:check ผิดพลาด 0 (needsAi 2: pass, spit) · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4d แล้ว · เกมในบท: 016–019 ต้องใช้เสียง · 020 (ทบทวน) say-it 16/16 · mini-role-play 15/16
        · แชททดสอบรอบ 1: ไม่ผ่าน → thumb (เสื้อมีตัวหนังสือ) → มือชูนิ้วโป้งขึ้น/ลงพื้นขาว (thumb.v2) · shiny (เสื้อแจ็กเก็ตเงา ไม่ตรง "teeth are shiny") → ผู้หญิงยิ้มฟันขาว (shiny.v2) ·
          tag: doctor (S2) +look-alike-doctor · brave +look-alike-costume (ร่วมกับ superhero บท 047) · shot + arm (S1) +look-alike-arm · wrist +look-alike-clock (มีนาฬิกา ชน watch) ·
          ankle + foot (S1) look-alike-foot ใหม่ · cover +look-alike-smiling · thermometer + medicine (S2) look-alike-medicine ใหม่ · รับได้: scale มีเลข/"120kg" ตัวเล็ก · shoulder หลังผู้หญิงขาวดำ
          ⚠️ ข้อสังเกตแชททดสอบรอบ 2 (โค้ด · ไว้ทำภายหลัง): say-it รวมคำที่ยังไม่มีภาพ (spit) → ตัวเลือกเป็นตัวหนังสือล้วน ดูต่างจากตัวอื่น · ควรกรองคำไม่มีภาพออกจาก say-it แบบ mini-role-play หรือรอภาพ AI
  - [x] 13.3.4e ภาพบท 021–024 (32/32 คำ · อาหาร/ทำอาหาร/รสชาติ/ตลาด) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 021: lunch เด็กนักเรียนนั่งกินข้าวกลางวัน · burger · fries · salad สลัดผักมะเขือเทศ · ketchup ภาพวาดขวดซอสมะเขือเทศ (ภาพถ่ายมียี่ห้อ/คำ KETCHUP) ·
          spaghetti ในชามขาว · hot-dog ภาพวาดฮอตด็อกมัสตาร์ด · dessert เค้กชิ้นบนจาน
        · 022: crack มือตอกไข่ลงชาม · measure ถ้วยตวงกับนม/ราสป์เบอร์รี · sprinkle มือโรยน้ำตาลสีบนคุกกี้ (ภาพแรกใช้กับ bake S2) · whisk ตะกร้อในชามไข่ ·
          oven-mitt มือใส่ถุงมือยกถาดออกจากเตา · peel กล้วยปอกเปลือก · taste เด็กเลียทัพพีตอนทำขนม · spatula ไม้พายในกระทะไข่ดาว
        · 023: sweet มะม่วงสุกกอง · sour ผู้ชายกัดมะนาวหน้าเบ้ · salty มันฝรั่งทอดกรอบในชาม · spicy แกงใส่พริก · bitter กาแฟดำ · crunchy ปากกัดแครอท ·
          juicy ลูกพีชผ่าครึ่ง · delicious เด็กชายกินเค้ก
        · 024: market แผงผักผลไม้ในตลาด · cucumber · pumpkin · onion กองหัวหอม · pepper พริกหวานแดงกระทบน้ำ · mushroom เห็ดน้ำตาลในป่า · lettuce หัวผักกาดหอม · coconut มะพร้าวใส่หลอด
        · tag ใหม่: look-alike-carrot (carrot S2, crunchy) · look-alike-tomato (tomato S2, ketchup, salad) · look-alike-sausage (sausage, hot-dog) ·
          เพิ่มกลุ่มเดิม: measure +berries · whisk, spatula +egg · juicy +apple · bitter +drink · delicious +cake
        · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4e แล้ว · เกมในบท: 021 mini-role-play 8/8 · 022–025 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน (tag เท่านั้น · ภาพทุกใบผ่าน) → coconut +drink (หลอด) · pumpkin +orange · sweet +fruit, +lemon · salty + cracker (S2) look-alike-cracker ใหม่ ·
          lunch, delicious +noodles (ร่วมกับ eat S1, hungry S2) · onion + potato (S2) look-alike-onion-potato ใหม่ · taste +stir-mix (ข้อสังเกต) · ไม่แก้: oven-mitt สีน้ำตาลเทา (ประโยคบอกสีแดง)
  - [x] 13.3.4f ภาพบท 026–029 (32/32 คำ · ห้องในบ้าน/ห้องนอน/อาบน้ำ/เก็บของ) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
  - [x] 13.3.4f2 ปรับ 2 ภาพที่ "รับได้แต่ยังไม่สมบูรณ์" จาก 13.3.4f (ผู้ใช้สั่ง 2026-12-20 ให้ปรับให้ดีที่สุด) — แชททดสอบผ่าน 2026-12-20
        · tidy-up.v3: ตัดขอบบน 70 px แล้วต่อพื้นล่าง 40 px (สะท้อนภาพพื้นไม้) → 600×450 (4:3) หัวไม้ถูพื้นอยู่เหนือแถบ "ฟังแล้วลองเดาความหมาย" บนการ์ด
        · drawer.v3: ตัดซ้าย 215 px (ผ้าม่านออก) แล้วต่อผนังซ้าย/ขวา (copy ขอบ) → 520×390 (4:3) · ขาตู้ยังอยู่ใต้แถบ แต่ลิ้นชักเห็นชัดทั้งสองชั้น
        · บันทึกเป็น version ใหม่ด้วย scratchpad recrop.ts (convertToWebp + nextFreeImagePath + manifestStore · คง source Pixabay เดิม) · git rm ไฟล์ .v2 · media:check ผิดพลาด 0
        · แชททดสอบ: จอกว้างหัวไม้ถูพื้นพ้นแถบ · รอยต่อสะท้อนอยู่ใต้แถบพอดี · drawer ผนังต่อกลมกลืน · หมายเหตุ: จอแคบจริง (< sm) แถบอยู่ใต้ภาพ ไม่ลอยทับ (vocab-card) จึงไม่บังภาพ
        · 026: living-room โซฟาโต๊ะกลาง · bedroom ห้องนอนเด็กสีชมพู · dining-room โต๊ะอาหารจัดจาน · garage บ้านมีโรงรถ · yard บ้านสนามหญ้า · hallway ทางเดินประตูเปิด ·
          roof หลังคาบ้านหลายหลัง · floor เด็กชายนอนเล่นบนพื้น (voice female → male) · look-alike-house-outside ใหม่ (garage, yard, roof, home S2)
        · 027: drawer มือเปิดลิ้นชักไม้ · curtain ผ้าม่านหน้าต่าง · toy-box กล่องใสใส่ของเล่น · nightlight โคมไฟเห็ดเรืองแสง (+look-alike-mushroom) ·
          poster กรอบขาวบนผนังเหนือโต๊ะ (ภาพแรกโปสเตอร์มีข้อความ → เปลี่ยน) · hook ถุงผ้าแขวนตะขอ · wall ผนังอิฐขาว · cushion เก้าอี้นวมมีหมอนอิง (+look-alike-chair) · look-alike-hook ใหม่ (hook, hang-up)
        · 028: shampoo ขวดแชมพูกับสบู่บนผ้า (+look-alike-towel, look-alike-soap ใหม่ ร่วมกับ soap S1) · washcloth ผ้าขนหนูพับซ้อน · faucet ก๊อกอ่างล้างหน้า · drain อ่างอาบน้ำมีรูระบาย (+bath) ·
          toilet ชักโครก (+bath) · hair-dryer ผู้หญิงเป่าผม · rubber-duck เป็ดยางลอยน้ำ · scrub แปรงขัดบนฝ่ามือ (+hair-tools)
        · 029: tidy-up เด็กหญิงดูดฝุ่นห้อง (look-alike-vacuum ใหม่ ร่วมกับ vacuum S2) · put-away เด็กเก็บชอล์กใส่กล่อง (+chalk) · hang-up ตะขอแขวนผ้า · sort ชิ้นไม้รูปดาว/ดอกไม้เรียงตามสี ·
          recycle ขวดพลาสติกกอง · dustpan ที่ตักผงชมพูกับแปรง (+flower) · garbage ถังขยะเขียว (ภาพแรกกองขยะมีถุงขนมมีตัวหนังสือ → เปลี่ยน) · neat เสื้อผ้าพับเรียบ (+towel)
        · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4f แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน → tidy-up (เสื้อ/โซฟามีตัวอักษร · โลโก้ที่ดูดฝุ่น · ดูเป็น vacuum) → เด็กเล็กสองคนถูพื้นกวาดทางเดิน (tidy-up.v2 · voice female → male ·
          เอา look-alike-vacuum ออก +look-alike-broom) · drawer (แขนมีรอยสัก ตู้เก่าสกปรก) → ตู้ลิ้นชักขาวสะอาด (drawer.v2) ·
          tag: hair (S1) +hair-tools · blanket (S1) +towel · wash (S1) +sink · yard + grass (S1) look-alike-grass ใหม่ · floor +book · scrub +hand ·
          dining-room + plate (S2) look-alike-plate ใหม่ · poster + wall look-alike-wall ใหม่ · sort + star (S1) look-alike-star ใหม่ ·
          ไม่แก้ (หมายเหตุเล็ก): put-away เสื้อมีตัวอักษรบางส่วนที่ขอบภาพ · toilet โลโก้เล็กมากที่แผ่นกด · shampoo สบู่เด่นกว่าขวด (มี tag soap แล้ว)
  - [x] 13.3.4g ภาพบท 031–034 (32/32 คำ · สัตว์ฟาร์ม/สวนสัตว์/สัตว์เลี้ยง/แมลง) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 + เช็ก gorilla.v3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 031: goat แพะเต็มตัว · donkey ลาบรรทุกของเดินกับคน · rooster ไก่ตัวผู้เต็มตัว · turkey ไก่งวงแผ่หาง · goose ห่านว่ายน้ำ · lamb ลูกแกะนอนบนหญ้า ·
          barn ภาพวาดโรงนาแดง (ภาพถ่ายโรงนาแดงใช้กับ farm S2 แล้ว) · hay ฟางม้วนกลางทุ่ง
        · 032: kangaroo จิงโจ้กับลูก · penguin เพนกวินสองตัว · hippo ฮิปโปอ้าปาก · crocodile จระเข้นอนบนทราย · snake งูเขียว · gorilla · panda กินไผ่ · peacock นกยูงรำแพน
        · 033: pet เด็กหญิงกอดกระต่าย · puppy ลูกหมาคาบกิ่งไม้ · kitten ลูกแมวปีนรั้วไม้ · hamster · parrot นกแก้วเขียว · turtle เต่าบนขอนไม้ · leash หมาเดินสายจูงกับเจ้าของ · cage นกฟินช์ในกรง
        · 034: ant มดแบกเศษอาหาร · caterpillar หนอนผีเสื้อบนใบหญ้า · grasshopper ตั๊กแตนแดง · beetle ด้วงสีรุ้ง · dragonfly · squirrel กระรอกเทา · lizard กิ้งก่าบนกิ่ง · mosquito ยุงกัดผิว
        · tag ใหม่: look-alike-reptile (crocodile, lizard) · tag เดิมจาก 13.3.1 ครอบคู่สัตว์คล้ายแล้ว (sheep, horse, chicken, duck, bird, monkey, bear, dog, mouse, bug, worm, butterfly, hide/cat)
        · เสียงไม่ได้เปลี่ยน · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4g แล้ว · เกมในบท: 035 (ทบทวน) mini-role-play 16/16 · 031–034 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน → leash (ไม่มีสายจูงในภาพ) → ภาพวาดเด็กชายจูงหมาเห็นสายชัด · cage (ดูเป็นนก) → ภาพวาดกรงนกทั้งกรงมีนกข้างใน ·
          tag: squirrel +look-alike-mouse · snake +look-alike-reptile ·
          ปรับให้ตรงวลี (ผู้ใช้สั่งให้ปรับจุด "รับได้" ให้ดีที่สุด): goat แพะยืนบนหิน · kangaroo จิงโจ้กระโดด · penguin เพนกวินว่ายน้ำ · gorilla กอริลลาปีนต้นไม้ ·
          lamb ลูกแกะกระโดดเล่น · kitten ลูกแมวปีนผ้าม่าน · mosquito ยุงลาย (ไม่เห็นเลือด) · ไม่แก้: turkey/peacock หางแผ่ (สีต่างกันมาก)
        · แชททดสอบรอบ 2: ผ่าน (gorilla.v2 นั่งบนต้นไม้ ไม่ได้ปีน) → ปรับให้ดีที่สุด: gorilla.v3 กอริลลาจับเชือกห้อยตัวบนเสาไม้ (ท่าปีน) · media:check ผิดพลาด 0
  - [x] 13.3.4h ภาพบท 036–039 (32/32 คำ · สวนสาธารณะ/สวน/ทะเล/ท้องฟ้ากลางคืน) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 036: pond บ่อบัว · path ทางเดินแนวต้นไม้ · bridge สะพานไม้โค้งในสวน · fountain น้ำพุชั้นหน้าตึก · bush พุ่มไม้กลมในกระถาง · leaf ใบไม้แดงใบเดียว ·
          hill เนินเขาเขียวมีต้นไม้ · fence ภาพวาดรั้วไม้ระแนง (ภาพแรกเลือกผิดแถว เป็นถนนในป่า → เปลี่ยนก่อนส่ง)
        · 037: seed มือถือเมล็ดบนดิน · plant ต้นกล้าสองใบ · garden สวนดอกไม้กับรถเข็น · watering-can บัวรดดอกไม้ · sunflower · rose กุหลาบแดง · mud บู๊ตเหลืองในโคลน ·
          grow ภาพวาดต้นไม้ในกระถางโตขึ้น 3 ขั้น
        · 038: ocean คลื่นทะเล · shell เปลือกหอยบนทราย · crab ปูลม · starfish ปลาดาวส้มริมคลื่น · seagull นางนวลบิน · sandcastle ปราสาททรายริมหาด · whale หางวาฬ · island เกาะเขตร้อนกับเรือ
        · 039: sunset ต้นมะพร้าวกับฟ้าสีส้ม · sunrise พระอาทิตย์ขึ้นหลังภูเขา · planet ภาพวาดดาวเสาร์ · astronaut นักบินอวกาศจับลูกโป่งในอวกาศ · telescope เด็กหญิงส่องกล้องของเล่น ·
          owl นกเค้าแมว · bat ค้างคาวห้อยหัว · firefly ภาพวาดเด็กสองคนดูหิ่งห้อย
        · tag ใหม่: look-alike-sprout (plant, grow) · look-alike-sun (sun S1, sunset, sunrise) · เพิ่มกลุ่มเดิม: path, bridge +tree · hill +grass · pond, watering-can +flower · ocean, island +sand
        · เสียงไม่ได้เปลี่ยน · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4h แล้ว · เกมในบท: 040 (ทบทวน) say-it 16/16 · 036–039 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน → tag: island +boat (boat S2 +boat) · starfish +star · rocket (S2) +space · seed +hand · hill +tree ·
          ปรับให้ดีที่สุด: sunrise → ดวงอาทิตย์ขึ้นหลังภูเขามีแสงแฉก · sunset → ดวงอาทิตย์แดงลงทะเล (เดิมไม่เห็นดวงอาทิตย์) · pond → บ่อน้ำในสวนมีศาลาริมน้ำ (+tree) ·
          bush → พุ่มไม้ตัดทรงในสวน (+grass) · astronaut → ภาพวาดนักบินอวกาศยืนบนดวงจันทร์ (เดิมถือลูกโป่ง + ลายคล้ายตัวอักษร) ·
          rocket (S2 · ของเดิม) ภาพกระสวยมีคำ NASA → ภาพวาดจรวดแดงขาว (rocket.v2 · git rm ไฟล์เดิม) ·
          ไม่แก้: grow (ภาพต้นไม้โต 3 ขั้นไม่มีดอก · หาภาพดอกไม้โตที่สื่อได้ไม่เจอ) · garden (คนถูกตัดที่มุม ไม่เด่น)
  - [x] 13.3.4i ภาพบท 041–044 (32/32 คำ · อากาศ/ร้อนหนาว/ฤดู/แต่งตัวตามอากาศ) — แชททดสอบผ่าน 2026-12-20 (รอบ 2 + เช็ก coat.v4/warm.v3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 041: weather ภาพวาดสัญลักษณ์อากาศหลายแบบ · sunny ภาพวาดพระอาทิตย์ยิ้ม · rainy ภาพวาดเด็กชายสองคนกางร่มกลางฝน · cloudy ทุ่งหญ้าฟ้าครึ้ม · windy ถุงลมปลิว ·
          foggy ป่าในหมอก · lightning ฟ้าผ่า · sunshine ใบไม้เหลืองต้องแดด
        · 042: warm เงาเด็กยื่นมือรับแดดเย็น · cool เด็กหญิงใส่เสื้อคลุมเดินทางใบไม้ร่วง (voice male → female) · freezing เด็กหญิงใส่ฮู้ดขนในหิมะ (voice male → female) ·
          fan พัดลมตั้งโต๊ะ · sunscreen เด็กทาครีมกันแดดที่จมูก · sunglasses เด็กหญิงใส่แว่นกันแดด (voice male → female) · snowman ตุ๊กตาหิมะเล็กในหิมะ · shade ผู้หญิงนั่งอ่านหนังสือใต้ต้นไม้
        · 043: season ภาพวาดต้นไม้ 4 ฤดู · spring ทุ่งดอกไม้ป่าต้องแดด · summer เด็กเล่นทรายในทะเล · autumn ใบไม้เหลือง · winter เด็กสามคนนั่งเลื่อนหิมะ (ภาพแรกใช้กับ snow S2) ·
          snowflake เกล็ดหิมะ · blossom ดอกซากุระชมพู · icicle แท่งน้ำแข็งย้อย
        · 044: wear เด็กชายสวมหมวก (voice female → male) · coat เด็กหญิงเสื้อโค้ทแดง (voice male → female) · gloves ถุงมือส้ม/เขียวบนกำแพงอิฐ (ภาพแรกแก้วมีคำ "love" → เปลี่ยน) ·
          swimsuit เด็กหญิงชุดว่ายน้ำในคลื่น · earmuffs เด็กหญิงใส่ที่ปิดหูชมพู · hood เด็กชายใส่ฮู้ด · vest เด็กชายเสื้อกั๊ก · tights ขาใส่ถุงน่องชมพู
        · tag ใหม่: look-alike-hood (freezing, hood) · look-alike-leaf (leaf บท 036, autumn) · look-alike-coat (coat, winter, earmuffs) ·
          เพิ่มกลุ่มเดิม: sunny, warm +sun · rainy +rain · weather +sky · cloudy, spring +grass · foggy, sunshine, cool, season +tree · sunscreen +smiling · shade +book ·
          summer, swimsuit +sand/swim · wear +hat · tights +shoes
        · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4i แล้ว · เกมในบท: 041 say-it 8/8 · 042 mini-role-play 8/8 · 043–045 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน → coat (ดูเป็นเดรส) → เด็กหญิงเสื้อโค้ทเขียวกันหนาวมีซิป ถุงมือ หมวก (+cold) · tag: wear +sweater-shirt ·
          ปรับให้ดีที่สุด: sunshine → แสงแดดส่องลอดป่าเป็นลำ (+sun) · cloudy → เมฆเทาเต็มฟ้า (หญ้าแถบล่าง) · warm → เด็กหญิงยืนกลางแดดอุ่นในสวน (+tree, +leaf · ใบไม้ปลิว) ·
          shade → ต้นไม้ใหญ่มีร่มเงาบนสนามหญ้า (ไม่มีแว่นกันแดดแล้ว · เอา look-alike-book ออก) ·
          ไม่แก้: snowflake (หาภาพเกล็ดหิมะบนจมูกไม่เจอ) · sunglasses สัญลักษณ์เล็กที่รองเท้า · weather รวมหลายไอคอน
        · แชททดสอบรอบ 2: ผ่าน · ปรับข้อสังเกตให้ดีที่สุด: coat.v2 ถุงมือมีลายการ์ตูนเจ้าหญิง → coat.v4 เด็กหญิงโค้ทแดงวิ่งในหิมะกับหมา (+dog · v3 หมวกมีตัวอักษร "O" → ไม่ใช้) ·
          warm.v2 ใบไม้ร่วงปลิว (ดูเป็น autumn) → warm.v3 เด็กหญิงหมวกฟางวิ่งในทุ่งหญ้ากลางแดด (เอา leaf ออก +run) · เช็กผ่าน + warm +grass (ข้อเสนอ)
  - [x] 13.3.4j ภาพบท 046–049 (32/32 คำ · ของเล่น/เล่นสมมติ/ต่อและประดิษฐ์/เกมที่เล่น) — แชททดสอบผ่าน 2026-12-20 (รอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 046: yo-yo โยโย่ชมพู · marbles ขวดลูกแก้ว (+beads) · jump-rope ผู้หญิงกระโดดเชือก (+run) · dollhouse ตุ๊กตาในห้องบ้านตุ๊กตา (+toy) · stuffed-animal ตุ๊กตาหมีขาวนอน (+toy) ·
          spinning-top ลูกข่างสีรุ้ง · race-car ภาพวาดรถแข่งของเล่นชมพูเลข 1 (+toy · รถแข่งจริงมีโลโก้สปอนเซอร์) · magnet แม่เหล็กเกือกม้าแดง
        · 047: pretend มือเด็กเล่นชงชาของเล่น (+drink) · costume เด็กในชุดไดโนเสาร์ (+dinosaur) · superhero เด็กชายหน้ากากผ้าคลุม (ภาพ Superman มีโลโก้ลิขสิทธิ์ → ไม่ใช้) ·
          princess เด็กหญิงใส่มงกุฎ (+smiling) · pirate เด็กชายชุดโจรสลัดนั่งเก้าอี้ · dragon ภาพวาดมังกรม่วงน่ารัก · castle ปราสาทบนเขา · wand ภาพวาดไม้กายสิทธิ์ดาวฟ้า (+star)
        · 048: tower เด็กต่อบล็อกสูง (+block) · stack มือเด็กวางถ้วยซ้อน · knock-down โดมิโนล้มเป็นแถว · fort แม่ลูกในเต็นท์ผ้าห่ม (+mom-hug) · cardboard กล่องลังเปิด ·
          wheel ล้อเกวียนไม้ (+car) · beads ตลับลูกปัดหลายสี · string ลูกปัดร้อยสาย
        · 049: game ลูกเต๋า (+dice) · hide-and-seek เด็กชายสองคนแอบหลังต้นไม้ (+tree) · tag เงาเด็กวิ่งไล่กันยามเย็น (+run) · catch ภาพวาดเด็กสองคนโยนรับบอล (look-alike-throw ใหม่ ร่วมกับ throw S2 ·
          ภาพแรกเสื้อเบสบอลมีโลโก้ → เปลี่ยน) · chase ภาพวาดเด็กวิ่งไล่ผีเสื้อ (+butterfly, +run · ภาพแรกใช้กับ blow S2) · win ถ้วยรางวัล · lose หมากรุกคิงล้ม (+boardgame) · rules ผู้ตัดสินหญิงชี้ใบเหลือง
        · เสียงไม่ได้เปลี่ยน · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4j แล้ว · เกมในบท: 049 mini-role-play 8/8 · 046–048, 050 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ไม่ผ่าน → yo-yo (แกนมีตัวอักษรยี่ห้อ) → ภาพวาดโยโย่แดงมีเชือก · jump-rope (ถือริบบิ้น ไม่ใช่เชือก) → เด็กหญิงกระโดดเชือกเห็นเชือกโค้ง ·
          tag (เงาเด็กกลิ้งยาง) → เด็กสามคนวิ่งเล่นไล่กันบนสนามหญ้า (+bubble) · pretend (ชุดน้ำชา + ไม่ตรงวลี "pretend to be cats") → เด็กหญิงแต่งหน้าแมวทำท่าข่วน (+hide กลุ่ม cat) ·
          fort +teddy · ปรับให้ดีที่สุด: dollhouse → ห้องในบ้านตุ๊กตามีตุ๊กตาเฟอร์นิเจอร์ (+bed · ภาพบ้านตุ๊กตาทั้งหลังในร้านมีกล่องสินค้าตัวหนังสือ → ไม่ใช้) ·
          chase → เด็กชายวิ่งไล่ฟองสบู่ ตรงวลี (voice → male · เอา butterfly ออก +bubble) · stack → ถ้วยพลาสติกสีรุ้งซ้อน · game → ตัวหมากเกมกระดานสีสด ·
          lose → เด็กชายนักฟุตบอลยืนเท้าสะเอวหลังแพ้ (voice → male · +team แทน boardgame) ·
          ไม่แก้: knock-down (ภาพตึกบล็อกกำลังล้มมีตัวการ์ตูน Ant-Man → ไม่ใช้ · โดมิโนเรียงคงเดิม) · string (หาภาพร้อยลูกปัดที่เห็นเชือกชัดกว่านี้ไม่เจอ) · magnet
        · แชททดสอบรอบ 2: เหลือ tag.v2 (เด็กเป่าฟองสบู่ ไม่ใช่ไล่จับ + เสื้อมีตัวอักษรเล็ก) → tag.v3 ภาพเงาเด็กสี่คนวิ่งไล่กัน คนหนึ่งยื่นมือจะแตะ · เอา bubble ออก
  - [x] 13.3.4k ภาพบท 051–054 (29/32 คำ · enough, cheap, return = needsAi · ร้านค้า/นับจำนวน/ร้านของเล่น/จ่ายเงิน) — แชททดสอบผ่าน 2026-12-21 (รอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · หน่วยนี้ภาพถ่ายร้านค้า/ธนบัตรมีตัวหนังสือเกือบทุกภาพ → ใช้ภาพวาดเป็นหลัก
        · 051: buy ภาพวาดผู้ชายซื้อเครื่องดื่มที่รถเข็น (voice female → male) · price ภาพวาดป้ายราคา $ · coin ภาพวาดเหรียญ $ กับธนบัตร (ภาพเหรียญซ้อนใช้กับ money S2) ·
          receipt ภาพวาดมือถือใบเสร็จกับเครื่องคิดเลข (+paper) · customer ภาพวาดผู้หญิงหยิบเงินในซูเปอร์ฯ (+cart-basket) · sale ภาพวาดป้าย $ และ % · change มือถือเหรียญทอน · list ภาพวาดไอคอนรายการ (+paper)
        · 052: many แอปเปิลเต็มกิ่ง (+apple) · few คุกกี้ 3 ชิ้นซ้อน · pair ถุงเท้าไหมพรมคู่ (look-alike-socks ใหม่ ร่วมกับ socks S1) · dozen ไข่ในถาด ·
          eleven ป้าย "11" เขียว · twelve ปฏิทินตั้งโต๊ะ "12" (+calendar) · twenty ป้าย "20" แดง (ตัวเลขอย่างเดียว ไม่มีตัวอักษร) · enough นามธรรม หาภาพไม่ได้ → needsAi
        · 053: choose เด็กชายเลือกของเล่นในร้าน (voice female → male) · expensive แหวนเพชรในกล่อง (look-alike-ring ใหม่ ร่วมกับ ring) · save เด็กชายหยอดเหรียญกระปุกหมู (+pig) ·
          spend ภาพวาดมือหยิบเหรียญจากกระเป๋าสตางค์ (ภาพแคชเชียร์ใช้กับ cashier/pay S2) · borrow ภาพวาดเด็กยื่นลูกบอลให้เพื่อน (+ball) · prize โบรางวัล (+win) ·
          cheap, return หาภาพที่สื่อได้ไม่เจอ (ภาพป้ายลดราคามีตัวหนังสือ) → needsAi
        · 054: cash ภาพวาดปึกธนบัตรเขียว · card ภาพวาดบัตรเหลือง · bill ภาพวาดธนบัตรเขียว $ (ธนบัตรจริงมีตัวหนังสือทุกใบ) · purse กระเป๋าถือดำ (+money) · pocket ภาพวาดกระเป๋ากางเกงยีนส์ (+pants) ·
          counter ภาพวาดเคาน์เตอร์ร้าน · scanner ภาพวาดเครื่องสแกนแสงแดง · beep เครื่องสแกนยิงบาร์โค้ด (มีแค่ตัวเลขบาร์โค้ด)
        · media:check ผิดพลาด 0 (needsAi 5: pass, spit, enough, cheap, return) · ภาพที่บันทึกตรวจด้วยแผ่นรวม c-4k แล้ว · เกมในบท: 054 say-it 8/8 · 055 say-it 15/16, mini-role-play 14/16 · 051–053 ต้องใช้เสียง
        · แชททดสอบรอบ 1: ทดสอบบนเว็บไม่ได้ (dev รีโหลดวน → รีสตาร์ท dev แล้ว) · ตรวจจากไฟล์ ไม่ผ่าน 4 คำ →
          eleven.v2 วงกลมน้ำตาลเลข 11 ครบ (ภาพเดิม Clker ขอบขวาโดนตัดตั้งแต่ต้นฉบับ) · twenty.v2 เหรียญทองเลข 20 มีดาว (ลบคำ "YEARS" ออกด้วย scratchpad erase + recrop.ts ·
          ชุด Clker เลข 20 ขอบโดนตัดทุกสี · +look-alike-money, +look-alike-win เพราะคล้ายเหรียญ/รางวัล) · dozen.v3 ไข่ 12 ฟองในกล่องเปิดฝาบนโต๊ะไม้ ไม่มีตัวหนังสือ
          (v2 กล่อง 10 ฟอง → ไม่ใช้) · prize.v2 โบรางวัลน้ำเงิน/แดงมีดาว (เดิมมีวงดาวธงสหภาพยุโรป) · ไม่แก้: spend, scanner/beep (แชททดสอบรับได้) · ลบไฟล์ v1 ที่ยังไม่ commit
        · แชททดสอบรอบ 2: ผ่าน (การ์ดดูผ่าน /dev/ui-preview · เกม say-it/mini-role-play ตรวจด้วยสคริปต์จำลองตัวเลือก ผ่อนกฎภาพคล้าย 0 ครั้ง) ·
          ปรับข้อสังเกตให้ดีที่สุด: beep.v2 หมุน 180° ให้บาร์โค้ดอยู่บน พ้นแถบคำใบ้ (ต่างจาก scanner ชัดขึ้น) · borrow.v2 เติมขาวบน/ล่างเป็น 4:3 หน้าเด็กไม่โดนตัด ·
          counter +look-alike-store (ร่วม buy) +look-alike-bag (มีกระเป๋าถือ คล้าย purse) · ไม่แก้: ไอคอนแทนภาพแสดง "ยังไม่มีภาพ" (ตั้งใจ ไม่เฉลยคำ) · customer/pocket > 60 KB (คำเตือน)
  - [x] 13.3.4l ภาพบท 056–059 (31/32 คำ · get-off = needsAi · ยานพาหนะในเมือง/บนรถเมล์/ความปลอดภัยบนถนน/สถานที่ในเมือง) — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · รถตำรวจ/แท็กซี่ภาพถ่ายมีคำ POLICE/TAXI แทบทุกภาพ → ใช้ภาพวาดที่ไม่มีตัวหนังสือ
        · 056: taxi ภาพวาดแท็กซี่เหลืองลายตาราง · van รถตู้ขาววิ่ง · ambulance ภาพวาดรถพยาบาลของเล่นกากบาทแดง · fire-truck ภาพวาดรถดับเพลิงแดงมีบันได ·
          police-car ภาพวาดรถตำรวจมีไฟไซเรน · garbage-truck ภาพวาดรถขยะส้ม · subway ผู้คนขึ้นรถไฟใต้ดินที่ชานชาลา · ferry เรือข้ามฟากบรรทุกรถ
        · 057: driver คนขับรถเมล์ชายยิ้ม (+bus, look-alike-drive ใหม่) · ticket ภาพวาดตั๋วแดงขอบหยัก (look-alike-card ใหม่ ร่วมกับ card) · seatbelt ผู้หญิงคาดเข็มขัดนิรภัย ·
          passenger ภาพวาดผู้โดยสารยืนในรถเมล์ (+bus) · get-on ผู้หญิงก้าวขึ้นรถเมล์แดง · map ภาพวาดแผนที่โลกมีหมุด · crowded รถเมล์แน่น (ขาวดำ · +bus) ·
          get-off ภาพลง/ขึ้นรถแยกกันไม่ออก → needsAi
        · 058: crosswalk ภาพวาดเด็กนักเรียนจูงมือกางร่มข้ามทางม้าลาย (+holding-hands, +rain ร่วม umbrella) · traffic-light ไฟจราจรไฟแดงสว่างสุด · helmet เด็กชายหมวกกันน็อกแดงขี่จักรยาน ·
          sidewalk แม่จูงลูกชายเดินบนทางเท้า (+holding-hands) · street ภาพวาดถนนกลางคืนมีบ้านและรถ (+car, +night ร่วม night S1, +house-outside) ·
          careful แม่จูงลูกเดินริมถนน (+holding-hands, +street) · safe เด็กจับมือผู้ใหญ่ (+holding-hands) · honk มือคนขับบนพวงมาลัยกลางรถติด (+drive)
        · 059: hospital ภาพวาดตึกโรงพยาบาลมีรถพยาบาล (+emergency) · post-office ตู้ไปรษณีย์ส่วนตัวกับเคาน์เตอร์ (ป้ายเล็กอ่านไม่ออก) · bakery หน้าร้านขนมปังกลางคืน ·
          bank ประตูห้องนิรภัย · museum โถงพิพิธภัณฑ์โครงกระดูกไดโนเสาร์ · movie-theater โรงหนังจอฟ้า · gas-station ไอคอนหัวจ่ายน้ำมัน · swimming-pool สระว่ายน้ำกลางแจ้ง
        · ปรับลงการ์ด (scratchpad pad43/recrop.ts): taxi, fire-truck, garbage-truck, ticket, map เติมขาวเป็น 4:3 (v2 · ไม่ให้ตัดหัว/ท้ายรถ) ·
          street.v2 ต่อพื้นล่างแล้วครอป 4:3 ให้รถอยู่เหนือแถบคำใบ้ · เสียงไม่ได้เปลี่ยน (เพศคนในภาพตรงกับ voice เดิมทุกคำ)
        · media:check ผิดพลาด 0 (needsAi 6: pass, spit, enough, cheap, return, get-off) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4l แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 2 คำ → get-on (ข้างรถมี "...BUS" + ป้าย/ตุ๊กตุ๊กมีตัวหนังสือ) → get-on.v2 เด็กชายสะพายเป้เดินขึ้นรถโรงเรียน
          (ครอปตัด "PARISH SCHOOLS" + เบลอป้ายเล็กข้างหน้าต่าง · voice female → male · +school) ·
          crosswalk (คู่วัยรุ่นอนิเมะ + ทางม้าลายโดนแถบคำใบ้บัง) → crosswalk.v5 ภาพวาดทางม้าลายมีเสาสองฝั่ง เติมขาวเป็น 4:3 (เอา holding-hands ออก ·
          ภาพแม่จูงลูกข้ามทางม้าลาย v2 หัวอยู่บนสุด แถบขาวอยู่ล่างสุด เลื่อนไม่ได้ → ไม่ใช้) ·
          ปรับข้อสังเกต: bank.v2 เบลอป้ายชื่อบริษัทบนประตูตู้นิรภัย · police-car.v2 เติมขาวเป็น 4:3 เห็นทั้งคัน ·
          ไม่แก้: van (โลโก้/ทะเบียนเล็กมาก) · ferry (ชื่อเรือไม่ใช่อังกฤษ อยู่ใต้แถบ) · gas-station · honk · street รถเขียวโดนบังครึ่งคัน
  - [x] 13.3.4m ภาพบท 061–064 (30/32 คำ · rescue, pole = needsAi · อาชีพในชุมชน/งานที่ทำ/สถานีดับเพลิง/อาชีพผู้ใหญ่) — แชททดสอบผ่าน 2026-12-21 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · การ์ดอาชีพใช้ประโยค He/She → เลือกคนในภาพเพศตรงประโยค (= voice เดิมทุกคำ ไม่ได้เปลี่ยนเสียง)
        · 061: mail-carrier.v2 ผู้หญิงชุดกันฝนเหลืองขี่จักรยานส่งไปรษณีย์ (เบลอโลโก้บนกล่อง) · farmer ภาพวาดชาวนาชายถือจอบ · baker ผู้หญิงถือถาดขนมปัง ·
          chef ผู้ชายหมวกเชฟขาวทำอาหาร · mechanic ผู้ชายซ่อมล้อรถ · librarian ผู้หญิงถือหนังสือในห้องสมุด · vet ภาพวาดหมอสัตว์หญิงอุ้มลูกหมา · builder ภาพวาดช่างชายถือค้อนกับไม้
        · 062: job.v2 ภาพวาดคนหลายอาชีพ (ครอปคำ "LABOUR DAY" ออก ต่อพื้นม่วงด้านบน · +doctor/kitchen/tools/firefighter/police) · work ผู้ชายถือกระเป๋าทำงาน (+office ใหม่) ·
          uniform ตำรวจหญิงในเครื่องแบบ (look-alike-police ใหม่ ร่วม police-officer S2 · look-alike-uniform ใหม่ ร่วม pilot) · tool ภาพวาดไขควง · deliver คนส่งของยื่นกล่องให้ผู้หญิงหน้าบ้าน (+box) ·
          hammer ภาพวาดค้อน · drill ภาพวาดสว่านไฟฟ้า · office ผู้หญิงนั่งโต๊ะคอมในห้องทำงาน (+office)
        · 063: fire กองไฟริมทะเลสาบ · smoke ปล่องโรงงานปล่อยควัน · hose นักดับเพลิงชายฉีดน้ำ · siren.v2 ไฟไซเรนสีฟ้าบนหลังคารถ (เบลอป้ายรุ่น) ·
          fire-station สถานีดับเพลิงมีรถจอดเรียง · spray นักดับเพลิงสองคนฉีดน้ำ (look-alike-firefighter ใหม่ ร่วม firefighter S2, hose, fire-station) ·
          rescue (ผู้หญิงช่วยแมว) และ pole (ไถลลงเสา) หาภาพตรงประโยคไม่ได้ → needsAi
        · 064: pilot ภาพ 3D นักบินชายถือกระเป๋าเดินทาง · scientist ผู้หญิงชุดกาวน์เทสารในหลอดทดลอง · artist ผู้ชายวาดภาพที่โต๊ะ · singer ผู้หญิงหมวกแดงร้องเพลงกับไมค์ ·
          dancer ผู้ชายเบรกแดนซ์ · waiter ภาพวาดบริกรชายถือถาด · zookeeper.v2 ผู้หญิงให้อาหารยีราฟ (ครอปชิดขวาให้เห็นคน · +giraffe) · coach ภาพวาดโค้ชเป่านกหวีดถือคลิปบอร์ด (look-alike-whistle ใหม่ ร่วม whistle S2)
        · media:check ผิดพลาด 0 (needsAi 8: pass, spit, enough, cheap, return, get-off, rescue, pole) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4m แล้ว
        · ข้อสังเกตแชททดสอบ (ไม่ขวาง ไม่แก้): deliver เสื้อกั๊กมี "ES" ครึ่งคำจางๆ · fire-station คำเยอรมัน FEUERWEHR ตัวเล็ก · pilot หมวกโดนครอปขอบบน ·
          zookeeper คนตัวเล็กชิดขวา ยีราฟเด่นกว่า · office คนตัวเล็กในห้องว่าง
  - [x] 13.3.4n ภาพบท 066–069 (30/32 คำ · today, later = needsAi · กลางวันกลางคืน/วันในสัปดาห์/เมื่อวานพรุ่งนี้/ปฏิทิน) — แชททดสอบผ่าน 2026-12-21 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · คำบอกเวลาเป็นนามธรรม → ใช้ภาพฉากตามประโยคของการ์ด (เช่น Tuesday = ว่ายน้ำ) + แท็กกันภาพคล้ายกับคำที่เป็นภาพนั้นตรงๆ
        · 066: morning เด็กหญิงกินซีเรียล (+cereal ใหม่ ร่วม cereal S2) · afternoon เด็กชายนอนกลางวันกอดตุ๊กตา (+in-bed ร่วม sleep/nap) · evening โต๊ะอาหารเย็นมีเทียน (+table) ·
          noon ภาพวาดนาฬิกาชี้ 12 · day ฟ้าสีครามมีเมฆ (+sky) · tonight พระจันทร์เต็มดวงเหนือทะเล (+moon) · o-clock ภาพวาดนาฬิกาชี้ 7 โมงกับไอคอนปฏิทิน (+calendar) ·
          today หาภาพไม่ได้ (ภาพวันที่วงกลมใช้กับ date) → needsAi
        · 067: monday ภาพวาดเด็กชาย-หญิงสะพายเป้ไปโรงเรียน (+bag) · tuesday เด็กชายแว่นว่ายน้ำ (+swim) · wednesday พู่กันระบายสี (+art) · thursday ยายนั่งม้านั่งกับหลานชาย (+park) ·
          friday แม่ลูกสาวกินพิซซ่า · saturday เด็กชายเตะบอลกลางสนาม (+ball, +run · kick +ball) · sunday.v2 แม่จูงลูกสาวในสวน (+park · v1 ซ้ำกับภาพของ go → media:check ผิดพลาด → เปลี่ยน) ·
          week ภาพวาดไอคอนปฏิทินตาราง (+calendar)
        · 068: yesterday มือเด็กป้อนอาหารสัตว์ที่สวนสัตว์ (+zoo) · tomorrow เด็กชายยิ้มในงานวันเกิดมีลูกโป่ง (+party/balloon/cake) · soon เด็กหญิงชุดขาวรอที่ประตูกระจก (+window) ·
          now เด็กหญิงวิ่งในทุ่ง (voice male → female · +run) · before มือเด็กล้างใต้ก๊อก (+sink) · after เด็กหญิงยืนในสนามเด็กเล่น (voice male → female · +playground ใหม่ ร่วม slide S2) ·
          first.v2 เด็กหญิงแปรงฟัน (voice male → female · +teeth · v1 เสื้อเด็กมีตัวอักษร) · later หาภาพไม่ได้ → needsAi
        · 069: calendar.v2 ตัวเลขปฏิทินใกล้ๆ (ครอปคำ Wednesday/Thursday ออก) · month ภาพลายเส้นปฏิทินตั้งโต๊ะ · year.v2 เค้กวันเกิดเทียนเลข 4 (เบลอคำฝรั่งเศสบนหน้าเค้ก · +cake/party) ·
          weekend ภาพวาดครอบครัวตั้งแคมป์รอบกองไฟ (+tent, +fire) · holiday ภาพวาดครอบครัวลากกระเป๋าเดินทาง (+bag · pilot +bag) · date ปฏิทินวันที่วงกลมแดง (ตัวย่อวันภาษาเยอรมันจิ๋ว) ·
          watch นาฬิกาข้อมือเด็กสามสี (+clock) · minute นาฬิกาจับเวลาบนลู่วิ่ง (+clock)
        · media:check ผิดพลาด 0 (needsAi 10: + today, later) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4n แล้ว
        · ข้อสังเกตแชททดสอบ (ไม่ขวาง ไม่แก้): date มีตัวย่อวันเยอรมันสีเทาจาง (SA ข้างวงแดง) · evening มีแก้วไวน์บนโต๊ะ ·
          ข้าม Stage: night (S1) ไม่มีแท็ก moon, birthday/cake (S2) ไม่มีแท็กร่วม → ถ้ามีเกมทบทวนข้าม Stage ควรเพิ่มแท็ก
  - [x] 13.3.4n2 หาภาพคำ needsAi อีกรอบ (ผู้ใช้สั่ง 2026-12-21 "ลองหามาก่อน ถ้าไม่ได้ค่อยบอก") — ได้ 3/10 — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · ได้: pass ภาพวาดมือส่งจานข้ามโต๊ะ (บท 009) · return ไอคอนกล่องพัสดุกับเงินมีลูกศรวนกลับ (บท 053 · +box) ·
          rescue ผู้หญิงประคองลูกแมวดำ (บท 063 · +hide = กลุ่ม cat/kitten) · later นาฬิกาทรายสีเขียว (บท 068 · +clock)
        · ยังไม่ได้ (ค้นซ้ำหลายคำค้นแล้ว): spit (มีแต่ภาพแปรงฟัน ไม่มีภาพบ้วน) · enough (นามธรรม) · cheap (มีแต่กระปุกหมู = save) ·
          get-off (ภาพป้ายรถเมล์มีตัวหนังสือ/ดูเป็นรอรถ) · pole (ไม่มีภาพนักดับเพลิงไถลเสา) · today (ภาพปฏิทินมีตัวหนังสือ/ซ้ำ date) → ยัง needsAi 6 คำ
        · media:check ผิดพลาด 0
        · แชททดสอบรอบ 1: pass ไม่ผ่าน (มือสองคนจับกันเหนือไก่งวง ไม่ได้ส่งจาน + มือโดนแถบคำใบ้บัง) → ถอยกลับ needsAi (ลบภาพที่ยังไม่ commit) ·
          return.v2 เติมขาวรอบไอคอนเป็น 4:3 ให้เห็นกล่องกับลูกศรครบ + look-alike-money (เคยมาข้อเดียวกับ cash/bill) · rescue, later พอใช้ได้ · needsAi 7 คำ
        · ผู้ใช้สั่ง 2026-12-21: ทำภาพ Pixabay ต่อไปก่อน พอจบภาพ Stage 3 (13.3.4) ให้เตือนผู้ใช้อีกรอบเรื่องทำภาพ AI ให้คำ needsAi
  - [x] 13.3.4o ภาพบท 071–074 (32/32 คำ · เที่ยวสวนสนุก/ตั้งแคมป์/เที่ยวในเมือง/เล่าเรื่อง) — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 071: theme-park.v2 ภาพวาดสวนสนุกมีปราสาท ชิงช้าสวรรค์ รถไฟเหาะ (ต่อพื้นบน/ล่างเป็น 4:3) · aquarium เด็กหญิงดูปลาในตู้ (voice male → female) ·
          picnic แม่กับลูกนั่งกินบนผ้าปูในสนามหญ้า (+grass) · trip ภาพวาดรถมีกระเป๋าบนหลังคา (+car) · carousel ม้าหมุนสีสด (+horse) · ferris-wheel ชิงช้าสวรรค์กับฟ้า ·
          roller-coaster รถไฟเหาะรางแดง · cotton-candy เด็กหญิงถือสายไหมชมพู
        · 072: camping เต็นท์ริมทะเลสาบมีครอบครัว · tent ภาพวาดเต็นท์ส้มกลางภูเขา · campfire ครอบครัวนั่งรอบกองไฟ · marshmallow ย่างมาร์ชเมลโลว์บนไฟ ·
          flashlight ภาพวาดไฟฉาย · sleeping-bag เด็กหญิงในถุงนอนแดง · forest ทางเดินในป่า · river แม่น้ำไหลผ่านป่า
        · 073: city ตึกเมืองยามค่ำ · apartment ตึกอพาร์ตเมนต์มีระเบียง · skyscraper มองขึ้นตึกระฟ้า · elevator ประตูลิฟต์ · escalator บันไดเลื่อนในห้าง ·
          statue รูปปั้นผู้หญิงในสวน (เลือกแบบใส่เสื้อผ้า) · traffic รถติดยาวบนถนน · sign.v3 ป้ายหยุดแปดเหลี่ยมสีแดง (ลบคำ STOP ออกด้วยสีแดงของป้าย + ต่อฟ้าซ้าย/ขวาเป็น 4:3)
        · 074: tell เด็กหญิงกระซิบบอกเพื่อน (+smiling) · happen.v3 เด็กชายอ้าปากตื่นเต้น (+smiling · v1 ซ้ำภาพ excited, v2 ซ้ำภาพ me → media:check ผิดพลาด → เปลี่ยน) ·
          remember เด็กหญิงกับก้อนความคิดว่าง · forget ภาพวาดนิ้วผูกโบแดง (เตือนความจำ) · show คุณตาเปิดหนังสือภาพให้หลานดู (+grandpa, +book) ·
          fun เด็กชายหัวเราะ · photo เด็กหญิงถ่ายรูปด้วยโทรศัพท์ (+phone ใหม่ ร่วม phone S1) · special เด็กหญิงสวมมงกุฎดอกไม้ (+flower)
        · media:check ผิดพลาด 0 · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4o แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 2 คำ → campfire.v2 กลุ่มคนนั่งล้อมกองไฟในป่ายามค่ำ ไฟอยู่กลางภาพ (v1 ไฟโดนแถบคำใบ้บัง + ฉากคริสต์มาส) ·
          sleeping-bag.v2 ภาพวาดถุงนอนสีเหลือง (v1 ไม่มีถุงนอนในภาพ) · ปรับ: tent.v2 ต่อพื้นล่างแล้วครอป 4:3 ให้เต็นท์ขึ้นกลางภาพ ·
          remember/forget +look-alike-memory ใหม่ (โบผูกนิ้ว = ช่วยจำ)
        · ข้อสังเกตรอบ 2 (ไม่ขวาง): sleeping-bag รอยเย็บคล้ายหนาม ไม่เห็นซิป → ถ้าทำภาพ AI ภายหลัง ควรเป็นเด็กนอนในถุงนอน
  - [x] 13.3.4p ภาพบท 076–079 (30/32 คำ · medium, near = needsAi · รูปทรง/ขนาด/ผิวสัมผัส/คำตรงข้าม) — แชททดสอบผ่าน 2026-12-21 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 076: shape ภาพวาดบล็อกรูปทรงหลายสี · square โน้ตกระดาษสี่เหลี่ยมปักบนบอร์ดไม้ก๊อก (+paper) · triangle.v2 สามเหลี่ยมแดง 3 มิติ (เติมขาวรอบให้ยอดไม่โดนตัด) ·
          rectangle ประตูไม้สีฟ้าทรงสี่เหลี่ยม (ตามประโยค The door is a rectangle) · heart.v2 หัวใจแดงวาดมือ (เติมขาวรอบ) · oval.v2 ไข่สีน้ำตาลในรังฟาง (+egg · v1 ซ้ำภาพ egg) ·
          diamond ภาพวาดว่าวรูปข้าวหลามตัด (look-alike-kite ใหม่ ร่วม kite S2) · corner มุมห้องผนังอิฐขาว
        · 077: size กล่องขาวสามขนาด (+box) · huge หางวาฬโผล่น้ำ (+fish ร่วม whale) · tiny มดตัวเล็กบนก้านไม้ (+bug) · giant ฟักทองใบใหญ่ (+orange ร่วม pumpkin) ·
          than หมาตัวใหญ่นอนกับแมวตัวเล็ก (+dog, +hide = กลุ่ม cat) · wide แม่น้ำกว้าง (look-alike-river ใหม่ ร่วม river) · deep สระลึกมีคนดำน้ำ · medium หาภาพแก้วสามขนาดไม่ได้ → needsAi
        · 078: smooth ก้อนหินเรียบ · rough เปลือกไม้ขรุขระ · fluffy.v2 เมฆปุยบนฟ้า (+sky · v1 ซ้ำภาพ cloud) · bumpy ถนนดินเป็นหลุมมีน้ำขัง · squishy มือเด็กยืดสไลม์ ·
          slimy หอยทากใกล้ๆ (+snail) · prickly ต้นกระบองเพชร · fuzzy.v2 ลูกพีชบนต้น (v1 ซ้ำภาพ juicy)
        · 079: thick หนังสือเล่มหนา · thin สมุดบางกับปากกา (ทั้งคู่ +book) · far ถนนยาวไปภูเขา (+street) · same.v2 เด็กสองคนใส่รองเท้าผ้าใบแดงเหมือนกัน (เบลอป้ายยี่ห้อ · +shoes) ·
          different ถุงเท้าคนละลาย (+socks) · left.v2 ลูกศรแดงชี้ซ้าย · right.v2 ลูกศรเขียวชี้ขวา (เติมขาวรอบ · look-alike-arrow ใหม่) · near หาภาพไม่ได้ → needsAi
        · media:check ผิดพลาด 0 (needsAi 9: + medium, near) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4p แล้ว
        · ข้อสังเกตแชททดสอบ (ไม่ขวาง ไม่แก้): corner สื่ออ่อน (ห้องว่าง ไม่ตรงประโยค "A square has four corners") → พิจารณาทำภาพ AI ตอนจบ Stage 3 ·
          diamond ว่าวตัวเล็กมุมบน · size ถุงใสสีเทา · squishy/slimy ยังไม่มีแท็กร่วม (ภาพต่างกัน)
  - [x] 13.3.4q ภาพบท 081–084 (32/32 คำ · คำถาม/ทำไม/ทำงานยังไง/เกมทาย) — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · คำนามธรรมใช้ภาพฉากหรือสัญลักษณ์ตามประโยค (ไม่มีตัวหนังสือ · เครื่องหมาย ? ถือเป็นสัญลักษณ์)
        · 081: who เด็กหญิงแอบมองจากประตู · when นาฬิกาปลุกลอยหลายเรือน (+clock) · why เด็กหญิงใต้ฟ้าสีคราม (+sky) · how เด็กชายยักไหล่ (+shrug) ·
          which แอปเปิลแดง 2 ลูกกับลูกสีเงินตรงกลาง (+apple) · question.v2 เครื่องหมาย ? สีแดง (เติมขาวรอบ · look-alike-question-mark ใหม่ ร่วม riddle) ·
          answer เด็กๆ ยกมือ (look-alike-raise-hand ใหม่ ร่วม know) · idea หลอดไฟสว่าง (+lamp)
        · 082: curious เด็กหญิงสองคนก้มดูแมลงในหญ้า (+bug) · wonder.v2 เด็กชายหน้าหน้าต่างฝนตก (v1 ซ้ำภาพ sad) · shadow เด็กเดินมีเงายาวยามเย็น ·
          echo เด็กชายป้องปากตะโกน (voice female → male) · float เรือใบของเล่นลอยในอ่าง (+boat) · melt ไอศกรีมละลายเยิ้ม (+icecream) ·
          air ภาพวาดหมีโดนลมพัดผ้าพันคอ · explain.v2 แม่ชูนิ้วอธิบายให้ลูก (v1 ซ้ำภาพ aunt)
        · 083: machine เฟืองจักรกล · switch นิ้วกดสวิตช์ไฟกับภาพวาดหลอดไฟ (+lamp) · battery ภาพวาดแบตเตอรี่ 3 ระดับ · plug ภาพวาดปลั๊กกับเต้ารับ ·
          turn-on.v2 หลอดไฟดับกับหลอดไฟติด · turn-off.v2 ปุ่มปิดเครื่อง (ทั้งคู่เติมขาวรอบ) · remote มือถือรีโมททีวี (+tv) · screen เด็กหญิงจิ้มจอแท็บเล็ต (+tv)
        · 084: guess เด็กหญิงนั่งคิดมีก้อนความคิด (+thinking, +memory ร่วม remember) · clue.v2 แว่นขยายส่องรอยเท้าสัตว์ (เติมขาวรอบ) · riddle ตุ๊กตาขาวกุมหัวกับเครื่องหมาย ? หลายอัน ·
          secret ผู้หญิงทำนิ้วจุ๊ปาก · maybe ผู้ชายยักไหล่ (+shrug) · think ผู้หญิงเอามือแตะคาง (+thinking) · know เด็กชายชูนิ้วชี้ (+raise-hand) · wrong.v2 กากบาทแดง (เติมขาวรอบ)
        · media:check ผิดพลาด 0 (needsAi 9 เท่าเดิม) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4q แล้ว
        · แชททดสอบรอบ 1: how ไม่ผ่าน (ท่ายักไหล่ = ไม่รู้ ซ้ำความหมาย maybe) → how.v2 เด็กชายยกนิ้วโป้ง (ตอบ How are you? = สบายดี) ·
          wonder สื่ออ่อน → wonder.v3 เด็กชี้ฝนบนกระจกรถ (voice male → female · เด็กใส่ชุดชมพู) · wrong ลบแท็ก look-alike-shoes ที่ค้างมา
        · แชททดสอบรอบ 2: ผ่าน + เพิ่มแท็กตามข้อเสนอก่อน commit: wonder +rain (เคยมาข้อเดียวกับ rainy) +window (คล้าย soon) · how +thumbs (ร่วม yes S1)
  - [x] 13.3.4r ภาพบท 086–089 (27/32 คำ · order, manners, excuse-me, seconds, drip = needsAi · คาเฟ่/ขนม/ร้านไอศกรีม/มารยาทบนโต๊ะ) — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 086: cafe ร้านกาแฟโปร่งมีโต๊ะเก้าอี้เหลือง (+table) · menu กระดาษเมนูเปล่าสีเหลืองบนโต๊ะดำ (+paper) · tea ถ้วยชาลายดอกไม้ · coffee.v2 กาแฟดำกับเหยือกนม (v1 ซ้ำภาพ bitter) ·
          lemonade เหยือกน้ำมะนาวกับมะนาว · smoothie สมูทตี้กล้วยในขวดโหลมีหลอด · hot-chocolate แก้วช็อกโกแลตร้อนกับช็อกโกแลตแท่ง (tea/coffee/hot-chocolate +cafe) ·
          order หาภาพสั่งอาหารที่ไม่มีป้ายตัวหนังสือไม่ได้ → needsAi
        · 087: cupcake คัพเค้กครีมช็อกโกแลต · donut โดนัทโรยหน้า · croissant ครัวซองต์บนจาน · pie พายแอปเปิลลายตาราง · brownie บราวนี่โรยพิสตาชิโอ · candy ลูกอมหลากสี ·
          bagel เบเกิลเปล่า · pudding พุดดิ้งเบอร์รีในแก้ว
        · 088: cone โคนเปล่า · scoop ไอศกรีม 2 ลูกบนโคน · flavor ไอศกรีมโคนหลายรส · vanilla ไอศกรีมวานิลลาในชาม · chocolate ช็อกโกแลตแท่งซ้อน ·
          cherry ไอศกรีมถ้วยมีเชอร์รีบนยอด (+icecream) · whipped-cream ทาร์ตราสเบอร์รีโปะวิปครีม (+cake) · lick เด็กชายเลียไอศกรีม
        · 089: chew เด็กหญิงกัดคุกกี้ (+cookie) · slurp ผู้หญิงตักซุป (voice male → female · +soup) · sip เด็กหญิงจิบนมจากแก้ว (+milk) · finish จานเปล่ากับช้อนส้อม (+plate) ·
          drip มือถือไอศกรีมโคน (+icecream) · manners, excuse-me, seconds หาภาพตรงประโยคไม่ได้ → needsAi
        · media:check ผิดพลาด 0 (needsAi 13: + order, manners, excuse-me, seconds) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4r แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 4 คำ → cafe.v2 ร้านกาแฟมีเคาน์เตอร์และคนยืนสั่ง (v1 ห้องโล่ง โต๊ะโดนแถบคำใบ้บัง) · croissant.v2 ครัวซองต์ 2 ชิ้นบนจาน (v1 หนังสือพิมพ์มีตัวหนังสืออังกฤษ) ·
          lick.v2 เด็กชายแลบลิ้นเลียไอศกรีมซอฟต์เสิร์ฟ (v1 ปากกับโคนโดนแถบคำใบ้บัง) · drip ไม่สื่อ (ไม่เห็นหยด) → ถอยกลับ needsAi · ปรับ: menu +bread (มีขนมในภาพ) · needsAi 14 คำ
        · แชททดสอบรอบ 2: ผ่าน + cafe +checkout +store (ภาพใหม่มีเคาน์เตอร์ เคยมาข้อเดียวกับ counter) · ไม่แก้: lick ลิ้นเฉียดขอบบนแถบคำใบ้ (ยังเห็น)
  - [x] 13.3.4s ภาพบท 091–094 (24/32 คำ · plan, sleepover, doorbell, host, bring, stay, arrive, invitation = needsAi · แผนวันหยุด/จัดกระเป๋า/สวนสาธารณะ/ไปบ้านเพื่อน) — แชททดสอบผ่าน 2026-12-21 (รอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 091: hiking พ่อกับลูกชายยืนชมวิวภูเขา · soccer ภาพวาดเด็กชายเตะบอล · basketball.v2 เด็กหญิงถือลูกบาส (เบลอยี่ห้อบนลูก) · playdate เด็กชาย 2 คนต่อตัวต่อ (+block) ·
          movie คนดูหนังทางทีวีกับถ้วยป๊อปคอร์น (+tv) · piano เด็กหญิงเล่นเปียโน · plan นามธรรม · sleepover ภาพที่ดีที่สุดซ้ำกับ fort → needsAi
        · 092: pack กระเป๋าเป้วางบนโต๊ะ · suitcase กระเป๋าเดินทางหนังเปิดฝา · water-bottle เด็กชายดื่มน้ำจากขวด (+drink) · goggles เด็กหญิงแว่นว่ายน้ำชมพูในสระ ·
          camera มือถือกล้อง (ไม่เห็นยี่ห้อ) · sun-hat เด็กหญิงหมวกชมพู · snorkel ท่อหายใจกับตีนกบ · travel ครอบครัวเดินไปขึ้นเครื่องบิน
        · 093: frisbee เด็กชายขว้างจานร่อน (+throw) · skateboard เด็กชายกระโดดสเก็ตบอร์ด · roller-skates เด็กหญิงโรลเลอร์สเก็ต · hopscotch ตารางกระโดดมีเลข (+numbers) ·
          monkey-bars เด็กหญิงห้อยราว (voice male → female) · sprinkler สปริงเกลอร์ฉีดน้ำบนสนามหญ้า · trampoline เด็กชายกระโดดแทรมโพลีน · jungle-gym เด็กปีนเชือกในสนามเด็กเล่น
          (monkey-bars, jungle-gym, trampoline +playground)
        · 094: ring.v2 นิ้วกดกระดิ่งเคาน์เตอร์ (เติมขาวรอบ · look-alike-bell ใหม่ ร่วม bell S1) · gift.v2 มือยื่นกล่องของขวัญชมพู (v1 ซ้ำภาพ thank-you) ·
          doorbell, host, bring, stay, arrive, invitation หาภาพตรงประโยค/ไม่มีตัวหนังสือไม่ได้ → needsAi
        · media:check ผิดพลาด 0 (needsAi 22) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4s แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 4 คำ → soccer.v2 เติมขาวรอบให้ลูกบอลพ้นแถบคำใบ้ · trampoline.v2 ต่อพื้นล่าง+ข้าง ให้แทรมโพลีนขึ้นเหนือแถบ ·
          roller-skates.v2 ต่อพื้นล่างให้รองเท้าสเก็ตพ้นแถบ · camera.v2 เบลอคำ Canon และตัวอักษรบนปุ่ม · ปรับ: movie.v2 ผู้หญิงกินป๊อปคอร์นถือรีโมท (v1 จอทีวีเป็นฉากแอ็กชันระเบิด ไม่เหมาะกับเด็ก)
        · แชททดสอบรอบ 2: roller-skates ยังโดนบัง → roller-skates.v5 ดาวน์โหลดต้นฉบับใหม่ ต่อพื้นล่างแล้วครอปให้เท้าอยู่ ~75% ความสูง ·
          trampoline.v5 ต้นฉบับใหม่ ต่อพื้นล่าง + เติมขาวซ้ายขวา (v2 ต่อขอบแบบ mirror มีเศษรองเท้าโผล่ขอบ) · soccer, movie, camera ผ่าน
  - [x] 13.3.4t ภาพบท 096–099 (21/32 คำ · 11 คำ = needsAi · ทำเองได้/ผลัดกัน/ช่วยงานบ้าน/พร้อมไปอนุบาล) — ขั้นสุดท้ายของภาพ Stage 3 — แชททดสอบผ่าน 2026-12-21 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 096: tie มือผูกเชือกรองเท้าผ้าใบขาว (+shoes) · spread มือทาเนยบนขนมปังกับไข่ดาว (+bread, +egg) · fill เทชาลงถ้วย (+drink, +cafe) · flush ชักโครกผนังแดงเห็นปุ่มกด (+potty · ต่างจากภาพ toilet) ·
          set ผู้หญิงจัดโต๊ะอาหาร (+plate) · myself, buckle, make หาภาพไม่ได้ → needsAi
        · 097: timer นาฬิกาจับเวลารูปไข่ (มีแต่ตัวเลข · +clock) · whose ลูกเต๋า (+dice ร่วม game) · patient, swap, trade, go-ahead, again, last นามธรรม/ภาพไม่ตรง → needsAi
        · 098: chore มือเด็กล้างถาดในอ่าง (+sink, +give-help) · dishwasher มือใส่จานในเครื่องล้างจาน (+plate) · rake คราดกองใบไม้ · dust ผู้หญิงถือไม้ปัดขนไก่ ·
          polish มือขัดรองเท้าหนัง (+shoes) · helper เด็กหญิงช่วยแม่หั่นผัก (+kitchen) · clear, unpack → needsAi
        · 099: kindergarten เด็กอนุบาลนั่งเรียงในห้อง (+teacher) · learn เด็กชายอ่านหนังสือบนสนามหญ้า (+book) · write เด็กหญิงเขียนหนังสือที่โต๊ะ (+paper) ·
          letter ตัว A ไม้ 3 ตัว · alphabet ลูกเต๋าไม้ตัวอักษร (คำนี้คือตัวอักษร จึงมีตัวอักษรในภาพได้ · ทั้งคู่ +alphabet) · number.v2 มือชูนิ้วนับ 1–5 (เติมขาวรอบ · +hand) ·
          class.v2 ห้องเรียนอนุบาลกับดินสอสี (v1 ซ้ำภาพ listen · +teacher) · practice เด็กชายขี่จักรยานทรงตัว (+bike)
        · media:check ผิดพลาด 0 (needsAi 33) · ภาพที่บันทึกตรวจด้วยแผ่นรวมจำลองการ์ด c-4t แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 2 คำ → tie.v4 เด็กหญิงก้มผูกเชือกรองเท้าบนสนามหญ้า (ต่อพื้นล่างให้รองเท้าพ้นแถบ · voice male → female ·
          v1 รองเท้ามีโลโก้ Nike และไม่ได้กำลังผูก · v2 ซ้ำภาพ put-on) · write.v2 ต่อพื้นล่างให้มือ ดินสอ กระดาษพ้นแถบคำใบ้ · สื่ออ่อนแต่รับได้: spread, whose
  - [x] 13.3.4u ภาพ AI Stage 3 ชุด 1 (10 คำ · Gemini · สไตล์อนิเมะญี่ปุ่นวาดมือ สีน้ำ เหมือน 13.2.6b) — แชททดสอบผ่าน 2026-12-21 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · ผู้ใช้สั่ง 2026-12-21 หลังจบภาพ Pixabay Stage 3: "เอาพรอมภาพมาเลย" → Claude เขียน prompt (สไตล์ร่วม + ฉากต่อคำ · ไม่มีตัวหนังสือ · ล่าง 15% เป็นพื้นหลัง) → ผู้ใช้สร้างใน Gemini → npm run image:import-ai
        · pass เด็กชาย 2 คนส่งถ้วยกลางโต๊ะ (+drink) · spit เด็กชายชุดนอนบ้วนน้ำลงอ่าง (+sink) · enough จาน 4 คัพเค้ก 4 เก้าอี้ 4 (+cake) ·
          cheap เด็กหญิงถือลูกบอลแดงป้ายเหรียญเดียว (+ball/money/toy) · get-off เด็กชายจูงมือพ่อก้าวลงรถเมล์ · pole นักดับเพลิงไถลเสา (+firefighter) ·
          today เด็กหญิงชี้ปฏิทินช่องวงแดงรูปพระอาทิตย์ (ไม่มีตัวเลข) · medium แก้ว 3 ขนาด เด็กหญิงชี้แก้วกลาง (+cafe) ·
          near เด็กหญิงที่ประตูรั้วชี้สนามเด็กเล่นข้างบ้าน (+playground, +house-outside) · order เด็กหญิงยกมือสั่งที่เคาน์เตอร์ เมนูเป็นรูป
        · เพศคนในภาพตรง voice เดิมทุกคำ · ภาพ 600×450 26–55 KB · ภาพที่ผู้ใช้ส่งเกินมา (enough ซ้ำ 1 · ตุ๊กตาหมีตก) ไม่นำเข้า · media:check ผิดพลาด 0 (needsAi 23)
        · แชททดสอบ: ผ่าน + เพิ่มแท็กก่อน commit: pole +emergency (ภาพมีรถดับเพลิง) · medium/size +look-alike-sizes ใหม่ (ของ 3 ขนาด)
  - [x] 13.3.4v ภาพ AI Stage 3 ชุด 2 (12 คำ · Gemini · บท 089–094) — แชททดสอบผ่าน 2026-12-21 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน · bring +present ตามข้อเสนอ)
        · drip เด็กหญิงไอศกรีมละลายหยด · manners เด็กหญิงนั่งตักซุปเรียบร้อย แม่ยิ้ม (+table, +soup) · excuse-me เด็กชายยกมือเรียกพนักงาน (+raise-hand, +drink) ·
          seconds เด็กชายยื่นจาน พ่อตักสปาเกตตีเพิ่ม (+plate, +noodles) · plan เด็กหญิงวาดแผนเป็นรูปมีลูกศร (+art) · sleepover เด็กหญิง 3 คนชุดนอนในถุงนอน (+tent) ·
          doorbell เด็กชายกดกริ่ง (+bell) · host ผู้หญิงเปิดประตูต้อนรับครอบครัวถือของขวัญ (+present) · bring เด็กชายถือเค้กเดินกับแม่ · stay เด็กหญิงจับมือแม่ที่ประตูอยากอยู่ต่อ (+door) ·
          arrive ครอบครัวเพื่อนลงจากรถ พ่อลูกโบกมือที่ระเบียง (เบลอโลโก้รถ · +car, +waving, +door) · invitation เด็กหญิงชูการ์ดเชิญรูปลูกโป่ง/เค้ก (+balloon)
        · เพศตรง voice เดิมทุกคำ · ภาพ 600×450 32–55 KB · media:check ผิดพลาด 0 (needsAi 11)
        · ชุด 3 (11 คำ บท 096–098: myself, buckle, make, patient, swap, trade, go-ahead, again, last, clear, unpack) — ผู้ใช้จะสร้างพรุ่งนี้ (โควตา Gemini หมด 2026-12-21)
  - [x] 13.3.5 สร้างเสียง Stage 3 ครบ (4,772 ไฟล์ · Kokoro CPU) — แชททดสอบผ่าน 2026-12-22 (รอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · `npm run audio:generate -- --stage 3`: คำศัพท์ 640 คำ × 6 (คำ/ประโยค/วลี × ปกติ/ช้า) = 3,840 · บทสนทนาบทเรียน 100 บท 882 · สถานที่ 5 หัวข้อ 41 ·
          รอบแรกค้างที่ 4,740/4,753 (เซสชัน Claude ปิด Kokoro ดับ) → เปิด Kokoro ใหม่ รันซ้ำ สร้างที่เหลือ 13 ไฟล์ + ใส่ path ลง vocab/บทสนทนา (สคริปต์เขียนตอนจบรอบ)
        · พบ: --stage 3 กรองสถานที่ด้วย unlockStage → home/bedtime (หัวข้อ S3 ในสถานที่ที่เปิดตั้งแต่ S1) ไม่ถูกนับ → รันแบบไม่ใส่ --stage สร้างเพิ่ม 9 ไฟล์ ·
          ข้อเสนอ (ขั้นโค้ดภายหลัง): ให้ --stage กรองหัวข้อสถานที่ตาม stage ของหัวข้อ ไม่ใช่ของสถานที่
        · ตรวจ: dry-run ทั้งหมด ต้องสร้าง 0 (มีครบ 7,494) · การ์ด S3 640/640 มี audio ครบ 6 field · media:check ผิดพลาด 0 (ไม่มีคำเตือนเสียงขาดแล้ว) · dev /media/audio/... → 200
        · ยังไม่มีเสียง: ประโยคตัวละครของเกม mini-role-play (rolePlay.en) — ยังไม่มีโค้ดรองรับ → 13.3.5b
        · แชททดสอบรอบ 1: ครบ 4,772 ถอดรหัสได้ หัว/ท้ายปกติ voice ตรงทุกไฟล์ · ⚠️ คำเดี่ยว S3 ดังกว่า S1–2 ราว 1–1.5 dB (words/normal ค่ากลาง -15.2 vs -16.7) ·
          sentences/slow/tell peak +0.8 (clip 1 sample) · sentences/normal/different peak -0.2 → แก้: words/normal+slow ของ S3 1,280 ไฟล์ volume -1.4 dB ·
          tell -2.5 dB · different -2.7 dB (เข้ารหัสใหม่ mono 48 kbps 24 kHz แล้วตัด ID3/Xing ด้วย -c:a copy ให้ตรงมาตรฐาน media:check) ·
          วัดเทียบ (สุ่ม 60 คำ) ค่ากลาง S3 ≈ S1 (ต่าง 0.1 dB) · tell peak -2.0 · different peak -2.2
        · แชททดสอบรอบ 2: คำเดี่ยวผ่าน · tell/different เบาเกิน (-19.5/-19.9 เทียบประโยคอื่น -16.3) · หัวไฟล์เงียบยาวขึ้น ~48 ms (เข้ารหัสซ้ำเพิ่ม priming ของ encoder) →
          ลบ 1,282 ไฟล์แล้วสร้างใหม่จาก Kokoro (ไม่เข้ารหัสซ้ำหลายรอบ) → ปรับรอบเดียว: ตัด 1,105 samples หัวไฟล์ (priming) + คำเดี่ยว volume -1.4 dB ·
          tell/different ใช้ alimiter 0.6 แทนลด gain · ส่งออกแบบ pipe (ไม่มี ID3/Xing) · ผล: tell -17.0 LUFS peak -2.8 · different -16.8 peak -2.6 · คำ S3 ≈ S1 (ต่าง 0.3 dB)
  - [x] 13.3.5b เสียงตัวละครในเกม Mini Role-play (โค้ด + เสียง 640 ไฟล์ · ขั้นเสี่ยง — ผู้ใช้ tag before-13.3.5b แล้ว) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · vocab.schema: audioRolePlay (audio/roleplay/<id>.mp3 · ไม่บังคับ · มี audioRolePlay แต่ไม่มี rolePlay = ไม่ผ่าน) · spec "ข้อมูลคำศัพท์" เพิ่มแล้ว ·
          audio-plan planVocabAudio(words, characterVoice) วาง 1 ไฟล์ความเร็วปกติ เสียงตัวละครจาก characters.json (ไม่มีเสียง = throw) · VOCAB_FIELD_BY_FOLDER + vocab-audio-fields รู้จัก field ใหม่ ·
          generate-audio ส่ง characterVoice + คำที่ไม่มี rolePlay ห้ามได้ field คืน · check-assets ตรวจ audioRolePlay เฉพาะคำที่มี rolePlay ·
          vocab-card-data rolePlay.audio → mini-role-play ส่ง audio เข้า bubble ตัวละคร (ปุ่มฟัง/ฟังช้าของ DialogueBubble เดิม)
        · `npm run audio:generate`: สร้าง 640/640 (การ์ด S3 ทุกใบมี rolePlay) · อัปเดต vocab 640 คำ · dry-run ต้องสร้าง 0 (ครบ 8,134) · สุ่ม 8 ไฟล์ -16.3 ถึง -15.9 LUFS peak ≤ -2.1
        · ตรวจ: tsc + lint ผ่าน · media:check ผิดพลาด 0 · รีสตาร์ท dev (รัน typecheck ระหว่าง dev เปิด) · หน้า 086 / ui-preview / roleplay mp3 → 200
        · แชททดสอบรอบ 1: ผ่าน (640 ไฟล์ voiceId/ข้อความ/speed ตรง · ค่ากลาง -16.1 LUFS · schema กันครบ) · roleplay/hill peak -0.1 → ตัด priming + alimiter 0.6 แบบ tell/different
  - [x] 13.3.5c audio:generate --stage กรองหัวข้อสถานที่ตาม stage ของหัวข้อ (โค้ด · ข้อเสนอจาก 13.3.5) — แชททดสอบผ่าน 2026-12-22 (รอบแรก · บัญชีจริงไม่ได้เขียน)
        · loadDialogues: เดิมกรองด้วย place.unlockStage → home/bedtime (minStage 3 ในบ้านที่เปิด S2) หลุดจาก --stage 3 · ใหม่: topic.minStage ?? place.unlockStage
        · dry-run: --stage 1 = 640 (ไม่มีสถานที่) · --stage 2 = 2,082 (home 2 หัวข้อ 18 ไฟล์) · --stage 3 = 5,412 (6 หัวข้อ 50 ไฟล์ รวม bedtime) · ผลรวม = 8,134 ตรงกับไม่ใส่ --stage · ต้องสร้าง 0 ทุกแบบ
        · ตรวจ: tsc + lint ผ่าน (tsc --noEmit ไม่เขียน next-env.d.ts)
        · ข้อสังเกตแชททดสอบ (ไม่ขวาง · ไว้ตอนทำ Stage 4+): --stage N ที่ยังไม่มีคำศัพท์ (เช่น 5) หยุดที่ loadVocab ก่อนนับบทสนทนา → ถ้าต้องสร้างเสียงสถานที่ก่อนมีคำศัพท์ ให้ main ไม่ throw เมื่อมีบทสนทนา
  - [x] 13.3.4w ภาพ AI Stage 3 ชุด 3 (11/11 คำ + แทน corner, sleeping-bag · Gemini) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · media:check ผิดพลาด 0 · ภาพคำศัพท์ S3 ครบ 640/640 · บัญชีจริงไม่ได้เขียน)
        · ผู้ใช้สั่ง 2026-12-22: ภาพ AI ต่อจากนี้ใช้สไตล์ภาพเหมือนจริง (คนจริง) ไม่ใช่อนิเมะ · ภาพอนิเมะที่นำเข้าไปแล้วใช้ต่อได้ (ชุดนี้ Gemini สร้างแบบเหมือนจริงมา)
        · myself เด็กหญิงรูดซิปเสื้อเอง แม่ไขว้มือหลังยิ้ม (+coat) · buckle เด็กหญิงคาดเข็มขัดในคาร์ซีท (+car · เบลอสติกเกอร์เบาะ) · make เด็กหญิงจัดผ้าห่ม (+bed) ·
          patient เด็กหญิงยืนรอชิงช้า (+swing, +playground) · swap เด็กชาย 2 คนแลกหุ่นยนต์กับรถบรรทุก (+robot, +toy) · go-ahead เด็กชายผายมือให้เพื่อนลงสไลเดอร์ (+playground) ·
          again เด็กหญิงก้มเก็บลูกบาสหน้าแป้นของเล่น (+ball · เบลอโลโก้แป้น) · last เด็ก 5 คนเข้าแถว คนท้ายยกมือ (+school, +raise-hand · เบลอแผ่นตัวอักษรบนผนัง) ·
          clear เด็กชายถือจานซ้อนไปซิงก์ (+plate, +sink · เบลอฉลากน้ำยาล้างจาน) · unpack เด็กชายกับพ่อเอาของออกจากถุง (+bag/bread/apple/milk · เบลอใบเสร็จ ฉลากนม)
        · แทนภาพเดิมที่สื่ออ่อน (ข้อเสนอแชททดสอบ 13.3.4o/p): corner.v2 เด็กชายชี้มุมสี่เหลี่ยมที่มีจุด 4 มุม (+paper ร่วม square · เบลอปากกาเมจิก) ·
          sleeping-bag.v3 เด็กหญิงหลับในถุงนอนส้มในเต็นท์ · git rm corner.webp, sleeping-bag.v2.webp
        · แชททดสอบรอบ 1: ผ่าน 12 คำ + เพิ่มแท็ก: last/line-up +look-alike-line ใหม่ (ภาพเข้าแถวคนท้ายยกมือ) · raise +raise-hand (ร่วม last) · trade นำเข้าหลังส่งทดสอบ → รอบ 2
        · trade (ผู้ใช้ส่งตามมา · prompt สไตล์เหมือนจริง) เด็กหญิง 2 คนแลกแผ่นสติกเกอร์ที่โต๊ะ (swap tag อยู่แล้ว +table) → needsAi ว่าง · ภาพคำศัพท์ S3 ครบ 640/640 · patient 108 KB (เกิน 60 KB คำเตือน) · media:check ผิดพลาด 0
  - [x] 13.3.9 ปิด Stage 3: npm run predeploy + แก้ npm audit (security) — แชททดสอบผ่าน 2026-12-22 (audit 0 ทั้ง --omit=dev และเต็ม · prisma ผ่าน · บัญชีจริง: เปิดดูหน้า games/review ตัวจับเวลาเดิน ~20–30 วิ ไม่มีการเขียนอื่น)
        · predeploy รอบแรก ❌ ข้อ 6: npm audit high 2 — mysql2 ≤ 3.24.6 (SQL injection ภายใต้ NO_BACKSLASH_ESCAPES) ที่ prisma 7.10.1 (CLI · devOptional) ดึงมา ·
          npm audit fix --force จะถอย prisma เป็น 6.19.3 (breaking) → ใช้ package.json overrides mysql2 3.27.0 (แบบเดียวกับ effect ใน 12.x) · โปรเจกต์ใช้ postgresql ไม่ได้ใช้ mysql2
        · หลังแก้: npm audit --omit=dev 0 · prisma validate / generate / migrate status (2 migrations up to date) ผ่าน · lockfile เปลี่ยนแค่ mysql2 + ตัด named-placeholders
        · predeploy รอบสอง ✅ 13 ❌ 0 "push ได้" (gitleaks · build · ไม่มีค่าลับ/map ใน .next/static · dev route 404 · audit · lint · typecheck · public/ · check-assets ผิดพลาด 0) ·
          รีสตาร์ท dev หลัง build · /th, บท 097, ui-preview → 200
- [x] 13.4 Stage 4 Kindergarten – เริ่มอ่าน (เริ่ม 2026-12-22 · ผู้ใช้เลือก: Phonics Sound ใช้เสียงคำ · บทละ 10 คำ · จบ 2026-12-29: คำ 640 · บท 80 · บทสนทนา 80 + สถานที่ 6 · ภาพ 640/640 · เสียง 4,621 · predeploy ✅ — รอผู้ใช้ push)
  แนวสอน: 80 บท = 64 บทสอน × 10 คำ (640 คำ ≈ เป้า 650) + บททบทวน 16 (ทุก 5 บท) · 16 หน่วย หน่วยละ 1 phonics focus + 1 ธีม + 1 รูปประโยคต่อเนื่อง ·
  ตัวหนังสืออังกฤษแสดงเลย (READ · textMode always) · เขียนคำ (WRITE) ตั้งแต่บท 61 (stages.ts skillRules) → Word Builder / Type the Word เฉพาะ 061–080 ·
  การ์ด = คำ + ภาพ + phrase = ประโยคต่อเนื่อง 5–10 คำ มีคำเชื่อม (and / but / because / so / then) ตาม spec "พูดเป็นประโยคต่อเนื่อง" ·
  phonicsFocus (field ใหม่) = ตัวอักษร/กลุ่มเสียงที่เกม Phonics Sound ถาม (เช่น b, sh, a_e) — เกมเล่นเสียงคำที่มีอยู่แล้วให้เลือกตัวอักษร (ไม่ต้องสร้างเสียงหน่วยเสียงแยก)
  แผน 16 หน่วย (ร่าง — ปรับได้ตอนทำคำศัพท์ · คำใหม่ห้ามซ้ำ S1–3):
  001–005 เสียงต้น a–m · ห้องเรียนอนุบาล · 006–010 เสียงต้น n–z · กีฬาและการเคลื่อนไหว · 011–015 สระ a สั้น · ในครัว ·
  016–020 สระ e/i สั้น · ร่างกายและการดูแลตัวเอง · 021–025 สระ o/u สั้น · สัตว์ป่าและแมลง · 026–030 sh/ch/th/wh · ทะเลและแม่น้ำ ·
  031–035 พยัญชนะควบ (bl, st, fr …) · สวนและต้นไม้ · 036–040 สระเสียงยาว e ท้ายคำ (a_e, i_e, o_e) · นิทานและเทพนิยาย ·
  041–045 ee/ea · อวกาศและท้องฟ้า · 046–050 ai/ay/oa · เมืองและงาน · 051–055 ar/or/er · เสื้อผ้าและเครื่องแต่งกาย ·
  056–060 sight words ในประโยค · ดนตรีและศิลปะ · 061–065 -ing/-ed (เริ่มเขียนคำ) · วิทยาศาสตร์ง่ายๆ · 066–070 พหูพจน์ -s/-es · วันสำคัญและฤดูกาล ·
  071–075 คำประสม (sunflower, raincoat) · เดินทางท่องเที่ยว · 076–080 ทบทวนทุกเสียง · เตรียมขึ้นประถม
  ลำดับงาน: 13.4.0 field phonicsFocus + เกม Phonics Sound (โค้ด · ขั้นเสี่ยง schema) → 13.4.1 คำศัพท์ (a–h ขั้นละ ~10 บท) → 13.4.2 บทเรียน → 13.4.3 บทสนทนา + สถานที่ที่ปลดล็อก S4 →
  13.4.4 ภาพ → 13.4.5 เสียง → ปิด stage (predeploy)
  เกม S4 ที่มีแล้ว (ทำในเฟส 7): read-and-pick-picture · memory-cards · word-builder · type-the-word · ขาด phonics-sound
  - [x] 13.4.0 field phonicsFocus + เกม Phonics Sound (โค้ด · ขั้นเสี่ยง — ผู้ใช้ tag before-13.4.0 แล้ว) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · 123,000 ข้อเสียงซ้ำ 0 · บัญชีจริงไม่ได้เขียน · ข้อสังเกต: คู่ f/v, s/z ยังเป็นตัวหลอกกันได้ — ตั้งใจให้ฝึกแยก)
        · vocab.schema phonicsFocus (ไม่บังคับ · a–z 1–3 ตัว หรือ [aeiou]_e) + phonicsFocusInWord ตรวจว่าอยู่ในคำ (a_e = สระ+พยัญชนะ 1 ตัว+e) · vocab-card-data ส่ง phonicsFocus ·
          registry "phonics-sound" (LISTEN+READ · minStage 4 · ภาพ · เสียงคำ · needsPhonics · ไม่จับเวลา) · playableGameWords + มินิเกมข้ามคำที่ไม่มี phonicsFocus
        · features/games/phonics-sound: phonics-rounds.ts (ตัวหลอก 3 ตัวชนิดเดียวกับคำตอบ — จาก phonicsFocus ของ pool ก่อน แล้วชุดมาตรฐาน · ห้ามตัวที่อยู่ในคำนั้นด้วย) ·
          phonics-sound.tsx: ภาพ + ปุ่มฟัง/ฟังช้า (เล่นเองตอนเริ่มข้อ) → 4 ปุ่มตัวอักษร · ผิด = กากบาท เลือกใหม่ (retried) · ถูก = แสดงคำ + ไปข้อถัดไปเอง · คำไม่แสดงก่อนตอบ
        · lesson-games + i18n th/en (names/instructions/phonicsOption/Wrong/Answer/OptionsLabel) · ui-preview "ลองเกมจริง" มีเกมนี้ (การ์ด S1 + phonicsFocus ตัวอย่าง = ตัวอักษรแรก) · spec "เกม" + "ข้อมูลคำศัพท์"
        · ตรวจ: tsc + lint ผ่าน · สคริปต์ 2,000 รอบ: ตัวเลือก 4 ไม่ซ้ำ มีคำตอบ ไม่มีตัวหลอกที่อยู่ในคำ (ผิด 0) · schema: ตัวอักษรไม่อยู่ในคำ/รูปแบบผิด = ไม่ผ่าน
        · แชททดสอบรอบ 1: ผ่าน 6 ข้อ · ⚠️ ตัวหลอกเสียงเดียวกับคำตอบ (cat มี k 25% · bird มี er/ur 26% · sheep/ea · rain/ay) → SAME_SOUND 14 กลุ่ม ({c,k,q,ck} {s,c} {j,g} {f,ph} {w,wh}
          {ee,ea,e_e} {ai,ay,a_e} {oa,ow,o_e} {igh,ie,i_e} {er,ir,ur} {oo,ew,u_e} {or,aw,au} {oi,oy} {ou,ow}) ห้ามเป็นตัวหลอกของกันและกัน ·
          a_e ต้องอยู่ท้ายคำ (+s/d) — ไม่นับ careful/over/ever · ทดสอบ 33,000 ข้อ: ครบ 4 ตัวเลือก · เสียงซ้ำ/อยู่ในคำ 0 · ไม่แก้: play() ซ้ำครั้งแรก (StrictMode dev) · focus หัวข้อทุกข้อ (a11y)
  - [x] 13.4.1a คำศัพท์บท 001–010 (content/vocab/04-kindergarten.json ใหม่ 80 คำ = บทสอน 8 × 10) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · มีข้อเสนอรอบ 1)
        · บท: 001-my-kindergarten-room · 002-art-corner · 003-science-corner · 004-classroom-jobs (เสียงต้น a–m · รูปประโยค "… and …") ·
          006-sports-day · 007-on-your-marks · 008-team-games · 009-move-and-wiggle (เสียงต้น n–z · รูปประโยค "…, then …") · 005/010 บททบทวน
        · phrase = ประโยคต่อเนื่อง 5–10 คำ มีคำเชื่อม · phonicsFocus = ตัวอักษรแรก (เลี่ยงคำขึ้นต้น ch/sh/th/wh/kn/wr และ c/g เสียงอ่อน · x ไม่มีคำขึ้นต้นที่เหมาะ — สอนเป็นเสียงท้ายในหน่วยทบทวน) ·
          usage active · voice หญิง 41 ชาย 39 · tag แรก = โฟลเดอร์ภาพ (ใหม่: science, sports) · look-alike ใหม่: computer, workout, paddle, tennis, score, wiggle, mat
        · generator gen-vocab-04 (+ data 04a) + ตัวตรวจ check-vocab-04 (scratchpad): schema · ไม่ซ้ำ Stage 1–3 และใน Stage 4 (id + รูปคำ) · บทละ 10 ไม่ลงบททบทวน ·
          phrase มีคำการ์ด 5–10 คำ มีคำเชื่อม · ตัวตรวจการพูด: พูดตรง = 100 / ขีดเป็นเว้นวรรค (push-up, tug-of-war) ผ่าน / ขาดคำการ์ด = ไม่ผ่าน ·
          phonicsFocus = ตัวแรก + ตัวหลอก Phonics Sound ครบ 3 ไม่อยู่ในคำ · look-alike มีคำอื่นร่วม → 1,296 ข้อผ่าน
        · media:check ผิดพลาด 0 (เตือนเพิ่ม: ภาพ 80 · เสียง 480) · dev: /th, Stage 3, บท 3/001, /games, image-picker, ui-preview → 200 · /th/stage/04-kindergarten → 404 (ยังไม่มีบท — ทำใน 13.4.2)
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ) → oar (เสียง /ɔːr/ ไม่ใช่ o สั้น) → otter (ว่ายเหมือนตัวนาก · โฟลเดอร์ animals) · net ใช้ตาข่ายประตูฟุตบอลทั้งตัวอย่าง/phrase/คำแปล ·
          zoom ค้นภาพลื่นสไลเดอร์ · look-alike: yell/pom-poms cheer · cubby/label/bookshelf shelf · copy/journal/doodle writing · net/volleyball net · paddle ตัด paddle (ไม่มีคู่แล้ว) → ตัวตรวจ 1,303 ข้อผ่าน
          · ไม่ทำ: rolePlay S4 (เกม mini-role-play ข้ามการ์ดที่ไม่มี rolePlay · บท S4 ใน 13.4.2 จะไม่ใส่เกมนี้) · ภาพหายาก/มีตัวหนังสือ → ดูตอนเลือกภาพ 13.4.4 · 404 script-tag error ใน dev = ปัญหาเดิมของ not-found
  - [x] 13.4.1b คำศัพท์บท 011–020 (+80 คำ → 04-kindergarten.json รวม 160) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · มีข้อเสนอรอบ 1)
        · บท: 011-in-the-kitchen · 012-fruit-bowl (ผลไม้ไทย mango, mangosteen, rambutan, jackfruit, tamarind …) · 013-cooking-dinner · 014-family-dinner
          (สระ a สั้น · phonicsFocus "a" · รูปประโยค "… because …") · 016-body-parts · 017-five-senses · 018-feeling-sick · 019-healthy-habits
          (สระ e/i สั้น · phonicsFocus "e" 15 / "i" 25 · รูปประโยค "…, so …") · 015/020 บททบทวน
        · voice หญิง 41 ชาย 39 · โฟลเดอร์ภาพใหม่: senses · look-alike ใหม่: rice (+rice S2), secret (+secret S3), headache ·
          ทุกคำมีเสียงสระของหน่วยตรงกับตัวอักษร (เลี่ยง a ที่ไม่ใช่ /æ/ เช่น kebab, basil, apricot)
        · generator gen-vocab-04 (+ data 04b) + check-vocab-04 → 2,337 ข้อผ่าน (ทั้ง 160 คำ) · media:check ผิดพลาด 0 (เตือน ภาพ 160 · เสียง 960) · /th, Stage 3, /games → 200
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ) → headache (e สะกด ea) → temperature · mash "for the baby" · snap ใช้ long beans (ตรงคำแปลถั่วฝักยาว) ·
          look-alike: clippers knife→hand · chat/thankful/fancy dinner · cabinet +shelf · mangosteen/passion-fruit purple-fruit · lips +smiling ·
          skin/itchy arm · chest/belly-button/hip torso · well/energy +strong · dizzy headache→hurt → 2,351 ข้อผ่าน
          · ไม่แก้: saucepan/salmon/half/asparagus (a สั้นอยู่ในคำ แม้ไม่ตรงไปตรงมา) · ภาพหายาก → 13.4.4
  - [x] 13.4.1c คำศัพท์บท 021–030 (+80 คำ → รวม 240) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · มีข้อเสนอรอบ 1)
        · บท: 021-forest-friends · 022-on-safari · 023-little-creatures · 024-animal-park (สระ o/u สั้น · o 20 / u 20 · รูปประโยค "…, but …") ·
          026-under-the-sea · 027-by-the-river · 028-boats-and-docks · 029-seaside-fun (sh 16 / ch 13 / th 7 / wh 4 · รูปประโยค "…, and then …") · 025/030 บททบทวน
        · voice หญิง 40 ชาย 40 · look-alike ใหม่: tiger (+tiger S2), elephant (+elephant S2), crab (+crab S3), lobster, shark, dots (+dot), nut (+cashew), bones (+skeleton)
        · check-vocab-04 → 3,404 ข้อผ่าน (240 คำ) · media:check ผิดพลาด 0 (เตือน ภาพ 240 · เสียง 1,440) · /th, Stage 3, /games → 200
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ) → look-alike กับคำเก่า: bobcat/cat (S1) cat · stuck +puddle-boots (boots S2, mud S3) · through/tunnel (S2) tunnel ·
          puffin/penguin (S3) penguin · whoosh/crash/ocean (S3) ocean-wave (แทน wave ที่เป็นโบกมือ) · thaw/ice (S2) ice · marsh/pond (S3) pond · chips +fries ·
          crunch ตัวอย่างเป็นคำนาม · perch "The birds fly down, and then they perch." → 3,411 ข้อผ่าน · ไม่แก้: moth /mɔːθ/ (สอนเป็น o สั้นได้)
  - [x] 13.4.1d คำศัพท์บท 031–040 (+80 คำ → รวม 320) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · มีข้อเสนอรอบ 1 · หลังผ่าน: ตัวอย่าง mane เป็นสิงโตตามภาพ)
        · บท: 031-in-the-garden · 032-garden-work · 033-under-the-trees · 034-garden-weather (พยัญชนะควบต้นคำ bl/br/cl/cr/dr/fl/fr/gl/gr/pl/sc/sl/sn/sp/st/sw/tr/tw ·
          รูปประโยค "…, so …") · 036-once-upon-a-time (a_e) · 037-magic-forest (i_e) · 038-in-the-castle (o_e) · 039-the-magic-flute (u_e) (รูปประโยค "…, but …") · 035/040 บททบทวน
        · ตัดคำที่เป็น substitutes ของการ์ดเก่าแล้ว (trail=path, clay=play dough, lake=pond, pile=stack, stone=rock) → trickle, cluck, mane, lime, doze ·
          voice หญิง 38 ชาย 42 · โฟลเดอร์ภาพใหม่: stories · look-alike ใหม่: shovel (+shovel S2)
        · ตัวตรวจใหม่: คำการ์ดที่เป็น substitutes ของการ์ดอื่น (คำพ้อง เช่น bunny=rabbit) ต้องมี look-alike ร่วม → เจอค้างจาก 13.4.1a–c 4 คู่ ·
          แก้: fast (S1) +run (คู่ quick) · scream (S3)/yell yell · elevator (S3)/lift lift · hurry (S3)/rush hurry
        · check-vocab-04 → 4,471 ข้อผ่าน (320 คำ) · media:check ผิดพลาด 0 (เตือน ภาพ 320 · เสียง 1,920) · /th, /games → 200
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ) → look-alike: flame/candle (S2 +candle) · stem +flower · trickle +sink (faucet/sink) · glow +butterfly (firefly) ·
          plow/tractor (S2 +farm) · bride +crown · frost +cold · mane ค้นภาพแผงคอสิงโต +lion · doze +in-bed (nap) · joke +funny · tube +art · throne +crown ·
          scarecrow +bird · twig/stick stick · gravel/rock rock · plot +farm · slippery +puddle-boots · sprout +hand (seed) ·
          phrase: cave "…, but I am not scared." · stove "…, but the soup is not ready." · tube "…lots of paint." · duke คำอ่าน "ดูค" → 4,489 ข้อผ่าน
  - [x] 13.4.1e คำศัพท์บท 041–050 (+80 คำ → รวม 400) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · รอบ 1 เจอ sail พ้องเสียง sale)
        · บท: 041-rocket-trip · 042-sky-and-weather · 043-at-night · 044-sea-and-shore (ee 18 / ea 22 · รูปประโยค "… because …") ·
          046-city-streets · 047-busy-workers · 048-harbor-and-airport · 049-city-park (ai 13 / ay 14 / oa 13 · รูปประโยค "… and …") · 045/050 บททบทวน
          (นับจริง ee 19 / ea 21 — seaweed ตั้ง ee)
        · ตัดคำที่เป็น substitutes ของการ์ดเก่า (road=street, pail=bucket, afraid=scared) และคำพ้องเสียงที่ระบบฟังแยกไม่ได้ (peak=peek, tail=tale, coast≈shore)
          → railway, trailer, railing, sprain, teepee, hail, tugboat · voice หญิง 39 ชาย 41
        · look-alike ใหม่: seal (+whisker), truck (+truck S2), neck (+neck S3)
        · check-vocab-04 → 5,549 ข้อผ่าน (400 คำ) · media:check ผิดพลาด 0 (เตือน ภาพ 400 · เสียง 2,400) · /th, /games → 200
        · แชททดสอบรอบ 1: ❌ sail พ้องเสียง sale (S3) → sailboat · ตัวตรวจเพิ่มรายการคำพ้องเสียง (HOMOPHONES ~45 คู่) ·
          look-alike: leak +sink · soak/wet (S1 +wet) · heat +sun · speak +singing · hail +cold · sprain +foot (ankle) · x-ray +doctor ·
          painter +climb (ladder) · eel +reptile (snake) · seat +bench · sheet +towel (blanket) · bait +hook · seaweed +fish ·
          seaweed phrase "Fish hide in the seaweed because it is safe." (ตรงกับภาพใต้น้ำ) → 5,568 ข้อผ่าน
  - [x] 13.4.1f คำศัพท์บท 051–060 (+80 คำ → รวม 480) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · รอบ 1 เจอ ukulele/choir focus ผิด · หลังผ่าน: forecast +sky คู่ weather)
        · หน่วย 11 ar/or/er(ir, ur) · รูปประโยค "…, so …": 051-cozy-clothes · 052-dress-up-party · 053-fixing-clothes · 054-the-school-show
          (คำเสื้อผ้าที่มี ar/or/er ไม่พอ 40 → ธีมขยายเป็น "แต่งตัวไปงานแสดง" + เครื่องดนตรีที่มีเสียงนี้: guitar, harp, horn, recorder, organ …)
        · หน่วย 12 sight words · ดนตรีและศิลปะ: 056-music-class · 057-the-band · 058-art-studio · 059-art-show ·
          phrase มี sight words (said, was, they, have, there, some, our, your, again …) อย่างน้อย 2 คำ + คำเชื่อม · phonicsFocus = ทบทวนเสียงที่เรียนแล้ว
        · ตัดคำที่เป็น substitutes ของการ์ดเก่า (large=big, beat=whisk, note=bill) และ march (ใกล้เสียง marsh) → barber, chime, harmony, harmonica, hard hat ·
          voice หญิง 40 ชาย 40 · โฟลเดอร์ภาพใหม่: music
        · ตัวตรวจเพิ่ม: บท 056–060 phrase ต้องมี sight words ≥ 2 · look-alike ใหม่: strings, guitar, horn, shaker, concert, flute (+flute), piano (+piano S1),
          drum (+drum), statue (+statue)
        · check-vocab-04 → 6,656 ข้อผ่าน (480 คำ) · media:check ผิดพลาด 0 (เตือน ภาพ 480 · เสียง 2,880) · /th, /games → 200
        · แชททดสอบรอบ 1: ❌ ukulele focus u (ไม่ใช่ u สั้น) → k · ❌ choir (ch = /k/ คำยกเว้น) → headphones (ph) ·
          origami "…, so I can make one." · corduroy คำอ่าน "คอร์-เดอะ-รอย" · look-alike กับคำเก่า: clap (S1) +rhythm/applause/audience · spotlight +concert ·
          sculpture/play dough (S2) clay · hard hat/builder/helmet (S3) helmet · tambourine, band +drum · curl +hair-tools · dress (S1) +sparkle/twirl/perfect ·
          glitter (S3) +sparkle · paper (S3) +paper · xylophone +piano · forecast +tv · smudge +chalk · mirror (S3) +smart/perfect · clerk +shoes/store ·
          knee (S1) +dirt · pattern +zebra → 6,678 ข้อผ่าน
  - [x] 13.4.1g คำศัพท์บท 061–070 (+80 คำ → รวม 560) — แชททดสอบผ่าน 2026-12-22 (รอบ 2 · หลังผ่าน: IRREGULAR_FORMS อ่านด้วย Object.hasOwn กัน constructor/__proto__)
        · หน่วย 13 -ing/-ed · วิทยาศาสตร์ง่ายๆ (เริ่มเขียนคำ): 061-kitchen-science · 062-nature-changes (phrase รูป -ing) · 063-science-lab · 064-fun-experiments (รูป -ed) ·
          การ์ด = กริยารูปฐานสั้นๆ (boil, fizz, spin, test …) ให้เกมเขียนคำใช้ได้ · phrase แสดงการเติมท้าย (boiling, spinning, magnified)
        · หน่วย 14 พหูพจน์ -s/-es · วันสำคัญและฤดูกาล: 066-festival-lights · 067-holiday-time · 068-spring-and-summer · 069-autumn-and-winter ·
          การ์ด = นามเอกพจน์ · phrase ใช้รูปพหูพจน์ (lanterns, peaches, sashes, elves) · มีเทศกาลไทย/เอเชีย: lotus (ลอยกระทง), water gun (สงกรานต์), mooncake, dumpling
        · phonicsFocus = ทบทวนเสียงที่เรียนแล้วในคำฐาน · เลี่ยง torch (= flashlight) · witch (พ้องเสียง which) · sled/sleigh ซ้ำกัน · voice หญิง 39 ชาย 41
        · โค้ด: sentenceMentions (picture-rounds.ts) รู้จักรูปสะกดเปลี่ยน — ตัด e + ing (bouncing) · y → ied/ies · ซ้ำพยัญชนะ (spinning, flipped) · f → ves (elves)
          → เกมเลือกภาพจากประโยคไม่เอาคำที่อยู่ในประโยค (รูปเปลี่ยนสะกด) มาเป็นตัวหลอก · ทดสอบ 21 กรณี (รูปเดิมยังตรงเหมือนเดิม)
        · ตัวตรวจเพิ่ม: บท 061–064 phrase มีรูป -ing/-ed · บท 066–069 phrase มีรูปพหูพจน์ · ทดสอบ "ขาดคำการ์ด" ลบทุกรูปของคำ
        · look-alike ใหม่: top (+spinning top), scale (+scale), magnet (+magnet), spider (+spider), fireworks
        · check-vocab-04 → 7,813 ข้อผ่าน (560 คำ) · tsc + lint ผ่าน · media:check ผิดพลาด 0 (เตือน ภาพ 560 · เสียง 3,360) · /th, /games, ui-preview → 200
        · แชททดสอบรอบ 1: ผ่าน (มีข้อเสนอ · ทดลอง sentenceMentions 40 กรณีตรงครบ) → sentenceMentions เพิ่ม fe → ves (knives) · ie → ying (tying) ·
          รายการรูปไม่ปกติ IRREGULAR_FORMS (mice, feet, teeth, children, grew, bit, made, ran, sat … ~60 คำ — แก้ hunt/flute→mouse, sit-up/tickle→foot,
          inch→grow, itchy→bite ที่หลุดเป็นตัวหลอก) · คำอ่าน chestnut "เชส-นัท" · tulip "ทู-ลิพ" ·
          look-alike: steam +pot-pan (boil) · connect +dots · festival +lamp/fireworks · chimney +fire (smoke) · patch +orange (pumpkin) · trace +hand ·
          peach +apple/orange · smash +tools (hammer) · dissolve/sugar (S3) sugar · explore +lamp (flashlight) · kiwi +lemon (lime) · pinecone +nut (acorn) ·
          ghost +towel (sheet) · mooncake +moon · dandelion +flower → 7,830 ข้อผ่าน · tsc + lint ผ่าน
  - [x] 13.4.1h คำศัพท์บท 071–080 (+80 คำ → รวม 640 · ครบคำศัพท์ Stage 4) — แชททดสอบผ่าน 2026-12-27 (รอบ 1 · มีข้อเสนอ: swing (S1) +playground — เก็บไปทำในขั้นภาพ 13.4.4)
        · หน่วย 15 คำประสม · เดินทางท่องเที่ยว · รูปประโยค "… because …" / "…, so …": 071-packing-for-a-trip · 072-up-in-the-air · 073-road-trip · 074-seaside-holiday
          (การ์ด = คำประสมติดกัน passport, lighthouse, headlight … หรือแยกคำ car wash, beach ball, hot-air balloon · เลี่ยงคำประสมที่มีแล้ว raincoat, sunflower, suitcase, backpack)
        · หน่วย 16 ทบทวนทุกเสียง · เตรียมขึ้นประถม · คำเชื่อมทุกแบบ (and / but / because / so / then): 076-first-day-of-school · 077-my-school-bag · 078-school-day · 079-ready-for-grade-one ·
          phonicsFocus กระจายทุกกลุ่มเสียง (cl, pr, q, v, igh, ow, a_e, o_e …) + x ที่ค้างจากหน่วยเสียงต้น (exit, experiment, excellent) · 075/080 บททบทวน
        · เลี่ยง: name tag (= badge ที่มีแล้ว) · glue stick (ภาพ glue เป็นกาวแท่ง) · try (substitute ของ taste) · goodbye (substitute ของ bye) · voice หญิง 38 ชาย 42
        · look-alike ใหม่: key (+key S2 ↔ keychain/padlock) · science-test (+test ↔ experiment) · คำใหม่ใช้กลุ่มเดิม (car, boat, airplane, paper, crayon, card, playground …)
        · check-vocab-04 → 8,892 ข้อผ่าน (640 คำ) · tsc + lint ผ่าน · media:check ผิดพลาด 0 (เตือน เสียง 3,840) · /th, /th/games, Stage 3, ui-preview → 200
  - [x] 13.4.2a บทเรียน Stage 4 บท 001–010 (content/lessons/04-kindergarten/ 10 ไฟล์) + เกมประโยค S4 ใช้ phrase (โค้ด) — แชททดสอบผ่าน 2026-12-27 (รอบ 1 · S1–2 ไม่มี practiceSentence · S3/S4 = phrase · บัญชีจริงไม่ได้เขียน)
        · บทสอน 7 นาที 10 คำ · บททบทวน 005/010 8 นาที 40 คำ + reviewOf · skills LISTEN SPEAK READ (บท 61+ เพิ่ม WRITE)
        · เกมที่ตั้งใจ (ตำแหน่งในหน่วย): บท 1–60 ① phonics-sound ② read-and-pick-picture ③ say-the-sentence ④ memory-cards ⑤ ทบทวน listen-and-pick-scene + phonics-sound ·
          บท 61–80 ① word-builder ② phonics-sound ③ type-the-word ④ say-the-sentence ⑤ ทบทวน memory-cards + type-the-word · ไม่ใช้ mini-role-play (การ์ด S4 ไม่มี rolePlay) / two-word-talk
        · บท: 001 ห้องเรียนอนุบาลของฉัน · 002 มุมศิลปะ · 003 มุมวิทยาศาสตร์ · 004 หน้าที่ในห้องเรียน · 005 ทบทวน: วันเปิดบ้านอนุบาล ·
          006 วันกีฬาสี · 007 เข้าที่ ระวัง ไป! · 008 เกมเป็นทีม · 009 ขยับตัวกันเถอะ · 010 ทบทวน: กีฬาและการเคลื่อนไหว
        · โค้ด: vocab-card-data practiceSentence จาก phrase ตั้งแต่ Stage 3 ขึ้นไป (เดิมเฉพาะ Stage 3 → S4 เกมประโยคจะใช้ประโยคตัวอย่างยาวแทนประโยคต่อเนื่อง) · spec "ข้อมูลคำศัพท์" เพิ่ม Stage 4
        · generator gen-lessons-04 + ตัวตรวจ check-lessons-04 (scratchpad · lessonSchema / registry / planGameWords จริง): schema · vocab = คำของบท · บททบทวน 40 คำ ·
          skills ตามบท · เกมที่เล่นจริงตรงที่ตั้งใจ · ครอบคลุมทุกคำ · situation/ชื่อบทไม่ซ้ำ S1–4 → 482 ข้อผ่าน
        · ข้อเสนอแชททดสอบ: (3 · ข้อความ · แก้แล้วไม่ต้องรอบ 2) situation 006 ไม่พูดถึง otter/nod/paddle/pedal → "มาสคอตนากพยักหน้าทักทาย … แข่งปั่นจักรยานกับพายเรือ" ·
          (1 · UI → ทำใน 13.4.2b) หัวข้อการ์ด S4 "ประโยคสั้น" → "ประโยค" สำหรับ stage ≥ 4 · (2 · UI → 13.4.2b) ชิปทักษะหน้าบทมีแค่ ฟัง/พูด → เพิ่ม "อ่าน" (และ "เขียน" บท 61+)
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · /th/stage/04-kindergarten, /en/…, บท 001/005/010 → 200 · บท 011 → 404 · Stage 3, /games, ui-preview, image-picker → 200
  - [x] 13.4.2b บทเรียน Stage 4 บท 011–020 + ชิปทักษะ อ่าน/เขียน + หัวข้อการ์ด "ประโยค" (โค้ด) — แชททดสอบผ่าน 2026-12-27 (รอบ 1 · ชิปมือถือ 375 ตัด 2 แถวไม่ล้น · บัญชีจริงไม่ได้เขียน)
        · บท: 011 ผู้ช่วยในครัว · 012 ชามผลไม้ · 013 ทำอาหารเย็น · 014 มื้อเย็นพร้อมหน้า · 015 ทบทวน: อาหารและครัว ·
          016 ส่วนต่างๆ ของร่างกาย · 017 ประสาทสัมผัสทั้งห้า · 018 ไปหาหมอที่คลินิก · 019 นิสัยดีต่อสุขภาพ · 020 ทบทวน: ร่างกายแข็งแรง (หลักเดียวกับ 13.4.2a)
        · โค้ด (ข้อเสนอ 13.4.2a): lesson-player ชิปทักษะแสดง READ/WRITE ตาม lesson.skills ด้วย (ฝึกผ่านตัวหนังสือบนการ์ด + เกม ไม่มีส่วนแยก · ไอคอน BookOpen/PencilLine) ·
          practiceSentence.linked (Stage 4+) → หัวข้อการ์ด "ประโยค / Sentence" แทน "ประโยคสั้น" · i18n th/en: lesson.skills.READ/WRITE, vocab.linkedSentence
        · ตรวจ: check-lessons-04 20 บท 964 ข้อผ่าน (001–010 ไฟล์เดิมไม่เปลี่ยน) · toVocabCardData: S2 practiceSentence 0 · S3 640 (linked 0) · S4 640 (linked 640) · tsc + lint ผ่าน ·
          หน้าบท S4 012/020 มีชิป "อ่าน" · บท S3 ไม่มี · /th/stage/04-kindergarten → 200
        · ข้อเสนอแชททดสอบ (ข้อความ · แก้แล้วไม่ต้องรอบ 2): ชื่อ 020 "ทบทวน: ร่างกายแข็งแรง" ซ้ำ S3 017 → "ทบทวน: สุขภาพดีทุกวัน" (ตัวตรวจเทียบชื่อแบบตัด "ทบทวน:/Review:" แล้ว) ·
          011 en "Kitchen helper" · 018 en "so Mom takes the child to the clinic"
  - [x] 13.4.2c บทเรียน Stage 4 บท 021–050 (30 บท · ขั้นใหญ่ตามกฎใหม่ 2026-12-27) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 30 บท · เกมทดสอบผ่าน ui-preview เพราะ S4 ยังไม่มีภาพ/เสียง → เล่นซ้ำหลัง 13.4.5 ·
        บัญชีจริง: POST /api/study-time 1 ครั้ง (ไม่กี่วินาที) · ข้อเสนอข้อความ แก้แล้ว: 031 ฤดูใบไม้ผลิไม่เก็บพลัม/แบล็กเบอร์รี่ → เก็บผักโขม · 028 "ตุ๊กๆ" → "ปุ๊ดๆ" ตามคำแปล chug)
        · หน่วย 5 สัตว์ป่าและแมลง: 021 เพื่อนในป่า · 022 นั่งรถชมซาฟารี · 023 สัตว์ตัวจิ๋ว · 024 เที่ยวสวนสัตว์ใหญ่ · 025 ทบทวน: สัตว์ป่าและแมลง
        · หน่วย 6 ทะเลและแม่น้ำ: 026 ใต้ท้องทะเลลึก · 027 ริมแม่น้ำ · 028 เรือและท่าเรือ · 029 มื้ออร่อยริมทะเล · 030 ทบทวน: ทะเลและแม่น้ำ
        · หน่วย 7 สวนและต้นไม้: 031 สวนดอกไม้ของยาย · 032 งานในสวน · 033 ใต้ร่มไม้ · 034 อากาศในสวน · 035 ทบทวน: สวนและต้นไม้
        · หน่วย 8 นิทาน: 036 กาลครั้งหนึ่งนานมาแล้ว · 037 ป่าวิเศษ · 038 ในปราสาท · 039 ขลุ่ยวิเศษ · 040 ทบทวน: นิทานและเทพนิยาย
        · หน่วย 9 อวกาศและท้องฟ้า: 041 นั่งจรวดไปอวกาศ · 042 ฟ้าบนภูเขา · 043 ยามค่ำคืน · 044 เรือท้องกระจก · 045 ทบทวน: อวกาศและท้องฟ้า
        · หน่วย 10 เมืองและงาน: 046 ถนนในเมือง · 047 คนทำงานในเมือง · 048 ท่าเรือและสนามบิน · 049 สวนสาธารณะในเมือง · 050 ทบทวน: เมืองและงาน
        · หลักเดียวกับ 13.4.2a (บทสอน 7 นาที 10 คำ · ทบทวน 8 นาที 40 คำ · LISTEN SPEAK READ · เกมตามตำแหน่งในหน่วย) · situation พูดถึงคำของบท 4–6 คำ
        · ไม่มีโค้ดเปลี่ยน · generator/ตัวตรวจ: scratchpad 452356837533 (gen-lessons-04.mjs · check-lessons-04.ts) → 50 บท 2,410 ข้อผ่าน (001–020 ไฟล์เดิมไม่เปลี่ยน)
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · /th, /en stage 04 + บท 021/025/035/044/050 → 200 · บท 051 → 404 · /th/games → 200
  - [x] 13.4.2d บทเรียน Stage 4 บท 051–080 (30 บท · ครบ 80 บท) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 30 บท · เกมผ่าน ui-preview · บัญชีจริงไม่ได้เขียน ·
        ข้อเสนอข้อความ แก้แล้ว: 053 en "Mom takes the child to the shop" · 079 ลำดับเวลาย้อน (076 วันแรก ป.1 แต่ 079 วันจบอนุบาล) → 079 "เด็ก ป.1 คนเก่ง" ครูชมเมื่อจบสัปดาห์แรก ป.1 (slug คงเดิม) ·
        นอกขั้น: dev เจอ auth AdapterError/SessionTokenError ต่อฐานข้อมูล timeout ตอนโหลดแรก แล้วกลับมาปกติ)
        · หน่วย 11 เสื้อผ้า: 051 เสื้อผ้าอุ่นๆ · 052 งานแฟนซี · 053 เสื้อผ้าขาดต้องซ่อม · 054 การแสดงของโรงเรียน · 055 ทบทวน: เสื้อผ้าและการแสดง
        · หน่วย 12 ดนตรีและศิลปะ: 056 คาบดนตรี · 057 วงดนตรีของเรา · 058 สตูดิโอศิลปะ · 059 นิทรรศการศิลปะ · 060 ทบทวน: ดนตรีและศิลปะ
        · หน่วย 13 วิทยาศาสตร์ (+WRITE): 061 วิทยาศาสตร์ในครัว · 062 ธรรมชาติเปลี่ยนไป · 063 ห้องแล็บวิทยาศาสตร์ · 064 การทดลองสนุกๆ · 065 ทบทวน: วิทยาศาสตร์ง่ายๆ
        · หน่วย 14 เทศกาลและฤดูกาล: 066 แสงไฟงานเทศกาล · 067 ฉลองวันหยุดปลายปี · 068 ฤดูใบไม้ผลิและฤดูร้อน · 069 ฤดูใบไม้ร่วงและฤดูหนาว · 070 ทบทวน: เทศกาลและฤดูกาล
        · หน่วย 15 เดินทาง: 071 เตรียมของก่อนบินไกล · 072 ขึ้นไปบนฟ้า · 073 ขับรถเที่ยว · 074 เที่ยวทะเลช่วงปิดเทอม · 075 ทบทวน: เดินทางท่องเที่ยว
        · หน่วย 16 เตรียมขึ้นประถม: 076 วันแรกที่โรงเรียนประถม · 077 กระเป๋านักเรียนของฉัน · 078 หนึ่งวันที่โรงเรียน · 079 เด็ก ป.1 คนเก่ง · 080 ทบทวน: พร้อมไปโรงเรียน
        · บท 61–80: skills + WRITE · เกม ① word-builder ② phonics-sound ③ type-the-word ④ say-the-sentence ⑤ memory-cards + type-the-word (ตาม 13.4.2a)
        · ไม่มีโค้ดเปลี่ยน · ตัวตรวจเจอระหว่างทำ (แก้แล้ว): ชื่อ 071 "จัดกระเป๋าไปเที่ยว" ซ้ำ Stage ก่อน → "เตรียมของก่อนบินไกล" · situation en 076 เกิน 200 ตัว → ย่อ
        · check-lessons-04 → 80 บท 3,936 ข้อผ่าน (001–050 ไฟล์เดิมไม่เปลี่ยน) · tsc + lint ผ่าน · media:check ผิดพลาด 0 ·
          บท 051/060/061/071/076/080 → 200 · 081 → 404 · ชิป "เขียน" บท 061 มี · 060 ไม่มี
  - 13.4.3 บทสนทนา Stage 4 — แบ่ง: a 001–020 · b 021–040 · c 041–060 · d 061–080 · e สถานที่ที่เปิด/พูดได้ใน Stage 4 (โรงเรียน · ร้านอาหาร · ร้านสะดวกซื้อ)
  - [x] 13.4.3a บทสนทนาบท 001–020 (เนื้อหา) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · เล่น 001/018/020 จบ · cross-pass 0–14 · บัญชีจริงไม่ได้เขียน · แก้ตามข้อเสนอแล้ว commit)
        · content/dialogues/04-kindergarten/<lesson>.json (โครงเดียวกับ S2–S3 · ยังไม่มี audio — 13.4.5) · 9–10 เทิร์น · ผู้เรียน 4 เทิร์น
        · เทิร์นผู้เรียน = ประโยคต่อเนื่องของการ์ดในบท (text/คำแปล/คำอ่านตรงการ์ด · ไม่ซ้ำในบท · บททบทวนใช้คำของบทที่ทบทวน) ·
          คำตอบอื่น 2 แบบต่อเทิร์น ต้องมีคำการ์ด (ประโยคแรกของการ์ด / วลีสั้นที่มีคำการ์ด)
        · ตัวละคร: ครู Anna + Noah (โรงเรียน) · แม่/พ่อ/ยาย/Lily/Max (บ้าน) · Leo (015 เล่นร้านอาหาร) · หมอ Lee (018 คลินิก)
        · generator ใหม่ (ของ S3 หายจาก scratchpad): scratchpad 452356837533/dlg — harvest.mjs ดึงคำอ่านรายคำจากเทิร์นตัวละคร S2–S3 + การ์ด →
          gen-dialogues-04.mjs (คำอ่าน: EXTRA > การ์ด S4 > บทสนทนาเดิม > การ์ด S1–S3) · dialogues-04a.mjs (EXTRA +37 คำ)
        · ตัวตรวจ check-dialogues-04.ts: schema · loadLessonDialogue จริง · ตัวละครมีจริง · ตรงการ์ด · คำตอบอื่นมีคำการ์ด + ตัวพิมพ์เล็ก ·
          พูดคำตอบทุกแบบได้ 100 · cross-pass (คำตอบเทิร์นอื่นในบทต้อง < 80) → 20 บท 2,105 ข้อผ่าน
        · ข้อเสนอแชททดสอบ (แก้แล้ว): คำตอบธรรมชาติที่มีคำการ์ดแต่ได้ต่ำ ("a globe" 22 · "I like mango" 50 · "a skeleton" 9 …) → เพิ่ม ~70 แบบ
          (a X / it is a X / I like X / yes I … / รูปอดีต ran, played) · คำถามชวนตอบไม่มีคำการ์ด: 007 "Who blows the whistle?" ·
          010 "Are you the winner?" · 020 "Oh, you have a cough. Where do we go?" · 018 แม่ถามเรื่องหูฟังแทนเด็กพูดกับหมอ →
          2,723 ข้อผ่าน · ที่ยังได้ต่ำเหลือแต่คำตอบไม่มีคำการ์ด (yes please, I won) · บทต่อไปใส่คำตอบสั้นแบบนี้ตั้งแต่แรก
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 (เตือนเสียงบทสนทนา S4 ที่ยังไม่มี) · ui-preview ?dialogue=04-kindergarten/001, 010, 020 → 200
  - [x] 13.4.3b บทสนทนาบท 021–040 (เนื้อหา) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 20 บท · เล่น 021/030/040 จบ (จำลองผลถอดเสียง) ·
        บัญชีจริงไม่ได้เขียน · ข้อเสนอข้อความ แก้แล้ว commit ไม่ต้องรอบ 2: 028 เพิ่มคำตอบ "ship" · 038 คำถามมุกตลก → "Is it funny?" ·
        038 หลุม/รู → ใช้ "รู" ทั้งคำถามและคำตอบ · คำอ่านให้ตรงการ์ด bottle บ็อท-เทิ่ล · heavy เฮฟ-วี่ · pelican เพ-ลิ-คั่น ·
        คำการ์ดคำเดียวที่ยังไม่ผ่าน (chomp sushi chowder bloom plot trim cave dive hole tune) = คำถามไม่ได้ชวนตอบคำเดียว คงไว้)
        · หลักเดียวกับ 13.4.3a · 9 เทิร์น · ผู้เรียน 4 เทิร์น (บททบทวนใช้การ์ดบทละ 1 ใบจาก 4 บทที่ทบทวน)
        · คำตอบสั้นใส่ตั้งแต่แรก: คำการ์ดคำเดียว (fox → a fox / the fox ผ่านด้วย) · it is a X · ประโยคสั้นที่มีคำการ์ด ·
          คำถามชวนตอบด้วยคำการ์ด ("What is it?" / "Where does it stop?")
        · ตัวละคร: Tom (021 028 032 038) · Tom+Emma (022) · Lily พี่สาว (023) · ครู Anna+Noah (024 040) · Max พี่ชาย (025) ·
          Emma (026 036) · Joe (027 034) · Carlos+Emma (029 ร้านริมทะเล) · Leo (030 033) · Rose (031 037) · ครู Anna (035 039)
        · บท 030 situation "กับน้อง / little brother" → "กับเพื่อน / with a friend" (Max และ Lily เป็นพี่ในทุกบท ไม่มีตัวละครน้อง)
        · generator ใหม่ (ของ 13.4.3a หายจาก scratchpad): scratchpad 390358402715/dlg — harvest.mjs (คำอ่านรายคำ 2,108 คำ) ·
          gen-dialogues-04.mjs · dialogues-04b.mjs (EXTRA +66 คำ) · check-dialogues-04.ts (เพิ่ม: คำอ่านตัวละครครบทุกคำ (บท 21+) ·
          แจ้งคำตอบสั้นที่ยังไม่ผ่าน) → บท 001–040 5,265 ข้อผ่าน (001–020 ไฟล์เดิมไม่เปลี่ยน)
        · ระหว่างทำ: "on the shore" ได้ 70 (on ↔ off ของ "jump off" ในคำตอบหลัก) → ตัดออก ใช้ "at the shore"
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · ui-preview ?dialogue=04-kindergarten/021, 025, 030, 035, 040 → 200 · หน้าบท 021/030/040 → 200
  - [x] 13.4.3c บทสนทนาบท 041–060 (เนื้อหา) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 20 บท · เล่น 041/052/060 จบ (จำลองผลถอดเสียง) ·
        บัญชีจริงไม่ได้เขียน · ข้อเสนอข้อความ แก้แล้ว commit ไม่ต้องรอบ 2: 043 คำถามซ่อนตรงไหน → "Why is your sheet up so high?" ·
        044 "Why?" → "Where are the fish hiding?" · 058 ครูถามแล้วผู้เรียนตอบเป็นคำสั่ง → ครู "I want to paint too. What do I do first?" · shout ชาวท์ ตามการ์ด 049)
        · ค้าง (ไม่แก้ในขั้นนี้): คำอ่านในประโยคการ์ด S4 บางคำสะกดต่างจากคำศัพท์ S1–S3 ที่บทสนทนาใช้มาตลอด (rocket รา-เคิท/ร็อค-เก็ท ·
          party · loud · Grandma · what · our ฯลฯ) — บทสนทนาคงตามคำศัพท์การ์ด · ถ้าจะให้ตรงกันต้องแก้คำอ่านประโยคการ์ด S4 ทั้งชุด (ถามผู้ใช้ก่อน)
        · หลักเดียวกับ 13.4.3b · คำตอบคำการ์ดคำเดียวใส่เฉพาะเทิร์นที่คำถามชวนตอบคำเดียว
        · ตัวละคร: ครู Anna+Noah (041 047 054 056) · Tom+Emma (042 059) · Lily (043) · Ken+Emma (044 เรือท้องกระจก) · Tom (045) ·
          Emma (046 048 051 055) · Leo (049) · Rose (050) · Lily+Leo (052 057) · Emma+Tom (053) · ครู Anna (058) · Noah (060)
        · dialogues-04c.mjs (EXTRA +54 คำ) · check-dialogues-04 บท 001–060 → 8,085 ข้อผ่าน (001–040 ไฟล์เดิมไม่เปลี่ยน)
        · media:check ผิดพลาด 0 · ui-preview ?dialogue=04-kindergarten/041, 045, 052, 056, 060 → 200
  - [x] 13.4.3p คำอ่านไทยตามเสียงอเมริกันทั้งเว็บ (ผู้ใช้เลือก 2026-12-28 · tag before-phonetic-fix) — แชททดสอบผ่านรอบ 2 2026-12-28
        (1,915 จุด 210 ไฟล์ เปลี่ยนเฉพาะ thaiPhonetic · คำที่เขียนหลายแบบ 0 · การ์ด æ/ɑ ไม่ตรง IPA 0 · รอบ 2 ไม่ได้เขียนบัญชีจริง ·
        ข้อเสนอเก็บไว้แก้รอบหลัง: ท้ายคำ /ɪt/ ยังสองแบบ rocket รา-เคิท · pocket พา-เคิท / jacket แจ็ค-เก็ท · ticket ทิค-เก็ท · basket แบส-คิท)
        · ที่มา: แชททดสอบ 13.4.3c พบคำอ่านคำเดียวกันไม่ตรงกัน (rocket รา-เคิท/ร็อค-เก็ท) → สำรวจทั้งเว็บ: 200 คำเขียนหลายแบบ +
          การ์ด S3–S4 ~100 คำเขียนเสียงอังกฤษ (fox ฟ็อกซ์) · S1–S2 ส่วนใหญ่เป็นเสียงอเมริกันอยู่แล้ว
        · หลัก: ɑ → อา (hot ฮาท · box บากซ์ · on อาน · want วานท์ · doctor ดาก-เท่อร์) · æ → แอ (bath แบธ · grass แกรส) ·
          of อัฟ · was วัซ · from ฟรัม · new นู · I'm ไอม์ (เดิม S3 แอม) · ə ตาม IPA (dragon แดร็ก-เกิ่น · diamond ได-เมินด์) ·
          t ระหว่างสระ = ด เฉพาะคำที่มีแบบนี้อยู่แล้ว (water วอ-เด้อร์ · little ลิ-เดิ้ล) · เขียนต่างแต่อ่านเหมือน = แบบที่ใช้มากที่สุด ·
          อ่านตามบริบทคงไว้: the ดิ/เดอะ · a อะ/เอ (ชื่อตัวอักษร) · read · live · close · use · wind · bow (ตรวจแล้วถูก)
        · แก้รวม ~1,920 จุดใน 210 ไฟล์ (รอบ 1 = 1,752 · รอบ 2 เพิ่ม): คำการ์ด · phrase · rolePlay (S1–S4) · เทิร์นบทสนทนาบท S2–S4 · บทสนทนาสถานที่ ·
          ข้อความอังกฤษ/ไทย/เสียง ไม่เปลี่ยน
        · เครื่องมือ: scratchpad 390358402715/phon — standard.mjs (ตาราง ~330 คำ) · manual.mjs (49 ประโยคที่แบ่งพยางค์อัตโนมัติไม่ได้) ·
          apply.mjs (แบ่งพยางค์ประโยคเป็นคำ แล้วแทนคำในตาราง + รูปคำ s/ed/ing) · check-phonetics.mjs → คำที่เขียนหลายแบบ 0 ·
          การ์ด ɑ ที่เขียน ็อ 0
        · รอบ 1 แชททดสอบไม่ผ่าน (ตัวตรวจไม่อ่าน rolePlay · ดู ɑ เฉพาะคำที่มีตัว o): rolePlay S3 ยังเขียนหลายแบบ 7 คำ ·
          æ ยังเป็น อา 15 การ์ด (fast class ask mask path …) · ɑ ยังเป็น ออ (wash wand swap squash borrow) ·
          คำประสมไม่ตรง (water gun watercolor tug-of-war dandelion sunflower) · kiwi/open/listen ผิดเสียงกว่าเดิม
          → แก้: ตัวตรวจอ่าน rolePlay + เทียบ IPA ของการ์ดทุกคำ (æ → แอ · ɑ → อา) + ตรวจคำประสมกับตาราง · kiwi คี-วี่ · open โอ-เพิ่น ·
          listen ลิ-เซิ่น · ข้อเสนอ: pocket พา-เคิท · puppy พัพ-ปี้ · won วัน · ตาราง 417 คำ ·
          generator บทสนทนาใช้ตารางนี้ก่อนทุกแหล่ง (สร้าง 021–060 ใหม่แล้วผลตรงกัน)
        · บัญชีจริง (รอบ 1): เปิด /th/place/home ตามขั้นตอนทดสอบ → เวลาเรียนวันนี้ 2 → 25 วินาที (XP ไม่เปลี่ยน) · รอบต่อไปใช้ ui-preview
        · check-dialogues-04 บท 001–060 8,085 ข้อผ่าน · tsc ผ่าน · media:check ผิดพลาด 0 · หน้าบท/ui-preview/สถานที่ → 200
        · ยังไม่ทำ (ถ้าผู้ใช้ต้องการ เป็นขั้นแยก): t ระหว่างสระ = ด ทุกคำ (letter better city …) · ə ของคำอื่นที่ยังเขียนตามตัวสะกด
  - [x] 13.4.3d บทสนทนาบท 061–080 (เนื้อหา · ครบบทสนทนาบทเรียน S4 80 บท) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 20 บท ·
        เล่น 061/072/080 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน · ข้อเสนอข้อความ แก้แล้ว commit ไม่ต้องรอบ 2:
        squirt การ์ด/064 "โดนน้องชาย" → "โดนพี่ชาย" · cookie คุก-กี้ · sugar ชู-เก้อร์ · 076 "How do you get there?" ·
        068 คำถามรังนก → "What do we find?" · หมายเหตุ: ตัวจำลองไมค์ของแชททดสอบส่งผลเร็วเกิน (400 ms) บางครั้งไม่มีผลตรวจ —
        ยังไม่พิสูจน์ว่าเป็นบั๊กของเว็บ · ดูอีกครั้งตอนทดสอบเสียงจริงขั้น 13.4.5)
        · หลักเดียวกับ 13.4.3b–c · คำอ่านตัวละครใช้ตารางมาตรฐาน 13.4.3p ก่อนทุกแหล่ง
        · ตัวละคร: Emma (061 067 071 077) · Rose (062 068 080) · ครู Anna+Noah (063 064) · Joe (065) · Tom+Emma (066 073) ·
          Tom (069 072 075) · ครู Anna (070 079) · Ken+Emma (074 เรือเร็ว) · Emma+Noah (076) · Noah (078)
        · บท 080 situation "กับน้อง / a little sister" → "ให้ยายฟัง / Grandma" (ไม่มีตัวละครน้อง — หลักเดียวกับ 030)
        · บท 063 เลือกการ์ด observe แทน sift (ประโยคการ์ด sift พูดถึงแป้ง ไม่เข้ากับทรายในฉาก)
        · ตัวตรวจคำอ่านพบ 3 คำใหม่เขียนต่างจากเดิม (those โดส · packed แพ็คท์ · saw ซอ) → เพิ่มในตาราง แก้ phrase/rolePlay S3–S4 3 จุด
        · check-dialogues-04 เพิ่มรูปคำ y → ied (magnify → magnified) ตาม fuzzy-match ของเว็บ → บท 001–080 10,819 ข้อผ่าน ·
          check-phonetics 0 · media:check ผิดพลาด 0 · ui-preview 061/070/074/080 + หน้าบท 080 → 200
  - [x] 13.4.3e บทสนทนาสถานที่ที่เปิดใน Stage 4 (เนื้อหา · 6 หัวข้อ) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 · อ่านครบ 6 บท ·
        เล่น order-food 5/5 · heat-up-food 4/4 (จำลองผลถอดเสียง) · cross-pass 0–25% · บัญชีจริง: เวลาเรียน 2026-12-28 เพิ่ม ~16–42 วิ
        จากการเปิด /th/place/restaurant (หน้าสถานที่นับเวลาเรียน) · ไม่มีผลบทสนทนา/XP · ข้อเสนอข้อความ แก้แล้ว commit ไม่ต้องรอบ 2:
        order-food เทิร์น 7 "Do you want chopsticks?" (เดิมถามส้อม/ตะเกียบ แต่ตอบ fork ไม่ได้) · size-and-sugar เทิร์น 3 "Do you want a medium cup?" ·
        ask-the-teacher เทิร์น 6 +"my eraser is gone" · get-a-table เทิร์น 8 +"where is the bathroom/restroom" (ตัวตรวจยกเว้นคำการ์ดเฉพาะ 3 คำตอบนี้))
        · store/heat-up-food (Jake · พูดได้ S4) · cafe/size-and-sugar (Chloe · ฟังได้ · minStage 4 — เพิ่มจากแผนเดิม) ·
          school/classroom-greetings + school/ask-the-teacher (ครู Anna + Noah · ฟังได้) · restaurant/get-a-table + restaurant/order-food (Carlos · ฟังได้)
        · เทิร์นผู้เรียน = ประโยคการ์ดที่เรียนแล้ว: S4 อย่างน้อย 2 ใบต่อหัวข้อ (รวม 18 ใบ) · ใช้ S3 (7) / S2 napkin (1) เมื่อประโยค S4 ไม่เข้าฉาก
          (ประโยค S4 เป็นแบบเล่าเรื่อง because/so/and) · คำตอบอื่นมีคำการ์ด · 3–5 เทิร์นผู้เรียน · ยังไม่มีเสียง (13.4.5)
        · ไม่ทำ: cafe/the-usual (ต้องความสนิท) · หัวข้อ minStage 5+ ทำพร้อม Stage นั้น
        · เครื่องมือ: scratchpad 111291936818/place4 — places-04e.mjs (ข้อมูล) · gen-places-04.mjs (คำอ่านใช้ตาราง 13.4.3p ก่อน) ·
          check-place-04.ts (ทุกไฟล์สถานที่: schema · คนประจำที่ · ตรงการ์ด · คำการ์ดใน accepted · self-match 100 · cross-pass < 80 ·
          หัวข้อที่เปิดถึง S4 ต้องมีบทครบ) → 14 ไฟล์ 1,441 เคส ไม่ผ่าน 0
        · check-phonetics 0 (แก้ให้ตรงของเดิม: noah โน-อาห์ · restaurant เรส-เตอะ-รานท์) · tsc ผ่าน · media:check ผิดพลาด 0 ·
          ui-preview ?dialogue=place/<สถานที่>/<หัวข้อ> 6 หัวข้อ → 200 (แสดงบทจริง)
  - 13.4.4 ภาพคำศัพท์ Stage 4 (640 คำ) — Claude เลือกจาก Pixabay (หลักเดียวกับ 13.3.4: ภาพดีที่สุด · ไม่มีตัวหนังสืออังกฤษ (ตัวเลข/สัญลักษณ์ได้) ·
        เลี่ยงภาพคล้าย · เพศคนในภาพตรงเสียง · ภาพเดียวห้ามใช้ซ้ำ) ขั้นละ 2 หน่วย (บทสอน 8 บท = 80 คำ) · a–h
        · เครื่องมือ scratchpad 111291936818/img: pixm.mjs (แผ่นค้นหลายคำค้น + ป้าย USED ภาพที่ใช้แล้ว) · st.mjs (บันทึกจากช่องในแผ่น) ·
          ai.mjs (ทำเครื่องหมาย needsAi) · contact.mjs (แผ่นรวมภาพที่บันทึกจริง) · apply-meta.cjs (เพิ่ม tag เฉพาะบรรทัด)
  - [x] 13.4.4a ภาพบท 001–004 + 006–009 (74/80 คำ · keep, label, lend, line-leader, nod, somersault = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 001: abacus ลูกคิดไม้ · add ภาพวาดครูชี้กระดาน 2+2=4 (ตรงประโยค) · absent เก้าอี้ฟ้าว่างที่โต๊ะ · badge ซองป้ายชื่อเปล่า · bookshelf ชั้นหนังสือเต็ม ·
          bookmark ริบบิ้นแดงคั่นหนังสือ · buddy เด็กชายสองคนหัวเราะ · cubby ชั้นช่องสี่เหลี่ยมหลากสี (ใกล้สุด) · computer เด็กชาย-หญิงตื่นเต้นหน้าแล็ปท็อป ·
          copy มือลากตามตัวอักษร
        · 002: dot จุดหลากสี · doodle เส้นขีดเขียนเล่นกับสีเทียน · dip พู่กันจุ่มสีน้ำ · decorate พ่อกับลูกติดรูปบนผนัง · envelope ซองจดหมาย ·
          edge มือตัดขอบกระดาษ · feather ภาพวาดขนนกฟ้า · frame กรอบรูปทองว่าง · flag เด็กชายโบกธง · foil ฟอยล์ยับ
        · 003: goldfish ปลาทองในโหล · guinea-pig หนูตะเภาบนหญ้า · globe ลูกโลกตั้งโต๊ะ · hen แม่ไก่นั่งข้างไข่ · hatch ลูกเจี๊ยบเจาะเปลือกไข่ ·
          hive ภาพวาดรังผึ้งห้อยกิ่ง (ไม่มีผึ้ง กันชน bee) · insect ด้วงแดงเห็นขา · inch ตลับเมตร · jar โหลแก้วมีฝา 3 ใบ · journal มือเขียนสมุดบนหญ้า
        · 004: keyboard แป้นพิมพ์ขาว · kit ภาพวาดกล่องปฐมพยาบาล · mat เด็กนอนบนเสื่อในห้องอนุบาล (voice female → male) · math ตัวเลขพลาสติกหลากสี ·
          mistake กระดาษขยำบนสมุดกับดินสอ · middle เด็กเดินจับมือพ่อแม่ตรงกลาง
        · 006: net ลูกฟุตบอลในตาข่ายประตู · obstacle-course ผู้ชายไต่เชือกข้ามด่าน (ใกล้สุด) · otter นากลอยน้ำ · paddle เด็กหญิงพายเรือคายัค ·
          pedal เด็กชายปั่นจักรยาน · push-up ผู้ชายวิดพื้น · player เด็กหญิงวิ่งตามลูกบอล · point ลูกบาสลงห่วง · pom-poms เด็กหญิงถือพู่เชียร์
        · 007: quick เด็กชายดื่มน้ำจากขวด (+look-alike-drink) · race เด็กวิ่งแข่งบนลู่ · racket ไม้เทนนิสกับลูก · referee กรรมการเสื้อลายทาง ·
          relay มือถือไม้ผลัดบนลู่ · score เด็กชายเตะบอล · sit-up ผู้ชายซิทอัพ · skip ผู้หญิงกระโดดสลับเท้าในป่า · stopwatch มือถือนาฬิกาจับเวลา ผู้หญิงวิ่ง (voice male → female)
        · 008: tennis เด็กหญิงถือไม้เทนนิส · trophy ภาพ 3D ผู้ชายถือถ้วยรางวัล · tiptoe เท้าเด็กเขย่งบนม้านั่ง · tug-of-war ผู้ชายชักเย่อ ·
          teammate ทีมฟุตบอลเด็กหญิง (+look-alike-ball) · target เป้ายิงธนูมีลูกศร · track ลู่วิ่ง · upside-down เด็กหญิงห้อยหัวจากราว ·
          uphill เด็กปีนเนินหญ้า · volleyball เด็กหญิงถือลูกวอลเลย์บอล
        · 009: warm-up ขาผู้หญิงยืดเหยียด (voice male → female) · wobble เท้าทรงตัวบนท่อนไม้ · wiggle เด็กหญิงเต้น · waddle เป็ดขาวเดิน ·
          winner เด็กชายบนรถโกคาร์ตชูสองแขน · yoga เด็กหญิงนั่งสมาธิ · yell เด็กชายตะโกน · zigzag ผู้ชายวิ่งหลบกรวย (ใกล้สุด) · zip-line เด็กโหนสลิง ·
          zoom รถมอเตอร์ไซค์แข่งเอียงโค้ง
        · needsAi (หาครบ 3–4 คำค้นแล้วไม่ตรงประโยค): keep · label · lend · line-leader · nod · somersault
        · ข้อเสนอที่เก็บไว้ (13.4.1h): swing (S1) +look-alike-playground
        · check-vocab-04 ALL PASS 8,894 · media:check ผิดพลาด 0 (needsAi 6) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-a1, c-a2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 6 คำ (68 ภาพใช้ได้ · ไม่มีภาพซ้ำ · preview 001/004/009 ปกติ · บัญชีจริงไม่ได้เขียน) → แก้:
          quick.v2 เด็กหญิงวิ่งในทุ่งดอกไม้ (v1 ขวดน้ำมีตัวหนังสือ + ไม่สื่อเร็ว · voice → female · ถอด look-alike-drink) ·
          paddle.v2 ผู้หญิงพายคายัคเขียว (v1 มีชื่อยี่ห้อข้างเรือ) · warm-up.v3 ผู้หญิงยืดขาบนลู่วิ่ง (v1 ดูเป็นผูกเชือกรองเท้า · v2 เสื้อมีชื่อยี่ห้อ ไม่ใช้) ·
          voice race → female · relay → male · edge +look-alike-knife (ชน scissors/cut) ·
          ข้อเสนอ: yell.v2 เด็กชายตะโกน (v1 ดูหัวเราะ) · skip ไม่เปลี่ยน (หาภาพกระโดดสลับเท้าไม่มีเชือกไม่ได้ · มี look-alike-jump แล้ว) ·
          ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) · media:check ผิดพลาด 0
  - [x] 13.4.4b ภาพบท 011–014 + 016–019 (75/80 คำ · grab, belly-button, tickle, hiccup, lift = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 011: saucepan หม้อด้ามบนเตาแก๊ส · pantry โหลอาหารบนชั้น · cabinet ตู้แขวนสูงในครัว · tin-can กระป๋องถั่วเปิดฝา · mash กล้วยบดในชามสำหรับเด็กเล็ก ·
          snap มือหักถั่วฝักยาว · flatten มือเด็กกดแป้งพิซซ่า · scramble ไข่คนในกระทะ · batter ตะกร้อในชามแป้ง
        · 012: mango มะม่วงแดงผ่าครึ่ง · mangosteen มังคุดผ่า · rambutan เงาะแกะ · jackfruit ขนุนบนต้น · dragon-fruit แก้วมังกรผ่า · passion-fruit เสาวรสผ่า ·
          tangerine ส้มแกะเปลือก · cantaloupe แคนตาลูปกับชิ้นฝาน · cranberry แครนเบอร์รี่ · tamarind ฝักมะขาม
        · 013: ham แฮมบนขนมปัง (+look-alike-bread) · salmon เนื้อแซลมอน · clam หอยลาย · catfish ปลาดุกใต้น้ำ · macaroni มักกะโรนีชีส · cabbage กะหล่ำปลีในแปลง ·
          radish แรดิชแดง · asparagus หน่อไม้ฝรั่งมัด · yam มันเทศม่วง-ขาว · jasmine-rice ข้าวสวยในชาม
        · 014: hash-brown แฮชบราวน์ · half ขนมช็อกโกแลตหักครึ่ง · pad-thai ผัดไทย · cashew เม็ดมะม่วงหิมพานต์ · fancy โต๊ะอาหารเย็นจุดเทียน ·
          thankful เด็กหญิงกอดแม่ · chat ชาย-หญิงคุยกันที่โต๊ะอาหาร · lap พ่ออุ้มลูกนั่งตัก · tablet เด็กชายเล่นแท็บเล็ต (+look-alike-computer · computer +look-alike-phone) · bland ซุปใสในชาม
        · 016: chest ภาพวาดเด็กชายเอามือแตะอก · skeleton โครงกระดูกจำลองในห้องเรียน · freckles เด็กหญิงผมแดงมีกระ · lips ลิปบาล์มทาริมฝีปาก · hip เด็กหญิงเท้าสะเอว ·
          skin ครีมกันแดดรูปหัวใจบนผิว · fist กำปั้นชนกัน · pinky มือเกี่ยวก้อยสัญญา · dimple เด็กหญิงยิ้มมีลักยิ้ม
        · 017: sense ภาพวาดตา หู จมูก ปาก มือ · smell เด็กหญิงดมดอกไม้ · fresh ขนมปังอบใหม่ผ่าครึ่ง · blink เด็กชายหยีตาแดดจ้า (voice female → male) ·
          wink เด็กชายขยิบตา · whisper เด็กหญิงกระซิบ · sniff สุนัขดมดอกแดนดิไลออน · itchy เด็กหญิงเกาแขน · eyelid หลับตาข้างเดียว (ขาวดำ)
        · 018: dizzy ภาพวาดผู้หญิงเวียนหัว · shiver ภาพวาดเด็กชายหนาวสั่น · pill ยาเม็ดขาว · clinic คลินิกเด็กสดใส · bless-you เด็กหญิงจามใส่ทิชชู ·
          well เด็กหญิงชูนิ้วโป้ง · temperature แม่ดูลูกป่วยบนเตียง · stethoscope หูฟังแพทย์ · inhaler ยาพ่นสีฟ้า
        · 019: fingernail มือเด็กทาเล็บบนทราย · clippers กรรไกรตัดเล็บ · fit.v2 เด็กวิ่งเล่น-ขี่จักรยานยามเย็น (v1 เสื้อมีชื่อยี่ห้อ · +look-alike-run) ·
          chin-up ผู้ชายบนบาร์ (ใกล้สุด · +look-alike-strong) · bend เด็กหญิงก้มเก็บของในหญ้า · flex ผู้ชายเบ่งกล้าม (ขาวดำ) · step ผู้หญิงเดินขึ้นบันได ·
          energy ผู้หญิงกระโดดริมทะเล · grin เด็กชายยิ้มกว้าง
        · needsAi (หาครบ 2–3 คำค้นแล้วไม่ตรง): grab · belly-button (ได้แต่ภาพท้องผู้ใหญ่/คนท้อง) · tickle · hiccup · lift
        · check-vocab-04 ALL PASS 8,899 · media:check ผิดพลาด 0 (needsAi รวม 11) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-b1, c-b2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 8 คำ (67 ใช้ได้ · ไม่มีภาพซ้ำ · บัญชีจริงไม่ได้เขียน) → แก้: freckles.v2 ใกล้หน้าเห็นกระชัด (v1 มองไม่เห็นกระ) ·
          flatten.v2 ไม้นวดแป้งกับก้อนแป้ง (v1 มือในแป้งผง) · dragon-fruit.v2 เนื้อขาวเมล็ดดำ (ตรงประโยคตัวอย่าง) ·
          tag: snap +look-alike-knife · thankful +look-alike-affection · half +cake +chocolate (ถอด apple) · pantry +look-alike-bottle · step +look-alike-stairs ·
          ข้อเสนอ: yam.v2 มันเทศเนื้อส้มในกระทะ · energy.v2 เงาคนกระโดดยามเย็น (v1 เสื้อมีตัวอักษร) · chest voice → female ·
          ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) · check-vocab-04 ALL PASS 8,904 · media:check ผิดพลาด 0
        · แชททดสอบรอบ 2: ผ่าน + tag ก่อน commit: eye, nose (S1) +look-alike-face (ชน freckles.v2) · energy +look-alike-sunset · yam +look-alike-carrot · flatten.v2 รับเป็นภาพใกล้สุด
  - [x] 13.4.4c ภาพบท 021–024 + 026–029 (77/80 คำ · hum, chilly, chug = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 021: fox สุนัขจิ้งจอกแดงบนหิมะ · possum โอพอสซัมในมือคน · robin นกโรบินบนกิ่ง · bobcat บ็อบแคท · log ขอนไม้ล้มมีมอส · rock คนปีนหินก้อนใหญ่ ·
          chipmunk ชิปมังก์แก้มตุ่ย · skunk สกังก์ · nut ลูกโอ๊ก 2 ลูก · hunt นกฮูกโฉบกางกรงเล็บ
        · 022: ostrich นกกระจอกเทศกางปีก · ox วัวสองตัวลากเกวียน · spots หน้าเสือดาวลายจุด · trot ม้าลายวิ่งเหยาะ · flock ฝูงนกนางนวล · cub ลูกสิงโตอ้าปากคำราม ·
          buffalo ควายกับคนจูง · tusk ช้างงายาว · trunk ช้างชูงวงพ่นฝุ่น · hump อูฐโหนกเดียวในทะเลทราย
        · 023: cockroach แมลงสาบ · moth ผีเสื้อกลางคืนสีน้ำตาล (เลี่ยงผีเสื้อหัวกะโหลกที่ดูเหมือนนกฮัมมิ่งเบิร์ด) · pollen ผึ้งเปื้อนเกสร · gobble หัวไก่งวงใกล้ ·
          slug ทากส้ม · bumblebee ผึ้งบัมเบิลบีบนดอกแดง · hummingbird นกฮัมมิ่งเบิร์ดบินหน้าดอก · stuck รองเท้าติดโคลน · jungle ทางเดินในป่าทึบ
        · 024: octopus ปลาหมึกยักษ์แดง · lobster กุ้งมังกร · wombat วอมแบต · fossil รอยเท้าไดโนเสาร์บนหิน (เลี่ยงโครงกระดูก ชน skeleton) · dolphin โลมากระโดด ·
          puffin นกพัฟฟิน · bunny ลูกกระต่าย · cuddle เด็กหญิงกอดลูกหมา · duckling ลูกเป็ดว่ายน้ำ · hutch กระต่ายในกรงไม้
        · 026: shark ฉลาม · shrimp กุ้งต้มจานใหญ่ · jellyfish แมงกะพรุนชมพู · swordfish ภาพวาดปลากระโทงกระโดดจากคลื่น · sharp เปลือกหอยแตกบนทราย ·
          whirlpool น้ำวน · whisker หน้าแมวน้ำเห็นหนวด · whoosh คลื่นยักษ์ · chomp เด็กชายกัดขนมปังคำใหญ่ (+look-alike-bite) · breath เด็กหญิงใต้น้ำ
        · 027: kingfisher นกกระเต็น · crayfish กุ้งเครย์ฟิช · fisherman คนตกปลาในแม่น้ำ (ตัวเล็ก) · branch นกบนกิ่งไม้ · perch นกเกาะเชือก · chirp ลูกนกอ้าปากในรัง ·
          earthworm ไส้เดือนในดิน · thaw แผ่นน้ำแข็งละลายบนน้ำ (เลี่ยงหยาดน้ำแข็ง ชน icicle S3) · rush แก่งน้ำไหลแรง
        · 028: ship เรือสำราญขาว · shore ชายหาดมีเรือเกยฝั่ง · wharf เรือข้างท่าไม้ในหมอก · chain โซ่เหล็ก · chug เรือลำเล็กในแม่น้ำมีหมอก (ใกล้สุด) ·
          through เรือลอดถ้ำทะเล · thermos กระติกแดงริมทะเลสาบ · marsh บึงต้นกกยามเย็น · crash คลื่นซัดโขดหิน · shallow เด็กเล่นน้ำตื้น
        · 029: sushi ซูชิถาดใหญ่ · chopsticks ตะเกียบคีบอาหารในชาม · chips มันฝรั่งทอดแผ่น · chowder.v2 ซุปครีมในถ้วยกับขนมปัง (v1 ดูเป็นซุปฟักทอง) ·
          crunch เด็กกัดแอปเปิล (+look-alike-bite) · pinch ปูก้ามใหญ่ · pouch ปากนกกระทุง · swish ปลากัดหางพลิ้ว · bathtub เด็กเล็กในอ่างอาบน้ำ ·
          cloth ผ้าหลากสีซ้อนกัน (เลี่ยงภาพเช็ดโต๊ะ ชน wipe S2)
        · needsAi: hum (ฮัมเพลงไม่มีภาพ) · chilly (หาเท้าแตะน้ำเย็นไม่ได้)
        · check-vocab-04 ALL PASS 8,908 · media:check ผิดพลาด 0 (needsAi รวม 13) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-c1, c-c2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 6 คำ (72 ใช้ได้ · ไม่มีภาพซ้ำ · บัญชีจริงไม่ได้เขียน) → แก้: rock.v2 ก้อนหินใหญ่เดี่ยวบนหญ้า (v1 คนปีนผา ชน climb + เพศไม่ตรง) ·
          stuck.v2 รถติดหิมะข้างทาง (v1 รองเท้าเลอะโคลนยกลอย · +look-alike-cold +look-alike-car) · chug → needsAi (หาเรือเล็กติดเครื่องไม่ได้ ·
          เอาภาพ v1 ออกจาก manifest และลบไฟล์ เพราะยังไม่เคย commit) · voice chopsticks → female · tag marsh +look-alike-sunset · shore +look-alike-boat ·
          ข้อเสนอ: ship เบลอชื่อเรือที่หัวเรือ + โลโก้บนดาดฟ้า (แก้ไฟล์เดิม ขนาดเท่าเดิม) · breath ไม่เปลี่ยน (หาภาพสูดลมใต้น้ำไม่ได้) ·
          เก็บไว้ทำตอนภาพบท 036: cave +look-alike-tunnel ร่วมกับ through · check-vocab-04 ALL PASS 8,910 · media:check ผิดพลาด 0 (needsAi รวม 14)
        · แชททดสอบรอบ 2: ผ่าน + ก่อน commit: stuck.v2 เบลอตรารุ่นรถบนบังโคลน · ถอด look-alike-puddle-boots ของ stuck (ภาพใหม่ไม่มีโคลน/รองเท้า)
  - [x] 13.4.4d ภาพบท 031–034 + 036–039 (80/80 คำ) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 031: bloom ทุ่งดอกไม้กลางแดด · crocus โครคัสม่วง · clover ใบโคลเวอร์ 4 แฉก · snowdrop สโนว์ดรอปบนหิมะ · stem ดอกบานชื่นก้านยาว · stalk ต้นข้าวโพดสูงเป็นแถว ·
          sprout มือรดน้ำต้นอ่อน · spinach ผักโขมในชาม · plum ลูกพลัมบนกิ่ง · blackberry แบล็กเบอร์รี่บนต้น
        · 032: trowel พลั่วมือสีฟ้า · trim ผู้ชายเล็มพุ่มไม้ · snip กรรไกรกับกุหลาบที่ตัด · cluck หัวไก่อ้าปาก · pluck พ่ออุ้มลูกเก็บแอปเปิล · plow รถแทรกเตอร์ไถดิน ·
          plot แปลงผักกาดเป็นแถว · gravel กรวด · greenhouse ภาพวาดเรือนกระจก · scarecrow หุ่นไล่กาในทุ่ง
        · 033: twig กิ่งแห้ง · stick สุนัขคาบไม้ · stump ตอไม้เห็นวงปี · plank สะพานไม้กระดาน (+look-alike-bridge · bridge S3 ด้วย) · bramble กิ่งหนาม (เลี่ยงภาพมีลูก ชน blackberry) ·
          brick กำแพงอิฐแดง · ground รองเท้าบนดินโคลน (+look-alike-puddle-boots) · crow อีกา · swoop เหยี่ยวโฉบลงน้ำ · flutter ใบไม้ปลิวรอบผู้หญิงในป่า
        · 034: breeze ผมผู้หญิงปลิวลม · sway ต้นปาล์มเอนลม · drizzle หยดฝนบนใบไม้ · frost ใบไม้มีน้ำค้างแข็ง · glow หิ่งห้อยในป่ามืด · crisp ใบไม้แห้งกองกรอบ ·
          slippery คนเดินบนทางหิมะ (+look-alike-cold) · brook ลำธารเล็กมีหินมอส · swarm ฝูงผึ้งบิน · trickle น้ำหยดจากก๊อก
        · 036: tale ยายอ่านนิทานให้เด็กสองคน · cave ปากถ้ำ (+look-alike-tunnel ร่วม through ตามข้อเสนอ 13.4.4c) · cape เด็กหญิงคลุมผ้าคลุมแดง (เลี่ยงชุดซูเปอร์ฮีโร่มีโลโก้) ·
          flame เปลวเทียน · maze เขาวงกตพุ่มไม้มุมสูง · mane สิงโตแผงคอ · spade พลั่วปักดิน · blade ดาบ (เลี่ยงดาบเลเซอร์/เลโก้) ·
          awake เด็กชายตื่นใต้ผ้าห่มกับไฟฉาย (voice female → male · +look-alike-lamp) · escape หนูหน้าแมว
        · 037: bride เจ้าสาวชุดแดง · wise หน้านกฮูก · vine เถาวัลย์บนกำแพงหิน · glide หงส์ร่อนเหนือน้ำ · dive เด็กชายดำน้ำในสระ · lime มะนาวผ่าครึ่ง ·
          spike หนามกระบองเพชร · ripe กล้วยเขียว-เหลือง · pine ใบสนเขียว · stripe ลายทางแดงขาว
        · 038: throne บัลลังก์ทอง · robe.v2 เสื้อคลุมขนเออร์มินของกษัตริย์ (v1 เสื้อคลุมอาบน้ำ ชน bathrobe) · joke เด็กชายสองคนหัวเราะ (คนเดียวกับภาพ buddy → buddy +look-alike-smiling) ·
          stove หม้อมีไอบนเตา (มี look-alike-pot-pan ร่วม saucepan) · rope เชือกขด (+look-alike-rope ร่วม chain) · bone ปั๊กคาบกระดูก · hole รูบนดิน · mole ตุ่น ·
          doze เด็กชายนั่งเคลิ้มบนเก้าอี้ · hope เด็กหญิงมองฝนนอกหน้าต่าง (+look-alike-rain ร่วม wonder S3)
        · 039: flute มือเป่าฟลุต · tune ตัวโน้ตดนตรี · cute ลูกหมาขาวฟู · mule ล่อบรรทุกของบนทางหิน · prune ลูกพรุนแห้ง · dune เนินทราย · cube ก้อนน้ำแข็ง ·
          duke ภาพวาดขุนนางโบราณคอระบาย · tube ภาพวาดหลอดสีไม่มีฉลาก · perfume ขวดน้ำหอมวินเทจ
        · check-vocab-04 ALL PASS · media:check ผิดพลาด 0 (needsAi รวม 14) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-d1, c-d2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 11 คำ (69 ใช้ได้ · ไม่มีภาพซ้ำ · บัญชีจริงไม่ได้เขียน) → แก้: doze.v2 พ่อหลับกับลูกน้อย (v1 ลืมตา + เสื้อมีตัวหนังสือ + ขวด) ·
          ripe.v2 กล้วยเหลืองทั้งหวี · bride.v2 เจ้าสาวชุดขาวมีผ้าคลุม (ตรงประโยคตัวอย่าง) · tune เติมพื้นขาว (เดิมโปร่งใส กลืนพื้นการ์ดโหมดมืด) ·
          joke, tale เบลอตัวหนังสือบนเสื้อเด็ก (แก้ไฟล์เดิม) · voice trim → female ·
          tag: flutter +look-alike-leaf (ถอด butterfly) · drizzle, frost +look-alike-leaf · escape +look-alike-cat · tale +look-alike-grandma ·
          ข้อเสนอ: pluck.v2 มือเด็ดแอปเปิลจากต้น · plot +look-alike-greens · slippery.v2 ป้ายถนนลื่นไม่มีตัวหนังสือ (+look-alike-car) ·
          ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) · check-vocab-04 ALL PASS 8,926 · media:check ผิดพลาด 0
        · แชททดสอบรอบ 2: ผ่าน + tag ก่อน commit: slippery +look-alike-stop (ถอด puddle-boots, cold) · doze +look-alike-baby +look-alike-affection
  - [x] 13.4.4e ภาพบท 041–044 + 046–049 (77/80 คำ · sneak, greedy, squeal = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 041: seat เบาะหนังในรถ (+look-alike-car) · speed กระสวยอวกาศขึ้น · steam หม้อมีไอ · beam ลำแสงไฟในความมืด · leap เด็กหญิงกระโดดข้ามริมทะเล ·
          peek เด็กชายโผล่หน้าต่างไม้ (voice f → m) · greet ภาพวาดไดโนเสาร์โบกมือ · gleam ทางช้างเผือก · reach เด็กชายเอื้อมมือขึ้น · between เด็กลอยระหว่างพ่อแม่
        · 042: east พระอาทิตย์ขึ้นเหนือทะเล · heat ดวงอาทิตย์เหนือดินแตกระแหง · teepee เต็นท์ทีปี · steep ทางชันขึ้นเขา · sleet หิมะตกบนหลังคา (ใกล้สุด) ·
          streak ดาวตก · eagle นกอินทรีบิน · beak นกกระสาปากยาว · screech หัวนกอินทรีอ้าปาก · parakeet นกหงส์หยกเขียว
        · 043: sheet ผ้าปูเตียงขาว · sleeve แขนเสื้อพับ · creak ประตูไม้เก่า · squeak หนูกับชีส · seek เด็กชายส่องกล้อง · speak เด็กหญิงพูดไมค์ในงานโรงเรียน (voice m → f) ·
          kneel เด็กหญิงคุกเข่า · creep แมวหมอบย่อง · queen ผู้หญิงชุดราชินีมงกุฎ
        · 044: eel ปลาไหลมอเรย์ · seal แมวน้ำบนหิน · reef ปะการังกับปลาเหลือง · seaweed สาหร่ายใต้น้ำ · feast โต๊ะอาหารยาวเต็มจาน · leak น้ำรั่วจากท่อสนิม ·
          peanut ถั่วลิสง · treat เด็กหญิงกับไอติมแท่ง
        · 046: highway ทางด่วน · driveway รถในทางเข้าบ้าน · doorway เด็กหญิงยืนที่ประตู · mailbox ตู้จดหมายแดง · display ตู้โชว์บ้านตุ๊กตา (+look-alike-toy) ·
          stray แมวลายบนถนน · roam ฝูงนกพิราบ · gray ท้องฟ้าครึ้มสีเทา (+look-alike-rain) · railway รางรถไฟ · trailer รถบรรทุกพ่วง (เบลอโลโก้ ตัวหนังสือ ป้ายทะเบียน)
        · 047: sailor ภาพวาดหมีชุดกะลาสี · tailor สายวัด ด้าย กรรไกร (+look-alike-knife) · painter ผู้ชายทาสีผนัง · mayor ตัดริบบิ้น (voice f → m) · x-ray เอกซเรย์มือ ·
          loaf ขนมปังบาแกตต์ · roast ย่างมาร์ชเมลโลว์ · load ผู้ชายยกกล่องลงจากรถ · stain เสื้อเปื้อนน้ำหก · cloak ผ้าคลุมมีฮู้ดสีดำ (เลี่ยงสีแดง ชน cape)
        · 048: runway รันเวย์จากห้องนักบิน · delay ห้องรอสนามบินว่าง (+look-alike-airplane) · bay เรือในอ่าวสงบ · sailboat เรือใบ · tugboat เรือลากจูง ·
          foam ฟองคลื่นบนทราย · soak เด็กชายเปียกฝน · bait มือถือปลาเหยื่อ (+look-alike-fish) · stingray ปลากระเบน · afloat เด็กลอยน้ำในเสื้อชูชีพ (voice f → m)
        · 049: daisy ดอกเดซี่ · railing บันไดมีราวจับ · hail ลูกเห็บบนหญ้า · goal เด็กเล่นฟุตบอลที่ประตู · oak ต้นโอ๊กใหญ่ · sprain เด็กหญิงเข้าเฝือกกับไม้ค้ำ (voice m → f) ·
          hooray เด็กหญิงชูมือ (+look-alike-waving) · toad คางคก · aim ผู้ชายเล็งไม้สนุกเกอร์ (ใกล้สุด · voice f → m) · throat เด็กอ้าปากให้ไม้กดลิ้น (+doctor +teeth)
        · needsAi: sneak · greedy (นกนางนวลแย่งอาหาร) · squeal
        · check-vocab-04 ALL PASS · media:check ผิดพลาด 0 (needsAi รวม 17) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-e1, c-e2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 9 คำ (68 ใช้ได้ · ไม่มีภาพซ้ำ · บัญชีจริงไม่ได้เขียน) → แก้: between.v2 เด็กเดินจับมือผู้ใหญ่สองคนตรงกลาง ·
          cloak.v2 ผู้หญิงใส่ผ้าคลุมยาวเห็นทั้งตัว (voice m → f · v1 มืดและน่ากลัว) · sailor.v2 ทหารเรือชุดขาวเป็นแถว (v1 ตุ๊กตาหมี ชน bear/teddy) ·
          เบลอ: tugboat ชื่อเรือ · driveway ป้ายทะเบียน+ยี่ห้อ · ข้อเสนอ display ฉลากกล่องของเล่น · highway ป้ายโฆษณา ·
          tag: railing +stairs · foam +sand · gray +sky · greet +dinosaur · ข้อเสนอ squeak + cheese (S2) +look-alike-cheese ·
          ข้อเสนอ: runway.v2 รันเวย์มุมสูง · kneel.v2 เด็กหญิงคุกเข่าบนหญ้ากับแพะ (ชุดปกติ · ไม่มีการ์ด goat) ·
          ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) · check-vocab-04 ALL PASS 8,941 · media:check ผิดพลาด 0
        · แชททดสอบรอบ 2: ผ่าน + tag ก่อน commit: kneel +look-alike-sheep (มีการ์ด goat S3 · ตัวตรวจของผมค้น goat พลาด) · cloak +look-alike-dress
  - [x] 13.4.4f ภาพบท 051–054 + 056–059 (74/80 คำ · forecast, border, clerk, mark, duet, stencil = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 + แก้ tag/เบลอ ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 051: cardigan ผู้หญิงกอดตัวในคาร์ดิแกนกลางทุ่ง · parka เด็กชายฮู้ดขนเฟอร์ · corduroy กางเกงลูกฟูกสีอิฐ · turtleneck ผู้หญิงดึงคอเต่าถึงคาง (voice m → f) ·
          fur เด็กหญิงฮู้ดขนขาวกลางหิมะ (+look-alike-coat +cold +hood) · yarn ไหมพรมแดง · jersey เด็กชายสามคนเสื้อเบอร์ (+look-alike-ball) ·
          armband เด็กหญิงห่วงยางแขนในคลื่น · hard-hat ภาพ 3D คนหมวกนิรภัยเหลืองถือพลั่ว
        · 052: carnival ผู้หญิงชุดขนนกคาร์นิวัล · mermaid ผู้หญิงหางนางเงือกในน้ำ · armor ชุดเกราะอัศวินเงิน · charm สร้อยข้อมือจี้หัวใจ ·
          sparkle เด็กหญิงชุดเลื่อมชมพู · garland พวงมาลัยดาวเรือง-มะลิแขวน · twirl เด็กหญิงหมุนตัวในทุ่ง · curl เด็กหญิงผมลอน ·
          formal ผู้ชายสูทหูกระต่ายงานแต่ง · smart เด็กชายสูทพิงกำแพง (formal/smart +look-alike-suit)
        · 053: torn ยีนส์ขาดที่เข่า · thorn หนามบนกิ่ง · dirt มือและเข่าเปื้อนดิน · cord เด็กดึงเชือกฮู้ด (เบลอตัวหนังสือบนเสื้อ) ·
          perfect เด็กหญิงส่องกระจก · sport เด็กชายเล่นฟุตบอล · barber ช่างตัดผมเด็กชาย
        · 054: guitar เด็กชายกับผู้ใหญ่เล่นกีตาร์ · harp พิณ · horn แตรฮอร์นสองตัว · recorder มือเป่ารีคอร์เดอร์ · organ ออร์แกนท่อในโบสถ์ ·
          orchestra นักไวโอลินในวง · concert ฝูงคนดูกลางแจ้ง · harmonica ฮาร์โมนิกา (เบลอยี่ห้อ) · perform เด็กแสดงบนเวทีชุดสีสด (+look-alike-costume) · drummer เด็กชายตีกลอง
        · 056: violin เด็กหญิงสีไวโอลิน · trumpet เด็กชายเป่าทรัมเป็ต (เบลอตัวหนังสือบนเสื้อ) · xylophone ไซโลโฟนไม้หลากสี · maracas มาราคัสกองหลากสี ·
          tambourine แทมบูรีน · cello เชลโล · trombone มือเล่นทรอมโบน · accordion คุณตาเล่นแอคคอร์เดียน (เบลอยี่ห้อ) · banjo ผู้ชายเล่นแบนโจ · ukulele เด็กหญิงเล่นอูคูเลเล่
        · 057: band เงาวงดนตรีบนเนิน · stage เวทีม่านแดง · headphones เด็กชายฟังหูฟัง (เบลอลายบนเสื้อ) · melody เด็กหญิงร้องเพลงมีตัวโน้ต ·
          rhythm เด็กชายตัวเล็กปรบมือ · chime กระดิ่งลม · harmony เด็กหญิงร้องเพลงด้วยกัน · solo เด็กหญิงร้องไมค์ · microphone ไมค์วินเทจ
        · 058: palette จานสีน้ำมัน · canvas ผ้าใบบนขาตั้งเล็ก · sketch มือร่างรูปแมว · collage ภาพปะติดช้าง (+look-alike-elephant) · sculpture รูปปั้นม้าหิน (+look-alike-horse) ·
          portrait ภาพสีน้ำหน้าคน · mosaic กระเบื้องโมเสก · origami นกกระเรียนกระดาษ · pastel สีชอล์กน้ำมันกับรูปหัวใจ
        · 059: gallery ผู้ชายดูภาพในหอศิลป์ · masterpiece เด็กชายยิ้มข้างภาพที่วาด (voice f → m · +look-alike-art) · smudge มือป้ายชอล์ก ·
          outline ภาพโครงร่างกวาง (เลี่ยงบอลลูน ชน hot-air-balloon) · pattern ผ้าลายทาง · ballet เด็กหญิงชุดบัลเลต์ผูกรองเท้า · audience ผู้ชมในโรงละคร ·
          watercolor ชุดสีน้ำ · spotlight แสงไฟส่องคนบนเวทีมืด · applause มือปรบ
        · needsAi (หา 2–4 คำค้นแล้วไม่ตรง): forecast (ผู้ประกาศอากาศ) · border (กระโปรงขอบลายดอกไม้) · clerk (พนักงานช่วยเลือกรองเท้า) ·
          mark (รอยปากกาบนเสื้อขาว) · duet (แม่ลูกร้องคู่) · stencil (แผ่นฉลุดาว · ภาพที่เจอมีตัวอักษร/กราฟฟิตี)
        · check-vocab-04 ALL PASS 8,953 · tsc ผ่าน · media:check ผิดพลาด 0 (needsAi รวม 23) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-f1, c-f2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 2 จุด → แก้: armband เบลอตัวหนังสือบนห่วงยางทั้งสองข้าง · orchestra +look-alike-strings (ชน violin/cello) ·
          ข้อเสนอที่ทำ: เบลอ barber (คำบนผ้าคลุม) · jersey (ตัว k ใต้เลข) · sketch (ป้ายแขนเสื้อ + ตัวหนังสือบนการ์ด) ·
          tag thorn, bramble +look-alike-thorn · mosaic, collage +look-alike-mosaic · check-vocab-04 ALL PASS 8,958 · media:check ผิดพลาด 0
        · ข้อเสนอที่เก็บไว้ทำพร้อมรอบภาพ AI: ภาพความหมายอ่อน spotlight, smudge, palette, perfect
  - [x] 13.4.4g ภาพบท 061–064 + 066–069 (72/80 คำ · shrink, fade, magnify, compare, squirt, trace, connect, test = needsAi) — แชททดสอบผ่าน 2026-12-28 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 061: boil หม้อน้ำเดือด · fizz เด็กหญิงทำภูเขาไฟจำลอง (voice m → f) · dissolve เม็ดฟู่ละลายในแก้ว · bounce ลูกบาสบนพื้นสนาม · spin ลูกข่างบนพื้นไม้ ·
          pop ลูกโป่งน้ำแตก · squash มือเด็กกดแป้งให้แบน · crush ขนมปังกรอบแตกเป็นเศษ (+look-alike-cookie) · split ผู้ชายผ่าฟืนด้วยขวาน (voice f → m · +look-alike-tools)
        · 062: tilt แก้วมัคเอียง · wilt ดอกไม้เหี่ยว · rot แอปเปิลเน่า (+look-alike-apple) · rust จักรยานเก่าขึ้นสนิม (+look-alike-bike) · drift ใบไม้เหลืองลอยในลำธาร ·
          shed คราบงู · weigh แอปเปิลบนตาชั่ง (+look-alike-apple) · collect เด็กหญิงเก็บเปลือกหอยริมทะเล · blend เครื่องปั่นผลไม้
        · 063: notice เด็กหญิงดูโลมาในตู้ (+look-alike-fish) · discover กบใต้ใบไม้ (+look-alike-frog) · explore เด็กเดินป่า · observe หนอนผีเสื้อ (+look-alike-worm) ·
          attract แม่เหล็กดูดน็อต · balance เด็กหญิงกางแขนทรงตัว (ใกล้สุด · voice m → f) · sift เด็กร่อนทรายด้วยตะแกรง
        · 064: smash ค้อนทุบมะพร้าว (+look-alike-drink) · flip ผู้หญิงโยนแพนเค้ก (+look-alike-pancake-waffle) · flash ฟ้าแลบ · pump ที่สูบลมยางจักรยาน ·
          predict เด็กชายนิ้วแตะคางคิด (voice f → m) · repeat ครูชี้กระดานให้เด็ก · crumble คุกกี้ร่วนในมือ
        · 066: lantern โคมหลากสี · firework พลุเหนือเมือง · sparkler ผู้หญิงถือไฟเย็น · lotus ดอกบัวชมพู · parade ขบวนตีกลอง (+look-alike-drum) ·
          festival ปล่อยโคมลอย · dumpling เกี๊ยวบนเขียง · mooncake ขนมไหว้พระจันทร์ · sash เด็กหญิงชุดม่วงคาดเอว · water-gun เด็กชายถือปืนฉีดน้ำ
        · 067: ornament ลูกบอลประดับต้นสน · wreath พวงหรีดบนประตู · stocking ถุงเท้าแดงข้างเตาผิง (+look-alike-fire) · chimney ปล่องไฟมีควัน ·
          angel เด็กหญิงปีกนางฟ้า · sleigh ภาพเงาเลื่อนซานต้าผ่านดวงจันทร์ · elf เด็กเล็กชุดเอลฟ์ · carol ภาพวาดครอบครัวร้องเพลงในหิมะ · streamer สายรุ้งกระดาษ · ribbon กล่องของขวัญผูกริบบิ้นแดง
        · 068: tulip ทิวลิปแดงเหลือง · daffodil แดฟโฟดิลเหลือง · dandelion เด็กหญิงเป่าแดนดิไลออน · bud ดอกกุหลาบตูม · raindrop หยดน้ำบนกระจก ·
          peach พีชในชาม · kiwi กีวีผ่า · flip-flop รองเท้าแตะชมพูบนทราย · nest รังนกมีไข่ · bunch เด็กหญิงถือช่อดอกไม้ (+look-alike-flower)
        · 069: acorn กระรอกกินลูกโอ๊ก (+look-alike-mouse ร่วม squirrel) · ghost คนคลุมผ้าขาวเป็นผีในป่า · patch เด็กเล็กในไร่ฟักทอง · cobweb ใยแมงมุม · pinecone ลูกสนบนกิ่ง ·
          snowball มือถือก้อนหิมะ · fireplace เตาผิงกับโกโก้และป๊อปคอร์น · igloo อิกลู · chestnut เกาลัดคั่ว · maple ใบเมเปิลแดง
        · needsAi (หา 2–4 คำค้นแล้วไม่ตรง): shrink · fade · magnify (แว่นขยายส่องมด) · compare (เทียบใบไม้สองใบ) · squirt (บีบขวดน้ำพุ่ง) ·
          trace (วาดตามรอบมือ) · connect (ลากเส้นต่อจุด) · test (ทดลองลูกบอลเด้ง)
        · check-vocab-04 ALL PASS 8,972 · tsc ผ่าน · media:check ผิดพลาด 0 (needsAi รวม 31) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-g1, c-g2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน (ขาด tag 2 คู่ · ภาพใช้ได้ทั้งหมด) → แก้: flatten +look-alike-clay (ชน squash) · mango +look-alike-apple (มะม่วงแดงคล้าย peach) ·
          ข้อเสนอที่ทำ: เบลอยี่ห้อบนลูกบาส bounce · check-vocab-04 ALL PASS 8,974 · media:check ผิดพลาด 0
        · ข้อเสนอที่เก็บไว้ทำพร้อมรอบภาพ AI: ภาพความหมายอ่อน crush (เศษน้อย) · bounce (ลูกนิ่ง) · sleigh (เลื่อนเล็ก) · acorn (กระรอกเด่นกว่า)
  - [x] 13.4.4h ภาพบท 071–074 + 076–079 (64/80 คำ · needsAi 16 — ส่วนใหญ่เป็นของที่มีตัวหนังสือ) — แชททดสอบผ่าน 2026-12-28 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน) · ครบภาพ Pixabay ของ Stage 4 (593/640 · needsAi 47)
        · 071: checklist กระดานดำช่องติ๊ก · laptop แล็ปท็อปพื้นขาว · headband เด็กหญิงที่คาดผมดอกไม้ · pillowcase ปลอกหมอนลายทาง · keychain พวงกุญแจที่เปิดขวด ·
          padlock แม่กุญแจสนิม · bathrobe ผู้หญิงชุดคลุมอาบน้ำ · earplugs ที่อุดหูในกล่อง · doorknob ลูกบิดประตูเก่า
        · 072: airport เงาคนเดินในอาคารสนามบิน · cockpit แผงหน้าปัดห้องนักบิน · skyline ตึกสูงกลางคืน · hot-air-balloon บอลลูนเหนือทุ่ง · seaplane เครื่องบินทะเลเหลือง (เบลอตัวหนังสือที่หาง) ·
          spaceship จรวดของเล่น · airship เรือเหาะ · skydiver คนกระโดดร่มเหนือเมือง · hang-glider เครื่องร่อนฟ้า
        · 073: windshield กระจกหน้ารถมีฝน · headlight ไฟหน้ารถแดง · sunroof มองจากเบาะหลังเห็นซันรูฟ · car-wash เครื่องล้างรถ (เบลอป้าย) · motorhome รถบ้านริมทะเล (เบลอโลโก้ ป้ายทะเบียน) ·
          signpost ป้ายไม้ลูกศรเปล่า · milkshake มิลค์เชคช็อกโกแลต · windmill กังหันลมฮอลแลนด์ · farmhouse บ้านไร่เก่า · haystack เด็กชายนั่งบนกองฟาง
        · 074: lighthouse ประภาคาร · seahorse ม้าน้ำเหลือง · surfboard คนโต้คลื่น · lifeguard หอไลฟ์การ์ดบนหาด (ใกล้สุด · +look-alike-sand) · sunburn หลังไหม้แดด ·
          beach-ball บอลชายหาด · life-jacket เด็กใส่เสื้อชูชีพพายเรือ (+look-alike-boat) · speedboat เรือเร็ว · pineapple สับปะรดผ่า
        · 076: classroom ห้องเรียนว่าง (+look-alike-table) · playground ชิงช้าในสวน · locker ล็อกเกอร์ส้ม · cafeteria โรงอาหารว่าง (เบลอรูปวาดมีตัวหนังสือ · +look-alike-chair +school) ·
          recess เด็กเล่นบอลในสวน (เบลอกระเป๋า) · school-bus เด็กชายข้างรถโรงเรียน (voice f → m) · exit ป้ายทางออกสีเขียว (สัญลักษณ์)
        · 077: notebook สมุดกับดินสอ · ruler ไม้บรรทัดสามเหลี่ยมกับดินสอ (+look-alike-crayon) · sharpener กบเหลา · stapler ภาพวาดที่เย็บกระดาษ · paper-clip คลิปหลากสี ·
          pencil-case ภาพวาดกล่องดินสอ (ภาพถ่ายมีชื่อยี่ห้อบนดินสอ) · highlighter ปากกาเน้นข้อความ · calculator เครื่องคิดเลข (เบลอปุ่มตัวอักษร)
        · 078: homework เด็กหญิงเขียนการบ้าน · worksheet ใบระบายสี · experiment หยดน้ำมันในน้ำ · graduate เด็กชายชุดครุย
        · 079: grown-up แม่จูงลูกข้ามถนน · confident เด็กชายกอดอกยิ้ม · promise เกี่ยวก้อยสัญญา · helpful เด็กชายช่วยเช็ดกระจกรถ (+look-alike-car +clean-dirty) ·
          excellent เด็กสองคนชูนิ้วโป้ง · focus เด็กหญิงตั้งใจเขียน (+look-alike-writing) · teamwork มือต่อจิ๊กซอว์ (+look-alike-puzzle ร่วม puzzle S2) ·
          volunteer เด็กยกมือในห้องเรียน (เบลอป้ายบนผนัง · +look-alike-school) · follow ลูกเป็ดเดินตามแม่ (+look-alike-duck)
        · needsAi (มีตัวหนังสือหรือหาไม่ตรง): passport · jetpack · postcard · principal · flagpole (ภาพที่เจอเป็นธงชาติ) · crossing-guard · folder · flashcard ·
          spell · quiz · gym (โรงยิมที่เจอมีกราฟฟิตี) · field-trip · timetable · report-card · honest
        · check-vocab-04 ALL PASS 8,986 · tsc ผ่าน · media:check ผิดพลาด 0 (needsAi รวม 46) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-h1, c-h2 แล้ว
        · แชททดสอบรอบ 1: ไม่ผ่าน 4 จุด → แก้: hot-air-balloon.v2 บอลลูนมองจากด้านล่าง (v1 มีตัวหนังสือ) · keychain.v2 พวงกุญแจป้ายสีฟ้า (v1 มีชื่อเมือง + เป็นที่เปิดขวด) ·
          notebook.v2 สมุดเปิดกับปากกาบนโต๊ะไม้ (v1 มียี่ห้อกล้อง) · lifeguard.v2 ไลฟ์การ์ดสามคนยืนดูทะเล (เบลอโลโก้บนเสื้อ หมวก) ·
          excellent เบลอลายตัวหนังสือบนเสื้อเด็กชาย · voice helpful → male ·
          ข้อเสนอที่ทำ: ruler.v2 ไม้บรรทัดตรง (v1 ไม้ฉากบนสมุด) + look-alike-measure ร่วม inch · worksheet, outline +look-alike-coloring ·
          sunburn → needsAi (เอาภาพเดิมออก · ภาพที่หาได้ไม่เหมาะกับเว็บเด็ก) · ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) ·
          check-vocab-04 ALL PASS 8,990 · media:check ผิดพลาด 0 (needsAi รวม 47)
        · แชททดสอบรอบ 2: ผ่าน (ภาพใหม่ 5 ภาพ + excellent ตรงคำ ไม่มีตัวหนังสืออ่านออก)
        · ข้อเสนอที่เก็บไว้ทำพร้อมรอบภาพ AI: experiment (เห็นแค่หยดน้ำมัน) · seaplane (รอยเบลอสี่เหลี่ยมที่หาง) · excellent (กรอบเบลอโดนมือเด็กชาย)
  - [x] 13.4.5 สร้างเสียง Stage 4 ครบ (4,621 ไฟล์ · Kokoro CPU) — แชททดสอบผ่าน 2026-12-29 (รอบแรก · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · `npm run audio:generate -- --stage 4`: คำศัพท์ 640 คำ × 6 = 3,840 · บทสนทนาบทเรียน 80 บท 721 · สถานที่ 6 หัวข้อ 60 (cafe/size-and-sugar · restaurant/get-a-table, order-food ·
          school/ask-the-teacher, classroom-greetings · store/heat-up-food) · S4 ไม่มี rolePlay → ไม่มีไฟล์ roleplay
        · รอบแรกหยุดที่ ~2,800 ไฟล์ (ผู้ใช้ปิดคอม) → เปิด Kokoro ใหม่ รันซ้ำ สร้างที่เหลือ 1,814 + ใส่ path ลง vocab 640 คำ / บทสนทนา 86 ไฟล์
        · ปรับเสียงรอบเดียวจากไฟล์ต้นฉบับ (แบบ 13.3.5): ตัด priming 1,105 samples · ส่งออกแบบ pipe (ไม่มี ID3/Xing · mono 48 kbps 24 kHz) ·
          คำเดี่ยว 1,280 ไฟล์ volume -1.2 dB (เดิม -16.5 LUFS ดังกว่า S3 -18.2 · ใช้ -1.2 ไม่ใช่ -1.7 เพราะ encoder ตัดความถี่สูง เบาลงอีก ~0.5 dB) ·
          ไฟล์อื่น 55 ไฟล์ peak > -1 dBFS (บางไฟล์ +0.5 = แตก) → alimiter 0.6 · toad, twig, trot (overshoot หลังเข้ารหัส) → คำเดี่ยว + alimiter 0.6
        · ผลวัดทั้ง 4,621 ไฟล์: คำเดี่ยว ค่ากลาง -18.2 (= S3) · ประโยค/วลี/บทสนทนา/สถานที่ -16.2 ถึง -16.4 (S3 -16.3) · peak สูงสุด -1.0 dBFS · หัวไฟล์เงียบต่างจากเดิม ≤ 2 ms
        · ตรวจ: dry-run ต้องสร้าง 0 (มีครบ 4,621) · การ์ด S4 640/640 มี audio ครบ 6 field · media:check ผิดพลาด 0 (ไม่มีคำเตือนเสียงขาด) · tsc + lint ผ่าน ·
          dev บท 046 / 077 / ui-preview place/restaurant/order-food / mp3 → 200
        · เครื่องมือ scratchpad 150416718142: measure-all.mjs (วัด LUFS/peak ขนาน 8) · adjust4.mjs (ปรับจากต้นฉบับใน orig4/ · รันซ้ำได้) · new4.tsv/final4.tsv (ผลวัดก่อน/หลัง)
        · แชททดสอบรอบ 1: ผ่าน (4,621 ไฟล์ · manifest ข้อความ/ความเร็ว/เสียงตัวละครตรง · peak สูงสุด -1.0 · เล่นใน ui-preview บท 046 60 ครั้ง + order-food 22 ครั้ง ·
          เทียบกับเสียงสร้างใหม่ 64 ไฟล์ตรงทุกไฟล์) · ข้อสังเกตไม่แก้: pump เบาสุด -20.1 (S3 echo -20.3) · words/slow/edge ช้ากว่าปกติแค่ 8%
        · ถัดไป: ภาพ AI Stage 4 (needsAi 47 + ข้อเสนอภาพสื่ออ่อนที่เก็บไว้) → ปิด Stage 4 (predeploy)
  - 13.4.4i–l ภาพ AI Stage 4 (Gemini · สไตล์ภาพถ่ายคนจริง · ผู้ใช้สร้าง → npm run image:import-ai) — 4 ชุดตามโควตา Gemini:
        i บท 004–028 (14) · j บท 043–064 (17) · k บท 071–079 (16) · l แทนภาพสื่ออ่อน 11 (spotlight, smudge, palette, perfect, crush, bounce, sleigh, acorn, experiment, seaplane, excellent)
        · prompt ทั้ง 58 ภาพ: scratchpad 150416718142/ai-prompts-s4.md (เพศคนหลักตรง voice เดิมทุกคำ · ไม่มีตัวหนังสือ — ป้าย/การ์ด/ตารางเป็นรูปล้วน)
        · ค้าง: swing (S1) +look-alike-playground (ข้อเสนอ 13.4.1h) — ทำพร้อมชุด l
  - [x] 13.4.4i ภาพ AI ชุด 1 บท 004–028 (14/14 คำ · Gemini) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · keep เด็กหญิงเก็บสีเทียนลงกล่องฝาใส · label เด็กชายชี้ป้ายรูปตัวต่อบนกล่องบล็อก · lend เด็กหญิงยื่นสีเทียนเขียวให้เด็กชายที่สีหัก ·
          line-leader เด็กชายถือป้ายดาวนำแถวในทางเดิน · nod เด็กหญิงเงยหน้ายิ้มตอบโค้ชผู้หญิงถือนกหวีด · somersault เด็กหญิงก้มม้วนตัวบนเบาะยิมสีฟ้า ·
          grab เด็กชายคว้าคุกกี้จากโหลแก้ว แม่ยิ้มข้างหลัง · belly-button เด็กหญิงเล็กเลิกเสื้อเหลืองชี้สะดือ · tickle พ่อจั๊กจี้เท้าลูกชายบนโซฟา ·
          hiccup เด็กชายมือแตะอก แก้มป่อง ถือแก้วน้ำ · lift เด็กชายย่อเข่ายกกล่องลัง · hum เด็กหญิงระบายสีผีเสื้อ มีโน้ตดนตรีลอย ·
          chilly เด็กหญิงจุ่มนิ้วเท้าในลำธาร กอดตัวหนาว · chug เรือไม้มีปล่องควันแล่นในแม่น้ำ เด็กชายโบกมือ
        · เพศตรง voice เดิมทุกคำ · 600×450 15–54 KB · ซูมตรวจป้ายบอร์ด/สีเทียน/ไวต์บอร์ด ไม่มีตัวหนังสืออ่านออก (ไม่ต้องเบลอ)
        · tag: keep, lend, hum +look-alike-crayon · label +look-alike-block +toy · somersault +look-alike-mat · hiccup +look-alike-drink · chilly +look-alike-river
        · check-vocab-04 ALL PASS 8,998 · media:check ผิดพลาด 0 (needsAi เหลือ 33)
        · แชททดสอบรอบ 1: ภาพผ่าน 14 คำ (จำลองเกมเลือกรูป 84,000 ข้อ ไม่ชน) · แก้ tag: keep/label +look-alike-plastic-box ใหม่ (กล่องใสของสีๆ บทเดียวกัน) · nod +look-alike-smiling (ชน grin) ·
          ข้อเสนอที่ทำ: hiccup +look-alike-torso (มือแตะอกเหมือน chest) · lift/bend +look-alike-bend ใหม่ · check-vocab-04 ALL PASS 9,004
        · เก็บไว้ทำชุด l: nod ทำใหม่ (ก้มคาง + เส้นโค้งขยับหัว) · belly-button ครอปขาผู้ใหญ่ขอบขวาออกหรือทำใหม่
  - [x] 13.4.4j ภาพ AI ชุด 2 บท 043–064 (17/17 คำ · Gemini) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · sneak เด็กหญิงชุดนอนย่องในครัวกลางคืน นิ้วแตะปาก · greedy นกนางนวลแย่งแซนด์วิชจากมือเด็กชายบนหาด · squeal เด็ก 3 คนชุดว่ายน้ำชูแขนร้องตอนคลื่นซัด ·
          forecast เด็กชายถือเสื้อกันฝนดูพยากรณ์อากาศในทีวี (แผนที่มีแต่ไอคอนเมฆฝน · เบลอโลโก้ขอบทีวี) · border กระโปรงขาวขอบลายดอกไม้แดง นิ้วชี้ขอบ ·
          clerk พนักงานหญิงคุกเข่าใส่รองเท้าชมพูให้เด็กหญิง (เบลอป้ายบนกล่องรองเท้า) · mark เด็กชายชี้รอยปากกาบนเสื้อนักเรียน · duet แม่ลูกสาวร้องเพลงคู่ในงานสวน ·
          stencil มือเด็กใช้ฟองน้ำแต้มสีเหลืองผ่านแผ่นฉลุรูปดาว · shrink เด็กชายใส่เสื้อไหมพรมแดงที่หดจนสั้น · fade เด็กหญิงถือเสื้อแดงใหม่กับเสื้อซีดเทียบกัน ·
          test เด็กชาย 2 คนปล่อยลูกบอล 3 ลูกข้างไม้วัดสี · magnify เด็กชายส่องมดผ่านแว่นขยาย · compare เด็กหญิงถือใบไม้ใหญ่กับเล็กเทียบกัน ·
          squirt เด็กชายบีบขวดฉีดน้ำใส่น้องชาย · trace มือเด็กหญิงวาดตามรอบมือด้วยสีเทียนน้ำตาล · connect มือเด็กชายลากเส้นต่อจุดเป็นรูปปลา
        · เพศตรง voice เดิมทุกคำ · 600×450 12–49 KB · ซูมตรวจปากกา/ทีวี/ร้านรองเท้า/ขวดน้ำยา/ประตูอาคาร/เตา (ตัวเลขนาฬิกาเตา = อนุญาต)
        · tag: sneak +look-alike-cookie (โหลคุกกี้เหมือน grab) · greedy +yell +sand · squeal +sand · forecast +look-alike-raincoat-jacket (ร่วม raincoat S2) · border +dress ·
          mark +sweater-shirt · duet +party · stencil +star · shrink +torso +laundry · fade +laundry · test +ball · magnify, ant (S3) +look-alike-ant ใหม่ · connect +fish
        · check-vocab-04 ALL PASS 9,019 · media:check ผิดพลาด 0 (needsAi เหลือ 16)
        · แชททดสอบรอบ 1: ภาพผ่าน 17 คำ (จำลองเลือกรูป 68,000 ข้อ ไม่ชน · คู่ชุด 1 กันครบ) · แก้ tag: squeal +look-alike-swim (ชน shallow) · sneak/creep +look-alike-sneak ใหม่ ·
          trace +look-alike-writing (ชน copy) · connect +look-alike-star (ประโยคพูดถึงดาว ชน stencil/gleam/streak) · check-vocab-04 ALL PASS 9,024
        · เก็บไว้ทำทีหลัง: connect ประโยค "…to make a star" แต่ภาพเป็นปลา → รอบแก้เนื้อหาเปลี่ยนเป็น fish + สร้างเสียงประโยคใหม่ ·
          border ทำใหม่เป็นกระโปรงวางราบ (ภาพตัวไม่เห็นหน้า) · squeal ถ้าทำใหม่ใส่ชุดว่ายน้ำแขนยาว
  - [x] 13.4.4k ภาพ AI ชุด 3 บท 071–079 (16/16 คำ · Gemini) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน) · needsAi Stage 4 = 0
        · passport แม่ยื่นเล่มแดงรูปลูกโลกให้ลูกสาวที่เคาน์เตอร์สนามบิน (เบลอป้ายเคาน์เตอร์/รถเข็น) · jetpack เด็กชายชุดเงินบินด้วยเป้จรวด ·
          sunburn เด็กหญิงไหล่แดงแตะไหล่ แม่ถือขวดโลชันขาว · postcard เด็กชายบนผ้าเช็ดตัวชูโปสการ์ดรูปต้นมะพร้าว แสตมป์หอย ·
          principal ครูใหญ่หญิงชุดสูทจับมือเด็กหญิงหน้าโรงเรียน · flagpole เด็กนักเรียนเข้าแถวที่เสาธงฟ้าดาวขาว ·
          crossing-guard เจ้าหน้าที่หญิงเสื้อสะท้อนแสงชูป้ายรูปมือ เด็กข้ามทางม้าลาย (เบลอโลโก้รถ) · folder เด็กชายใส่ภาพวาดบ้านลงแฟ้มฟ้า ·
          flashcard ครูชูบัตรรูปแอปเปิล เด็กหญิงชี้ (เบลอแผ่นตัวอักษรบนผนัง) · spell เด็กชายนับนิ้วสะกดคำ ครูถือบัตรรูปแมว ·
          quiz เด็กหญิงวงคำตอบบนแบบทดสอบรูปล้วน มีนาฬิกาทราย · gym เด็กเล่นร่มสีรุ้งในโรงยิม · field-trip ครูพาเด็กหมวกเหลืองดูยีราฟ ·
          timetable เด็กชายชี้ตารางสีมีแต่ไอคอน · report-card เด็กชายโชว์การ์ดสติกเกอร์ดาวให้แม่ · honest เด็กชายถือแก้วแตก มือแตะอก บอกแม่
        · เพศตรง voice เดิมทุกคำ · 600×450 16–56 KB · ซูมตรวจโปสเตอร์ห้องเรียน/สนามบิน/ทางเข้าโรงเรียน/อาคาร (ปฏิทินมีแต่ตัวเลข = อนุญาต)
        · tag: honest +torso · report-card +star · field-trip +giraffe +zoo +line · gym +ball · quiz +writing +school · spell/flashcard +look-alike-flashcard ใหม่ +teacher ·
          spell +school · flashcard +apple · folder +crayon · crossing-guard +street · flagpole +line +school · principal +school · postcard, sunburn +sand ·
          passport +airplane +bag · jetpack +sky
        · check-vocab-04 ALL PASS 9,048 · media:check ผิดพลาด 0 (ไม่มี needsAi แล้ว)
        · แชททดสอบรอบ 1: ภาพผ่าน 16 คำ (จำลองเลือกรูป 38,400 ข้อ ไม่ชน · คู่ชุด 2 กันครบ) · แก้ tag: grown-up +look-alike-street (ประโยคข้ามถนน ชน crossing-guard) ·
          ข้อเสนอที่ทำ: skydiver, hang-glider +look-alike-sky (ลอยกลางฟ้าเหมือน jetpack) · check-vocab-04 ALL PASS 9,051
        · เก็บไว้ทำชุด l: flagpole ธงฟ้าดาวขาวคล้ายธงโซมาเลีย → เปลี่ยนลายธง · spell สื่ออ่อน (ดูเหมือนนับนิ้ว) — ผู้ใช้เลือกใช้ภาพเดิม 2026-12-29 (ไม่ใช้บล็อกตัวอักษร เพราะกฎห้ามตัวหนังสืออังกฤษ)
  - [x] 13.4.4l ภาพ AI ชุด 4 แทนภาพเดิม 15 คำ (Gemini · .v2) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน) · ภาพคำศัพท์ Stage 4 ครบ 640/640
        · ภาพสื่ออ่อนจาก Pixabay 11: spotlight เด็กชายร้องเพลงใต้ลำแสงบนเวที · smudge นิ้วป้ายรูปพระอาทิตย์ชอล์ก · palette เด็กหญิงผสมสีชมพูบนจานสีไม้ ·
          perfect เด็กหญิงหมุนชุดหน้ากระจก ชูนิ้วโป้ง แม่ทำมือโอเค · crush เด็กชายใช้ไม้คลึงบดแครกเกอร์ในถุง · bounce ลูกบอลแดงเด้งมีเส้นวิถี เด็กชายรอรับ ·
          sleigh เลื่อนแดงกวางเรนเดียร์ 2 ตัวลากในป่าหิมะ · acorn ลูกโอ๊ก 3 ลูกบนฝ่ามือ · experiment เด็กหญิงใส่แว่นเทน้ำฟ้าลงแก้วที่มีชั้นน้ำมัน ·
          seaplane เครื่องบินทะเลขาวแดงร่อนลงทะเลสาบ (ไม่มีตัวเลข) · excellent ครูชูนิ้วโป้ง ติดสติกเกอร์ดาวบนภาพวาด (เบลอรอยขีดใต้ภาพ)
        · ข้อเสนอแชททดสอบ 4: nod เด็กหญิงก้มคาง มีเส้นโค้งขยับหัว โค้ชถือลูกบอล · belly-button เด็กหญิงเล็กชี้สะดือ อยู่คนเดียว ·
          border กระโปรงขาววางราบขอบลายดอกแดง เด็กหญิงชี้ · flagpole ธงขาวรูปรุ้ง+ต้นไม้ (ไม่ตรงธงชาติใด)
        · git rm ไฟล์เดิม 15 ไฟล์ (<id>.webp → <id>.v2.webp) · 600×450 12–60 KB · เพศตรง voice เดิม
        · tag: spotlight +singing · smudge +sun · perfect +thumbs · acorn +hand · excellent +star · nod +ball · swing (S1) มี look-alike-playground อยู่แล้ว (ข้อเสนอ 13.4.1h)
        · check-vocab-04 ALL PASS 9,057 · media:check ผิดพลาด 0 (ไม่มีไฟล์ไม่มีใครอ้างถึง)
        · แชททดสอบรอบ 1: ผ่าน 15 คำ ภาพใหม่สื่อดีกว่าเดิมทุกคำ (จำลองเลือกรูป 36,000 ข้อ ไม่ชน) · แก้ tag: crush +look-alike-clay (ไม้คลึงเหมือน flatten) ·
          fizz +look-alike-science-test (แว่นนิรภัยเหมือน experiment) · ข้อเสนอ: excellent +look-alike-teacher · เอา tag ภาพเก่าออก: crush -leaf · acorn -mouse · nod -smiling ·
          check-vocab-04 ALL PASS 9,057
        · เก็บไว้รอบแก้เนื้อหา: sleigh ประโยคพูดถึงซานต้าบนฟ้า แต่ภาพเป็นเลื่อนในป่าหิมะ · connect ประโยค star → fish (จาก 13.4.4j)
  - [x] 13.4.6 แก้ประโยคตัวอย่างให้ตรงภาพ AI (connect · sleigh) + สร้างเสียงใหม่ — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · connect: "Connect the dots to make a fish." / ลากเส้นต่อจุดให้เป็นรูปปลา (เดิม star) · เอา look-alike-star ออก (ภาพปลา มี look-alike-fish แล้ว)
        · sleigh: "Reindeer pull the sleigh through the snowy woods." / กวางเรนเดียร์ลากเลื่อนหิมะผ่านป่าที่มีหิมะ (เดิมซานต้าบนฟ้า) · +look-alike-tree (ภาพป่าหิมะ)
          · คำการ์ดที่ประโยคพูดถึง (pull, through) ถูกตัดจากตัวหลอกอัตโนมัติ (sentenceMentions)
        · audio:generate --stage 4 สร้าง 4 ไฟล์ sentences/{normal,slow}/{connect,sleigh}.v2.mp3 · git rm ไฟล์เดิม 4 · phrase/คำไม่เปลี่ยน
        · ปรับเสียงแบบ 13.4.5: ตัด priming 1,105 samples + ส่งออกแบบ pipe + volume +0.8 dB (เข้ารหัสใหม่เบาลง ~0.5) → -16.1 ถึง -16.3 LUFS (ประโยค S4 -16.3) · peak ≤ -1.1 dBFS
        · ตรวจ: check-vocab-04 ALL PASS 9,057 · media:check ผิดพลาด 0 (ไฟล์ 14,523 = อ้างถึง 14,523) · tsc + lint ผ่าน · ui-preview ?lesson=04-kindergarten/064-fun-experiments, 067-holiday-time → 200
        · แชททดสอบรอบ 1: ผ่าน (เสียง 4 ไฟล์เทียบ Kokoro สร้างสด ตรงประโยคใหม่ · ไฟล์เดิม 404 · sleigh จำลอง 20,000 ข้อไม่ชน) · แก้ tag: swordfish, shark +look-alike-fish
          (จำลอง connect 20,000 ข้อ ออกเป็นตัวหลอก ~47 ครั้งต่อคำ) · check-vocab-04 ALL PASS 9,059
        · ยังไม่ทำ (ถามผู้ใช้): คำอ่านไทยท้าย /ɪt/ สองแบบ (rocket รา-เคิท · jacket แจ็ค-เก็ท) จาก 13.4.3p · ถัดไป: ปิด Stage 4 (predeploy)
          → ผู้ใช้ 2026-12-29: ไม่ใช่ปัญหา (คำเดียวกันเขียนแบบเดียวทั้งเว็บแล้ว) → เก็บไว้ ไปปิด Stage 4
  - [x] 13.4.7 ปิด Stage 4: npm run predeploy + แก้ build หน้า stage เกิน 60 วิ — แชททดสอบผ่าน 2026-12-29 (รอบ 1 · บัญชีจริง: ไม่บันทึกผลบท/เกม · ตัวจับเวลาเรียนอาจนับเพิ่มเล็กน้อย)
        · predeploy รอบแรก ❌ 3 build: "Failed to build /[locale]/(learn)/stage/[stageSlug]/page … took more than 60 seconds" (ทุก stage ทั้ง th/en + บท 080) → ❌ 5 ตามมา (next start ไม่ได้) ·
          build เดี่ยวซ้ำ (เครื่องว่าง) ล้มเหมือนเดิม ~4 นาที
        · สาเหตุ: loadVocabCards อ่าน + zod parse ไฟล์คำศัพท์ทั้ง stage + image-manifest ใหม่ทุกครั้ง · listLessonSummaries เรียก 240 บท ≈ 5 วิ/ครั้ง (Stage 4 ทำให้ไฟล์ใหญ่ขึ้น) × 11 worker แย่ง CPU
        · แก้ vocab-cards.server.ts: readParsedOrNull เก็บผล parse ต่อโปรเซส key = path · ใช้ซ้ำเมื่อ mtime + ขนาดไฟล์ไม่เปลี่ยน (dev แก้ไฟล์แล้วอ่านใหม่) · ค่าใช้ร่วม ห้ามแก้ (toVocabCardData สร้าง object ใหม่)
          → listLessonSummaries 5,063 ms → 153–261 ms · build 564 หน้า 44 วิ
        · predeploy รอบสอง ✅ 13 ❌ 0 "push ได้" · npm audit เต็ม 0 · dev /th, /th/stage/04-kindergarten, ui-preview บท 067 → 200
        · แชททดสอบรอบ 1: predeploy ✅ 13 ❌ 0 · หน้า stage S1–S4 th/en 200 (0.3–0.5 วิ) · cache: แก้ thaiMeaning ใน dev เห็นค่าใหม่ทันที แก้คืนแล้ว diff ว่าง ·
          เล่นจบ 4 บท ui-preview (046 phonics-sound · 064 พูดประโยค · 080 จับคู่ + พิมพ์คำ 40 คำ · 002 อ่านแล้วเลือกรูป) ภาพ/เสียง/console ปกติ · /th/review, /th/games, /th → 200
- [x] 13.5 Stage 5 Early Grade – อ่านและเขียนประโยค (เริ่ม 2026-12-29 · จบ 2026-12-31: คำ 640 · บท 80 · ภาพและเสียงครบ · ผู้ใช้เลือก: เรื่องสั้นทุกบทสอน · การ์ด phrase + rolePlay · บทละ 10 คำ)
  แนวสอน: 80 บท = 64 บทสอน × 10 คำ (640 คำ ≈ เป้า 650) + บททบทวน 16 (ทุก 5 บท) · 16 หน่วย หน่วยละ 1 รูปไวยากรณ์ + 1 ธีม ·
  ทักษะครบ 4 (LISTEN SPEAK READ WRITE) ทุกบท · ตัวหนังสืออังกฤษแสดงเลย ·
  การ์ด = คำ + ภาพ + phrase = ประโยคสมบูรณ์ 6–12 คำ ใช้รูปไวยากรณ์ของหน่วย (Fill in the Blank / Sentence Order / Say the Sentence ใช้) +
  rolePlay ทุกคำแบบ S3 (ตัวละครถาม → ผู้เรียนตอบด้วย phrase · Mini Role-play) ·
  story (field ใหม่ในไฟล์บทสอน) = เรื่องสั้น 4–6 ประโยค ใช้คำของบท ≥ 5 คำ + คำถามเลือกตอบ 3 ข้อ + เสียงอ่านทีละประโยค → เกม Story Quiz
  แผน 16 หน่วย (ร่าง — ปรับได้ตอนทำคำศัพท์ · คำใหม่ห้ามซ้ำ S1–4):
  001–005 ปัจจุบันกาล He/She ___s · ชีวิตในโรงเรียนประถม (school speak S5) · 006–010 อดีต -ed · กิจกรรมวันหยุด ·
  011–015 อดีตรูปพิเศษ (went, saw, took) · เดินทางด้วยรถไฟ (station ปลดล็อก S5) · 016–020 อนาคต will / going to · แผนและพยากรณ์อากาศ ·
  021–025 เปรียบเทียบ -er/-est · สัตว์ทั่วโลก · 026–030 should / must · สุขภาพและหาหมอ (hospital ปลดล็อก S5) ·
  031–035 คำถาม Wh- · ร้านกาแฟ (cafe speak S5) · 036–040 there is/are + บุพบทตำแหน่ง · ชุมชนและบอกทาง ·
  041–045 some/any/much/many · ร้านอาหาร (ask-for-the-bill) · 046–050 คำกริยาวิเศษณ์ -ly · กีฬาและการแข่งขัน ·
  051–055 กำลังทำ vs ทำประจำ · งานอดิเรกและของสะสม · 056–060 ของใคร (mine, yours, Tom's) · ครอบครัวและเพื่อนบ้าน ·
  061–065 when / because / so ในประโยคยาว · ธรรมชาติและสิ่งแวดล้อม · 066–070 was ___ing when · เรื่องผจญภัย ·
  071–075 ขอร้องสุภาพ (Could you / May I / I'm sorry) · ช่วยเหลือและมารยาท · 076–080 ทบทวนทุกรูปไวยากรณ์ · เทคโนโลยี + เตรียมขึ้น Stage 6
  ลำดับงาน: 13.5.0 field story + เกม Story Quiz (โค้ด · ขั้นเสี่ยง schema — รอผู้ใช้ tag before-13.5.0) → 13.5.1 คำศัพท์ (a–d ขั้นละ ~20 บท) →
  13.5.2 บทเรียน + เรื่องสั้น → 13.5.3 บทสนทนา + สถานที่ (station, hospital ฟัง · cafe, school พูด · หัวข้อ minStage 5) →
  13.5.4 ภาพ → 13.5.5 เสียง (คำ ประโยค phrase rolePlay เรื่อง บทสนทนา) → ปิด stage (predeploy)
  เกม S5 ที่มีแล้ว: fill-in-the-blank · sentence-order · mini-role-play · say-the-sentence + เกม S4 · ขาด story-quiz
  - [x] 13.5.0 field story + เกม Story Quiz (ขั้นเสี่ยง schema — ผู้ใช้ tag before-13.5.0 แล้ว) — แบ่ง 2 ขั้นย่อย
    - [x] 13.5.0a schema story + component เกม + ลองใน /dev/ui-preview — แชททดสอบผ่าน 2026-12-29 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · lesson.schema.ts: story (ไม่บังคับ) = title + sentences 4–6 {en, th, thaiPhonetic, audio?} + questions 3 {word, question, options 3–4, answer, evidence}
          ตรวจ: เฉพาะบทสอน · Stage ≥ 5 (STORY_MIN_STAGE) · word อยู่ใน vocab ของบท ไม่ซ้ำ · answer/evidence ไม่เกิน · ตัวเลือกไม่ซ้ำ (ไม่สนตัวพิมพ์)
          (ลองด้วย script ชั่วคราว 11 กรณี: ถูก 2 ผ่าน · ผิด 9 ล้มพร้อมข้อความไทยตรงเหตุ)
        · features/games/story-quiz/story-quiz.tsx: เรื่องแสดงตลอดเกม · ปุ่มฟังทีละประโยค · ปุ่มดูคำแปล (คำอ่านไทย + คำแปล) ·
          ตัวเลือกสลับ · ผิด = กากบาท + ตัวช่วย + ไฮไลต์ประโยคที่มีคำตอบ (เหลือง) · ถูก = ไปข้อถัดไปเอง · itemId = question.word
        · registry: story-quiz (READ, minStage 5) ไม่อยู่ใน PLAYABLE (ไม่หมุนเวียนกับเกมคำ / มินิเกม / ทบทวน) · i18n th/en
        · /dev/ui-preview "ลองเกมจริง" → อ่านเรื่องแล้วตอบ: เรื่องตัวอย่างจากประโยค S1 (เสียงจริง 4 ประโยค · ประโยคที่ 5 ไม่มีเสียง)
        · tsc + eslint ผ่าน
        · แชททดสอบรอบ 1: ผ่านครบ 9 ข้อ (เสียง 4 ไฟล์ตรงประโยค ไม่ซ้อน · ไฮไลต์ข้อ 1/2/3 = ประโยค 1/3/4 · หน้าผล 2/3 2 ดาว +25 XP คำที่ต้องฝึก milk ·
          375px + ตัวใหญ่ 1 คอลัมน์ไม่ล้น · โหมดมืดอ่านชัด · console ไม่มี error)
        · ข้อเสนอ → ทำใน 13.5.0b: (1) จอมือถือ ประโยคที่ไฮไลต์อาจอยู่เหนือจอ → แสดงประโยคนั้นซ้ำในกล่องตัวช่วย ·
          (2) ปุ่มดูคำแปลเปลี่ยนทั้งข้อความและ aria-pressed (อ่านว่า "ซ่อนคำแปล กดอยู่") → ใช้อย่างเดียว
    - [x] 13.5.0b ต่อ Story Quiz เข้าหน้าบท (เล่นต่อจากเกมของบทเมื่อบทมี story) + server ตรวจคำตอบ = คำของคำถาม — แชททดสอบผ่าน 2026-12-29 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · lesson-games.tsx: planLessonGames(…, story) — บทมี story → Story Quiz ต่อท้ายแผนเกม (นับใน "เกม n/ทั้งหมด") · ผลส่งเป็นเกม story-quiz แยก
        · LessonPlayer prop story · หน้าบทจริง + บทจริงใน /dev/ui-preview ส่ง lesson.story · บทจำลองใน /dev/ui-preview ใส่เรื่องตัวอย่าง (sample-story.ts ใช้ร่วมกับ "ลองเกมจริง")
        · server (game-scores.server.ts expectedItemIds): story-quiz → บทต้องมี story · itemId = คำของคำถาม 3 ข้อครบพอดี (storyQuizItemIds ใน game-scoring.ts) ·
          บทไม่มี story = 400 · XP ตามคะแนนดีสุด sourceRef "<บท>:story-quiz" · ข้อผิดเข้าทบทวนแบบ WORD
        · ข้อเสนอ 13.5.0a: ตอบผิด → กล่องตัวช่วย (ขอบเหลือง) แสดงประโยคที่มีคำตอบซ้ำ · ปุ่ม "ดูคำแปล" ข้อความคงที่ + aria-pressed + สีปุ่ม (ลบ key storyHideTranslation)
        · tsc + eslint ผ่าน · /th/dev/ui-preview, /th, บท S4 → 200 · ยังไม่มีบท S5 → ทดสอบบันทึกผล story-quiz ของจริงใน 13.5.2
        · แชททดสอบรอบ 1: ผ่านครบ 9 ข้อ (เกม 1/2 → Story Quiz 2/2 · กล่องตัวช่วยแสดงประโยคตรงข้อ · ปุ่มคำแปล aria-pressed · หน้าสรุปรวม · บท S1 ไม่มี Story Quiz · story-quiz บท S1 → 400)
          ข้อเสนอ (ไม่บังคับ → ทำในขั้นภาพ 13.5.4): จอ 375px กล่องตัวช่วยดันตัวเลือกลง ~144px (ตัวเลือกท้ายหลุดจอ/อยู่ใต้แถบผล) → ย้ายกล่องไว้ใต้ตัวเลือก หรือเลื่อนให้เอง
  - [x] 13.5.1a คำศัพท์บท 001–020 (content/vocab/05-early-grade.json ใหม่ 160 คำ = บทสอน 16 × 10) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 001-my-school-things · 002-busy-in-class · 003-around-the-school · 004-after-school-clubs (ปัจจุบันกาล He/She ___s) ·
          006-helping-at-home · 007-fun-places · 008-at-grandmas-house · 009-rainy-day-fun (อดีต -ed) ·
          011-at-the-train-station · 012-on-the-train · 013-a-day-in-the-city · 014-road-trip-home (อดีตรูปพิเศษ went/saw/took …) ·
          016-weather-report · 017-beach-plans · 018-planning-a-party · 019-next-week-plans (will / going to) · 005/010/015/020 บททบทวน
        · การ์ด: phrase = ประโยค 6–12 คำ (≤ 60 ตัวอักษรตาม schema) ตามรูปไวยากรณ์ของหน่วย · rolePlay ทุกคำ (ตัวละครเดิม 9 ตัว: Emma 36 · Tom 22 · Anna 21 · Leo 21 · Noah 20 ·
          Joe 16 · Rose 12 · Lily 10 · Max 2) · ไม่มี phonicsFocus · usage active · voice หญิง 81 ชาย 79
        · หน่วย 3 การ์ดเป็นคำนาม (สถานี รถไฟ เมือง) — รูปอดีตพิเศษอยู่ในประโยค (ระบบตรวจการพูดยอมรูป s/ed/ing ของคำการ์ด ไม่ยอม leave → left)
        · เลี่ยงคำพ้องเสียง/ฟังผิดง่าย: sew (so) · aisle (I'll) · pier (peer) · tide (tied) · vane (vain) · tuk-tuk (took) · ตัวเลข (degree) · cooler (เปรียบเทียบ หน่วย 021–025)
        · เครื่องมือ (scratchpad 744408066097/s5): gen-vocab-05.cjs + gen-vocab-05a-data.cjs — คำอ่านไทยสร้างจากพจนานุกรมคำอ่านของเว็บ (phon/occ-all.json แบบที่ใช้มากที่สุด ·
          ตาราง 13.4.3p) + คำใหม่ 239 คำ (PH) · the → ดิ ก่อนเสียงสระ · คำที่ไม่มีคำอ่าน = หยุด ไม่เดา
        · check-vocab-05.ts: schema · ไม่ซ้ำ S1–4/ใน S5 (id + รูปคำ) · คำแทนมี look-alike ร่วม · คำพ้องเสียง · บทละ 10 ไม่ลงบททบทวน · รูปไวยากรณ์ 4 หน่วย ·
          phrase มีคำการ์ด 6–12 คำ · พูดตรง = 100 / ขีดเป็นเว้นวรรคผ่าน / ขาดคำการ์ดไม่ผ่าน · exampleSentence หาคำการ์ดเจอ (เติมคำในช่องว่าง) ·
          rolePlay: ตัวละครมีจริง · เป็นคำถาม · accepted มีคำการ์ด · พูดคำตอบเองผ่าน · คำตอบการ์ดอื่นในช่วงทบทวนเดียวกันไม่ผ่าน (24,960 คู่) · look-alike มีคำอื่นร่วม → ALL PASS 28,492
          (รอบแรกเจอ 7: bowling ชน bowl → bowling alley · giggle/repair เป็นคำแทนของ laugh/fix → +look-alike-smiling/robot · hand out ผันแล้วหาไม่เจอ → multiply)
        · check-phonetics (13.4.3p) ทั้งเว็บ: เขียนหลายแบบ 0 · æ/ɑ ไม่ตรง IPA 0 · media:check ผิดพลาด 0 (เตือนเพิ่ม: ภาพ 160 · เสียง 1,120) · /th, /games, image-picker → 200
        · แชททดสอบรอบ 1: ตัวตรวจผ่าน (อ่านการ์ดเต็ม 64 ใบ + คำแปล/คำอ่าน/phrase ครบ 160) · แก้ 4 จุด: heatwave "There will be a heatwave, so …" ·
          porch "We waited on the porch for the rain to stop." · face paint ประโยค/rolePlay ใหม่ (tiger face paint at the party · butterfly face paint) ·
          bounce คำอ่าน เบาซ์ → บาวน์ซ์ (การ์ด S4 + bounce house) · ข้อเสนอที่ทำ: choir ไคว-เอ้อร์ · carriage → train car · staff room → teachers' lounge (grades) ·
          deck chair → beach chair · barbecue "on the barbecue" · lawn ตัดคำตอบที่ไม่ตอบคำถาม · ice rink ถามโดย Tom · bumper cars ถามโดย Emma
          → check-vocab-05 ALL PASS 28,492 · check-phonetics 0 · media:check ผิดพลาด 0
  - [x] 13.5.1b คำศัพท์บท 021–040 (+160 คำ → 05-early-grade.json รวม 320) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 021-animals-of-africa · 022-cold-places · 023-asian-animals · 024-sea-and-river-animals (เปรียบเทียบ -er than / the -est) ·
          026-feeling-unwell · 027-at-the-clinic · 028-at-the-pharmacy · 029-healthy-choices (should / must · ตัวละคร Dr. Lee · Dan) ·
          031-cafe-menu · 032-ordering-a-drink · 033-around-the-cafe · 034-friends-at-the-cafe (คำถาม Wh- — ผู้เรียนเป็นคนถาม · rolePlay = ตัวละครพูดนำ (Chloe 29) ไม่ต้องเป็นคำถาม) ·
          036-in-my-neighborhood · 037-on-the-street · 038-giving-directions · 039-a-map-of-my-town (there is / there are + บุพบท) · 025/030/035/040 บททบทวน
        · voice หญิง 159 ชาย 161 (รวม 320) · โฟลเดอร์ภาพเดิมทั้งหมด (ใหม่ในหน่วยนี้: ไม่มี — cafe, location-words, health มีอยู่แล้ว)
        · เลี่ยง: koi (coy) · wifi / drive-through (ระบบฟังเขียนต่าง Wi-Fi, drive-thru) · macaron (ใกล้ macaroni) · manatee → dugong (พะยูน) · beside เป็นคำแทนของ next to → around ·
          chills (ใกล้ chilly) → nosebleed
        · check-vocab-05 เพิ่ม: รูปไวยากรณ์หน่วย 5–8 (เปรียบเทียบยอมคำนามคั่น "longer legs than") · rolePlay หน่วย Wh- ไม่ต้องเป็นคำถาม · ประโยค ≤ 60 ตัวอักษร
          → ALL PASS 57,237 (cross 49,920 คู่) · รอบแรกเจอ 12: regex เปรียบเทียบ 9 · beside · ceiling fan คำตอบ "not on" ได้ 70 → "why did you turn off…" · flower shop rolePlay ไม่เป็นคำถาม
        · check-phonetics: รอบแรกเจอ 2 — fence (คำใหม่ เขียน เฟนซ์ ต่างจากเดิม เฟ็นซ์ → แก้ PH) · stripes (S4 phrase leopard/zebra สไตรพส์ — ของเดิม เพิ่งตรวจเจอเพราะ leopard มีคำอ่านแล้ว → สไตรพ์ส) → 0
        · media:check ผิดพลาด 0 (เตือน: ภาพ 320 · เสียง 2,240 = 320 × 7) · /th, /games, image-picker → 200
        · แชททดสอบรอบ 1: ตัวตรวจผ่าน (อ่านการ์ดเต็ม 48 ใบ + อังกฤษครบ 160) · แก้ 4 จุด: antelope ตัด "(ละมั่ง)" (ละมั่งเป็นกวาง) ·
          reindeer ข้อเท็จจริง → "bigger antlers than a small deer" · moose → "taller than a horse" · gecko (เป็น lizard เอง) → "climbs walls better than a cat" ·
          ข้อเสนอที่ทำ: iced tea ชาดำเย็น (ไอซ์ที) · knee pads "when you skateboard" · brown rice "instead of white rice" · operation → surgery · cinema → movie theater ·
          ยาไม่บอกปริมาณกับเด็ก: cough syrup "ask a grown-up before …" · eye drops "ask Mom to help you …" → check-vocab-05 ALL PASS 57,238 · check-phonetics 0 · media:check ผิดพลาด 0
  - [x] 13.5.1c คำศัพท์บท 041–060 (+160 คำ → 05-early-grade.json รวม 480) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 041-ordering-food · 042-thai-dishes · 043-paying-the-bill · 044-how-much-how-many (some / any / much / many · ตัวละคร Carlos 18) ·
          046-sports-gear · 047-moves-in-sports · 048-the-big-game · 049-water-and-snow-sports (กริยาวิเศษณ์ -ly) ·
          051-my-collections · 052-making-things · 053-hobbies-at-home · 054-outdoor-hobbies (กำลังทำ am/is/are + -ing) ·
          056-my-big-family · 057-my-neighbors · 058-whose-is-this · 059-family-pets (ของใคร mine/yours/hers/ours/theirs/whose/ชื่อ's) · 045/050/055/060 บททบทวน
        · voice หญิง 236 ชาย 244 (รวม 480) · อาหารไทย: แกง ไข่เจียว ปอเปี๊ยะ สะเต๊ะ ส้มตำ ข้าวเหนียว กะทิ โจ๊ก น้ำปลา
        · เลี่ยง: niece (knees/nice) · piece (peace) · pitcher (ใกล้ pitch → jug) · coin (มีแล้ว → price tag)
        · แก้ของเดิม (tag เท่านั้น): S3 oatmeal +look-alike-porridge · S3 turtle +look-alike-turtle (คำแทน porridge / tortoise ต้องมี look-alike ร่วม)
        · check-vocab-05 เพิ่มกฎหน่วย 9–12 · rolePlay: ผู้เรียนพูดบอกเล่า → ตัวละครต้องถาม/อุทาน (!) · ผู้เรียนถาม → ตัวละครพูดนำได้ (แทนกฎ Wh- เดิม)
          → ALL PASS 85,860 · รอบแรกเจอ 35: rolePlay บอกเล่า 26 (กฎใหม่) · coin ซ้ำ · คำแทน 3 · regex -ing มีขีด/2 คำ 2 · คำตอบได้ 70 2 · accepted ไม่มีคำการ์ด 1
        · check-phonetics 0 · media:check ผิดพลาด 0 (เตือน ภาพ 480 · เสียง 3,360) · /th, /games, image-picker → 200
        · แชททดสอบรอบ 1: ตัวตรวจผ่าน (อ่านการ์ดเต็ม 48 ใบ + อังกฤษครบ 160) · แก้ 3 จุด: trading card (ประโยคใช้ trading เป็นกริยา) → "swapping trading cards" ·
          steak "did we order" · scoreboard rolePlay "What is changing so quickly?" · ข้อเสนอที่ทำ: kennel → doghouse · jug → pitcher (คำแทน jug) · drum kit → drum set ·
          parcel → package · skiing "We go skiing carefully down the small hill." · price tag พหูพจน์ "There aren't any price tags on these cakes." · ferret เฟ-ริท
          → check-vocab-05 ALL PASS 85,860 · check-phonetics 0 · media:check ผิดพลาด 0
  - [x] 13.5.1d คำศัพท์บท 061–080 (+160 คำ → 05-early-grade.json รวม 640 = บทสอน 64 × 10 · คำศัพท์ S5 ครบ) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · บท: 061-mountains-and-valleys · 062-in-the-forest · 063-saving-our-planet · 064-amazing-earth (when / because / so) ·
          066-camping-trip · 067-into-the-jungle · 068-pirate-treasure · 069-space-adventure (was/were ___ing + when) ·
          071-at-the-library · 072-helping-others · 073-good-manners · 074-out-and-about (Could you / May I / Would you / I'm sorry / Excuse me) ·
          076-computer-class · 077-keeping-in-touch · 078-gadget-store · 079-robots-and-the-future (ทบทวน: phrase ใช้รูปไวยากรณ์ของหน่วยใดหน่วยหนึ่ง 1–15) ·
          065/070/075/080 บททบทวน
        · voice หญิง 318 ชาย 322 (รวม 640) · ตัวละครที่เพิ่งใช้ครั้งแรก: Walter (ห้องสมุด 5) · Ken (ห้าง/สวนสัตว์ 5) · Sophie 1 · Jake ร้านแก็ดเจ็ต · โฟลเดอร์ภาพเดิมทั้งหมด
        · เลี่ยง: litter (ชน litter box) · tide pool (tide/tied) · knight (night) · deer (dear) · bow (โบว์/เบา) · wai (why) · VR headset / 3D printer / e-reader (ระบบฟังเขียนต่าง) ·
          shopping cart / baby stroller (มี cart, stroller แล้ว) · coral reef (มี coral) · monitor (มี monitor lizard) · porcupine (ใกล้ hedgehog) · beach cleanup (ระบบฟังอาจแยก clean up)
        · คำอ่านไทยใหม่ 194 คำ (PH ใน gen-vocab-05d-data.cjs) · คำ ɑ เขียนเสียงอา: volcano วาล-เค-โน · python ไพ-ธาน · tripod ไทร-พาด · icon ไอ-คาน · hologram ฮา-โล-แกรม · trips ทริปส์ (ตาม trip ทริป)
        · check-vocab-05 เพิ่มกฎหน่วย 13–16 → ALL PASS 114,480 (cross 99,840 คู่) · รอบแรกเจอ 4: คำตอบขึ้นต้น "no" ได้ 70 (cliff, wildflower, reusable bag → ตัด no) ·
          walkie talkie ไม่มีขีดหาคำการ์ดไม่เจอ (ตัวตรวจลองแบบเว้นวรรคให้อยู่แล้ว → ใช้แบบมีขีด)
        · check-phonetics: เขียนหลายแบบ 0 · æ/ɑ 0 · media:check ผิดพลาด 0 (เตือน ภาพ 640 · เสียง 4,480) · lint + typecheck ผ่าน · /th, /th/games, /th/dev/image-picker → 200
        · แชททดสอบรอบ 1: ตัวตรวจผ่าน · สุ่มอ่าน 48/160 ไม่พบจุดผิด · ค่ะ/ครับ ตรง voice ครบ 160
          ข้อเสนอ (ไม่บังคับ → ทำในขั้นภาพ 13.5.4 ก่อนสร้างเสียง): smart speaker rolePlay → "What do you think this speaker does?" ·
          launch pad "when the rocket flew up" → "took off" (phrase + rolePlay + คำอ่าน)
  - [x] 13.5.2 บทเรียน Stage 5 + เรื่องสั้น (content/lessons/05-early-grade/) — แบ่ง a–d ขั้นละ 20 บท
    - [x] 13.5.2a บท 001–020 (บทสอน 16 มี story · บททบทวน 4) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บทสอน 8 นาที 10 คำ + story · บททบทวน 8 นาที 40 คำ + reviewOf · skills LISTEN SPEAK READ WRITE ทุกบท
        · เกมที่ตั้งใจ (ตำแหน่งในหน่วย): ① fill-in-the-blank ② sentence-order ③ mini-role-play ④ say-the-sentence ⑤ ทบทวน fill-in-the-blank + sentence-order ·
          บทสอนทุกบทต่อด้วย Story Quiz · ไม่ใช้ phonics-sound (การ์ด S5 ไม่มี phonicsFocus) / two-word-talk / type-the-word (เฉพาะบท 61+) / dictation (S6)
          · ตอนนี้ S5 ยังไม่มีภาพ/เสียง → mini-role-play / say-the-sentence ข้าม (บท 3/4 ของหน่วยเล่นแค่ Story Quiz) จนถึง 13.5.4–5
        · ตัวละครเดิมของเว็บ: โนอาห์ (เพื่อนร่วมห้อง) · ลิลลี่ + แม็กซ์ + พ่อแม่ คุณตา คุณยาย · ครูแอนนา
        · บท: 001 ของใช้ในห้องเรียน · 002 ห้องเรียนแสนวุ่น · 003 รอบๆ โรงเรียน · 004 ชมรมหลังเลิกเรียน · 005 ทบทวน: ชีวิตในโรงเรียนประถม ·
          006 วันเสาร์ช่วยงานบ้าน · 007 สถานที่แสนสนุก · 008 บ้านคุณยาย · 009 วันฝนตกก็สนุกได้ · 010 ทบทวน: วันหยุดสุดสนุก ·
          011 สถานีรถไฟวันเดินทาง · 012 บนรถไฟกลางคืน · 013 เที่ยวในเมืองหนึ่งวัน · 014 ขับรถกลับบ้าน · 015 ทบทวน: เรื่องเล่าจากการเดินทาง ·
          016 ข่าวพยากรณ์อากาศ · 017 แผนเที่ยวทะเล · 018 วางแผนงานวันเกิด · 019 แผนสัปดาห์หน้า · 020 ทบทวน: แผนการและสภาพอากาศ
        · เรื่องสั้น 6 ประโยค (≤ 12 คำ) ใช้รูปไวยากรณ์ของหน่วย · คำถาม 3 ข้อเรียงตามเรื่อง · คำอ่านไทยคำต่อคำจากคำอ่านที่ใช้ทั้งเว็บ (ไม่รู้จัก = ใส่เอง 46 คำ เช่น problem พรา-เบลิ่ม)
        · generator gen-lessons-05.mjs + ตัวตรวจ check-lessons-05.ts (scratchpad s5l · lessonSchema / registry / planGameWords จริง):
          schema · vocab · เกมที่เล่นจริง · ชื่อบท/situation ไม่ซ้ำ S1–4 · story: ใช้คำของบท ≥ 5 · คำของคำถามอยู่ในประโยคหลักฐาน · คำตอบหาเจอในประโยคนั้น ·
          ตัวหลอกไม่อยู่ในประโยคนั้น · ไวยากรณ์ของหน่วย · คำอ่านไทยจำนวนคำตรงอังกฤษ → 20 บท 2,008 เคสผ่าน
          (รอบแรกเจอ 2: ตัวหลอก "Five" อยู่ในประโยคหลักฐาน (9 − 4 = 5) → "Six" · ชื่อ "Helping at home" ซ้ำ → "Saturday chores")
        · check-phonetics (เพิ่มประโยคเรื่องสั้นเข้าการสำรวจ) → เขียนหลายแบบ 0 · æ/ɑ 0 · media:check ผิดพลาด 0 · tsc + lint ผ่าน ·
          /th, /en stage 05 + บท 001/005/020 + ui-preview บท 011 → 200 · บท 021 → 404
        · แชททดสอบรอบ 1: ตัวตรวจ 3 ตัวผ่าน · อ่านครบ 16 เรื่อง + 20 บท ไม่พบเฉลย/evidence ผิด · เล่น 001 (เกม 1/2 → Story Quiz 2/2 → สรุป 13) · 003 ข้ามไป Story Quiz · 005 เติมคำ 20 → เรียงประโยค
          แก้ข้อความตามข้อเสนอ: 014 "เจอรถติดยาวเหยียดอยู่สองชั่วโมง" + คำถาม "รถติดอยู่นานเท่าไร" · 006 น็อต → สกรู · 013 "a long-tail boat" (ลอง-เทล) ·
          012 "she slept in a bunk bed, on the top bunk" + ตัวเลือก top/bottom bunk → check-lessons-05 2,008 ผ่าน · check-phonetics 0
          · ค้าง: server ตรวจชุดคำ story-quiz ยังไม่ได้ทดสอบจริง (บท S5 ล็อกในบัญชี → route ตอบ 403 ก่อนตรวจคำ) → ทดสอบเมื่อบัญชีปลด S5 ·
            404 dev "script tag" error ที่ layout.tsx (ปัญหาเดิมของ not-found ดู 13.4.0)
    - [x] 13.5.2b บท 021–040 (บทสอน 16 มี story · บททบทวน 4 · หลักเดียวกับ 13.5.2a) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 021 สัตว์แอฟริกา · 022 สัตว์เมืองหนาว · 023 สัตว์ป่าเอเชีย · 024 สัตว์ทะเลและแม่น้ำ · 025 ทบทวน: สัตว์รอบโลก ·
          026 ไม่สบายตัว · 027 ไปหาหมอที่คลินิกใกล้บ้าน · 028 ที่ร้านขายยา · 029 เลือกให้ดีต่อสุขภาพ · 030 ทบทวน: สุขภาพและการไปหาหมอ ·
          031 เมนูร้านกาแฟ · 032 สั่งเครื่องดื่ม · 033 มุมต่างๆ ในร้านกาแฟ · 034 เพื่อนที่ร้านกาแฟ · 035 ทบทวน: คุยกันที่ร้านกาแฟ ·
          036 ละแวกบ้านของฉัน · 037 สิ่งต่างๆ ริมถนน · 038 บอกทางนักท่องเที่ยว · 039 แผนที่เมืองของฉัน · 040 ทบทวน: ชุมชนและการบอกทาง
        · ตัวละครเพิ่ม: หมอลี (027) · เภสัชกรแดน (028) · โคลอี้ (031/033) · ลีโอ เพื่อนทางจดหมาย (034) · หน่วย Wh- ใช้บทพูดในเครื่องหมายคำพูด
        · ตัวตรวจเพิ่มกฎหน่วย 5–8: เปรียบเทียบ ≥ 4 ประโยค · should/must ≥ 4 · คำถาม Wh- ≥ 2 · there is/are ≥ 4 · ประโยคจบด้วย ." ได้
          → 40 บท 4,016 เคสผ่าน (001–020 ไฟล์เดิมไม่เปลี่ยน) · รอบแรกเจอ 13: เครื่องหมายจบในเครื่องหมายคำพูด 11 (ปรับตัวตรวจ) ·
          situation en 024 เกิน 200 ตัว → ย่อ · ชื่อ "A visit to the clinic" ซ้ำ → "Max at the clinic"
        · คำอ่านใหม่ใส่เอง 23 คำ (เช่น Dr. ดาก-เท่อร์ · Chloe โคล-อี้ · smallest สมอล-เลสท์) · check-phonetics 0 · media:check ผิดพลาด 0 · tsc + lint ผ่าน ·
          stage 05 + บท 021/025/031/040 + ui-preview 038 → 200 · บท 041 → 404
        · แชททดสอบรอบ 1 ไม่ผ่าน: ตัวหลอกเป็นคำตอบที่ถูกจริงตามความรู้ทั่วไป 3 ข้อ → 022 ข้อ 1 [arctic fox, walrus, husky] ·
          024 ข้อ 2 "What is a clownfish more colorful than?" [catfish, peacock, parrot] · 024 ข้อ 3 "What is a dugong slower than?" [snail, sea star, dolphin] ·
          ข้อเสนอที่ทำ: 027 "How long must Max keep the cast dry?" · 026 "ก็อาการดีขึ้น" → รอบ 2 ผ่าน (อ่านไฟล์ + ตัวตรวจ 4,016 ผ่าน)
          · บทเรียน: คำถามเปรียบเทียบความรู้ทั่วไป → ถามกลับด้าน / ตัวหลอกต้องผิดชัดตามความจริงด้วย (ใช้กับ 13.5.2c–d)
          · ข้อเสนอ (โค้ด → ทำในขั้นภาพ 13.5.4): เกมเติมคำ ตัวหลอกเลือกคำในบทเดียวกัน/หมวดเดียวกันก่อน (บท 031 ตัวหลอกคนละหมวด ง่ายไป)
    - [x] 13.5.2c บท 041–060 (บทสอน 16 มี story · บททบทวน 4 · หลักเดียวกับ 13.5.2a) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 041 สั่งอาหารที่ร้าน · 042 อาหารไทยแสนอร่อย · 043 จ่ายเงินค่าอาหาร · 044 เท่าไรดีนะ · 045 ทบทวน: อาหารและร้านอาหาร ·
          046 อุปกรณ์กีฬา · 047 ท่าเท่ๆ ในกีฬา · 048 นัดชิงชนะเลิศ · 049 กีฬาทางน้ำและบนหิมะ · 050 ทบทวน: กีฬาและการแข่งขัน ·
          051 ของสะสมของฉัน · 052 วันงานประดิษฐ์ · 053 งานอดิเรกในบ้าน · 054 งานอดิเรกกลางแจ้ง · 055 ทบทวน: งานอดิเรกของเรา ·
          056 ครอบครัวใหญ่ของฉัน · 057 เพื่อนบ้านของฉัน · 058 ของใครเอ่ย · 059 สัตว์เลี้ยงของครอบครัว · 060 ทบทวน: ครอบครัวและเพื่อนบ้าน
        · ตัวละคร: คาร์ลอส (พนักงานเสิร์ฟ 041/043) · คุณสมชาย (ยาม 057) · คำถามถามจากเรื่อง (ไม่ถามความรู้ทั่วไป — บทเรียนจาก 13.5.2b)
        · ตัวตรวจเพิ่มกฎหน่วย 9–12: some/any/much/many ≥ 4 · -ly ≥ 4 · am/is/are + -ing ≥ 4 · ความเป็นเจ้าของ ≥ 4 · รูปคำ -e → -ing (carve → carving) · คำมีขีด (great-grandma's)
          → 60 บท 6,024 เคสผ่าน (001–040 ไม่เปลี่ยน) · รอบแรกเจอ 3: ตัวหลอก "Carlos" อยู่ในประโยคหลักฐาน 043 → "Grandma" · carving หาไม่เจอ 2 (ปรับตัวตรวจ)
        · คำอ่านใหม่ใส่เอง 39 คำ (เช่น Mr. มิส-เท่อร์ · Somchai สม-ชาย · skillfully สกิล-ฟุล-ลี่) · check-phonetics 0 · media:check ผิดพลาด 0 · tsc + lint ผ่าน ·
          บท 041/045/056/060 + ui-preview 046 → 200 · บท 061 → 404
        · แชททดสอบรอบ 1: ตัวตรวจผ่าน · อ่านครบ 16 เรื่อง ไม่เจอตัวหลอกที่ถูกจริง · เล่น 046 จนจบ (เติมคำ 10 → Story Quiz 3 → สรุป 13)
          แก้ข้อความตามข้อเสนอ: 057 "…is ours," says Lily + "Lily's neighbor's gardener" (ผู้เล่าบุคคลที่สาม) · 052/059 เพื่อนในห้อง ลีโอ → เบน (ลีโอเป็นเพื่อนทางจดหมายจากเชียงใหม่ 034) ·
          059 ลิลลี่อยู่อพาร์ตเมนต์ → เฟอร์เร็ต "likes to sleep on our doormat" · 054 "Now they are at home, painting…" · 041 คำถาม "คาร์ลอสเอาอะไรใส่เหยือกมาให้" ·
          047 "sprints quickly" ซ้ำความหมาย → "sprints off happily" → check-lessons-05 6,024 ผ่าน · check-phonetics 0
    - [x] 13.5.2d บท 061–080 (บทสอน 16 มี story · บททบทวน 4 · ครบ 80 บท) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · บท: 061 ภูเขาและหุบเขา · 062 เดินชมป่า · 063 ช่วยกันรักษ์โลก · 064 โลกมหัศจรรย์ · 065 ทบทวน: ธรรมชาติและโลกของเรา ·
          066 ไปตั้งแคมป์ริมทะเลสาบ · 067 ผจญภัยในป่าดิบ · 068 ล่าสมบัติโจรสลัด · 069 ผจญภัยในอวกาศ · 070 ทบทวน: เรื่องผจญภัย ·
          071 ที่ห้องสมุด · 072 ช่วยเหลือผู้อื่น · 073 มารยาทดี · 074 เที่ยวห้างอย่างสุภาพ · 075 ทบทวน: มารยาทและการขอร้อง ·
          076 คาบคอมพิวเตอร์ · 077 ติดต่อกันเสมอ · 078 ร้านแก็ดเจ็ต · 079 หุ่นยนต์และโลกอนาคต · 080 ทบทวน: เทคโนโลยีรอบตัว
        · ตัวละคร: คุณวอลเตอร์ (ห้องสมุด 071) · คุณเคน (จุดประชาสัมพันธ์ 074) · คุณเจค (ร้านแก็ดเจ็ต 078) · หน่วย 16 ทบทวนไวยากรณ์ทุกหน่วย (ไม่มีกฎเฉพาะ)
        · ตัวตรวจเพิ่มกฎหน่วย 13–15: when/because/so ≥ 4 · was/were + -ing ≥ 4 (มี when ≥ 3) · คำขอร้องสุภาพ ≥ 3 · ตัดสรรพนาม him/me/you/them/us ตอนเทียบคำตอบ
          → 80 บท 8,028 เคสผ่าน (001–060 ไม่เปลี่ยน) · รอบแรกเจอ 1: ชื่อ "Out and about" ซ้ำ → "Polite at the mall" (slug คงเดิม)
        · คำอ่านใหม่ใส่เอง 27 คำ (เช่น Walter วอล-เท่อร์ · Ken เค็น · company คัม-พะ-นี) · check-phonetics 0 · media:check ผิดพลาด 0 · tsc + lint ผ่าน ·
          stage 05 + บท 061/070/074/080 + ui-preview 066 → 200 · บท 081 → 404
        · แชททดสอบรอบ 1 ไม่ผ่าน: 076 ข้อ 1 ตัวหลอก "Forget it / Write it down" ก็ห้ามทำจริง → [Change it, Share it, Remember it] ·
          ข้อเสนอที่ทำ: 063 เป็นครอบครัวโนอาห์ (ลิลลี่/แม็กซ์อยู่อพาร์ตเมนต์ ไม่มีสวน/หลังคา) · 062 "didn't pick the wildflowers" + ตัด rainforest (ลูกสนไม่เข้ากับป่าฝน) ใช้ moss แทน ·
          064 สถานการณ์ en "get under a table in an earthquake" → รอบ 2 ผ่าน (อ่านไฟล์ + ตัวตรวจ 8,028 ผ่าน)
  - 13.5.3 บทสนทนา Stage 5 — แบ่ง: a 001–020 · b 021–040 · c 041–060 · d 061–080 · e สถานที่ (station, hospital ฟัง · cafe, school พูด · หัวข้อ minStage 5)
  - [x] 13.5.3a บทสนทนาบท 001–020 (เนื้อหา) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · เล่น 001/010/020 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/05-early-grade/<lesson>.json (โครงเดียวกับ S2–S4 · ยังไม่มีเสียง — 13.5.5) · 9 เทิร์น · ผู้เรียน 4 เทิร์น
        · เทิร์นผู้เรียน = ประโยค phrase ของการ์ด (text/คำแปล/คำอ่านตรงการ์ด · ไม่ซ้ำในบท · บททบทวนใช้การ์ดบทละ 1 ใบจาก 4 บทที่ทบทวน) ·
          ตัวละครถามชวนให้ตอบด้วยคำการ์ด · ประโยคตัวละครใช้รูปไวยากรณ์ของหน่วย (ปัจจุบัน -s · อดีต · อนาคต will/going to) ·
          คำตอบอื่น 3–5 แบบต่อเทิร์น มีคำการ์ด + คำการ์ดคำเดียวสำหรับคำนาม (pen 77 → เพิ่ม "pen")
        · ตัวละคร: ครู Anna + Noah (001 002 010 015) · Noah (004) · แม่ (003) · ยาย+ตา (005 008) · แม่+พ่อ (006 009 011 017 019) ·
          Leo โทรจากเชียงใหม่ (007 — Leo เป็นเพื่อนทางจดหมาย ไม่อยู่ในห้องเรียน) · ตา+ลิลลี่ (012) · ยาย+พ่อ (013) · ยาย+แม่ (014) ·
          พ่อ+ตา (016) · แม็กซ์+ลิลลี่ (018 ปาร์ตี้วันเกิดแม็กซ์) · ลิลลี่+แม่ (020) · ชื่อในบท: เบน (เพื่อนห้อง) · แซม · พลอย
        · เครื่องมือ: scratchpad 818356230108/dlg5 — gen-dialogues-05.mjs (คำอ่าน: EXTRA > manual-ph.json 13.5.2 > แบบที่ใช้บ่อยสุดทั้งเว็บ ·
          the = ดิ ก่อนสระ) · dialogues-05a.mjs (EXTRA 23 คำ เช่น often ออฟ-เฟิ่น · bottom บา-เดิ่ม · twelfth ทเวลฟ์ธ) ·
          check-dialogues-05.ts (ตัวตรวจ S4 + จำนวนคำอ่านตัวละครครบทุกบท) → 20 บท 2,618 ข้อผ่าน · แจ้งเตือนที่เหลือ = คำกริยา/คำถาม "it is a …"
        · check-phonetics เจอของเดิม 2 คำ (phrase S4 drift/rush river ริ-เว่อร์ · frost freezing ฟรีซ-ซิ่ง) → แก้ให้ตรงการ์ด ริฟ-เว่อร์ / ฟรี-ซิ่ง
          (04-kindergarten.json 3 จุด + บทสนทนา 04/034 1 จุด) → 0
        · ข้อเสนอแชททดสอบ (แก้แล้ว): เพิ่มคำตอบธรรมชาติ ~20 แบบ (because of the traffic jam · we had a flat tire · i was at the ice rink …) ·
          ลิลลี่ (พี่) นั่งเรียนห้องเดียวกัน 001/002 → พลอย (เพื่อนห้อง) · ถามเจ้าตัวแต่คำตอบเป็นบุคคลที่สาม → สลับคนถาม (002 โนอาห์ถามเรื่องครูแอนนา ·
          006 แม่ถามเรื่องพ่อ · 008 ยายถามเรื่องตา / ตาถามเรื่องยาย) · 001 ตัดคำ chalk (ชอค ≠ ชอล์ค-บอร์ด) · 002 ถาม "What does he do?" แทน Why (ตอบ he frowns) ·
          006 "Everything outside is green" (เดิมคำถามมีคำ grass) · 007 "Where were you?" · ยกเว้นกฎมีคำการ์ด 2 คำตอบ (on the top bunk · a wooden elephant)
          → 2,702 ข้อผ่าน · check-phonetics เจอเรื่องสั้น 002 solves ซาลฟ์ซ / frowns ฟราวน์ซ ไม่ตรงการ์ด → ซาลฟ์ส / ฟราวน์ส (check-lessons-05 8,028 ผ่าน) → 0
  - [x] 13.5.3b บทสนทนาบท 021–040 (เนื้อหา) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 · เล่น 021/031/040 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · หลักเดียวกับ 13.5.3a (รวมข้อเสนอ: ถามเรื่องคนอื่นเมื่อการ์ดเป็นบุคคลที่สาม · ใส่คำตอบธรรมชาติตั้งแต่แรก) ·
          หน่วยสัตว์ (021–025): ถาม "ตัวอะไร / ตัวไหน…กว่า" จากลักษณะที่เห็น (ไม่ถามความรู้ทั่วไปที่ตอบได้หลายแบบ) ·
          หน่วย Wh- (031–035): ประโยคการ์ดเป็นคำถาม → ตัวละครพูดนำ แล้วผู้เรียนถาม (คำตอบอื่น = คำถามสั้นที่มีคำการ์ด)
        · ตัวละคร: แม็กซ์+พ่อ (021) · พ่อ+โนอาห์ (022) · ครู Anna+Noah (023 025 029 030 035) · ลิลลี่+แม็กซ์ (024 พิพิธภัณฑ์สัตว์น้ำ) ·
          แม่+พ่อ (026) · แม่+หมอลี+แม็กซ์ (027 แม็กซ์แขนหัก) · พ่อ+เภสัชกรแดน (028) · โคลอี้+แม่ (031) · โคลอี้+พ่อ (032) · โคลอี้+แม็กซ์ (033) ·
          โนอาห์+ลีโอ (034 ลีโอมาเยี่ยมจากเชียงใหม่ · ชื่อเล่น Rocket) · ยาย (036) · พ่อ+แม็กซ์ (037) · โอลิเวีย+โนอาห์ (038 ถามทาง) ·
          ลิลลี่+ตา (039) · โนอาห์ (040 พามีอา เพื่อนใหม่เดินดูละแวกบ้าน)
        · dialogues-05b.mjs (EXTRA +23 คำ เช่น highest ไฮ-เอสท์ · iced ไอซ์ท์ · asian เอ-เชิ่น) → บท 001–040 5,210 ข้อผ่าน (001–020 ไม่เปลี่ยน)
          · รอบแรกเจอ 4: คำตอบไม่มีคำการ์ด "the smallest one" · "no soda" 70 · ceiling fan 2 แบบ 70 → เปลี่ยนคำตอบ
        · check-phonetics เจอของเดิม 1 คำ: rolePlay S3 sausage another อะ-นัธ-เธ่อร์ → อะ-นะ-เธ่อร์ (แบบที่ใช้ 3 ที่) → 0
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · ui-preview ?dialogue=05-early-grade/021, 030, 031, 040 → 200 · หน้าบท 031 → 200
        · แชททดสอบรอบ 1 ไม่ผ่าน: 025 คำถามตอบได้หลายแบบตามความจริง (สัตว์ฉลาด → dolphin · สูงกว่าม้า → giraffe · งูอันตราย → python) →
          ใส่ลักษณะเฉพาะ (ลิงแอฟริกาใช้กิ่งไม้เป็นเครื่องมือ · เขาแบนในป่าหนาว · แผ่แม่เบี้ย) · 034 โนอาห์แนะนำลีโอเหมือนเพิ่งเจอ
          (ลีโอเป็นเพื่อนผู้เรียนตั้งแต่ S2) → สัมภาษณ์ลีโอลงหนังสือพิมพ์ห้อง
          · ข้อเสนอที่ทำ: Is there…? ตอบ "yes there is" ไม่ผ่าน → ถาม Where (036 038 040) · 021 "What is it?" · 039 ถามว่าหงส์อยู่ที่ไหน ·
          สรรพนามกลับด้าน: 027 แม็กซ์ถาม "What must I take…" · 028 พ่อถาม "What should I do with it?" · คำไทย สเก็ตบอร์ด · ชาดำเย็น · การแบ่งกันกิน ·
            เพิ่มคำตอบธรรมชาติ ~30 แบบ (18 แบบไม่มีคำการ์ด เช่น "put ice on it" · "a bakery" → ยกเว้นในตัวตรวจ)
          · check-phonetics เจอของเดิม: เรื่องสั้น 079 company คัม-พะ-นี → คัม-พะ-นี่ (ตรง phrase การ์ด engineer) · check-lessons-05 8,028 ผ่าน
          → 5,354 ข้อผ่าน · คำอ่าน 0 → รอบ 2 ผ่าน (อ่าน 025/034 + คำถามที่เปลี่ยน) · ข้อเสนอ: 036 +"next to the bakery" → 5,360 ข้อผ่าน
  - [x] 13.5.3c บทสนทนาบท 041–060 (เนื้อหา) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 · เล่น 043/046/060 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · หลักเดียวกับ 13.5.3a–b (ถามด้วย What/Where/Who/How/Whose ที่ชวนตอบด้วยคำการ์ด · ไม่ถาม Is there… · สรรพนามตรงคนถาม)
        · เลี่ยงการ์ดที่ขัดกับตัวละคร: action-figure ("my little brother") · wrestle ("my brothers") · babysitter (ลิลลี่เป็นพี่) ·
          plumber/grandson ("our house" — ครอบครัวอยู่อพาร์ตเมนต์) · collar/doghouse/scratching-post/litter-box/ferret (สัตว์เลี้ยง/สวนในบ้าน) · granddaughter
        · ตัวละคร: คาร์ลอส+พ่อ (041) · แม่+ยาย (042 ตลาดอาหารไทย) · คาร์ลอส+แม่ (043) · พ่อ+ลิลลี่ (044 อบเค้กกล้วย) · โนอาห์+ครู Anna (045 050 055 059) ·
          ครู Anna+โนอาห์ (046 วันกีฬา) · แม่+ตา (047) · พ่อ (048 นัดชิง) · พ่อ+ยาย (049 ดูรูปทริป) · ยาย+ตา (051) · ครู Anna (052 วันงานประดิษฐ์) ·
          พ่อ+ยาย (053) · ตา+แม่ (054) · ยาย+ลิลลี่ (056 รวมญาติ) · แม่+พ่อ (057 อพาร์ตเมนต์ · ยามสมชาย) · แม่+ลิลลี่ (058) · ลิลลี่+แม่ (060)
        · dialogues-05c.mjs (EXTRA +16 คำ เช่น creative ครี-เอ-ทิฟ · upstairs อัพ-สแตร์ส · prettiest พริ-ดี้-เอสท์) ·
          ตัวตรวจยกเว้นคำตอบ -ly ที่ไม่มีคำการ์ด 4 แบบ (slowly and carefully · very quickly · proudly …) → บท 001–060 7,752 ข้อผ่าน (001–040 ไม่เปลี่ยน)
          · รอบแรกเจอ 1: "no it's my brother's baseball cap" 70 → "this baseball cap is max's"
        · check-phonetics 0 · tsc + lint ผ่าน · media:check ผิดพลาด 0 · ui-preview 041/046/050/057/060 → 200 · หน้าบท 046 → 200
        · แชททดสอบรอบ 1 ไม่ผ่าน: หน่วยความเป็นเจ้าของ คำตอบตรงไวยากรณ์ที่สุดไม่ผ่าน ("it's dad's" 42 · "it's ours" 8 · "my uncle" 0) ·
          050 "the score" 20 · 053 "buzzing sound upstairs" (ครอบครัวอยู่อพาร์ตเมนต์) → "in the bedroom" (แก้ rolePlay การ์ด sewing-machine ด้วย)
          · ข้อเสนอที่ทำ: คำ -ly คำเดียว (easily · quickly …) · คำตอบสั้นธรรมชาติ ~40 แบบ · 042 "We need coconut milk from the shop." ·
            051 "Where is that sweet song coming from?" · 060 bracelet (คำแปลการ์ด "ของเธอ" ไม่เข้ากับการพูดกับพี่) → wristband (ของยาย)
          · เครื่องมือ: คำตอบไม่มีคำการ์ดใส่ช่อง free ต่อเทิร์น (generator เขียน free.json ให้ตัวตรวจยกเว้นเฉพาะเทิร์นนั้น) ·
            probe.ts ลองคำตอบที่แชททดสอบเสนอทุกข้อ ≥ 80 → 8,106 ข้อผ่าน · check-vocab-05 ผ่าน · คำอ่าน 0
          → รอบ 2 ผ่าน · ข้อเสนอ: Whose ตอบสั้นไม่มี it's (dad's · ours · my aunt's …) + 057 "it's max's" → 8,172 ข้อผ่าน
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · ui-preview ?dialogue=05-early-grade/001, 010, 016, 020 → 200 (แสดงบทจริง) · หน้าบท 001/020 → 200
  - [x] 13.5.3d บทสนทนาบท 061–080 (เนื้อหา) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · เล่น 061/068/072/080 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · หลักเดียวกับ 13.5.3a–c · หน่วยขอร้องสุภาพ (071–074): ตัวละครพูดนำ แล้วผู้เรียนขอ/ถาม (เหมือนหน่วย Wh-) ·
          คำถามไม่ใช้คำการ์ด (เช่น "those blue things" แทน solar panels · "radio set" แทน walkie-talkie) · เลี่ยง compost ("our garden" — อพาร์ตเมนต์)
        · ตัวละคร: ยาย+ลิลลี่ (061 กลับจากเดินเขา) · ครู Anna+Noah (062 065 070 075 076 079 080) · แม่+พ่อ (063) · ลิลลี่+พ่อ (064 ดูสารคดี) ·
          ตา+แม็กซ์ (066 แคมป์ริมทะเลสาบ) · พ่อ+ลิลลี่ (067 สวนป่า · 069 แคมป์ดูดาว) · แม็กซ์+แม่ (068 เล่นโจรสลัดที่ชายหาด) ·
          ลิลลี่+วอลเตอร์ (071 ห้องสมุด) · แม่+ยาย (072 บริจาคของเล่น/รถเมล์ · สุนัขนำทาง "Not now, he's working") · แม็กซ์+ลิลลี่ (073) ·
          แม่+เคน (074 ห้าง) · แม่+ลิลลี่ (077 วิดีโอคอลกับลูกพี่ลูกน้อง · ลีโอส่งข้อความมา) · พ่อ+เจค (078 ร้านแก็ดเจ็ต)
        · dialogues-05d.mjs (EXTRA +26 คำ เช่น ahoy อะ-ฮอย · online อาน-ไลน์ · technology เทค-นา-เลอะ-จี้ · harness ฮาร์-เนิส) ·
          fix-05d.cjs (คำตอบคำเดียวสำหรับเทิร์นถาม "อะไร": jaguar · comet · alien … · "no bees need them" 70 → "bees need them")
          → บท 001–080 10,922 ข้อผ่าน (001–060 ไม่เปลี่ยน) · check-phonetics 0
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 · ui-preview ?dialogue=05-early-grade/061, 068, 072, 080 → 200 · หน้าบท 068/072 → 200
        · แชททดสอบรอบ 1 ไม่ผ่าน (ข้อความ 3 จุด): 075 turn-7 อังกฤษ/ไทยสลับคน → "You're buying the drinks, and I'm going to the tables first" ·
          073 ผู้เรียนขอกระดาษห่อจากลิลลี่แต่แม็กซ์ตอบ → ลิลลี่ตอบ · 078 การ์ด power-bank "เธอควรพก…" พูดกับพ่อ → โนอาห์ (มาร้านด้วย) เป็นคนถาม
          · ข้อเสนอที่ทำ: 072 harness "สายรัดตัวพิเศษ" · 064 ถามแบบ Why (เดิม "Would you like…" ตอบ yes ไม่ผ่าน) ·
            คำตอบธรรมชาติ no thanks · because it was shaking · no i didn't · i can't share my password · because they are smaller · a shooting star
          · fix-05d2.cjs · probe-d.ts ลองคำตอบที่เสนอ = 100 ทุกข้อ → 10,984 ข้อผ่าน · คำอ่าน 0
          · ข้อเสนอค้าง → ทำในขั้นภาพ 13.5.4: คำลงท้ายผู้เรียนสลับเพศในบทเดียว (071 ค่ะ/ครับ · 072 คะ/ครับ · 074 ครับ/ค่ะ) มาจากคำแปล phrase การ์ด
            → ให้เหมือนกันทั้งบทหรือตัดคำลงท้าย (แก้ 05-early-grade.json แล้วรัน generator บทสนทนาใหม่)
          · หมายเหตุลิงก์ ui-preview ต้องใช้ slug เต็ม (?dialogue=05-early-grade/061-mountains-and-valleys)
  - [x] 13.5.3e บทสนทนาสถานที่ที่เปิดใน Stage 5 (เนื้อหา · 7 หัวข้อ) — แชททดสอบผ่าน 2026-12-29 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · เล่น buy-a-ticket/buy-medicine/weekend-plans/the-usual จบ (จำลองผลถอดเสียง) · บัญชีจริง: เปิดหน้าสถานที่ 3 ครั้ง เวลาเรียนวันนี้อาจเพิ่มเล็กน้อย)
        · station/buy-a-ticket + station/find-the-platform (Ken) · hospital/describe-symptoms (หมอลี) + hospital/buy-medicine (เภสัชกรแดน) — เปิด S5 ฟังได้ ·
          หัวข้อ minStage 5: park/weekend-plans (ลีโอ + โอลิเวีย · ต้องเป็น FRIEND) · restaurant/ask-for-the-bill (คาร์ลอส) ·
          cafe/the-usual (โคลอี้ · ต้อง ACQUAINTANCE — ร้านกาแฟพูดได้ตั้งแต่ S5 จึงสนิทได้ครั้งแรกใน S5 · Claude เลือกทำใน S5)
        · เทิร์นผู้เรียน = ประโยคการ์ดที่เรียนแล้ว 4 เทิร์นต่อหัวข้อ: S5 22 ใบ (อย่างน้อย 2 ต่อหัวข้อ) + S3 6 ใบ (cash · ticket · fever · bitter · card) ·
          ประโยค S5 หมวดสถานีเป็นแบบเล่าอดีต → ใช้การ์ดขอร้องสุภาพ (interrupt · wet-floor-sign · water-fountain · ticket-counter) + vending-machine/train-car ("หาที่นั่งเจอไหม")
        · เครื่องมือ: scratchpad 321109576320/place5 — places-05e.mjs (ข้อมูล · free = คำตอบไม่มีคำการ์ดต่อเทิร์น) · gen-places-05.mjs (คำอ่านใช้ตาราง 13.5.3) ·
          check-place-05.ts (check-place-04 + หัวข้อใหม่ + free + หัวข้อที่เปิดถึง S5 รวมที่ต้องสนิท (นับจาก speakStage) ต้องมีบทครบ)
          → 21 ไฟล์ 2,313 เคส ไม่ผ่าน 0 · check-phonetics 0
        · tsc + lint ผ่าน · media:check ผิดพลาด 0 (คำเตือน +7 = บทใหม่ยังไม่มีเสียง → 13.5.5) · ui-preview ?dialogue=place/<สถานที่>/<หัวข้อ> 7 หัวข้อ → 200 ·
          /th/place/station, /th/place/hospital → 200
        · ข้อเสนอแชททดสอบ (ทำแล้ว · fix-05e.cjs): ลีโอ "I'm visiting my grandma here this week" (อยู่เชียงใหม่) · เภสัชกรไม่ชวนลองยา + ยาอมเรียก honey drops ·
          คำถาม yes/no → What/Where (describe-symptoms t6 · weekend-plans t6 · find-the-platform t8) · แม่เป็นคนเซ็นบิล · คำตอบธรรมชาติ +9 แบบ → 2,355 เคส ไม่ผ่าน 0
          · ข้อเสนอค้าง → 13.5.4: คำลงท้ายผู้เรียนสลับเพศใน find-the-platform (คะ/ครับ/ค่ะ — มาจากคำแปลการ์ด) รวมกับของ 13.5.3d
  - 13.5.4 ภาพคำศัพท์ Stage 5 (640 คำ) — Claude เลือกจาก Pixabay (หลักเดียวกับ 13.4.4: ภาพดีที่สุด/ใกล้สุด · ไม่มีตัวหนังสืออังกฤษ (เบลอได้) ·
        เลี่ยงภาพคล้าย (+look-alike tag) · เพศคนในภาพตรงเสียง · ภาพเดียวห้ามใช้ซ้ำ) ขั้นละ 2 หน่วย (บทสอน 8 บท = 80 คำ) · a–h → ภาพ AI ชุดต่อๆ ไป
        · เครื่องมือ scratchpad 321109576320/img5 (คัดจาก 13.4.4 · ชี้ 05-early-grade): pixm.mjs · st.mjs · ai.mjs · contact.mjs · zoom.mjs · grid.cjs + blur.mjs · apply-meta.cjs
        · ข้อเสนอค้างที่รวมไว้ทำในช่วง 13.5.4 (ก่อนเสียง 13.5.5): (โค้ด) กล่องตัวช่วย Story Quiz จอ 375px · ตัวหลอกเกมเติมคำจากบท/หมวดเดียวกัน ·
          (เนื้อหา) คำลงท้ายผู้เรียนสลับเพศในบทสนทนา (071 072 074 + find-the-platform) → แยกเป็นขั้นย่อยหลังภาพ Pixabay ครบ
  - [x] 13.5.4a ภาพบท 001–004 + 006–009 (67/80 คำ · needsAi 13) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 + เบลอเพิ่ม ไม่ต้องรอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 001: pen เด็กหญิงเขียนหนังสือบนโซฟา · textbook เด็กชายสะพายเป้กอดหนังสือ (ปกอักษรรัสเซีย) · binder แฟ้มแดง/เขียวบนชั้น · sticky-note กระดาษโน้ตเหลืองกับปากกา ·
          chalkboard เด็กหญิงวาดบนกระดานดำ · projector ห้องเรียนมีโปรเจกเตอร์บนเพดาน · printer กระดาษออกจากเครื่องพิมพ์ (ไม่มียี่ห้อ) · bulletin-board รูปปักหมุดบนบอร์ดไม้ก๊อก
        · 002: teach ภาพวาดครูเล่นกีตาร์ เด็กร้องเพลง · study เด็กชายทำการบ้านใต้โคมไฟกลางคืน · solve เด็กหญิงเขียนบนกระดานดำ (อักษรอาหรับ) ·
          giggle เด็กสามคนหัวเราะกับหนังสือ · frown เด็กชายหน้าบึ้งกับการบ้าน
        · 003: auditorium หอประชุมมีเวที · science-lab ขวดทดลองน้ำหลากสี · art-room เด็กชายระบายสีต้นไม้ · nurses-office เด็กชายป่วยนอนพัก ·
          soccer-field เด็กหญิงวิ่งเลี้ยงบอลในสนาม · bleachers อัฒจันทร์ · parking-lot รถโรงเรียนจอดเรียง (เบลอป้าย SCHOOL BUS 4 จุด) · bike-rack จักรยานจอดที่ราว
        · 004: club เด็กหญิงปลูกต้นกล้า · chess เด็กชายสองคนเล่นหมากรุก · choir คณะนักร้องเด็กบนเวที · karate เด็กชายชุดคาราเต้ขาว · badminton เด็กหญิงถือแร็กเก็ต ·
          ping-pong ผู้ชายตีปิงปอง (เบลอตัวหนังสือบนเสื้อ) · cartwheel เด็กหญิงตีลังกาบนหญ้า · board-game กระดานลูโด้กับลูกเต๋า
        · 006: iron ผู้ชายรีดผ้า · mow เครื่องตัดหญ้าแบบเข็น · repair ช่างซ่อมเก้าอี้ · knit มือถักไหมพรมแดง · toolbox กล่องเครื่องมือแดง · screwdriver มือขันไขควง ·
          wrench ประแจจับท่อ · lawn สปริงเกอร์รดสนามหญ้า · needle ด้ายร้อยรูเข็ม
        · 007: bowling-alley ลานโบว์ลิ่ง · mini-golf ด่านมินิกอล์ฟ · arcade ตู้เกมแข่งรถ · water-park สไลเดอร์สวนน้ำ · circus ตัวตลก (เต็นท์มีตัวหนังสือฝรั่งเศส ไม่ใช้) ·
          bumper-cars ครอบครัวเล่นรถบั๊มพ์ · go-kart เด็กชายบนโกคาร์ทแดง · kayak เด็กหญิงพายคายัคเหลือง
        · 008: cousin เด็กหญิงสองคนวิ่งในป่า · twins แฝดหญิงกอดตุ๊กตา · family-tree ภาพวาดต้นไม้มีหน้าคน · photo-album ยายเปิดอัลบั้ม · barbecue ไส้กรอกบนเตาย่าง ·
          hammock เด็กหญิงนอนเปลญวน · porch บ้านไม้มีระเบียงยาว · backyard เด็กชายปลูกผักในสวน · rocking-chair เก้าอี้โยกในห้องเด็ก · quilt ผ้าห่มปะติด
        · 009: video-game มือถือจอยเล่นเกมแข่งรถ · cartoon เด็กชายดูการ์ตูนทางทีวี (voice female → male) · karaoke ผู้หญิงร้องคาราโอเกะ · craft ตุ๊กตากระดาษจูงมือ ·
          comic-book เด็กสองคนอ่านการ์ตูน (เบลอปก) · magazine ผู้หญิงอ่านนิตยสาร · dominoes โดมิโนล้ม · cookie-cutter มือกดพิมพ์คุกกี้หัวใจ
        · needsAi (ค้นหลายคำแล้วไม่ตรงประโยค/มีตัวหนังสืออังกฤษ): dictionary · name-tag · underline · memorize · pronounce · subtract · multiply · music-room ·
          teachers-lounge · checkers · magic-trick · organize · ice-rink · planetarium · pillow-fight · scrapbook
        · tag ภาพคล้าย: solve +look-alike-chalk (คู่ chalkboard) · cousin/twins +look-alike-two-girls · study/frown +look-alike-homework · arcade/video-game +look-alike-racing
        · ข้อเสนอค้าง 13.5.1d (ทำแล้ว): smart-speaker rolePlay "What do you think this speaker does?" · launch-pad phrase/rolePlay "when the rocket took off" (+คำอ่าน ทุค-ออฟ)
        · check-vocab-05 ALL PASS 114,487 · check-phonetics 0 · media:check ผิดพลาด 0 (needsAi 16) · ตรวจภาพที่บันทึกด้วยแผ่นรวม c-a1, c-a2 แล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน (ไม่มีภาพซ้ำ · image-picker ปกติ · บัญชีจริงไม่ได้เขียน) → แก้:
          projector.v2 โปรเจกเตอร์บนเพดานฉายแสง (v1 เห็น iMac เด่น) · printer.v2 เครื่องพิมพ์ตั้งโต๊ะ เบลอยี่ห้อ (v1 เครื่องพิมพ์โรงงาน) ·
          giggle.v2 เด็กหญิงหัวเราะคิกปิดปาก (v1 คนหัวเราะเด่นเป็นเด็กชาย) · pen.v2 มือเขียนด้วยปากกาสีน้ำเงิน (v1 ด้ามแดง) ·
          เบลอตัวหนังสือ: twins กระดานชื่อเด็ก · chess เสื้อ/ป้าย · backyard เสื้อ · iron JACK · wrench RIDGID · kayak ไม้พาย/ตัวเรือ
          · ข้อเสนอที่ทำ: rocking-chair.v2 เก้าอี้โยกไม้บนระเบียง · circus.v2 เต็นท์ละครสัตว์ · Pixabay ได้อีก 3 คำ (needsAi 16 → 13):
            checkers มือเดินหมากฮอส · ice-rink ลานสเก็ตกลางเมือง · music-room ห้องดนตรีมีคีย์บอร์ด ·
            tag: sticky-note +look-alike-writing (คู่ pen) · auditorium/bleachers +look-alike-seats · rocking-chair/porch +look-alike-porch ·
            ไม่ทำ: solve (ยังไม่เจอภาพกระดานมีตัวเลขที่ไม่มีตัวหนังสืออังกฤษ) · dictionary/organize รอ AI
          · ลบไฟล์ v1 ที่ไม่ใช้ 6 ไฟล์ (ยังไม่เคย commit) · ALL PASS 114,492 · media:check ผิดพลาด 0 (needsAi 13) · แผ่นรวมภาพที่แก้ c-a3
          · รอบ 2 ผ่าน · ข้อเสนอ (ทำแล้ว): เบลอเศษตัวหนังสือ printer.v2 ชื่อรุ่น · projector.v2 ยี่ห้อกลับหัว · kayak ใบพาย
  - [x] 13.5.4b ภาพบท 011–014 + 016–019 (72/80 คำ · needsAi 8) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 011: platform คนรอรถไฟสีน้ำเงินบนชานชาลา · ticket-machine ผู้หญิงกดตู้ตั๋ว (เบลอ Tickets · voice → female) · conductor นายตรวจตั๋วยกป้าย (ขาวดำ) ·
          waiting-room เก้าอี้ฟ้าห้องพัก · announcement ลำโพงฮอร์นใต้หลังคา · luggage ครอบครัวลากกระเป๋าเดินทาง (voice → female) · turnstile แถวประตูตรวจตั๋ว ·
          locomotive หัวรถจักรไอน้ำสีดำเก่า · train-car ที่นั่งแดงในตู้รถไฟ · vending-machine ตู้กดน้ำแดง (ญี่ปุ่น)
        · 012: window-seat เด็กหญิงยิ้มริมหน้าต่างรถไฟ · village หมู่บ้านริมแม่น้ำ · dining-car ตู้เสบียงโต๊ะแดง · snack-cart รถเข็นขายข้าวโพด (เบลอป้าย) ·
          countryside รถไฟผ่านทุ่งเขียว · rice-field ชาวนาในนาขั้นบันได · view เด็กหญิงยืนบนยอดเขา · bunk-bed เตียงสองชั้นไม้ · water-buffalo ควายนอนในโคลน
        · 013: temple เจดีย์ทองวัดพระแก้ว · palace พระที่นั่งจักรีฯ · tram รถรางเหลือง (เบลอ WI-FI) · street-food ผู้ชายผัดกระทะริมทาง · night-market ร้านในตลาดกลางคืน ·
          souvenir ช้างแกะสลักบนมือ · tourist ผู้หญิงหมวกถ่ายรูป (voice → female) · guidebook มือถือหนังสือนำเที่ยว (ตัวหนังสือฝรั่งเศส) · canal คลองมีเรือ · hotel ตึกโรงแรมมีระเบียง
        · 014: road-trip มือโบกหมวกจากรถบนถนนชนบท · traffic-jam รถติดยาวมีรถบรรทุก (เบลอโลโก้/ทะเบียน) · toll-booth ด่านเก็บเงิน · rest-stop โต๊ะม้านั่งจุดพักรถ ·
          road-sign ป้ายกวางข้ามถนน · diary มือเขียนสมุดแดง · selfie ผู้หญิงสองคนเซลฟี่ริมทะเล · flat-tire ยางแบน
        · 016: thunderstorm ฟ้าแลบเหนือเขา · tornado ทอร์นาโดหลังโรงนา · hurricane ต้นปาล์มลู่ลม · heatwave เทอร์โมมิเตอร์สูงหน้าเมือง · flood บ้านและรถจมน้ำ ·
          monsoon แม่ลูกกางร่มเดินกลางฝน (voice → female) · drought ดินแตกกับต้นไม้ตาย · blizzard หิมะตกหนักในเมืองกลางคืน
        · 017: flippers นักดำน้ำใส่ตีนกบเขียว · beach-hut กระท่อมสีสด (เบลอชื่อ) · coral แนวปะการังกับฝูงปลา · sea-urchin เม่นทะเลบนมือ · jet-ski สองคนบนเจ็ตสกี (เบลอโลโก้) ·
          banana-boat บานาน่าโบ๊ทเขียว (เบลอตัวหนังสือ) · beach-chair ผู้หญิงอ่านหนังสือบนเก้าอี้ชายหาด · bodyboard เด็กชายเกาะบอร์ดในคลื่น · boardwalk ทางเดินไม้ผ่านเนินทราย · swim-cap ผู้หญิงหมวกว่ายน้ำชมพู (เบลอยี่ห้อ)
        · 018: party เด็กๆ เป่าเทียนเค้ก · banner ธงราวผ้า · party-hat เด็กหญิงสวมหมวกเสือ · pinata ปิญาต้าใส่หมวกปีก · goodie-bag ถุงของขวัญสีม่วง ·
          magician นักมายากลลอยตัวผ่านห่วง (เบลอป้ายฉากหลัง) · clown ตัวตลกสองคนกับลูกโป่งสัตว์ · bounce-house บ้านลม · face-paint เด็กชายเพ้นท์หน้าเสือ
        · 019: sports-day เด็กชายวิ่งลอดอุโมงค์ผ้า · haircut ช่างตัดผมให้เด็กชาย (ภาพซีเปีย) · swimming-lesson เด็กหญิงเกาะโฟมเตะขา · recital เด็กหญิงสีไวโอลิน ·
          tournament มือหลายมือชูถ้วยรางวัล · planner สมุดแพลนเนอร์ห่วงบนโต๊ะ · audition เด็กหญิงร้องเพลงหน้าเด็กๆ · fun-run ครอบครัวในงานวิ่งสี (voice → female)
        · needsAi (ไม่มีภาพตรง/มีตัวหนังสืออังกฤษมาก): tray-table · carsick · neck-pillow · humid · weather-map · musical-chairs · science-fair · bake-sale
        · tag ภาพคล้าย: party/party-hat/face-paint +look-alike-party · temple/palace +look-alike-thai-roof · swim-cap +look-alike-swim · village +look-alike-river · planner +look-alike-writing
        · check-vocab-05 ALL PASS 114,500 · media:check ผิดพลาด 0 (needsAi 21) · lint + tsc ผ่าน · ตรวจด้วยแผ่นรวม c-b1, c-b2 แล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน → แก้: bunk-bed.v2 ห้องเด็กมีเตียงสองชั้น (v1 มาจากค่ายกักกัน — ห้ามใช้ภาพจากสถานที่โศกนาฏกรรม/สงคราม) ·
          party.v2 ห้องจัดงานวันเกิดมีเค้กและลูกโป่ง ไม่มีคน (เบลอชื่อบนโต๊ะ · v1 มืด เห็นแต่เด็กชาย)
          · ข้อเสนอที่ทำ: flippers ประโยค/คำตอบ blue → green (คำศัพท์ + บทสนทนา 017 turn-2) · tournament ประโยค/คำตอบ chess → soccer (ตรงภาพชูถ้วย · tag boardgame → team) ·
            view.v2 ผู้หญิงมองวิวภูเขา · boardwalk.v2 ทางเดินไม้ริมทะเลยามพระอาทิตย์ตก · beach-hut.v2 เบลอเฉพาะป้ายชื่อ (ไม่ทับหลังคา) · night-market เบลอป้ายราคา
          · ลบไฟล์ v1 ที่ไม่ใช้ 5 ไฟล์ (ยังไม่เคย commit) · ALL PASS 114,500 · check-dialogues-05 ผ่าน 10,984 ผิด 0 · media:check ผิดพลาด 0 (needsAi 21)
  - [x] 13.5.4c ภาพบท 021–024 + 026–029 (68/80 คำ · needsAi 12) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 + เบลอเพิ่ม pharmacist ไม่ต้องรอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 021–024 สัตว์ 40/40 (ภาพจริงทั้งหมด ยกเว้น narwhal ภาพวาดเสมือนจริง): cheetah ลูกเสือชีตาห์เดิน · leopard นอนบนกิ่งไม้ · meerkat ยืนบนหิน · tapir สมเสร็จมลายู ·
          gibbon ชะนีมือขาว · gecko ตุ๊กแกบนผนัง · squid ปลาหมึกในน้ำใส · sea-lion สิงโตทะเลบนหาด · beluga ฯลฯ (ดูแผ่นรวม c-c1)
        · 026: sore-throat ผู้หญิงจับคอ · runny-nose เด็กชายสั่งน้ำมูก (เบลอตัวหนังสือบนเสื้อ) · stomachache ผู้ชายกุมท้อง · toothache ผู้หญิงประคบแก้ม · headache ผู้ชายจับหน้าผาก · rash ผื่นแดงที่แขน
        · 027: appointment หมอคุยกับคนไข้ · receptionist ผู้หญิงรับโทรศัพท์หน้าคอม · wheelchair คุณตาบนรถเข็นกับหมอพยาบาล · crutches ผู้ชายเดินไม้ค้ำ · cast มือใส่เฝือก ·
          vaccine เข็มฉีดยาที่ต้นแขน · eye-chart แผ่นวัดสายตาบนแท็บเล็ต+แว่น · stretcher เปลหามในรถพยาบาล (เบลอทะเบียน) · sling ตุ๊กตาหมีคล้องแขน · prescription หมอเขียนใบสั่งยา
        · 028: pharmacist เภสัชกรหยิบยาจากชั้น · cough-syrup รินยาน้ำใส่ช้อน · capsule ยาแคปซูลบนมือ · first-aid-kit.v2 กระเป๋าปฐมพยาบาลแดง (v1 กล่องมียี่ห้อ เบลอแล้วดูไม่ดี) ·
          vitamins เม็ดเหลืองจากขวด · lozenge ยาอมเหลือง
        · 029: junk-food เบอร์เกอร์+เฟรนช์ฟรายส์ · soda น้ำโซดามะนาว · jog พ่อลูกวิ่ง · hand-sanitizer เด็กบีบเจลล้างมือ · knee-pads ผู้ชายเล่นสเกตบอร์ดใส่สนับเข่า ·
          brown-rice ข้าวกล้องในช้อนไม้ · fresh-air เด็กชายสองคนเล่นริมน้ำในสวน · dumbbell แขนผู้ชายยกดัมเบล (voice → male)
        · needsAi: earache · bruise · blister · nosebleed (ไม่มีภาพตรง/ภาพแรงไป) · pharmacy · ointment · mouthwash (ตัวหนังสือ/ยี่ห้อเต็มภาพ) · eye-drops · ice-pack (ภาพเดียวกับ toothache) · screen-time
        · tag ภาพคล้าย: appointment/prescription +look-alike-doctor · dugong +look-alike-seal · moose/reindeer/antelope +look-alike-deer · orca/beluga/narwhal +look-alike-whale
        · ALL PASS 114,509 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 31) · lint + tsc ผ่าน · ตรวจด้วยแผ่นรวม c-c1, c-c2 · ตรวจ slug ที่มาของภาพทุกภาพแล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน → แก้: hornbill.v2 นกเงือกใหญ่ปากเหลือง (v1 นกเงือกดินแอฟริกาปากดำ) ·
          cast, sore-throat → needsAi (v1 ผ้าพันมือไม่ใช่เฝือก / หมอใส่หูฟังหน้าแล็ปท็อป · ค้นซ้ำแล้วไม่มีภาพตรง · ลบออกจาก manifest + ลบไฟล์)
          · ข้อเสนอที่ทำ: เบลอตัวหนังสือ pharmacist (กล่องยา) · vitamins (คำนูนบนเม็ดยา) · ลบไฟล์ v1 ที่ไม่ใช้ (hornbill, first-aid-kit, cast, sore-throat — ยังไม่เคย commit)
          · ข้อเสนอเก็บไว้ทำตอนภาพ AI: narwhal (ภาพวาดแบน ต่างจากภาพอื่น) · sling (ภาพคนใส่ผ้าคล้องแขนจะตรงประโยคกว่าตุ๊กตาหมี)
          · ALL PASS 114,509 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 33) · ภาพบันทึก 68/80
  - [x] 13.5.4d ภาพบท 031–034 + 036–039 (62/80 คำ · needsAi 18) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 + แก้ข้อความ orchard/เบลอ harbor ไม่ต้องรอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 031: bubble-tea ชานมไข่มุกชั้นแดงขาว · iced-tea ชาเย็นใส่น้ำแข็งมะนาว · scone สโคนกับครีมและแยม · cinnamon-roll · cheesecake ชีสเค้กโรยอบเชย · panini แซนด์วิชปิ้ง ·
          eclair เอแคลร์ช็อกโกแลต · honey-toast ฮันนี่โทสต์กับผลไม้ไอศกรีม · latte ลาเต้อาร์ตรูปหัวใจ · fruit-tart ทาร์ตสตรอว์เบอร์รี
        · 032: topping โยเกิร์ตกับบลูเบอร์รี · refill รินน้ำใส่แก้ว · barista หนุ่มสาวผ้ากันเปื้อนในร้านกาแฟ · paper-cup แก้วกระดาษลายตาราง · tip-jar โถเหรียญ ·
          cup-sleeve แก้วกาแฟมีปลอก · ice-cube ก้อนน้ำแข็ง
        · 033: stool เก้าอี้สตูลริมหน้าต่าง · tablecloth โต๊ะปูผ้าขาว · outlet ปลั๊กไฟผนัง · charger มือถือเสียบที่ชาร์จ · newspaper หนังสือพิมพ์กับแก้วกาแฟ · coat-rack ราวแขวนหมวก/เสื้อ ·
          umbrella-stand ร่มในที่เสียบร่ม · patio โต๊ะเก้าอี้นอกร้าน (เบลอรถบัส) · ceiling-fan พัดลมเพดาน · armchair เก้าอี้นวมแดง
        · 034: hobby เด็กระบายสี · pen-pal จดหมายกับแสตมป์และดอกไม้ · hometown ถนนเชียงใหม่ · study-group นักเรียนไทยดูหนังสือในห้องสมุด · group-project กลุ่มทำงานบนกระดาษ ·
          email ซองจดหมายบินออกจากแล็ปท็อป · age เทียนเลข 5
        · 036: laundromat ร้านซักผ้า (ขาวดำ) · flower-shop ผู้หญิงจัดช่อดอกไม้ · bookstore กองหนังสือในร้าน · toy-store เด็กชายถือกล่องของเล่น (ตัวหนังสือรัสเซีย) ·
          supermarket ทางเดินระหว่างชั้นสินค้า · shopping-mall ทางเดินในห้างมีบันไดเลื่อน (เบลอป้าย)
        · 037: streetlight ไฟทางในสวนตอนกลางคืน · fire-hydrant หัวดับเพลิงแดง · manhole ฝาท่อบนทางเท้า · curb ลูกหมานอนข้างขอบทางเท้า · bike-lane สัญลักษณ์จักรยานบนทาง ·
          overpass สะพานข้ามถนน · parking-meter มิเตอร์จอดรถ (ตัวหนังสือเยอรมัน) · billboard ป้ายโฆษณาว่าง · roundabout วงเวียนมุมสูง · intersection สี่แยกมีไฟจราจร (เบลอป้ายถนน)
        · 038: in-front-of น้ำพุหน้าอาคารโดมใหญ่ · along ทางเดินเลียบคลอง · compass เข็มทิศบนแผนที่ · landmark ประตูชัยปารีส
        · 039: town-hall หอนาฬิกาศาลากลาง · stadium สนามฟุตบอล · harbor ท่าเรือมีเรือประมง · factory อาคารโรงงานอิฐแดง · lake หงส์ขาวบนทะเลสาบ · train-station รถไฟเข้าสถานี ·
          university อาคารมหาวิทยาลัยกับภูเขา · water-tower หอเก็บน้ำอิฐ · riverbank ผู้ชายตกปลาริมฝั่ง (voice → male) · orchard ต้นมะม่วงมีผล
        · needsAi: coupon · buzzer · sugar-packet (ตัวหนังสือ/ภาพไม่ตรง) · nickname · address · phone-number (คำนามธรรม) · police-station · hardware-store (ป้าย/ยี่ห้อเต็มภาพ) ·
          community-center · pet-shop (ไม่มีลูกหมาในร้าน · ภาพแมวในร้านเบลอแล้วดูไม่ดี) · opposite · around · across · north · south · west (คำบอกตำแหน่ง/ทิศ ต้องวาด)
        · tag ภาพคล้าย: stool/patio/barista +look-alike-cafe · latte/cup-sleeve/paper-cup +look-alike-coffee · study-group/bookstore +look-alike-book ·
          overpass/intersection/roundabout +look-alike-road · along/riverbank +look-alike-river · town-hall/water-tower +look-alike-tower
        · ALL PASS 114,521 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 49) · lint + tsc ผ่าน · ตรวจด้วยแผ่นรวม c-d1, c-d2 · ตรวจ slug ที่มาทุกภาพแล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน → แก้: umbrella-stand → needsAi (v1 ในถังเป็นไม้เท้า ไม่มีภาพร่มในที่เสียบ) ·
          manhole → needsAi (ภาพฝาปิด ขัดกับประโยค open manhole ที่ใช้ทั้งคำศัพท์ บทสนทนา และเรื่องสั้นบท 037 → ให้ AI วาดท่อเปิดมีกรวยแทนการแก้ประโยค)
          · ข้อเสนอที่ทำ: newspaper.v2 กองหนังสือพิมพ์มัดเชือก · orchard.v2 แถวต้นแอปเปิลในสวน · streetlight.v2 เสาไฟถนนริมราว ·
            เบลอ intersection ป้าย ONE WAY · harbor ชื่อเรือ · ลบไฟล์ v1 ที่ไม่ใช้ 5 ไฟล์ (ยังไม่เคย commit)
          · รอบ 2 ผ่าน · ข้อเสนอที่ทำ: orchard ประโยค/คำตอบ mango → apple (ตรงภาพ · คำอ่าน แอป-เปิ้ล) · harbor เบลอป้ายโรงแรม
          · ALL PASS 114,521 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 51) · ภาพบันทึก 62/80
  - [x] 13.5.4e ภาพบท 041–044 + 046–049 (62/80 คำ · needsAi 18) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 + ครอปภาพ ไม่ต้องรอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 041: buffet เคาน์เตอร์บุฟเฟต์ · salad-bar ถาดผักหลากชนิด · soy-sauce ขวดซีอิ๊วบนโต๊ะ (เบลอฉลาก) · pitcher รินน้ำจากเหยือก · toothpick ไม้จิ้มฟันในถ้วยเหลือง ·
          ladle ทัพพีตักซุป · steak สเต๊กกับมันฝรั่ง · side-dish ข้าวโพดเนย
        · 042: curry แกงเขียวหวาน · omelet ไข่เจียว · spring-roll ปอเปี๊ยะทอด · satay สะเต๊ะไก่กับน้ำจิ้ม · papaya-salad ส้มตำ · sticky-rice ข้าวเหนียวมะม่วง ·
          coconut-milk กะทิกระเซ็นจากมะพร้าว · porridge โจ๊กไข่ · fried-chicken ไก่ทอดในตะกร้า · noodle-soup ก๋วยเตี๋ยวไก่กับถั่วงอก
        · 043: credit-card เสียบบัตรที่เครื่องรูด · leftovers พิซซ่าเหลือในกล่อง · takeout-box กล่องอาหาร · price-tag ป้ายราคาเปล่า · banknote ธนบัตรยูโร · signature มือเซ็นเอกสาร ·
          cash-register ลิ้นชักเงินมีธนบัตร · tip มือยื่นธนบัตร (เบลอตัวหนังสือบนธนบัตร)
        · 044: spoonful ข้าวสารในช้อนไม้ · slice ยกพิซซ่าหนึ่งชิ้น · kilo ลูกตุ้ม 1 kg · handful อัลมอนด์บนมือ · carton รินนมจากกล่อง · teaspoon เกลือชมพูในช้อน · liter ถังน้ำ 5 ลิตร · chocolate-bar ช็อกโกแลตแท่ง
        · 046: baseball เด็กชายขว้างลูกเบสบอล · hockey เด็กหญิงชุดฮอกกี้ 3 คน (เบลอตัวหนังสือ) · hoop ห่วงบาส · shuttlecock ลูกขนไก่กับไม้แบด · hurdle ผู้หญิงกระโดดข้ามรั้ว (เบลอตัวหนังสือบนรั้ว) ·
          archery เงาคนยิงธนู · dartboard ลูกดอกปักเป้า · medal เหรียญทอง · finish-line นักวิ่งเข้าเส้นชัย (เบลอเบอร์/ป้าย)
        · 047: sprint ผู้หญิงวิ่งในสนาม (voice → female) · dribble เท้าเหยียบลูกบอล · pitch ผู้ชายขว้างเบสบอล · row เรือพายแข่ง · tackle รักบี้เข้าแย่ง · volley ตบ/บล็อกวอลเลย์บอลชายหาด (voice → male)
        · 048: cheerleader กลุ่มเชียร์ลีดเดอร์ต่อตัว · mascot มาสคอตชุดหมี (เบลอเสื้อ) · goalkeeper ผู้รักษาประตูกระโดดรับ · penalty ยิงจุดโทษ · kickoff ลูกบอลที่จุดกลางสนาม
        · 049: diving-board กระดานกระโดดน้ำ · water-polo ผู้ชายถือลูกโปโลน้ำ · canoe ผู้ชายพายเรือแคนูแดง (voice → male) · raft ล่องแพยาง · snowboard · sled เด็กหญิงไถเลื่อนหิมะ ·
          snowshoes รองเท้าเดินหิมะแดง · wetsuit ผู้หญิงชุดเว็ทสูทเดินลงทะเล · scuba-diver นักดำน้ำใกล้ปะการัง · skiing ผู้ชายเล่นสกี (voice → male)
        · needsAi: reservation · fish-sauce · discount · total · tablespoon · plenty (ตัวหนังสือ/ภาพไม่ตรง/นามธรรม) · scoreboard · dodge · shoot · tumble · wrestle ·
          captain · champion · halftime · opponent · substitute (ไม่มีภาพที่สื่อท่า/บทบาทนั้นชัด หรือเต็มไปด้วยโลโก้)
        · tag ภาพคล้าย: baseball +look-alike-throw (คู่ pitch) · spoonful +look-alike-rice · banknote/tip/cash-register/credit-card +look-alike-pay · hockey/cheerleader +look-alike-team ·
          dartboard/archery +look-alike-target · canoe/raft/row +look-alike-paddle · snowboard/skiing/sled/snowshoes +look-alike-snow · penalty/goalkeeper/kickoff +look-alike-goal
        · ALL PASS 114,541 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 67) · lint + tsc ผ่าน · ตรวจด้วยแผ่นรวม c-e1, c-e2 · ตรวจ slug ที่มาทุกภาพแล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน (8 คำ) → แก้: tip.v2 ธนบัตรในกระเป๋าระหว่างส้อม-มีด (v1 ธนบัตรเบลอจนดูไม่ออก) · teaspoon.v2 ช้อนชาข้างแก้วกาแฟ ·
          hurdle.v3 ภาพเดิมแต่เบลอเฉพาะตัวหนังสือบนคานรั้ว (v1 แถบเบลอทับคานทั้งเส้น · ลองภาพใหม่แล้วต้องเบลอป้ายบนตัวนักกีฬาดูไม่ดี) ·
          sprint.v2 ผู้ชายออกตัววิ่ง (voice คืนเป็น male ตรง "my brother") · volley.v2 ผู้หญิงกระโดดตีวอลเลย์บอลชายหาด (voice คืนเป็น female ตรง "she") ·
          baseball.v2 ลูกเบสบอลในถุงมือบนหญ้า (v1 เสื้อมีตัวหนังสือ · แยกจาก pitch ชัดขึ้น) · carton, dribble → needsAi (ไม่มีภาพกล่องนมทั้งกล่อง / ผู้หญิงเลี้ยงลูก)
          · ข้อเสนอที่ทำ: takeout-box.v2 กล่องกระดาษใส่อาหาร · ไม่ทำ: hockey (ภาพเล่นจริงเป็นผู้ชาย แต่ประโยค "the girls") · kickoff (ไม่เจอภาพเขี่ยลูกกลางสนามที่ชัด)
          · ลบไฟล์ v1/v2 ที่ไม่ใช้ (ยังไม่เคย commit) · ALL PASS 114,541 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 69) · ภาพบันทึก 62/80
          · รอบ 2 ผ่าน · ข้อเสนอที่ทำ: ครอป volley.v2 เหลือช่วงบน (มือ ลูกบอล ตาข่าย) · ครอป teaspoon.v2 เหลือช้อน · เก็บไว้ทำตอนภาพ AI: tip (เงินวางบนโต๊ะ/ถาดบิล)
  - [x] 13.5.4f ภาพบท 051–054 + 056–059 (62/80 คำ · needsAi 18) — แชททดสอบผ่าน 2026-12-29 (รอบ 2 + แก้ข้อความ ไม่ต้องรอบ 3 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 051: collection เปลือกหอยในชาม · model-car รถเหลือง · bottle-cap ฝาขวดหลากสี · stamp-album สมุดแสตมป์ · crystal อเมทิสต์ม่วง · snow-globe · music-box ตุ๊กตาบัลเลต์ · toy-train รถไฟของเล่นใต้ต้นคริสต์มาส
        · 052: weave ผู้หญิงสานเสื่อ · design วาดแบบชุดกับแถบสี · film มือถือถ่ายคอนเสิร์ต · record เด็กหญิงร้องเพลงหน้าไมค์ · code เด็กชายเขียนโปรแกรม · juggle ผู้ชายโยนลูกบอล · mold มือปั้นดิน
        · 053: jigsaw-puzzle หลายมือต่อจิ๊กซอว์ · bird-feeder นกกินอาหารในถาด · microscope เด็กชายส่องกล้อง (voice → male · เบลอตัวหนังสือ) · sewing-machine ผู้หญิงเย็บจักร (เบลอยี่ห้อ) ·
          pottery แป้นหมุนปั้นแจกัน · calligraphy คุณตาเขียนพู่กัน (ตัวจีน) · houseplant ต้นไม้ในกระถาง · crossword มือเขียนอักษรไขว้ (ภาษากรีก) · drum-set ชุดกลอง
        · 054: bird-watching กล้องส่องทางไกลบนหนังสือนก (เบลอยี่ห้อ) · fishing-rod เด็กชายถือคันเบ็ด · rock-climbing ผู้หญิงปีนผนัง · binoculars มือถือกล้องส่องทางไกล · butterfly-net เด็กหญิงถือสวิง ·
          photography ผู้ชายถ่ายภาพ · drone โดรนเหนือชายหาด · metal-detector ผู้ชายเดินหาบนหาด · tree-house บ้านต้นไม้
        · 056: parents พ่อแม่อุ้มลูก · newborn ทารกยิ้ม · family-reunion ครอบครัวกินข้าวรอบโต๊ะ · grandson ยายกับหลานชาย · granddaughter ยายกับหลานสาว · great-grandma คุณยายสูงวัย · relatives ญาติหลายรุ่น · groom เจ้าบ่าว
        · 057: balcony ระเบียงดอกไม้ · doorstep กล่องพัสดุหน้าประตู · front-yard ชิงช้ายางในสนาม · gardener ผู้หญิงรดน้ำกุหลาบ (voice → female) · plumber ช่างซ่อมก๊อก · electrician ช่างปีนบันไดเสาไฟ · package กล่องบนพาเลต (เบลอฉลาก)
        · 058: earrings ต่างหู · necklace สร้อยมุก · bracelet มือใส่สร้อยข้อมือ · handbag ร้านกระเป๋า · baseball-cap หมวกแดง · hair-clip กิ๊บหลากสี · phone-case เคสหลากสี · hoodie ผู้ชายใส่ฮู้ดเทา
        · 059: tortoise เต่ายักษ์ · pony ม้าแคระขาว · ferret · hedgehog · collar แมวใส่ปลอกคอกระดิ่ง · doghouse หมาในบ้านหมา · birdcage กรงนกริมหน้าต่าง · litter-box แมวข้างกระบะทราย · scratching-post แมวบนคอนโด
        · needsAi: trading-card · action-figure (เป็นตัวละครมีลิขสิทธิ์) · carve · invent · assemble · ant-farm · scavenger-hunt · husband · wife · security-guard (ตัวหนังสือบนเสื้อ) · babysitter · dog-walker · briefcase · wristband · fish-tank
        · tag ภาพคล้าย: mold/pottery +clay · bird-watching/binoculars +binoculars · doorstep/package +box · newborn +baby · parents/family-reunion/relatives +family · grandson/granddaughter/great-grandma +grandma ·
          necklace/earrings/bracelet +jewelry · collar/litter-box/scratching-post +cat
        · ALL PASS 114,555 · check-dialogues-05 ผิด 0 · media:check ผิดพลาด 0 (needsAi 84) · lint + tsc ผ่าน · ตรวจด้วยแผ่นรวม c-f1, c-f2 · ตรวจ slug ที่มาทุกภาพแล้ว
        · แชททดสอบรอบ 1 ไม่ผ่าน → แก้: weave.v2 มือกำลังสานตะกร้า · phone-case.v2 เคสลายต่างๆ เรียงแถว (v1 มี iPhone/โลโก้) + ประโยค cats → fruit (คำศัพท์ + บทสนทนา 058 turn-7/8) ·
          bird-watching, hoodie, groom → needsAi (ภาพกล้องซ้ำกับ binoculars / คนคลุมฮู้ดน่ากลัว / เจ้าบ่าวไม่เด่น สีไม่ตรง) ·
          แก้ประโยคให้ตรงภาพ (en/th/คำอ่าน/คำตอบ): model-car red → yellow (คำศัพท์ + บทสนทนา 051 + เรื่องสั้น 051 ตัวเลือก Red → Yellow) · front-yard red swing → tire swing ·
          hair-clip star/moon → apple/flower · collar silver bell → blue bell (คำศัพท์ + เรื่องสั้น 059 ตัวเลือก)
          · ข้อเสนอที่ทำ: newborn.v2 ทารกแรกเกิดนอนหลับ · ไม่ทำ: package, litter-box, bird-feeder, stamp-album (ยังสื่อคำได้)
          · ลบไฟล์ v1 ที่ไม่ใช้ (ยังไม่เคย commit) · ALL PASS 114,555 · check-dialogues-05 ผิด 0 · check-lessons-05 ไม่ผ่าน 0 · media:check ผิดพลาด 0 (needsAi 87) · ภาพบันทึก 62/80
          · รอบ 2 ผ่าน · ข้อเสนอที่ทำ: hair-clip rolePlay "These hair clips look the same!" → "I found two hair clips!" (ตรงตัวเลือก apple/flower ที่หน้าตาต่างกัน)
  - [x] 13.5.4g ภาพบท 061–064 + 066–069 (77/80 คำ · needsAi 3) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · แก้ข้อความ/tag ตามข้อเสนอ ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 061: waterfall · canyon แม่น้ำโค้งในหุบผาแดง · cliff หน้าผาริมทะเล · valley บ้านในหุบเขา · volcano ลาวาพุ่ง · glacier · iceberg · summit ผู้หญิงชูแขนบนยอดเขา · boulder · pebble หินรูปหัวใจในมือ
        · 062: rainforest · mangrove · moss หินมีมอส · fern · pine-cone · wildflower · woodpecker · wolf หอน · raccoon · wild-boar
        · 063: pollution ปล่องควันโรงไฟฟ้า · plastic-straw · recycling-bin ภาพวาดถังแยกขวด/กระดาษ/กระป๋อง · compost เปลือกผลไม้ในกองปุ๋ย · plastic-bag ปลาทองในถุง · reusable-bag ถุงผ้าเขียว (เบลอตัวหนังสือ) · glass-jar โหลคุกกี้ (เบลอป้าย) · solar-panel · wind-turbine · seedling
        · 064: earthquake ถนนแยก · wildfire นักดับเพลิงกับไฟป่า · sand-dune อูฐบนเนินทราย · oasis · hot-spring ลิงแช่น้ำพุร้อน · swamp · cactus · bamboo · palm-tree มีมะพร้าว · orchid
        · 066: campsite เต็นท์ริมทะเลสาบ · cabin · canteen ภาพวาดกระติกทรงแบน · hiking-boots (เบลอยี่ห้อ) · walking-stick มือผู้สูงวัยจับไม้เท้า · firewood · headlamp (เบลอยี่ห้อ) · footprint รอยรองเท้า
        · 067: explorer ผู้ชายสวมหมวกในป่า · jaguar · toucan · python · tarantula · sloth · rope-bridge · ruins อยุธยา · tree-frog
        · 068: treasure-map · treasure-chest · shipwreck นักดำน้ำกับซากเรือ · anchor · gold-coin · jewel · spyglass รูปปั้นโจรสลัดส่องกล้อง · submarine · sea-monster · rowboat
        · 069: alien หัวเขียว · comet · meteor · crater · space-station · spacesuit · galaxy · mars · launch-pad · moon-rover
        · needsAi: bug-spray · ghost-story · quicksand
        · แก้ประโยคให้ตรงภาพ: pollution cars → factories · explorer "wears a hat in the jungle" · alien "has a big green head" · moon-rover six → four wheels
        · tag ภาพคล้าย: factory/pollution +factory · camel/sand-dune/oasis +desert · hiking-boots/walking-stick +hiking · octopus (S4)/sea-monster +octopus · moon-rover +space · gold-coin/treasure-chest +gold · volcano +fire · jewel/crystal +gem
        · ข้อเสนอที่ทำ: treasure-map "has red X marks" · alien ไทย "หัวสีเขียวขนาดใหญ่" · tag glass-jar +cookie · wildfire/firefighter +firefighter · hot-spring +monkey · plastic-bag/goldfish +fish
        · check-vocab-05 ALL PASS 114,569 · check-dialogues-05 ผิด 0 · check-lessons-05 ไม่ผ่าน 0 · media:check ผิดพลาด 0 · lint + tsc ผ่าน · ตรวจ slug ที่มาทุกภาพแล้ว
  - [x] 13.5.4h ภาพบท 071–074 + 076–079 (60/80 คำ · needsAi 20) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · 071: due-date ปฏิทินวงวันที่ · encyclopedia ชุดหนังสือปกหนัง · atlas · novel · picture-book เด็กชี้ภาพในหนังสือ · bean-bag สีแดง
        · 072: charity ภาพวาดมือหย่อนหัวใจลงโหล · community-garden · lemonade-stand (เบลอป้าย) · guide-dog ผู้ชายกับสุนัขนำทาง (voice → male) · sign-language · nursing-home ผู้ดูแลกอดคุณยาย
        · 073: handshake · thank-you-card การ์ดวาดหัวใจกับสีเทียน · gift-wrap กระดาษลายหัวใจแดง (เบลอป้าย)
        · 074: information-desk · wet-floor-sign (เบลอตัวหนังสือ เหลือรูปคนลื่น) · water-fountain · revolving-door · food-court (เบลอป้ายร้าน) · fitting-room · emergency-exit ป้ายเขียวคนวิ่ง
        · 076: password แม่กุญแจบนแล็ปท็อป · website ภาพวาดหน้าเว็บบนหลายจอ · app เด็กหญิงสองคนเล่นแท็บเล็ต · download · click · scroll (เบลอชื่อ) · delete รูปถังขยะ · cursor · icon
        · 077: smartphone · video-call · text-message · emoji · notification รูปกระดิ่ง · earbuds · selfie-stick · tripod · webcam (เบลอ)
        · 078: smartwatch · remote-control · game-console (เบลอยี่ห้อ) · controller · smart-speaker · power-bank (เบลอยี่ห้อ) · flash-drive · digital-camera · memory-card · walkie-talkie
        · 079: robot-arm · robot-vacuum · electric-car เสียบสายชาร์จ · charging-station (เบลอป้าย) · electric-scooter · engineer ผู้หญิงใส่หมวกนิรภัย (เบลอชื่อ) · satellite (เบลอ) · smart-glasses · flying-car · hologram กวางเรืองแสง
        · needsAi: library-card · audiobook · quiet-zone · book-cart · donate · food-bank · handrail · priority-seat · apologize · forgive · interrupt · permission · favor · compliment · take-turns · lost-and-found · ticket-counter · mall-map · screenshot · voice-message
        · แก้ประโยคให้ตรงภาพ: nursing-home Grandpa → Grandma · hologram dinosaur → deer
        · tag ภาพคล้าย: charging-station +car · emergency-exit/fitting-room +door · information-desk/receptionist +reception · password +key · thank-you-card +crayon · nursing-home +affection · water-fountain +sink · app +computer · community-garden +sprout · webcam +camera · smartwatch/earbuds +phone · robot-arm +tools
        · แชททดสอบรอบ 1 ไม่ผ่าน (โลโก้/ตัวหนังสือเหลือ) → เบลอเพิ่ม: game-console จอย · food-court ป้ายร้าน · remote-control MENU · digital-camera ยี่ห้อ
          · ข้อเสนอที่ทำ: due-date ประโยค "The due date is June 30." ตรงวันที่วง + เบลอ August · text-message.v2 ภาพวาดจอมือถือมีกล่องข้อความ (v1 จอว่าง ลบแล้ว ยังไม่เคย commit) · ไม่ทำ: encyclopedia (ภาษาโปแลนด์)
        · check-vocab-05 ALL PASS 114,588 · check-dialogues-05 ผิด 0 · check-lessons-05 ไม่ผ่าน 0 · media:check ผิดพลาด 0 (needsAi 109) · lint + tsc ผ่าน · ตรวจ slug ที่มาแล้ว
        · ภาพ Pixabay ของ Stage 5 ครบทุกบทสอนแล้ว → ต่อไป: ภาพ AI ที่ค้าง + ข้อเสนอค้าง (โค้ด/คำลงท้าย) ก่อนเสียง 13.5.5
  - [x] 13.5.4i แก้โค้ดจากข้อเสนอค้าง 2 เรื่อง (กล่องตัวช่วย Story Quiz · ตัวหลอกเกมเติมคำ) — แชททดสอบผ่าน 2026-12-30 (รอบ 3 · บัญชีจริงไม่ได้เขียน)
        · Story Quiz: กล่องตัวช่วยย้ายไปใต้ตัวเลือก (ตอบผิดแล้วตัวเลือกไม่ขยับ) + เลื่อนให้เห็นกล่องเหนือแถบผล · ค้างไว้ตอนตอบถูก กันหน้าหดแล้วกระโดด
        · เติมคำ: ตัวหลอกชนิดคำเดียวกันก่อน แล้วบท/หมวดเดียวกันก่อน (pickWordDistractors · VocabCardData เพิ่ม lesson, topic = tag แรกที่ไม่ใช่ look-alike)
        · แชททดสอบรอบ 1 ไม่ผ่านข้อ 7 (ตัวหลอกที่ถูกได้ด้วย: buffet/salad bar, film/record …) → ไล่อ่านประโยค S5 ทั้ง 640 คำ เพิ่ม tag fill-clash-<กลุ่ม> 64 กลุ่ม
          (ใช้เฉพาะเกมเติมคำ เกมรูปไม่ใช้ · คำใหม่ที่ความหมายใกล้กันให้ใส่ tag นี้) · พหูพจน์ผิดหลักแก้แล้ว (firewoods, wolfs, oasises …) · scroll-mb เพิ่มสำหรับจอกว้าง
        · รอบ 2 ไม่ผ่านข้อ 2 (คู่ที่ถูกได้ทั้งคู่ ส่วนใหญ่คำที่ยังไม่มีรูป) → คำไม่มีรูปแสดงคำแปลไทยของประโยคตั้งแต่แรก · เพิ่มกลุ่ม fill-clash ตามรายการ ·
          แก้ประโยค pharmacy, police-station, bug-spray, recital (ไวโอลินตรงรูป)
        · จำลองซ้ำ S5 12,800 ข้อ: คู่ต้องห้ามออกด้วยกัน 0 · ตัวหลอกครบทุกข้อ · S4 ไม่ต้องไล่ (เกมเติมคำ minStage 5)
        · จำลองทุกคำ S4 + S5 (1,280 ข้อ): ตัวหลอกครบ 3 ทุกข้อ · บท/หมวดเดียวกัน S5 99% S4 94% · lint + tsc ผ่าน
        · ข้อเสนอค้าง (ทำเมื่อแตะ sentence-tools.ts ครั้งหน้า): ตัวหลอกพหูพจน์ clownfishes → clownfish · mouthwash ไม่เติม es
        · ค้าง (ขั้นถัดไป): คำลงท้าย ครับ/ค่ะ ของผู้เรียนในบทสนทนา 071, 072, 074 และ find-the-platform
  - [x] 13.5.4j คำลงท้ายผู้เรียนสลับเพศ (071, 072, 074 + find-the-platform) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · คำแปลไทยของผู้เรียนเป็นกลาง (ฉัน · ไม่มี ครับ/ค่ะ) เหมือนบทสนทนาส่วนใหญ่ของเว็บ · แก้ที่ phrase การ์ด S5 16 ใบ + บทสนทนาที่ใช้ประโยคเดียวกัน (รวม 041, 073, 075) · อังกฤษ/คำอ่านไม่เปลี่ยน
        · คำพูดตัวละคร (วอลเตอร์ เคน) ยังใช้ ครับ ตามเดิม · การ์ดใหม่ให้ใช้คำแปลกลางแบบนี้ (Excuse me = ขอโทษที่รบกวน · I'm sorry = ขอโทษนะ)
        · check-vocab-05, check-lessons-05, check-dialogues-05 ผ่าน · lint + tsc ผ่าน
  - 13.5.4k–p ภาพ AI Stage 5 (Gemini · ภาพถ่ายสมจริง · ผู้ใช้สร้าง → npm run image:import-ai) — 6 ชุด 109 คำ: k บท 001–016 (18) · l 018–032 (18) · m 033–043 (18) · n 043–052 (18) · o 052–067 (18) · p 071–077 (19)
        · prompt ทั้ง 109 ภาพ: scratchpad 610760650798/ai-prompts-s5.md (เพศคนหลักตรง voice เดิม · ไม่มีตัวหนังสือ)
  - [x] 13.5.4k ภาพ AI ชุด 1 บท 001–016 (17/18 คำ · Gemini) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · dictionary, name-tag (ป้ายรูปไดโนเสาร์), underline, memorize, pronounce, subtract (แอปเปิล 2+3), multiply (บล็อก 2×4), teachers-lounge, magic-trick, organize, planetarium, pillow-fight, scrapbook, carsick, neck-pillow, humid, weather-map
        · เบลอ: underline ตัวอักษรในสมุด · teachers-lounge ยี่ห้อเครื่องชงกาแฟ · scrapbook ลายคล้ายตัวหนังสือ · ครอป: humid, planetarium · เพศตรง voice เดิมทุกคำ
        · tag ภาพคล้าย: weather-map +tv · neck-pillow/carsick +car · pillow-fight +bed · planetarium +star · organize +toy · multiply +block · subtract +apple · pronounce +yell +teacher · name-tag +dinosaur
        · แชททดสอบรอบ 1: ภาพผ่าน 17 คำ · ไม่ผ่านข้อภาพคล้ายกับคำ Stage ก่อน → เพิ่ม tag 44 จุด (S1–S5 · ใหม่: badge, map, sort-toys, magic, chat, pajamas, feather, glue) · underline เบลอใหม่ให้เหลือลายบรรทัดจาง
        · ค้าง: tray-table ภาพแรกเป็นโต๊ะติดผนังรถไฟ ไม่ใช่โต๊ะพับหลังเบาะ → ขอผู้ใช้สร้างใหม่ (รวมกับชุดถัดไปได้) · needsAi 92
  - [x] 13.5.4l ภาพ AI ชุด 2 บท 018–032 (18/18 คำ · Gemini) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · musical-chairs, science-fair (ภูเขาไฟจำลอง), bake-sale, sore-throat, earache, bruise, blister, nosebleed, cast, pharmacy, ointment, eye-drops, ice-pack, screen-time (แท็บเล็ต + นาฬิกาทราย), mouthwash, coupon (รูปคุกกี้), sugar-packet, buzzer
        · ครอป bruise เหลือเข่า · เบลอป้ายเครื่องชงกาแฟ (coupon), ขีดบีกเกอร์ + ป้ายหลังห้อง (science-fair) · เพศตรง voice เดิมทุกคำ
        · แชททดสอบรอบ 1: ภาพผ่าน 18 คำ · ไม่ผ่านข้อภาพคล้าย → เพิ่ม tag look-alike-<id ภาพ> ให้ครบทุกคู่ในรายการ (ชัดเจน + ก้ำกึ่ง)
        · tag ภาพคล้าย 55 จุด (S1–S5 ทำพร้อมนำเข้า · ใหม่: button, arm-cast, tissue, ear, stand) · needsAi 74 · ค้าง: tray-table
  - [x] 13.5.4m ภาพ AI ชุด 3 บท 033–043 + tray-table (19/19 คำ · Gemini) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · tray-table (โต๊ะพับหลังเบาะรถไฟ), umbrella-stand, nickname, address, phone-number, police-station, hardware-store, pet-shop, community-center, manhole, opposite, around, across (สะพานข้ามแม่น้ำไปตลาด), north, south, west, reservation, fish-sauce, discount (ป้ายรูปกรรไกรตัดเหรียญ)
        · ครอป across, south, opposite ให้คนใหญ่ขึ้น · เบลอกล่องของเล่น/ป้ายเล็ก (discount, pet-shop, hardware-store, tray-table, manhole) · west หมุนเข็มทิศให้ชี้ซ้าย-ขวา (หันหน้าไปทางตะวันตก) · เพศตรง voice เดิมทุกคำ
        · tag ภาพคล้าย look-alike-<id ภาพ> 299 จุด (S1–S5 · รอบ 1 ไม่ผ่านเพราะขาดบางคู่ เช่น opposite กับ across → เพิ่ม 52) · needsAi 55 · ชุด 4–6 (n–p) พักไว้ก่อน รอโควตา Gemini ของผู้ใช้
  - [x] 13.5.4n–o ภาพ AI ชุด 4–5 บท 043–067 (35/36 คำ · Gemini · รวม 2 ชุดเป็นขั้นเดียว) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เพิ่ม tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · total, carton, tablespoon, plenty, scoreboard (คะแนนเป็นจุดสี), dribble, dodge, shoot, tumble, wrestle, captain, champion, halftime, opponent, substitute, trading-card, action-figure, carve ·
          invent, ant-farm, bird-watching, scavenger-hunt, husband, wife, groom, security-guard, babysitter, dog-walker, briefcase, hoodie, wristband, fish-tank, bug-spray, ghost-story, quicksand
        · ครอป opponent, scavenger-hunt (แถบเทาด้านล่างจากภาพโหลดไม่ครบ) · เบลอ husband (เบียร์/ขวด), babysitter (บาร์โค้ด) · เพศตรง voice เดิมทุกคำ
        · dribble: ภาพเป็นกรวย → แก้ประโยค/roleplay + บทสนทนา 047 turn 1–2 เป็น past the cones · สร้างเสียงใหม่ 5 ไฟล์ (.v2) ลบไฟล์เดิม · เรื่องสั้น 047 ไม่แก้ (แม็กซ์เลี้ยงผ่านผู้เล่น 2 คน)
        · tablespoon: ภาพเป็นแป้ง ประโยคเป็นน้ำตาล → คงประโยคไว้ (ผูกกับเรื่องสั้น + คำถาม และ 2 ช้อนโต๊ะสมเหตุผลกับน้ำตาล)
        · tag ภาพคล้าย 135 จุด (S1–S5 · กลุ่มใหม่ เช่น soccer, trophy, camp-tent, jungle-explorer, forest-walk)
        · แชททดสอบรอบ 1: ภาพผ่าน 35 คำ · เพิ่ม tag คู่ที่ขาด 20+ คู่ (เช่น opponent–principal, security-guard–police-officer, total–overcharge)
        · ของเดิมที่แชททดสอบเจอ → แก้ในขั้น 13.5.4p: self-care/tie.v4.webp แถบล่าง 77px เสีย (สแกนครบ 2,456 ภาพ เจอภาพเดียว)
        · ค้าง: assemble (โต๊ะมีขาชี้ขึ้นเหนือหน้าโต๊ะ) → ขอผู้ใช้สร้างใหม่รวมกับชุด 6 · needsAi 31 (S5 20 · S6 11) · prompt ชุด 4–7: Downloads/ai-prompts-sets-4-7.html
  - [x] 13.5.4p ภาพ AI ชุด 6 + assemble (S5 20 คำ) + ชุด 7 (S6 11 คำ บท 001–009) + แก้ภาพ tie — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เพิ่ม tag ไม่ต้องรอบ 2 · media:check ผิดพลาด 0 · บัญชีจริงไม่ได้เขียน)
        · แชททดสอบรอบ 1: ภาพผ่าน 31 คำ + tie · เพิ่ม tag คู่ที่ขาดครบทั้งรายการหลักและรอง
        · S5: library-card, audiobook, quiet-zone, book-cart, donate, food-bank, priority-seat, apologize, forgive, interrupt, permission, favor, compliment, take-turns, lost-and-found, ticket-counter, mall-map, screenshot, voice-message, assemble
        · S6: introduce, last-name, translate, host-family, allergic, recommend, kids-menu, complain, undercooked, stale, soggy
        · เพศตรง voice เดิมทุกคำ · ไม่แก้ประโยค/เสียง · tie.v5 = ครอปแถบเสียของ v4 ออก
        · ผู้ใช้ใช้เว็บคนเดียว → ไม่ขอทำภาพใหม่ด้วยเหตุผลว่าไม่เหมาะกับเด็ก (audiobook ไม่คาดเข็มขัด ใช้ได้)
        · tag ภาพคล้าย 182 จุด (S1–S6) · handrail เคยหลุดจาก needsAi → ใส่กลับ (Pixabay ไม่มีภาพมือจับราวที่ดี · รอผู้ใช้สร้าง) · ภาพ S5 639/640 · ถัดไป: handrail → ปิด Stage 5 (predeploy)
  - [x] 13.5.6 ปิด Stage 5: ภาพ handrail (AI · คำสุดท้าย) + npm run predeploy — แชททดสอบผ่าน 2026-12-31 (รอบ 1 · บัญชีจริง: ตัวจับเวลาเรียนอาจเพิ่มไม่กี่วินาที)
        · handrail → safety/handrail.webp · tag look-alike-handrail 11 คำ (stairs, step, railing, grandma ฯลฯ) · needsAi ว่าง · ภาพ S5 640/640 · เสียง S5 dry-run ต้องสร้าง 0
        · predeploy ✅ 13 ❌ 0 "push ได้" (2 นาที 27 วิ) · npm audit moderate 2 (ไม่ขวาง)
  - [x] 13.5.5 สร้างเสียง Stage 5 ครบ (5,638 + cafe/the-usual 9 ไฟล์ · Kokoro CPU) + ระบบเสียงเรื่องสั้น Story Quiz — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · `npm run audio:generate -- --stage 5`: คำศัพท์ 640 คำ × 7 = 4,480 (รวมประโยคตัวละคร roleplay 640) · บทสนทนาบทเรียน 80 บท 720 · สถานที่ 6 หัวข้อ 54 ·
          เรื่องสั้น 64 บท × 6 ประโยค = 384 (ใหม่)
        · โค้ดเสียงเรื่องสั้น: story-audio-fields.ts (ใส่ field audio ลงไฟล์บทเรียนแบบแก้ข้อความ ไม่จัดรูปแบบไฟล์ใหม่) · lesson.schema.ts (path ต้องตรง audio/stories/<stage>/<lesson>/<n>.mp3) ·
          audio-plan.ts planStoryAudio · generate-audio.ts · check-assets.ts (ตรวจ schema บทเรียน + เตือนเรื่องสั้นที่เสียงไม่ครบ) · หน้า Story Quiz เล่น sentence.audio อยู่แล้ว ไม่ต้องแก้
        · ผู้เล่าเสียงเดียวทั้งเรื่อง: บทเลขคี่ female-main · บทเลขคู่ male-main · ความเร็วปกติ (เพิ่มกฎใน spec "เสียง (TTS)")
        · ปรับเสียงแบบ 13.4.5: คำเดี่ยว 1,280 ไฟล์ volume -1.2 dB · ไฟล์อื่น 69 ไฟล์ที่ peak > -1 dBFS → alimiter 0.6 (ferret, dining-car, toothache, food-court ตั้ง limiter แยก)
        · ผลวัด 5,638 ไฟล์: คำเดี่ยว ค่ากลาง -18.2 · อื่นๆ -16.2 ถึง -16.4 LUFS (= S3/S4) · peak สูงสุด -1.0 dBFS
        · ตรวจ: dry-run ต้องสร้าง 0 · media:check ผิดพลาด 0 คำเตือน 156 · check-vocab-05 114,768 / lessons 8,028 / dialogues 10,984 ไม่ผ่าน 0 · tsc + lint ผ่าน
        · เครื่องมือ scratchpad 610760650798: measure-all.mjs · adjust5.mjs (ต้นฉบับใน orig5/) · fix5.tsv · final5.tsv
        · แชททดสอบรอบ 1: ผ่าน (ตรวจครบ 5,638 ไฟล์ · เล่นบท 001, 068, 046 + find-the-platform) · แก้หลังรอบ 1: phrases/slow/headache peak -0.985 → -3.7 dBFS (limiter 0.55) ·
          cafe/the-usual ไม่มีเสียง (ไม่มี minStage → --stage 5 ไม่นับ) → รันแบบไม่ใส่ --stage สร้างเพิ่ม 9 ไฟล์ · dry-run ทุก stage ต้องสร้าง 0 (มีครบ 18,402) ·
          ก่อนปิดขั้นเสียงของทุก stage ให้ dry-run แบบไม่ใส่ --stage ด้วย ·
          ยังไม่มีใครฟังการออกเสียงด้วยหู — ให้ผู้ใช้สุ่มฟังชื่อเฉพาะ/คำทับศัพท์ (Ploy, panini)
        · ถัดไป: ภาพ AI ชุด 4–6 (13.5.4n–p · 2026-12-31 เพราะโควตา Gemini หมด · ถ้าภาพบังคับแก้ประโยค ต้องสร้างเสียงประโยคนั้นใหม่) → ปิด Stage 5 (predeploy)
- [ ] 13.6 Stage 6 Grade School – สนทนาชีวิตจริง (เริ่ม 2026-12-30 · ผู้ใช้ยืนยันเริ่มก่อนปิด Stage 5 ระหว่างรอภาพ AI ชุด 4–6 · ผู้ใช้เลือก: อ่านป้าย/เมนู/แชททุกบทสอน · บทละ 10 คำ)
  แนวสอน: 80 บท = 64 บทสอน × 10 คำ (640 คำ · เป้า spec ~600) + บททบทวน 16 (ทุก 5 บท) · 16 หน่วย หน่วยละ 1 สถานการณ์ + 1 ชุดประโยคใช้งาน ·
  ทักษะครบ 4 ทุกบท · การ์ด = คำ + ภาพ + phrase (ประโยคใช้จริงในสถานการณ์ 6–12 คำ) + rolePlay ทุกคำ (ตัวละครพูดก่อน → ผู้เรียนตอบ) ·
  reading (field ใหม่ในไฟล์บทสอน แทน story) = ของจริงให้อ่าน 1 ชิ้น (ป้าย เมนู ตั๋ว แชท ประกาศ ฉลาก ตาราง แบบฟอร์ม) ใช้คำของบท ≥ 5 คำ + คำถามเลือกตอบ 3 ข้อ → เกม Read the Situation
  แผน 16 หน่วย (ร่าง — ปรับได้ตอนทำคำศัพท์ · คำใหม่ห้ามซ้ำ S1–5 จึงใช้คำเฉพาะทางกว่าเดิมในเรื่องที่เคยเรียน):
  001–005 ทำความรู้จักและแนะนำตัว · 006–010 ร้านอาหาร (จอง ถามส่วนผสม แจ้งปัญหา · restaurant speak S6) ·
  011–015 ถามทางและเดินทางในเมือง (station speak S6) · 016–020 ซื้อเสื้อผ้าและของใช้ (ไซซ์ ลอง คืน ต่อราคา) ·
  021–025 หาหมอและบอกอาการ (hospital speak S6) · 026–030 สนามบินและขึ้นเครื่อง (airport-hotel ปลดล็อก S6) ·
  031–035 โรงแรมและที่พัก · 036–040 ธนาคารและไปรษณีย์ (bank-post ปลดล็อก S6) ·
  041–045 งานกลุ่มและนำเสนอหน้าชั้น (school-project) · 046–050 นัดหมาย เวลา ชวนและปฏิเสธ ·
  051–055 โทรศัพท์ ข้อความ และออนไลน์อย่างปลอดภัย · 056–060 เหตุฉุกเฉินและขอความช่วยเหลือ ·
  061–065 อาชีพและที่ทำงาน (office ปลดล็อก S6) · 066–070 ในครัวและทำตามขั้นตอน · 071–075 งานเทศกาลและวัฒนธรรม · 076–080 ทบทวนทุกสถานการณ์ + เตรียมขึ้น Stage 7
  ลำดับงาน: 13.6.0 โค้ด (a field reading + เกม Read the Situation — ขั้นเสี่ยง schema รอผู้ใช้ tag before-13.6.0 · b เกม Answer the Question: พูดหรือพิมพ์ตอบคำถาม ใช้ rolePlay ของการ์ด) →
  13.6.1 คำศัพท์ (a–d ขั้นละ 20 บท) → 13.6.2 บทเรียน + reading → 13.6.3 บทสนทนา + สถานที่ 6 หัวข้อ (flight-check-in · hotel-check-in · send-a-parcel · exchange-money · introduce-yourself · school-project) →
  13.6.4 ภาพ → 13.6.5 เสียง → ปิด stage (predeploy) · Stage 5 ที่ค้าง (ภาพ 13.5.4n–p + predeploy) แทรกเมื่อผู้ใช้ส่งภาพ
  เกม S6 ที่มีแล้ว: dictation + เกม S5 · Role-play Dialogue = บทสนทนาของบท · ขาด read-the-situation, answer-the-question
  - [x] 13.6.0a field reading + เกม Read the Situation (ขั้นเสี่ยง schema — ผู้ใช้ tag before-13.6.0 แล้ว) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · lesson.schema.ts: reading (ไม่บังคับ) = kind (sign menu ticket chat notice label schedule form note) + title + lines 4–8 {en, th, thaiPhonetic, detail? (ราคา/เวลา ทางขวา), from?/mine? (แชท)} + questions 3 (แบบเดียวกับ story)
          ตรวจ: เฉพาะบทสอน · Stage ≥ 6 (READING_MIN_STAGE) · มีได้อย่างเดียว story หรือ reading · chat ต้องมี from ทุกบรรทัด · กฎคำถามใช้ร่วมกับ story (textQuestionProblems)
        · โครงคำถามของ Story Quiz ย้ายไป games/shared/text-quiz.tsx ใช้ร่วม 2 เกม (หน้าตา/พฤติกรรม Story Quiz เดิม) · games/read-the-situation/ (reading-item.tsx วาดตามชนิด)
        · registry read-the-situation (READ, minStage 6 · ไม่อยู่ใน PLAYABLE เหมือน story-quiz) · planLessonGames(…, {story, reading}) เล่นท้ายเกมของบท · server ตรวจคำตอบ = คำของคำถามใน reading · i18n th/en
        · /dev/ui-preview "ลองเกมจริง" → อ่านสถานการณ์: ตัวอย่าง 4 แบบ (บทที่ 1 เมนู · 2 แชท · 3 ป้าย · 4 ข้อความ · วนซ้ำ)
        · ตรวจ: schema 23 กรณี (ถูก 4 ชนิดผ่าน ผิด 15 ล้มตรงเหตุ) · บท S5 8,028 เคสผ่าน · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · ยังไม่มีบท S6 → ทดสอบบันทึกผลจริงใน 13.6.2
        · ข้อเสนอแชททดสอบ → ทำใน 13.6.0b: (1) เมนู: ชื่อยาวดันราคาตกบรรทัด → ชื่อตัดบรรทัดเอง ราคาอยู่ขวาบรรทัดแรก (ไม่ใช่ป้าย) · (2) schema: chat ต้องมี mine อย่างน้อย 1 บรรทัด
  - [x] 13.6.0b เกม Answer the Question (พูดหรือพิมพ์ตอบคำถาม) + ข้อเสนอ 13.6.0a 2 ข้อ — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · games/answer-the-question/: ตัวละครพูด (rolePlay + ภาพ) → บอกคำที่ต้องใช้ → เลือกพูดหรือพิมพ์ (สลับได้ทุกข้อ · จำวิธีข้ามข้อ) · รับ phrase + acceptedAnswers ตรวจด้วย matchSpeech ทั้งสองวิธี
          พิมพ์: ผิด = คำแปลของคำตอบ · ผิดครบ 3 (รวมที่พูดผิด) = เฉลย · ตอบสั้น/คำตอบอื่น = แสดงประโยคเต็ม · พูด: กติกาเดิม · ไมค์ใช้ไม่ได้ = พิมพ์อย่างเดียว
        · registry answer-the-question (SPEAK+WRITE, minStage 6, ต้องมีภาพ + rolePlay) อยู่ใน PLAYABLE (หมุนเวียนในบท/มินิเกม) · ข้อผิดเข้าทบทวนแบบ SENTENCE
        · ช่องพิมพ์ประโยคย้ายไป games/shared/sentence-input.tsx ใช้ร่วมกับ Dictation · SpeechCheck +onAttempt (แจ้งทุกครั้งที่พูด)
        · fuzzy-match: รับคำย่อที่พิมพ์ไม่มี ' เพิ่ม (shouldnt, couldnt, youll …)
        · ข้อเสนอ 13.6.0a: เมนูราคาอยู่ขวาบรรทัดแรกเสมอ ชื่อยาวตัดบรรทัดเอง · schema chat ต้องมี mine ≥ 1
        · ตรวจ: คำตอบการ์ด S5 640 คำ 4,486 กรณี (เหลือ 1: พิมพ์ ill แทน I'll → แก้ในรอบ 2 เฉพาะโหมดพิมพ์ต้นประโยค) · schema 24 กรณี · check-vocab-05 / dialogues ผ่าน · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · แชททดสอบรอบ 1 ไม่ผ่าน 1: พูดผิดแล้วกดข้าม ยังสลับไปพิมพ์เฉลยได้ → ล็อกปุ่มสลับเมื่อข้าม (SpeechCheck onSkip) · ข้อเสนอที่ทำ: ครั้งที่ผิดนับรวมพูด+พิมพ์ 3 ครั้ง (priorAttempts) ·
          แสดงคำถามซ้ำติดช่องพิมพ์ (จอเล็ก) · พิมพ์ "Ill take" ต้นประโยค = I'll
  - [x] 13.6.1a คำศัพท์ Stage 6 บท 001–020 (160 คำ · บทสอน 16 × 10) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · content/vocab/06-grade-school.json: 001–004 แนะนำตัว · 006–009 ร้านอาหาร · 011–014 ถามทาง/เดินทาง/แท็กซี่/ในเมือง · 016–019 เสื้อผ้า/ของใช้/ของถูก/คืนของและจ่ายเงิน (ยังไม่มีบทเรียน/ภาพ/เสียง)
        · กติกา S6: phrase = ประโยคใช้จริงในสถานการณ์ของหน่วย 6–12 คำ ≤ 60 ตัวอักษร · rolePlay ทุกคำ · ไม่มี phonicsFocus · แต่ละบทประโยคสนทนา (I/you/we…) ≥ 5
        · fuzzy-match: พูดตรงกับคำตอบที่ยอมรับทุกคำ = ผ่านเสมอ (เดิม "No, it's a dead end." ไม่ผ่านเพราะนับ no เป็นกลับความหมาย แม้อยู่ใน acceptedAnswers) · พูดไม่ตรงยังเช็กกลับความหมายเหมือนเดิม
        · คำอ่าน friends ในการ์ด postcard + บทสนทนา S4 074 → เฟรนด์ส (ให้ตรงทั้งเว็บ)
        · แชททดสอบรอบ 1 ไม่ผ่าน 1: live music อ่าน ลิฟ → ไลฟ์ (ตัวตรวจแยก live กริยา/คุณศัพท์) · ข้อเสนอที่ทำ: rolePlay last name/born ถามตรงคำตอบ · คำอ่านทั้งเว็บ customer → คัส-เตอะ-เม่อร์ · any- → เอ-นี่- · forget → ฟอร์-เก็ท
        · ตรวจ: check-vocab-06 28,425 เคสผ่าน · คำตอบทุกการ์ด S1–6 พูดเองผ่าน 5,319 · vocab/lessons/dialogues S5 ผ่าน · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน = สื่อ S6 ที่ยังไม่มี) · tsc + eslint ผ่าน
  - [x] 13.6.1b คำศัพท์ Stage 6 บท 021–040 (160 คำ · บทสอน 16 × 10) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · 021–024 อาการ/พบหมอ/ร้านยา/พักฟื้น · 026–029 เช็กอินบิน/หาประตู/บนเครื่อง/ถึงต่างประเทศ · 031–034 เช็กอินโรงแรม/ในห้อง/ห้องมีปัญหา/ที่พักแบบต่างๆ · 036–039 ธนาคาร/เรื่องเงิน/ไปรษณีย์/รับส่งพัสดุ (ยังไม่มีบทเรียน/ภาพ/เสียง)
        · แก้เฉพาะ content/vocab/06-grade-school.json (เพิ่มท้ายไฟล์ · 160 คำแรกไม่เปลี่ยน) · กติกาเดียวกับ 13.6.1a
        · ตรวจ: check-vocab-06 56,893 เคสผ่าน · คำตอบทุกการ์ด S1–6 พูดเองผ่าน 5,959 · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน = สื่อ S6 ที่ยังไม่มี) · tsc + eslint ผ่าน
        · ข้อเสนอที่ทำหลังรอบ 1 (ข้อความล้วน ไม่ส่งรอบ 2): queue number → ticket number · shuttle อ่าน ชัด-เดิ้ล · ปรับ sender, round trip, roommate
        · เครื่องมือ scratchpad 152148988075/s6: gen-vocab-06.cjs + gen-vocab-06b-data.cjs · check-vocab-06.ts · exact.ts · phon/
  - [x] 13.6.1c คำศัพท์ Stage 6 บท 041–060 (160 คำ · บทสอน 16 × 10) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · 041–044 งานกลุ่ม/นำเสนอ/ข้อมูลและกราฟ/รับความเห็น · 046–049 นัดเวลา/ชวน/ตอบรับ-ปฏิเสธ/มาสาย · 051–054 โทรศัพท์/ข้อความ/ปลอดภัยออนไลน์/เรียนออนไลน์ · 056–059 ขอความช่วยเหลือ/ไฟไหม้/ของหาย-ขโมย/ภัยธรรมชาติ
        · แก้เฉพาะ content/vocab/06-grade-school.json (เพิ่มท้ายไฟล์) · tag ภาพคล้ายใหม่: look-alike-chart, look-alike-fire-gear
        · ตรวจ: check-vocab-06 85,389 เคส · คำตอบทุกการ์ด S1–6 พูดเอง 6,599 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · แชททดสอบรอบ 1 ไม่ผ่าน 2: batteries อ่านไม่ตรงทั้งเว็บ → แบท-เทอ-รี่ส์ · burn แปลว่าแช่น้ำเย็น → น้ำไหลผ่านที่ไม่เย็นจัด · ทำข้อเสนอ 5 ข้อ + group's กรุ๊ปส์ · check-phonetics ไม่จับรูปพหูพจน์/'s → รัน plural.cjs ด้วยทุกชุด
        · เครื่องมือ scratchpad 152148988075/s6: gen-vocab-06c-data.cjs · check-all.sh (สร้าง + ตรวจทั้งหมดพร้อมกัน)
  - [x] 13.6.1d คำศัพท์ Stage 6 บท 061–080 (160 คำ · บทสอน 16 × 10 · ครบ 640 คำของ Stage 6) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · 061–064 อาชีพ/สมัครงาน/ออฟฟิศ/ธุรกิจเล็กๆ · 066–069 อุปกรณ์ครัว/ทำตามสูตร/เครื่องปรุง/มื้อเย็น · 071–074 เทศกาลโลก/เทศกาลไทย/วัฒนธรรม/วันพิเศษ · 076–079 ความรู้สึก/แก้ปัญหา/เป้าหมาย/ลาชั้นประถม
        · แก้เฉพาะ content/vocab/06-grade-school.json (เพิ่มท้ายไฟล์) · ใช้ตัวละคร boss-linda, coworker-ryan ครั้งแรก (บท 062–063)
        · ตรวจ: check-vocab-06 113,908 เคส · คำตอบทุกการ์ด S1–6 พูดเอง 7,239 · คำอ่าน 0/0 + plural.cjs · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6: gen-vocab-06d-data.cjs · plural.cjs (รูปคำ s/ed/ing อ่านไม่ตรงคำหลัก)
        · แชททดสอบรอบ 1 ไม่ผ่าน 2: wedding dress ตอบไม่ตรงผู้พูด · Loy Krathong ลอยกระทงไม่ใช่เทียน → แก้แล้ว + ข้อเสนอ IPA factory, tense earn/work from home, cutting → คัท-ทิ่ง (รวมบทสนทนา S2 016)
        · ค้างไว้ทำในขั้นที่แตะโค้ด (13.6.2): matchSpeech ไม่รับคำพ้องเสียง/ชื่อไทยสะกดต่าง → เพิ่มในตารางคำพ้องเสียง: sell=cell, dough=doe, pray=prey, Loy Krathong=loi krathong/loy kratong, Muay Thai=moy thai
        · ถัดไป: 13.6.2 บทเรียน + reading ของ Stage 6
  - [x] 13.6.2a ระบบฟังรับคำพ้องเสียง + ชื่อไทยสะกดต่าง (โค้ด) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · fuzzy-match.ts: ตารางคำพ้องเสียงอเมริกันของคำการ์ดทุก Stage (sell/cell, week/weak, hair/hare …) · Loy Krathong / Muay Thai / Songkran หลายตัวสะกด · พูด eye คำเดียวแล้วได้ "I" = ผ่าน
        · รูปคำ s/ed/ing ดูจากคำที่พูดจริง (isFormOf) → sea ← "seed", bee ← "bed" ไม่ผ่านแล้ว · oneway = one-way
        · เกมตอบคำถาม: พิมพ์คำพ้องเสียงผิดตัว (cell แทน sell) ยังผ่าน แต่โชว์ประโยคที่สะกดถูก (normalizeSpelling)
        · ไม่รับโดยตั้งใจ (เสียงไม่เท่ากัน): red/read, tire/tier, ferry/fairy, colander/calendar
        · ตรวจ: เทียบโค้ดเก่า/ใหม่ 336,715 คู่คำ + 23,165 ประโยค ไม่มีคำที่เคยผ่านแล้วไม่ผ่าน · เคสต้องผ่าน/ต้องไม่ผ่าน 26 · คำตอบทุกการ์ด 7,239 · check-vocab-06 113,908 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6: homo.ts · neg.ts · diff.ts (เทียบกับ fuzzy-old.ts)
        · รอบ 1 ผ่าน + ทำข้อเสนอ 2: pear ← pairs ผ่าน · knot → not เฉพาะพูดคำเดียว (ในประโยคกลายเป็นคำปฏิเสธ)
        · ถัดไป: 13.6.2b บทเรียน + reading บท 001–020
  - [x] 13.6.2b บทเรียน + reading Stage 6 บท 001–020 (บทสอน 16 · ทบทวน 4) — แชททดสอบผ่าน 2026-12-30 (รอบ 3 · บัญชีจริงไม่ได้เขียน)
        · content/lessons/06-grade-school/ 001–020: 8 นาที · 4 ทักษะ · บทสอน 10 คำ + reading 5–8 บรรทัด + คำถาม 3 ข้อ · บททบทวน 40 คำ
        · reading: แบบฟอร์ม 1 · แชท 3 · ประกาศ 2 · ข้อความ 4 · ฉลาก 1 · เมนู 1 · ตารางเวลา 1 · ป้าย 2 · ตั๋ว 1 (ตัวเลขอยู่ใน detail)
        · เกมต่อหน่วย: บท 1 ตอบคำถาม · 2 ฟังแล้วพิมพ์ · 3 Mini Role-play · 4 เติมคำ (หน่วยคี่) / เรียงประโยค (หน่วยคู่) · ทบทวน ตอบคำถาม + ฟังแล้วพิมพ์ · ท้ายบทสอน = อ่านสถานการณ์
          ยังไม่มีภาพ/เสียง S6 → ตอนนี้เล่นได้เฉพาะ เติมคำ เรียงประโยค อ่านสถานการณ์ (เกมอื่นเปิดเองหลัง 13.6.4–5)
        · ตรวจ: check-lessons-06 2,142 เคส · คำอ่าน 0/0 (รวม reading) · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6l: gen-lessons-06.mjs · data-a.mjs · check-lessons-06.ts · manual-ph.json
        · แชททดสอบรอบ 1 ไม่ผ่าน 1: เกมฟังแล้วพิมพ์ (dictation) ค้างหน้าว่างเมื่อไม่มีเสียง → registry เพิ่ม needsAudio (ข้ามเกม/ข้ามคำที่ไม่มีเสียง · server ใช้กติกาเดียวกัน) + ทำข้อเสนอข้อความ 4 ข้อ
        · รอบ 2 ไม่ผ่าน 1: ตัวกรองเช็กเสียงประโยคฝึก แต่เกมเล่นเสียงประโยคตัวอย่าง → needsAudio ชนิดใหม่ "example" (= audio.sentence) · บท/server/มินิเกมใช้ neededAudio() ตัวเดียวกัน
        · ถัดไป: 13.6.2c บท 021–040
  - [x] 13.6.2c บทเรียน + reading Stage 6 บท 021–040 (บทสอน 16 · ทบทวน 4) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · 021–024 หาหมอ/ร้านขายยา/โรงพยาบาล · 026–029 สนามบิน/เครื่องบิน/เข้าเมือง · 031–034 โรงแรม/ที่พัก · 036–039 ธนาคาร/เงิน/ไปรษณีย์ (เฉพาะไฟล์บทใหม่ ไม่แตะโค้ด)
        · reading: แชท 2 · แบบฟอร์ม 2 · ฉลาก 2 · ประกาศ 2 · ป้าย 2 · ข้อความ 3 · ตั๋ว 1 · ตารางเวลา 1 · เมนู 1 · เกมต่อหน่วยแบบเดียวกับ 13.6.2b
        · ตรวจ: check-lessons-06 (40 บท) 4,274 เคส · แผนเกมจำลองเสียงขาด 864 เคส · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6l: data-b.mjs (รัน gen ด้วย data-a + data-b)
        · ทำข้อเสนอ 5 ข้อ (ข้อความ): ชื่อ Lily = "ลิลลี่" ทั้ง S6 (รวม 003, 014, 016 + vocab 1 จุด) · ครอบครัวเดียวกัน = Emma Tom Lily Max Rose Joe (Noah/Leo/Mali เป็นเพื่อน) · 024 visitors · 027 Delayed · 029 Date of arrival · 033 คำถามพนักงาน
        · ถัดไป: 13.6.2d บท 041–060
  - [x] 13.6.2d บทเรียน + reading Stage 6 บท 041–060 (บทสอน 16 · ทบทวน 4) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · บัญชีจริงไม่ได้บันทึกผลบท/XP)
        · 041–044 งานกลุ่ม/นำเสนอ/กราฟ/คำแนะนำ · 046–049 นัดหมาย/ชวน/ตอบรับ-ปฏิเสธ/มาสาย · 051–054 โทรศัพท์/แชท/ปลอดภัยออนไลน์/เรียนออนไลน์ · 056–059 ฉุกเฉิน/ไฟไหม้/ของหาย/ภัยธรรมชาติ (เฉพาะไฟล์บทใหม่ ไม่แตะโค้ด)
        · reading: แบบฟอร์ม 2 · ข้อความ 2 · ประกาศ 4 · ตารางเวลา 2 · ตั๋ว 1 · แชท 2 · ป้าย 2 · ฉลาก 1 · เกมต่อหน่วยแบบเดียวกับ 13.6.2b · เบอร์จริงของไทย: 1669 (กู้ชีพ) 1784 (ปภ.)
        · ตรวจ: check-lessons-06 (60 บท) 6,402 เคส · แผนเกมจำลองเสียงขาด 1,296 เคส · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6l: data-c.mjs (รัน gen ด้วย data-a + b + c)
        · ทำข้อเสนอ 5 ข้อ (ข้อความ): 056 น้ำอุณหภูมิห้อง + ยกเว้นอยู่ในที่อันตราย · 058 Tell Detective Lee · 049 ตัด "พรุ่งนี้" · คำถามไทย 056 ข้อ 2, 059 ข้อ 1
        · ถัดไป: 13.6.2e บท 061–080
  - [x] 13.6.2e บทเรียน + reading Stage 6 บท 061–080 (บทสอน 16 · ทบทวน 4 · ครบ 80 บทของ Stage 6) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · 061–064 อาชีพ/สมัครงาน/ออฟฟิศ/ธุรกิจเล็กๆ · 066–069 เครื่องครัว/สูตรอาหาร/เครื่องปรุง/มื้อเย็น · 071–074 เทศกาลโลก/เทศกาลไทย/วัฒนธรรม/วันพิเศษ · 076–079 ความรู้สึก/แก้ปัญหา/เป้าหมาย/ลาชั้นประถม (เฉพาะไฟล์บทใหม่ ไม่แตะโค้ด)
        · reading: แบบฟอร์ม 2 · ข้อความ 3 · ประกาศ 2 · ตารางเวลา 2 · ป้าย 2 · แชท 2 · เมนู 1 · ตั๋ว 1 · ฉลาก 1 · เกมต่อหน่วยแบบเดียวกับ 13.6.2b
        · ตรวจ: check-lessons-06 (80 บท) 8,534 เคส · แผนเกมจำลองเสียงขาด 1,728 เคส · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/s6l: data-d.mjs · verify.sh (gen + ตรวจทั้งหมดแบบขนาน)
        · ทำข้อเสนอ 4 ข้อ (ข้อความ): 064 พนักงาน · 068 คำถามข้อ 1 besides · 072 รดน้ำขอพรผู้ใหญ่ · 073 พญานาคแห่งทะเลสาบ
        · ถัดไป: 13.6.3 บทสนทนา + สถานที่ 6 หัวข้อ
  - 13.6.3 บทสนทนา Stage 6 — แบ่ง: a 001–020 · b 021–040 · c 041–060 · d 061–080 · e สถานที่ 6 หัวข้อ (flight-check-in · hotel-check-in · send-a-parcel · exchange-money · introduce-yourself · school-project)
  - [x] 13.6.3a บทสนทนาบท 001–020 (เนื้อหา) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · เล่น 001/010/015/020 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/06-grade-school/ 20 ไฟล์ · 9–10 เทิร์น · ผู้เรียน 4 เทิร์น = ประโยคการ์ด (บททบทวนใช้การ์ดบทละ 1 ใบ) · หลักเดียวกับ 13.5.3 · ยังไม่มีเสียง (13.6.5)
        · ตัวละคร: ครู Anna+โนอาห์ (001 005) · โอลิเวีย+โนอาห์ (002) · แม่+ลีโอ (003 015) · ลีโอ+พ่อ (004) · คาร์ลอส+แม่ (006 009) · คาร์ลอส+ยาย (007 010) · พ่อ+คาร์ลอส (008) · พ่อ+โอลิเวีย (011) ·
          เคน+ยาย (012) · เคน+แม่ (013) · โนอาห์+ปู่ (014) · เจค+ลิลลี่ (016 020) · แม่+เจค (017 019) · เจค+ยาย (018)
        · ตรวจ: check-dialogues-06 4,150 ข้อผ่าน · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน +20 = ยังไม่มีเสียง) · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 152148988075/dlg6: gen-dialogues-06.mjs · dialogues-06a.mjs (EXTRA คำอ่าน 12 คำ) · check-dialogues-06.ts · verify.sh <from> <to> <data...> (gen + ตรวจขนาน)
        · แชททดสอบรอบ 1 ไม่ผ่าน 2 (ข้อความ): 015 เมารถทั้งที่ยังไม่ออกรถ → กำลังนั่งรถใกล้ถึงบ้าน · คำตอบธรรมชาติไม่ผ่าน → เพิ่ม ~80 แบบใน 20 บท (ไม่เกิน 10 ต่อเทิร์น) · ทำข้อเสนอ 5: 012 ดอลลาร์ + จ่ายที่เคน · 013 I don't see a price · 011 มองจากรถ · 010 ไก่สำหรับเด็ก
        · รอบ 2 ผ่าน + เพิ่มคำตอบธรรมชาติตามข้อเสนออีก 19 แบบ · บทถัดไปใส่คำตอบสั้น/ประโยคพูดจริงตั้งแต่แรก (ชุดคำสั่ง fix-a2.py)
        · ถัดไป: 13.6.3b บท 021–040
  - [x] 13.6.3b บทสนทนาบท 021–040 (เนื้อหา) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · เล่น 023/034/037/040 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/06-grade-school/ 021–040 · โครงและหลักเดียวกับ 13.6.3a · ใส่คำตอบสั้น/ประโยคพูดจริงตั้งแต่แรก (6–8 แบบต่อเทิร์น)
        · ตัวละคร: โนอาห์+หมอลี (021 025) · โซฟี+หมอลี (022) · แดน+แม่ (023) · ลีโอ+ยาย (024) · แม่+เคน (026 029 039) · ลิลลี่+พ่อ (027 032) · เคน+แม็กซ์ (028) · เคน+เจค (030) ·
          โซฟี+พ่อ (031 033) · ลีโอ+ลิลลี่+ยาย (034) · โซฟี+แม็กซ์ (035) · โซฟี+ลีโอ (036) · โนอาห์+โซฟี (037) · วอลเตอร์+ลิลลี่ (038) · โซฟี+วอลเตอร์+ลีโอ (040)
        · ตรวจ: check-dialogues-06 (001–040) 8,605 ข้อผ่าน · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · เครื่องมือ dlg6/dialogues-06b.mjs (EXTRA +11 คำ)
        · แชททดสอบรอบ 1 ไม่ผ่าน 2 (ข้อความ): 037 ขอแบงก์ยี่สิบตอนแลกเงินเกาหลี → เงินบาททอน · 030 เคนพูดถึงที่นั่งเหมือนอยู่บนเครื่องแล้ว → พูดที่ประตู · เพิ่มคำตอบธรรมชาติ ~45 แบบ (addans.py) · 034 "let's go up" → "let's go up there" (กัน "let's go shopping" ผ่าน)
        · ถัดไป: 13.6.3c บท 041–060
  - [x] 13.6.3c บทสนทนาบท 041–060 (เนื้อหา) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · เล่น 045/051/056/059 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/06-grade-school/ 041–060 · โครงและหลักเดียวกับ 13.6.3a/b · คำตอบธรรมชาติ 3–6 แบบ + คำตอบที่มีคำการ์ด 3–6 แบบต่อเทิร์น
        · ตัวละคร: โนอาห์+ครูแอนนา (041) · พ่อ+ครูแอนนา (042) · โอลิเวีย+โนอาห์ (043) · ครูแอนนา+แม่ (044) · ลีโอ+ครูแอนนา+พ่อ (045) · ลีโอ+ยาย (046) · โนอาห์+แม่ (047) · ลีโอ+เจค (048) · ลีโอ+แม่ (049) · โนอาห์+พ่อ+แม่ (050) ·
          แม็กซ์+เจค+ครูแอนนา (051) · ลีโอ+ครูแอนนา (052) · แม็กซ์+แม่ (053) · แม็กซ์+ครูแอนนา (054) · โนอาห์+ยาย (055) · ลีโอ+โซฟี+ไรอัน (056) · แม็กซ์+ลิลลี่ (057) · เคน+แม็กซ์ (058) · พ่อ+ยาย+ลิลลี่ (059) · แม็กซ์+โอลิเวีย (060)
        · ตรวจ: check-dialogues-06 (001–060) 13,902 ข้อผ่าน · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน 5,335 = ยังไม่มีเสียง/ภาพ) · tsc + eslint ผ่าน · เครื่องมือ dlg6/dialogues-06c.mjs (EXTRA +3 คำ)
        · หลังผ่าน ปรับข้อความตามข้อเสนอ (ตรวจด้วยตัวตรวจ ไม่ได้ทดสอบรอบ 2): เพิ่มคำตอบสั้น 053/056/057/060 · 054 ถามหาปุ่มแชร์จอ · 058 เอา "let's call the police" ออก · 045 ครูบอกว่าเป็นวันงานวิทยาศาสตร์
        · 047 turn-4 (ผู้ใช้ทัก): "at your house" เคยผ่านแทน "at my house" → โนอาห์ถาม "What do you want to do?" แทน "Where can we play?" และเอาคำตอบ my house ออก · ตัวตรวจ 13,890 ข้อ ผิด 0
        · พบทั้งระบบ: fuzzy-match.ts นับ my/your เป็นคำเล็ก (หัก 0.3) → สลับ my↔your ในคำตอบ Stage 6 บท 001–060 แล้วยังผ่าน 256/270 → แก้ใน 13.6.3c2
  - [x] 13.6.3c2 ตัวตรวจการพูด: สลับ my ↔ your = ไม่ผ่าน (โค้ด · ผู้ใช้สั่ง 2026-12-30) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · เล่น 021/047 จบ + Answer the Question แบบพิมพ์ · ไมค์จำลอง · บัญชีจริงไม่ได้เขียน)
        · src/features/speech/fuzzy-match.ts: swapsOwner (เทียบกับคำตอบที่ใกล้สุด) + swapsTurnOwner (ทั้งเทิร์นมีแค่ my แต่พูด your) → คะแนนไม่เกิน 70 · you're/you are นับเป็น your · มีผลทุก stage ทั้งบทสนทนา การ์ด และ Answer the Question
        · วัดทั้งเว็บ (3,322 ชุดคำตอบ): สลับ my↔your เดิมผ่าน 1,626/1,679 → เหลือ 2 ("your best friend" ← "You are my best friend" ฟังเป็น you're ได้) · คำตอบที่ยอมรับ 14,044 แบบยังผ่านครบ · ตัดคำตอบออกทีละแบบแล้วเทียบ ไม่มีคำตอบเดิมที่ผ่านแล้วกลายเป็นไม่ผ่าน (0/14,041)
        · ยังไม่แก้ (รอผู้ใช้): his↔her ยังผ่าน 64/68 · my→his 1,411/1,461 · our→their 257/264 · ประโยคที่มีทั้ง my และ your แล้วสลับทั้งคู่ยังผ่าน (11 ประโยคตัวอย่าง — ต้องเทียบลำดับ)
        · ยอมรับไว้: ต่อท้าย "my friend"/"are you" ในเทิร์นที่คำตอบเป็นเจ้าของอีกแบบ → บางประโยคไม่ผ่าน (100/25,756 ที่แชททดสอบสร้าง)
  - [x] 13.6.3c3 ตัวตรวจการพูด: สลับเจ้าของทุกคำ (my/your/his/her/our/their) = ไม่ผ่าน (โค้ด · ผู้ใช้สั่ง 2026-12-30) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · เล่น S5 049 จบ + Answer the Question แบบพูด · เดสก์ท็อป+375px · ไมค์จำลอง · บัญชีจริงไม่ได้เขียน)
        · fuzzy-match.ts: swapsOwner เทียบลำดับคำเจ้าของ (LCS) แทนการนับ my/your → จับกรณีสลับทั้งคู่ในประโยคเดียวได้ · แทน swapsTurnOwner ด้วยกติกา "คำตอบที่ใกล้สุดเป็นคนละเจ้าของ = ไม่ผ่าน" (ต่อท้าย my friend/are you กลับมาผ่านเท่าเดิม)
        · วัดทั้งเว็บ (6,122 ชุด): สลับเจ้าของ 13,634 แบบ เดิมผ่าน 11,041 → เหลือ 5 (your best friend 2 · their relatives'/mom's 3) · ประโยคที่มีทั้ง my และ your 12 ประโยค สลับแล้วเดิมผ่าน 11 → 0 · คำตอบที่ยอมรับ 16,844 แบบผ่านครบ · ตก/เติมคำ เดิมผ่านแล้วไม่ผ่าน 6 แบบ (4 = our/my destination ที่ตัดคำตอบออกตอนวัดเอง)
  - [x] 13.6.3c4 ตัวตรวจการพูด: my กับ our แทนกันได้ (โค้ด · ผู้ใช้เลือก 2026-12-30 ตามข้อเสนอแชททดสอบ) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · เล่น S5 052 จบ · เดสก์ท็อป · ไมค์จำลอง · บัญชีจริงไม่ได้เขียน)
        · fuzzy-match.ts: ownersOf นับ our เป็น my ("near our house" ← "near my house" กลับมา 92) · คู่อื่นยังไม่ผ่านเหมือน c3 · ยอมรับ "our leg hurts" ผ่าน
        · วัดทั้งเว็บเทียบโค้ดก่อน c2: my↔our ผ่านเท่าเดิม 2,196/2,196 · คู่อื่นที่สลับแล้วยังผ่าน 5 (ชุดเดิมของ c3) · คำตอบที่ยอมรับผ่านครบ · เดิมผ่านแล้วไม่ผ่าน 2
        · ถัดไป: 13.6.3d บท 061–080
  - [x] 13.6.3d บทสนทนาบท 061–080 (เนื้อหา) — แชททดสอบผ่าน 2026-12-30 (รอบ 2 · เล่น 064/067/071/074/080 จบ (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน) · ครบ 80 บทของ Stage 6
        · content/dialogues/06-grade-school/ 061–080 · โครงและหลักเดียวกับ 13.6.3a–c
        · ตัวละคร: โนอาห์+แม่ (061) · ลินดา+โคลอี้ (062) · ไรอัน+ลินดา (063) · ลีโอ+โอลิเวีย+พ่อ (064) · ครูแอนนา+ยาย+ปู่ (065) · ลิลลี่+แม็กซ์ (066) · พ่อ+ลีโอ+ยาย (067) · ลิลลี่+พ่อ+ยาย (068) · แม่+พ่อ (069) · ลีโอ+พ่อ (070) ·
          แม่+โนอาห์+ลิลลี่ (071) · โอลิเวีย+ยาย (072 073) · เคน+ยาย+ลิลลี่+โนอาห์ (074) · แม็กซ์+ลิลลี่+แม่+ครูแอนนา (075) · แม่+โนอาห์+โอลิเวีย (076) · พ่อ+โนอาห์ (077) · แม่+ยาย (078) · โนอาห์+ครูแอนนา (079) · ปู่+ครูแอนนา+แม็กซ์ (080)
        · ตรวจ: check-dialogues-06 (001–080) 19,219 ข้อผ่าน · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน 5,355 = ยังไม่มีเสียง/ภาพ) · tsc + eslint ผ่าน · เครื่องมือ dlg6/dialogues-06d.mjs (EXTRA +6 คำ)
        · แก้ของเดิม: Stage 3 dining room เขียน ได-นิ่ง ไม่ตรงกับที่อื่น → ได-นิ้ง (2 จุด)
        · แชททดสอบรอบ 1 ไม่ผ่าน 2 (ข้อความ): 074 เคนถามชื่อแต่การ์ดไม่ได้ตอบชื่อ → ถามว่าเป็นแขกไหม · 071 อั่งเปาหลังปีใหม่สากล → วันตรุษจีน · ปรับคำพูดต่อ 067/069/075/080 + คำตอบธรรมชาติ 6 แบบ
  - [x] 13.6.3d2 ตัวตรวจการพูด: never และสลับตำแหน่ง/ทิศทาง = ไม่ผ่าน (โค้ด · ผู้ใช้สั่ง 2026-12-30) — แชททดสอบผ่าน 2026-12-30 (รอบ 1 · เล่น 066/077 จบ · เดสก์ท็อป · ไมค์จำลอง · บัญชีจริงไม่ได้เขียน)
        · fuzzy-match.ts: NEGATIONS (not, never) · SWAPS on/in↔under/behind, with↔without, to↔from, before↔after ใช้กติกาเดียวกับคำบอกเจ้าของ (changesMeaning)
        · วัดทั้งเว็บ (9,242 ชุด): เติม never เดิมผ่าน 7,138 → 0 · on/in→under 2,919 → 0 · with→without 590 → 0 · to→from 1,540 → 0 · from→to 78 → 20 · before↔after 75 → 1 · คำตอบที่ยอมรับ 20,692 แบบผ่านครบ · คำตอบที่เติม/ตกคำแล้วเคยผ่านยังผ่านหมด (หลุด 2 แบบตอนตัดคำตอบออกวัดเอง)
        · ไม่แก้: on→over (เด็กไม่น่าพูดสลับ) · in/on/at แทนกันได้ตามเดิม
        · 053 turn-4: "no it's not fake" เคยผ่าน (ใกล้ "no it isn't") → เปลี่ยนคำตอบเป็น "no it's not real"
        · ถัดไป: 13.6.3e บทสนทนาตามสถานที่ 6 หัวข้อ
  - [x] 13.6.3e บทสนทนาสถานที่ที่เปิดใน Stage 6 (เนื้อหา · 6 หัวข้อ) — แชททดสอบผ่าน 2026-12-31 (รอบ 2 · เล่น introduce-yourself/school-project/hotel-check-in จบ (จำลองผลถอดเสียง) · บัญชีจริง: เปิดหน้าสถานที่ เวลาเรียนวันนี้อาจเพิ่มเล็กน้อย)
        · airport-hotel/flight-check-in + hotel-check-in (โซฟี) · bank-post/send-a-parcel + exchange-money (วอลเตอร์) · office/introduce-yourself (ลินดา+ไรอัน) = เปิด S6 ฟังได้ · school/school-project (โนอาห์+ครูแอนนา · minStage 6 พูดได้)
        · ผู้เรียน 4 เทิร์นต่อหัวข้อ = ประโยคการ์ด S6 ทั้งหมด 24 ใบ (16 ใบยังไม่เคยใช้ในบทสนทนาบท) · คำตอบสั้น/ธรรมชาติใส่ตั้งแต่แรก · ยังไม่มีเสียง (13.6.5)
        · ตรวจ: check-place-06 27 ไฟล์ 3,800 เคส ไม่ผ่าน 0 · คำอ่าน 0/0 · media:check ผิดพลาด 0 (คำเตือน 5,361) · tsc + eslint ผ่าน
        · เครื่องมือ: scratchpad 539673602021/place6 — places-06e.mjs · gen-places-06.mjs · check-place-06.ts
        · แชททดสอบรอบ 1 ไม่ผ่าน 3 (คำพูดตัวละครไม่เข้ากับคำตอบที่ยอมรับ): แลกเงิน "No, it's free" → "It's free to use" · โรงแรม บอกรหัสไวไฟ/เวลาคืนเงินประกันให้ชัด · เพิ่มคำตอบธรรมชาติ ~27 แบบ (ออฟฟิศรับ "ไม่เคยทำงาน" ด้วย) · เพดาน 10 แบบต่อเทิร์น
        · ถัดไป: 13.6.4b ภาพบท 011–014 + 016–019
  - 13.6.4 ภาพคำศัพท์ Stage 6 (640 คำ) — หลักเดียวกับ 13.5.4 · ขั้นละ 2 หน่วย (บทสอน 8 บท = 80 คำ) · a–h → ภาพ AI
        · เครื่องมือ scratchpad 539673602021/img6 (คัดจาก img5 · ชี้ 06-grade-school)
  - [x] 13.6.4a ภาพบท 001–004 + 006–009 (69/80 คำ · needsAi 11) — แชททดสอบผ่าน 2026-12-31 (รอบ 2 + tag lazy in-bed ไม่ต้องรอบ 3 · บัญชีจริงไม่ได้เขียน)
        · needsAi (ค้น 2–4 คำค้นแล้วไม่ตรงความหมาย): introduce · last-name · translate · host-family · allergic · recommend · kids-menu · complain · undercooked · stale · soggy
        · เบลอตัวหนังสือ: booth · waiting-list (หัวกระดาษ) · language (คำว่า HELLO) · accent (ตู้โทรศัพท์ลอนดอน) · time-zone (ชื่อเมือง) · overcharge (ชื่อร้าน ใบเสร็จฝรั่งเศส) · country (ชื่อเรือ)
        · เสียงตามคนในภาพ: → male stranger eye-contact new-student get-along stubborn live-music manager · → female conversation language abroad time-zone hardworking lukewarm
        · tag ภาพคล้าย: phone-call (talkative confirm cancel) · schoolboys (outgoing get-along) · guitar (in-common teenager) · ginger (ginger lemongrass) · mash (main-course mashed-potatoes) · appetizer +bread
        · ตรวจ slug ที่มาทุกภาพแล้ว · media:check ผิดพลาด 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน · แผ่นรวม ca1, ca2
        · แชททดสอบรอบ 1 ไม่ผ่าน → แก้: lazy.v2 เด็กชายนอนเล่นบนโซฟา (v1 ผู้หญิงไหล่เปลือยบนเตียง — ภาพคนบนเตียงต้องแต่งตัวมิดชิด) · accent เบลอ PULL · replace.v2 แก้วแตกสว่างชัด · sesame-seeds.v2 งาขาว · cancel ครอปครึ่งตัวบน · soggy → รอ AI (ขนมปังชุ่มซอส)
          · tag ข้าม Stage (หน้าทบทวนใช้คำข้าม Stage): puzzle · concert · lobster · soup · greens · steak (+S5 steak) · broccoli (+S2 broccoli) · tools · dog · paper → ชุดต่อไปเช็กคำ Stage ก่อนหน้าด้วย · ตัวตรวจ check-vocab-05 (เก่า) ตก 1 ข้อเพราะมองไม่เห็น S6: steak คู่กับ medium-rare — นับทั้งเว็บแล้วมีคู่จริง
  - [x] 13.6.4b ภาพบท 011–014 + 016–019 (66/80 คำ · needsAi 14) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + แก้ข้อความ/เบลอเพิ่ม ไม่ต้องรอบ 2 · บัญชีจริง: เวลาเรียนวันนี้อาจเพิ่มไม่กี่วินาที)
        · เครื่องมือ scratchpad 560182676374/img6 (คัดจาก 539673602021/img6 · tags4b.cjs, fix4b.cjs)
        · needsAi (ค้น 2–4 คำค้นแล้วไม่ตรงความหมาย): bus-route · bus-pass · motorcycle-taxi · drop-off · pull-over · u-turn · quality · free-sample · refund · exchange · warranty · gift-card · tracking-number · scratch
        · ลบคำบนป้ายที่เฉลยคำตอบ (ทาสีพื้นป้าย): detour · one-way-street · speed-limit (เหลือเลข 30 ตรงประโยค) · shopping-list (เหลือรายการ Butter, Eggs ฯลฯ)
        · เบลอตัวหนังสือ/ยี่ห้อ: last-stop · rush-hour · transfer · convenience-store · hair-salon · half-price (เหลือ -50%) · membership-card · construction-site · qr-code · ครอปขยาย meter
        · เสียงตามคนในภาพ: bargain → female
        · tag ภาพคล้าย 118 คำ (S1–S6) กลุ่มใหม่ เช่น road-sign, restroom, bus-stop, crosswalk, hard-hat, uniform, plug, trash, lotion, dishes, sale, used-books · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ที่มาทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,027 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน · แผ่นรวม cb1, cb2
        · check-vocab-05 ตก 6 ข้อเพราะตัวตรวจเก่ามองไม่เห็นคู่ใน S6 (นับทั้งเว็บแล้วมีคู่จริง)
        · ข้อเสนอที่ทำ: commute ประโยค by bus → by train · detergent คำแปล → ผงซักฟอก (+บทสนทนา 017) · เอา tag pump-bottle ออก (detergent, dish-soap) · bargain เบลอชื่อร้านบนถุง · half-price เห็น % ครบ
        · ค้างไว้ทำรอบภาพ AI (ไม่บังคับ): membership-card (บัตรลายคลื่นคล้ายบัตรแตะจ่าย)
        · ถัดไป: 13.6.4c ภาพบท 021–024 + 026–029
  - [x] 13.6.4c ภาพบท 021–024 + 026–029 (62/80 คำ · needsAi 18) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag/ลบคำบนปก visa ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): dehydrated · food-poisoning · infection · side-effect · expiration-date · empty-stomach · recover · get-well-card · overweight · round-trip · security-check · airsick · fasten · legroom · oxygen-mask · recline · customs · declare
        · ลบ/เบลอคำเฉลยและยี่ห้อ: emergency-room · boarding-pass · luggage-tag (ปรับป้ายเป็นสีแดงให้ตรงประโยค) · passport-control · visa · arrival · ครอป shuttle-bus ให้เห็นรถชัด
        · เสียงตามคนในภาพ: faint, specialist, nasal-spray → female · cramp, exhausted, stitches, hospital-gown, blood-test, boarding-pass → male
        · ปรับประโยคให้ตรงภาพ (S6 ยังไม่มีเสียง): cramp · exhausted · insect-bite · specialist · tweezers · conveyor-belt · visiting-hours (คุณยาย → คุณตา)
        · tag ภาพคล้าย 104 คำ (S1–S6) เช่น airport, suitcase, passport, cabin, in-hospital · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS (หลังเติม tag) · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ภาพ AI เสริม (ไม่บังคับ): gauze (ผ้าก๊อซขาวบาง) · dose (ยา 1–2 เม็ดในมือ/ยาน้ำในถ้วยตวง)
        · ถัดไป: 13.6.4d ภาพบท 031–034 + 036–039
  - [x] 13.6.4d ภาพบท 031–034 + 036–039 (55/80 คำ · needsAi 25) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): check-out · bellhop · minibar · housekeeping · wake-up-call · clogged · out-of-order · uncomfortable · locked-out · extra-bed · roommate · bank-account · teller · bankbook · ticket-number · fee · allowance · money-belt · express-mail · zip-code · sender · recipient · damaged · customs-form · sign-for
        · ลบ/เบลอคำเฉลยและยี่ห้อ: vacancy · do-not-disturb · debit-card · dollar · courier · วงแดงรอบที่อยู่ผู้ส่งใน return-address
        · เสียงตามคนในภาพ: atm → female · maintenance, fill-out, courier → male
        · ปรับประโยคตัวอย่างให้ตรงภาพ (S6 ยังไม่มีเสียง): vacancy · maintenance · parcel · dusty · fragile · rooftop · pickpocket · do-not-disturb
        · tag ภาพคล้าย 116 คำ (S1–S6) เช่น banknotes, bank-machine, hands-money, pool, handing-box · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS (หลังเติม tag) · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ภาพ AI เสริม (ไม่บังคับ): vacancy (โรงแรมมีห้องว่าง) · courier (คนขี่มอเตอร์ไซค์ส่งกล่องพัสดุ)
        · ถัดไป: 13.6.4e ภาพบท 041–044 + 046–049
  - [x] 13.6.4e ภาพบท 041–044 + 046–049 (50/80 คำ · needsAi 30) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 4 คู่ ไม่ต้องรอบ 2 · 375px ทดสอบจริงไม่ได้ (Chrome ย่อไม่ลง) · บัญชีจริงไม่ได้เขียน)
        · เครื่องมือ scratchpad 355556245118/img6 (คัดจาก 560182676374/img6 · fix4e, sent4e, tags4e, draw.cjs)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): topic · suggestion · in-charge · introduction · conclusion · rehearse · stage-fright · podium · fact · summary · certificate · hand-in · impressive · judge · in-advance · time-slot · come-over · join-in · housewarming · rsvp · save-a-seat · look-forward-to · front-row · rain-check · change-my-mind · instead · count-me-in · prefer · excuse · make-it
        · วาดเอง 3 ภาพ (SVG · Pixabay ไม่มีภาพที่ตรง · manifest = ai "Claude (SVG)"): half-past (7:30) · pie-chart · bar-graph
        · ลบ/เบลอตัวหนังสือและยี่ห้อ: slide-show · interview · reminder · feedback · deadline · ครอปขยาย percent
        · เสียงตามคนในภาพ: research, busy, oversleep, turn-down → female · feedback, speech, running-late, punctual, on-my-way → male
        · ปรับประโยคตัวอย่างให้ตรงภาพ (S6 ยังไม่มีเสียง): divide · diagram · effort · award · congratulations · quarter-to · busy · arrange · reminder · hang-out · turn-down · running-late · meeting-point
        · tag ภาพคล้าย 68 คำ (S1–S6) เช่น shake-hands, by-fountain, sticky-notes, tug, traffic · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,292 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ถัดไป: 13.6.4f ภาพบท 051–054 + 056–059
  - [x] 13.6.4f ภาพบท 051–054 + 056–059 (66/80 คำ · needsAi 14) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 7 คู่ ไม่ต้องรอบ 2)
        · เครื่องมือ scratchpad 355556245118/img6 (draw4f, fix4f, sent4f, tags4f .cjs)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): hold-on · privacy · trusted-adult · unconscious · burn · choke · evacuate · fire-drill · gas-leak · stay-calm · steal · police-report · shelter · life-raft
        · Pixabay 42 ภาพ · วาดเอง 24 ภาพ (SVG เรื่องหน้าจอ/แอป · manifest = ai "Claude (SVG)"): voicemail · missed-call · ringtone · signal · speakerphone · call-back · area-code · group-chat · autocorrect · typo · attachment · inbox · subject-line · low-battery · silent-mode · caption · username · profile-picture · personal-information · browser · share-screen · subscribe · glitch · comment
        · ลบ/เบลอตัวหนังสือ: cyberbullying · search-engine (ยี่ห้อโน้ตบุ๊ก · คงโลโก้เว็บค้นหาไว้เพราะช่วยสื่อความหมาย) · fire-alarm · fire-extinguisher
        · เสียงตามคนในภาพ: wrong-number, fake, witness → female · online-class, detective → male
        · ปรับประโยคตัวอย่างให้ตรงภาพ 24 คำ (S6 ยังไม่มีเสียง) เช่น fake, injured, accident, cpr, handcuffs, license-plate, high-ground, rescue-team
        · tag ภาพคล้าย 80 คำ (S1–S6) · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,391 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ถัดไป: 13.6.4g ภาพบท 061–064 + 066–069
  - [x] 13.6.4g ภาพบท 061–064 + 066–069 (74/80 คำ · needsAi 6) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 3 จุด ไม่ต้องรอบ 2)
        · เครื่องมือ scratchpad 355556245118/img6 (draw4g, fix4g, sent4g, tags4g .cjs)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): tour-guide · lunch-break · night-shift · vinegar · oyster-sauce · yeast
        · Pixabay 68 ภาพ · วาดเอง 6 ภาพ (SVG): advertisement · logo · order-form · step-by-step · microwave · rice-cooker
        · เบลอตัวหนังสือ: news-anchor (ที่อยู่เว็บ) · apply-for (คำว่า Application)
        · เสียงตามคนในภาพ: accountant, journalist, programmer, part-time-job, day-off, sell, rolling-pin, cooking-class → female · architect, skill, apply-for, overtime, mixing-bowl → male
        · ปรับประโยคตัวอย่างให้ตรงภาพ 27 คำ (S6 ยังไม่มีเสียง)
        · tag ภาพคล้ายข้าม S2–S6 · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,480 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ถัดไป: 13.6.4h ภาพบท 071–074 + 076–079
  - [x] 13.6.4h ภาพบท 071–074 + 076–079 (70/80 คำ · needsAi 10) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 3 จุด ไม่ต้องรอบ 2)
        · เครื่องมือ scratchpad 355556245118/img6 (draw4h, draw4h2, sent4h, tags4h, pretag .cjs)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): tradition · blessing · mothers-day · dance-floor · jealous · relieved · homesick · try-again · role-model · farewell-party
        · Pixabay 58 ภาพ · วาดเอง 12 ภาพ (SVG): countdown · folk-tale · anniversary · guest-list · choice · fail · future · progress · bucket-list · subject · yearbook · time-capsule
        · เปลี่ยน shadow-puppet, progress เพราะ slug ต้นทางไม่เหมาะ (ไฟล์จึงเป็น .v2 / .v3)
        · เสียงตามคนในภาพ: elder, confused, disappointed, independent → male · trick-or-treat, respect, wedding-dress, bridesmaid, annoyed, decision, encourage → female
        · ปรับประโยคตัวอย่างให้ตรงภาพ 24 คำ (S6 ยังไม่มีเสียง)
        · tag ภาพคล้าย S1–S4, S6 · ไม่มี tag เดี่ยวทั้งเว็บ
        · ตรวจ slug ทุกภาพแล้ว · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,569 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + eslint ผ่าน
        · ถัดไป: รอบภาพ AI ของ Stage 6 (คำ needsAi 117 คำ + เปลี่ยน fire-alarm ให้สะอาดขึ้น + silk ให้เห็นรอยพับผ้าชัด) แล้ว 13.6.5 เสียง (ผู้ใช้ให้ทำเสียงก่อนระหว่างรอภาพ AI)
  - [x] 13.6.5 สร้างเสียง Stage 6 ครบ 5,304 ไฟล์ (Kokoro CPU) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · `npm run audio:generate -- --stage 6`: คำศัพท์ 640 คำ × 7 = 4,480 · บทสนทนาบทเรียน 80 บท 767 · สถานที่ 6 หัวข้อ 57 · ไม่มีเรื่องสั้น (S6 ใช้ reading แทน story)
        · ปรับเสียงแบบ 13.5.5: คำเดี่ยว 1,280 ไฟล์ volume -1.2 dB · ไฟล์อื่น 66 ไฟล์ที่ peak > -1 dBFS → alimiter 0.6
        · ผลวัด 5,304 ไฟล์: คำเดี่ยว ค่ากลาง -18.2 · อื่นๆ -16.3 ถึง -16.4 LUFS (= S3–S5) · peak สูงสุด -1.0 dBFS
        · ตรวจ: dry-run ทั้ง --stage 6 และทุก stage ต้องสร้าง 0 (มีครบ 23,706) · media:check ผิดพลาด 0 คำเตือน 227 · check-vocab-06 114,569 / lessons 8,534 / dialogues 19,219 ไม่ผ่าน 0 · tsc + lint ผ่าน
        · เครื่องมือ scratchpad 355556245118/aud6: measure-all.mjs · adjust6.mjs (ต้นฉบับใน orig6/) · final6.tsv
        · ยังไม่มีใครฟังการออกเสียงด้วยหู
        · ถัดไป: 13.6.6 ภาพ AI Stage 6 (119 ภาพ 6 ชุด · ได้แล้ว 4 ชุด 80 ภาพ) → สร้างเสียงใหม่เฉพาะคำที่แก้ประโยค/เสียง → ปิด stage (predeploy)
  - [x] 13.6.6a นำเข้าภาพ AI Stage 6 ชุด 1–4 (80 คำ · Gemini) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 16 กลุ่ม + แก้ประโยค judge ไม่ต้องรอบ 2 · บัญชีจริง: เวลาเรียนอาจเพิ่มเล็กน้อย)
        · คำทั้งหมด = ชุด 1–4 ใน prompt ภาพ AI S6 (เช่น bus-pass, airsick, allowance, certificate) · needsAi เหลือ 37 (+ เปลี่ยน fire-alarm, silk = 39 ภาพ ชุด 5–6 รอผู้ใช้ส่ง)
        · แก้ภาพก่อนนำเข้า: ครอปแถบเทา free-sample, overweight, out-of-order (โหลดไม่ครบ) · ครอป airsick (มือเกิน 1 ข้าง) · ลบฝากระปุกที่ลอยใน allowance
        · ปรับประโยคตัวอย่างให้ตรงภาพ 20 คำ: airsick, scratch, uncomfortable, out-of-order, damaged, locked-out, in-charge, topic, impressive, judge, fact, rehearse, join-in, pull-over, suggestion, ticket-number, introduction, save-a-seat, free-sample, infection
        · เสียงตามคนในภาพ: housekeeping → female · สร้างเสียงใหม่ 46 ไฟล์ (.v2) ลบไฟล์เดิม 46 · ความดังเท่าเดิม (คำ -17.6/-17.9 · ประโยค -16.2 ถึง -16.7 LUFS · peak ≤ -1.0)
        · tag ภาพคล้าย S2–S6 (กลุ่มใหม่ เช่น class-talk, on-stage, parcel, classroom-group) · ไม่มี tag เดี่ยวทั้งเว็บ
        · media:check ผิดพลาด 0 · check-vocab-06 ALL PASS 114,705 · check-lessons-06 8,534 ไม่ผ่าน 0 · check-dialogues-06 19,219 ผิด 0 · tsc + lint ผ่าน · dry-run S6 ต้องสร้าง 0
        · judge เสียงเป็น .v3 · ไม่บังคับ (เปลี่ยนภาพเมื่อมีโอกาส): wake-up-call หูโทรศัพท์ไม่มีมือจับ · stage-fright คนดูหันหลังให้ · ยังไม่มีใครฟังเสียงใหม่ด้วยหู
        · ถัดไป: 13.6.6b ภาพ AI ชุด 5–6 (39 ภาพ) → ปิด Stage 6 (predeploy)
  - [x] 13.6.6b นำเข้าภาพ AI Stage 6 ชุด 5–6 (39 ภาพ · Gemini · 37 คำใหม่ + เปลี่ยน fire-alarm, silk เป็น .v2) — แชททดสอบผ่าน 2026-12-31 (รอบ 1 + เติม tag 17 กลุ่ม ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · ภาพ S6 ครบ 640/640 · needsAi ว่าง · ภาพเดิม fire-alarm, silk ย้ายไป .cache/media-unused
        · ปรับประโยคตัวอย่างให้ตรงภาพ 14 คำ: unconscious, change-my-mind, choke, count-me-in, make-it, prefer, privacy, rain-check, blessing, farewell-party, homesick, jealous, relieved, try-again
        · เสียงตามคนในภาพ: night-shift → female · สร้างเสียงใหม่ 34 ไฟล์ (.v2) ลบไฟล์เดิม 34 · คำ -18.0/-18.2 · peak ≤ -1.7
        · tag ภาพคล้าย S1–S6 · ไม่มี tag เดี่ยว
        · 13.6.7 ปิด Stage 6: npm run predeploy ผ่าน 13/13 (2026-12-31 · รวมโค้ด 6.10.1) → ผู้ใช้ push → 13.7 Stage 7 (รอผู้ใช้ยืนยัน)
- [x] 6.10 ปุ่มปรับความดังเสียง (ผู้ใช้สั่ง 2026-12-31 · ภาพตัวอย่าง https://claude.ai/artifact/85rg9aZFxu1HdTrau2aUfR — ผู้ใช้ OK + ขอให้ใช้กับ iPhone/iPad ได้) — แชททดสอบผ่าน 2026-12-31 (รอบ 2 · ความคืบหน้าในบัญชีจริงไม่เปลี่ยน)
  · features/audio: audio-volume (ค่า + localStorage) · audio-output (ใส่ความดังให้ตัวเล่น · iOS ใช้ GainNode เมื่อ < 100%) · volume-slider / volume-button / volume-settings
  · วางที่ lesson-player (คำศัพท์ + บทสนทนา), game-shell, speed-tap, app-sidebar, หน้าตั้งค่า · เสียงติ๊ดของไมค์ใช้ความดังเดียวกัน
  · ค้าง: ยังไม่ได้ลองบน iPhone/iPad เครื่องจริง (จำลองด้วย user agent เท่านั้น) และไมค์หลังลดเสียง
  - [x] 6.10.1 เกมจับเวลา + Speed Tap หยุดเวลาระหว่างเปิดกล่องปรับเสียง (ผู้ใช้เลือก) — แชททดสอบผ่าน 2026-12-31 (รอบ 1)
- [ ] 6.9 ฉากประจำ Stage + สัตว์ (ผู้ใช้สั่ง 2026-12-31 · แทรกก่อน 13.6.3e · ภาพตัวอย่าง https://claude.ai/artifact/6kEy9cWLnLoVKfT6yo3RBD — ผู้ใช้เลือก "แบบแรก" (ภาพเรียบ) ไม่ใช้แบบมีแสงเงา)
  แบ่ง: 6.9.1 ทะเล S1 · 6.9.2 ฟาร์ม S2 ป่า S3 สวน S4 · 6.9.3 ซาฟารี S5 หิมะ S6 · 6.9.4 ทะเลทราย S7 เมือง S8 → แล้วกลับไป 13.6.3e
  - [x] 6.9.1 โครงฉาก + ทะเล Stage 1 — แชททดสอบผ่าน 2026-12-31 (รอบ 2 · จำลองบทถัดไปโดยดัก API · บีบความกว้างแผนที่ ไม่ใช่มือถือจริง · บัญชีจริงไม่ได้เขียน)
        · features/curriculum/stage-scenery.tsx (STAGE_SCENES ตาม slug: สีพื้น ขอบฟ้า รายการสัตว์) + stage-animals.tsx · stage-map: Stage ที่มีฉาก เพิ่มขอบฟ้า 10rem เหนือบทแรก · Stage 2–8 ยังเป็นทะเลเดิม
        · ตำแหน่ง: บทกลางจอ = ซ้ายของวง ทุกจอ · บทอื่น = ฝั่งตรงข้ามป้าย เมื่อแผนที่กว้าง ≥ 34rem · จอแคบ = ตัวเล็กระหว่างแถวทุก 4 บท
        · วัดเอง 21 กรณี (กว้าง 288–704 × ตัวอักษร 16/18/20px): สัตว์ไม่ทับป้าย/วงบท ไม่ล้นขอบ · แชททดสอบรอบ 1 ไม่ผ่าน 2 จุด (จอ 320–390) → แก้: กล่อง "เริ่มเรียน" ของบทกลางจออยู่ใต้วงเมื่อแผนที่ < 24rem ·
          < 17rem ระยะต่อบท 8.5rem + ซ่อนปลาตัวเล็ก · บทสุดท้ายเป็นบทถัดไป เพิ่มที่ด้านล่าง (เดิมกล่องถูกตัด) · ใช้กับทุก Stage
        · ค้าง: จุดขาว/เส้นเขียวบนทะเลสว่าง 1.45/2.22:1 (ไม่บังคับ) · หน้ารายการ Stage: การ์ด Stage ที่จบแล้วกดเข้าแผนที่ไม่ได้ (ของเดิมตั้งแต่ 6.8.5) — ถามผู้ใช้
  - [x] 6.9.2 ฟาร์ม S2 · ป่า S3 · สวนดอกไม้และบึง S4 + การ์ด Stage ที่ไม่ล็อกกดเข้าแผนที่ได้ — แชททดสอบผ่าน 2026-12-31 (รอบ 1 · วัด 180 กรณี · ไม่ใช่มือถือ/จอ ≥ 1280 จริง · บัญชีจริงไม่ได้เขียน)
        · แยกไฟล์: stage-scene-parts (ชิ้นส่วนร่วม + type StageScene) · stage-scene-<sea|farm|forest|garden> · stage-animals-<…> (แปลงจากภาพตัวอย่างที่ผู้ใช้เลือก) · stage-scenery = จับคู่ slug + วางตำแหน่ง
        · แต่ละฉากกำหนด: สีพื้น แท่นวงบท (pad) ขอบจุดทาง (dotEdge) ลายพื้น (คลื่น/กอหญ้า) · ทุกฉากมีขอบขาวรอบเส้นเขียว + ขอบเข้มรอบจุดขาว (ข้อเสนอ 6.9.1)
        · พื้นป่าสว่างกว่าภาพตัวอย่าง (#9ad6a0) ให้ขอบวงล็อก ≥ 3:1 · stage-list: จบแล้ว/เปิดแล้ว = ทั้งการ์ดเป็นลิงก์ · ล็อก = กดไม่ได้เหมือนเดิม
        · วัดเอง S3 100 บท 18 กรณี (320–704 × 16/18/20px): ไม่ทับ ไม่ล้น · ดูโหมดมืดครบ 3 ฉาก
        · S5–S6 ยังเป็นทะเลเดิม → 6.9.3
        · ข้อเสนอแชททดสอบ → ทำใน 6.9.3: (1) S4 จอ 320 ดอกไม้ริมขอบฟ้าโดนตัด (2) S4 มืด: ขา/หนวดเต่าทอง ลำตัวผีเสื้อกลืนพื้น (3) ชื่อลิงก์การ์ด Stage → "Stage 1 Baby" (4) กอหญ้าซ้อนหลังเท้าสัตว์บนจอคอม
  - [x] 6.9.3 ซาฟารี S5 · ขั้วโลกหิมะ S6 + ข้อเสนอ 6.9.2 ครบ 4 ข้อ — แชททดสอบผ่าน 2026-12-31 (รอบ 1 · วัด 120 กรณี · ไม่ใช่มือถือจริง · บัญชีจริงไม่ได้เขียน)
        · stage-scene-savanna/snow + stage-animals-savanna/snow · textureUnderAnimals (เฉพาะทะเล): ฉากอื่นซ่อนกอหญ้า/เกล็ดหิมะในแถวที่มีสัตว์ฝั่งเดียวกันบนจอกว้าง
        · S4: ดอกไม้ริมสุดซ่อนเมื่อแผนที่ < 24rem · ผีเสื้อ/เต่าทองสีอ่อนลงในโหมดมืด · ลิงก์การ์ด Stage อ่านว่า "Stage 1 · Baby"
        · วัดเอง S6 80 บท 18 กรณี ไม่ทับ ไม่ล้น · ดูโหมดมืด S4–S6
        · dev: สี Tailwind ใหม่ไม่ขึ้นแม้รีสตาร์ท → cache ค้าง ย้าย .next/dev/cache/turbopack ออกแล้วเปิด dev ใหม่จึงหาย
        · ข้อเสนอแชททดสอบ → ทำใน 6.9.4: จอแคบ (17–34rem) ซ่อนกอหญ้าในแถวที่มีสัตว์ตัวเล็ก · ไม่บังคับ: ต้นอะคาเซียริมขอบฟ้า S5 จอ 320 โดนตัด
        · 6.9.4 (S7 ทะเลทราย S8 เมือง): หน้า Stage 7–8 ยังไม่มีบทเรียน = 404 ดูฉากไม่ได้ → ผู้ใช้ตกลง 2026-12-31: ทำพร้อมบทเรียนของ Stage นั้น (S7 ใน 13.7 · S8 ใน 13.8)
- [ ] 13.7 Stage 7 Middle School – เล่าเรื่องและแสดงความเห็น (เริ่ม 2027-01-01 · ผู้ใช้ตกลงแผน: บทละ 10 คำ = 800 คำ แทนเป้า 1,500)
  แนวสอน: 100 บท = 80 บทสอน × 10 คำ (800 คำ) + บททบทวน 20 (ทุก 5 บท) · 20 หน่วย หน่วยละ 5 บท · ทุกบทฟัง+อ่าน · พูด 60 บท เขียน 50 บท (ตาม spec) ·
  บทสอนทุกบทมี listening (field ใหม่ แทน story/reading) = เรื่องฟังยาว 8–12 ประโยค + คำถาม 4–5 ข้อ → เกม Listening Comprehension
  แผน 20 หน่วย (ร่าง — ปรับได้ตอนทำคำศัพท์ · คำใหม่ห้ามซ้ำ S1–6):
  001–005 เล่าประสบการณ์ · 006–010 นิสัยและความรู้สึก · 011–015 เพื่อนและความขัดแย้ง · 016–020 งานอดิเรกและความถนัด · 021–025 แสดงความเห็น เห็นด้วย/แย้ง ·
  026–030 เทคโนโลยีและ AI · 031–035 โซเชียลและข่าวปลอม · 036–040 ข่าวง่ายๆ · 041–045 ท่องเที่ยวและปัญหาระหว่างทาง · 046–050 กีฬาและการแข่งขัน ·
  051–055 ภาพยนตร์ หนังสือ รีวิว · 056–060 สุขภาพกายและใจ · 061–065 สัตว์ป่าและการอนุรักษ์ · 066–070 โลกร้อนและพลังงาน · 071–075 วิทยาศาสตร์และการทดลอง ·
  076–080 อวกาศและอนาคต · 081–085 ประวัติศาสตร์และวัฒนธรรมโลก · 086–090 เงินและการซื้ออย่างฉลาด · 091–095 อาสาและชุมชน · 096–100 เป้าหมาย + เตรียมขึ้น Stage 8
  ลำดับงาน: 13.7.0 โค้ด (a listening + Listening Comprehension · b Opinion Speaking · c Short Writing — ตรวจจากคำสำคัญ/รูปประโยค ไม่ใช้ AI) → 13.7.1 คำศัพท์ (4–5 ขั้น) →
  13.7.2 บทเรียน + เรื่องฟัง + ฉากทะเลทราย (6.9.4) → 13.7.3 บทสนทนา + สถานที่ 3 หัวข้อ (delays · make-an-appointment · lost-luggage) → 13.7.4 ภาพ → 13.7.5 เสียง → ปิด stage (predeploy)
  Phrasal Verb Match + Free Role-play เลื่อนไป 13.8
  - [x] 13.7.0a field listening + เกม Listening Comprehension (ขั้นเสี่ยง schema — ผู้ใช้ tag before-13.7.0 แล้ว) — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · server ตรวจด้วยการอ่านโค้ด ยังไม่มีบท S7 → ทดสอบบันทึกผลจริงใน 13.7.2 · บัญชีจริงไม่ได้เขียน)
        · lesson.schema.ts: listening (ไม่บังคับ) = title + sentences 8–12 + questions 4–5 · เฉพาะบทสอน Stage ≥ 7 (LISTENING_MIN_STAGE) · มีได้อย่างเดียว story / reading / listening · path เสียงใช้ audio/stories/ เหมือน story
        · games/listening-comprehension/: use-passage-player (เล่นต่อเนื่อง เว้น 350ms · ช้า 0.85) + passage-player (เล่น/หยุด ย้อน/ข้าม ช้า บทพูดหลังฟังจบ 1 รอบ หรือเสียงไม่ครบ/เล่นไม่ได้)
          ตอบไปฟังไปได้ (TextQuiz keepAudio) · ผิด → เห็น + ฟังประโยคที่มีคำตอบ · audio-player มี onEnded · รายการประโยคย้ายไป shared/sentence-list ใช้ร่วม Story Quiz
        · registry (LISTEN, minStage 7 · ไม่อยู่ใน PLAYABLE) · เล่นท้ายเกมของบท · server ตรวจคำของคำถามใน listening · /dev/ui-preview มีเรื่องตัวอย่าง 8 ประโยค
        · ค้าง → 13.7.5: generate-audio / story-audio-fields / check-assets ยังอ่านเฉพาะ story ต้องเพิ่ม listening
        · ข้อเสนอแชททดสอบ → ทำใน 13.7.0b: (1) บทพูดปลดล็อกเมื่อฟังครบทุกประโยคจริง (ข้ามไปฟังประโยคสุดท้ายไม่นับ) (2) ปุ่มย้อน/ข้ามใช้ aria-disabled ไม่ให้โฟกัสหลุด (3) หยุดกลางประโยค 1 → "ฟังต่อ" + แถบไม่ว่าง (4) ช่องแถบที่ยังไม่ถึงเข้มขึ้น (5) schema ตรวจ stage-slug ใน path เสียง (story + listening)
  - [x] 13.7.0b field opinion + เกม Opinion Speaking + ข้อเสนอ 13.7.0a ครบ 5 ข้อ — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · ไมค์จำลอง ยังไม่ได้พูดจริง · server อ่านโค้ดอย่างเดียว → ทดสอบจริงใน 13.7.2 · บัญชีจริงไม่ได้เขียน) (Short Writing แยกเป็น 13.7.0c)
        · lesson.schema.ts: opinion (ไม่บังคับ) = questions 2–3 {word, question, sample} · บทสอน Stage ≥ 7 ที่มี SPEAK · path เสียงตรวจ stage-slug ด้วย (story/listening/opinion)
        · speech/open-answer.ts checkOpinion: คำบอกความเห็น + คำของบท (fuzzy-match mentionsPhrase — รูปคำ s/ed/ing ได้ รูปผันพิเศษเช่น bring→brought ไม่ได้) + ≥ 6 คำไม่ซ้ำ
        · games/opinion-speaking/: พูด/พิมพ์สลับได้ · รายการที่ต้องมี + บอกข้อที่ขาด · จบข้อเห็นคำตอบตัวอย่าง กด "ไปต่อ" เอง · registry (SPEAK, minStage 7 · ไม่อยู่ใน PLAYABLE) · เข้าทบทวนแบบ SENTENCE
        · ค้าง → 13.7.5: สร้าง/ตรวจเสียง opinion (sample) พร้อม listening
        · ข้อเสนอแชททดสอบ → ทำใน 13.7.0c: (1) ไมค์ใช้ไม่ได้แล้วเปลี่ยนเป็นพิมพ์ → โฟกัสไปช่องพิมพ์ (2) "อย่างน้อย 6 คำ (ไม่นับคำซ้ำ)" (3) ไมค์ถูกโปรแกรมอื่นใช้อยู่ → ยังกลับมากดพูดใหม่ได้
  - [x] 13.7.0c field writing + เกม Short Writing + ข้อเสนอ 13.7.0b ครบ 3 ข้อ — แชททดสอบผ่าน 2027-01-01 (รอบ 3 · server อ่านโค้ดอย่างเดียว → ทดสอบจริงใน 13.7.2 · บัญชีจริงไม่ได้เขียน)
        · lesson.schema.ts: writing (ไม่บังคับ) = prompt + words 2–3 + sample 2–4 ประโยค · บทสอน Stage ≥ 7 ที่มี WRITE
        · games/short-writing/: check-writing (คำครบ · ≥ 2 ประโยค · ตัวใหญ่/จบประโยค · เข้าใจ Mr. 3.5 a.m.) · ผลต่อคำ: ใช้ตั้งแต่ครั้งแรกและงานผ่าน = correct · ใช้ทีหลัง/งานไม่ผ่าน = retried · ไม่ใช้ = missed
        · shared/answer-checklist (รายการที่ต้องมี + คำตอบตัวอย่าง) ใช้ร่วม Opinion Speaking · SentenceInput มี multiline (Enter ขึ้นบรรทัด · 600 ตัวอักษร) · registry (WRITE, minStage 7 · ไม่อยู่ใน PLAYABLE) · ทบทวนแบบ SENTENCE
        · รอบ 1–2 แก้: แบ่งประโยคถูกเมื่อมีคำพูดในเครื่องหมาย/คำย่อ (U.S. etc. 6 A.M.) · ลืมเว้นวรรคหลังจุดยังนับ 2 ประโยค · ส่งไม่ผ่านแล้วเลื่อนไปที่รายการที่ขาด
        · เฝ้าดู: จอ 320x593 เคยไม่เลื่อน 1 ครั้งตอนทดสอบ ทำซ้ำ 8 ครั้งไม่เจออีก หาสาเหตุไม่ได้
  - [x] 13.7.1a คำศัพท์ Stage 7 บท 001–025 (200 คำ · บทสอน 20 × 10) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · ไฟล์ใหม่ content/vocab/07-middle-school.json: 001–004 เล่าประสบการณ์ · 006–009 นิสัย/ความรู้สึก · 011–014 เพื่อน/ความขัดแย้ง · 016–019 งานอดิเรก/ความถนัด · 021–024 แสดงความเห็น/โต้วาที
        · กติกาเดียวกับ S6 (phrase 6–12 คำ ≤ 60 ตัวอักษร · rolePlay ทุกการ์ด · คำอ่านอเมริกัน คำเดียวกันเขียนแบบเดียว) · ยังไม่มีภาพ/เสียง
        · active 120 คำ / passive 80 คำ (ทั้งบท: 004 007 009 012 013 018 019 024) → 13.7.2 บท passive ห้ามใส่ SPEAK (คำ passive ใช้ในเกมพูดไม่ได้) · รวม ~480 active ทั้ง Stage ตามแผน
        · ตรวจ: คำซ้ำ S1–6 + ความครบ + พูดคำตอบเอง/ข้ามการ์ด 35,595 กรณีผ่าน · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · รอบ 1 แก้: phrase 13 ใบไม่ตอบคำถาม rolePlay (ผิดบุรุษ/ไม่ตรงเหตุการณ์) + ข้อเสนอ 4 ข้อ · คำอ่าน adventure/treasure/nature → -เช่อร์ ทั้งเว็บ (S3/S5 เฉพาะคำอ่าน) · however → ฮาว-เอฟ-เว่อร์
          ตั้งใจให้มี backpacker/perfectionist แม้มี backpack/perfect แล้ว (ความหมายต่างกัน) · กติกาชุดต่อไป: phrase ต้องตอบตัวละครใน rolePlay ได้ตรงๆ
  - [x] 13.7.1b คำศัพท์ Stage 7 บท 026–050 (200 คำ · บทสอน 20 × 10 · รวม 400 คำ) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · 026–029 เทคโนโลยี/AI · 031–034 โซเชียล/ข่าวปลอม/โฆษณา · 036–039 ข่าว/คดี/บ้านเมือง/ข่าวดี · 041–044 ท่องเที่ยว/ปัญหาระหว่างทาง/เอาตัวรอดต่างแดน · 046–049 กีฬา/การแข่งขัน
        · active 120 / passive 80 (ทั้งบท: 029 034 037 038 039 044 048 049) → 13.7.2 บท passive ห้ามใส่ SPEAK · รวม a+b = active 240 / passive 160
        · กติกาเดียวกับ 13.7.1a · ยังไม่มีภาพ/เสียง · เครื่องมือ scratchpad 597720365941/s7 (gen-vocab-07b-data.cjs, check-all.sh)
        · แก้ของเก่า (เฉพาะตัวหนังสือ เสียงไม่เปลี่ยน): คำอ่าน pencil/eraser/changed ที่เขียน 2 แบบใน S4–S5 → แบบเดียว (6 ไฟล์) · 13.7.1a Dr. Lee เป็นผู้หญิง "ครับ" → "คะ" (8 การ์ด)
        · ไม่ใช้ "too good to be true" เพราะตัวตรวจเสียงนับ to แทน too ได้ (พูดขาด too ก็ผ่าน) → ใช้ believe it or not
        · รอบ 1 แก้: phrase 8 ใบไม่ตอบประโยคตัวละคร (respond local international tropical exotic miracle celebrity fall for) · คำอ่านตามความหมาย: lives (ชีวิต) ไลฟ์ส / record (สถิติ) เร็ค-เคิร์ด · figure ฟิก-เกียร์ เหมือน S5 · คำแปล 3 ใบ
        · ค้าง → 13.7.4: คำอ่านเก่า S2–S4 ที่ตัวตรวจจับไม่ได้ (ในคำประสม/phrase): travel (S4 motorhome) · answer (S4 repeat/test) · dirty (S4 windshield) · opens (S4 crab, skydiver) · rice (S4 jasmine-rice) · oven (S3 oven-mitt) · police (S2–S3) · roller (S3)
        · ตรวจ: check-vocab-07 71,232 กรณีผ่าน · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.1c คำศัพท์ Stage 7 บท 051–075 (200 คำ · บทสอน 20 × 10 · รวม 600 คำ) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · 051–054 หนัง/หนังสือ/รีวิว/เบื้องหลังหนัง · 056–059 สุขภาพกาย/ป่วย/ใจ/อวัยวะ · 061–064 สัตว์ป่า/ถิ่นที่อยู่/อนุรักษ์/ภัยคุกคาม · 066–069 โลกร้อน/ก๊าซ/พลังงาน/รักษ์โลก · 071–074 ห้องแล็บ/การทดลอง/สสาร/การค้นพบ
        · active 120 / passive 80 (ทั้งบท: 054 059 062 064 067 068 073 074) → 13.7.2 บท passive ห้ามใส่ SPEAK · รวม a+b+c = active 360 / passive 240
        · กติกาเดียวกับ 13.7.1a–b · ยังไม่มีภาพ/เสียง · เครื่องมือ scratchpad 705908290090/s7 (gen-vocab-07c-data.cjs, ph-07c.json, check-all.sh)
        · รอบ 1 แก้: คำในบทเดียวกันเติมช่องว่างแทนกันได้ 8 กลุ่ม → แก้ประโยคตัวอย่าง + tag fill-clash · ข้อเสนอ 5 ข้อทำครบ · กติกาชุดต่อไป: เช็กคู่แทนกันได้ในบทก่อนส่ง
        · แก้ของเก่า (เฉพาะตัวหนังสือ เสียงไม่เปลี่ยน): คำอ่าน straws ในเรื่องสั้น S5 บท 063 → สตรอส์ เหมือนการ์ด/บทสนทนา
        · ตรวจ: check-vocab-07 ผ่านทุกกรณี · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.1d คำศัพท์ Stage 7 บท 076–100 (200 คำ · บทสอน 20 × 10 · รวม 800 คำ ครบ Stage) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · 076–079 อวกาศ/อนาคต/จักรวาล/ไซไฟ · 081–084 โลกโบราณ/วัฒนธรรม/สงคราม/มรดกโลก · 086–089 เงิน/ซื้อของ/การเงิน/กันโดนหลอก · 091–094 อาสา/ชุมชน/ความเท่าเทียม/สังคม · 096–099 เป้าหมาย/ออกจากกรอบ/มหาวิทยาลัย/พร้อมขึ้น Stage 8
        · active 120 / passive 80 (ทั้งบท: 078 079 083 084 088 089 094 098) → 13.7.2 บท passive ห้ามใส่ SPEAK · รวมทั้ง Stage active 480 / passive 320
        · กติกาเดียวกับ 13.7.1a–c · คำในบทเดียวกันที่เติมช่องว่างแทนกันได้ใส่ tag fill-clash แล้ว · ยังไม่มีภาพ/เสียง · แก้ของเก่า (เฉพาะตัวหนังสือ เสียงไม่เปลี่ยน): คำอ่าน elephants → เอ-ละ-เฟิ่นท์ส ทั้งเว็บ (S3/S6) ตรงกับ elephant · รอบ 1 แก้: colony/utopia tag fill-clash + ข้อเสนอ 5 ข้อ · เครื่องมือ scratchpad 557616189026/s7 (gen-vocab-07d-data.cjs, d1.cjs, d2.cjs, ph-07d.json, check-all.sh)
        · ตรวจ: check-vocab-07 ผ่าน 142,550 กรณี · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.2a บทเรียน Stage 7 บท 001–025 (บทสอน 20 + ทบทวน 5 · เรื่องฟัง 20 เรื่อง คำถาม 80 ข้อ · พูดความเห็น 7 บท · เขียนสั้น 6 บท) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · บัญชีจริงไม่ได้เขียน)
        · แผนทักษะทั้ง Stage: ฟัง+อ่านทุกบท · SPEAK 60 = บท active 48 + ทบทวน 12 · WRITE 50 = บท active 40 (ไม่มี: 011 022 036 047 061 072 086 097) + ทบทวน 10 · ชุด a ได้ SPEAK 15 / WRITE 13 · บท passive = ฟัง+อ่านเท่านั้น
        · ทบทวนที่มี SPEAK: 005 020 025 030 035 045(พูดอย่างเดียว) 055 060 075 080 085 090(พูดอย่างเดียว) → เกมพูดได้ 20 คำแรก (active) เท่านั้น
        · โค้ด: open-answer.ts นับ "I partly / absolutely / definitely / mostly + agree ฯลฯ" เป็นการแสดงความเห็น (เป็นคำของบท 022)
        · เครื่องมือ scratchpad 557616189026/s7l (data-a.mjs, gen-lessons-07.mjs, check-lessons-07.ts, manual-ph.txt, verify.sh) · survey2.mjs อ่าน listening/opinion/writing แล้ว
        · ตรวจ: check-lessons-07 ผ่าน 2,218 กรณี · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · รอบ 1 แก้: 013 ชื่อ Tan แปล "แทน" · Grandma/Grandpa ในบทเรียน S7 = คุณยาย/คุณตา · เครื่องหมายคำพูด 012 013
        · ค้าง: (1) ~~บันทึกผลจริงของเกมฟังเรื่อง/ความเห็น/เขียนสั้น~~ ทดสอบแล้ว 2027-01-01 ด้วยบัญชีชั่วคราว (ผู้ใช้อนุญาต · ลบแล้ว · ข้อมูลบัญชีจริงไม่เปลี่ยน) บท 023 ผ่าน API จริง 24/24: คะแนน/XP/ทบทวน/เล่นซ้ำ/ปลดล็อก/ปฏิเสธคำขอผิด · ยังไม่ได้กดผ่านหน้าจอแบบล็อกอิน · สคริปต์ s7l/save-test.ts · รอบแรกได้ 500 (ZodError) เพราะ dev server ค้าง schema เก่า → รีสตาร์ทแล้วหาย (2) คำแปล Grandpa ปู่/ตา ไม่ตรงกันทั้งเว็บ (การ์ด S7 + S3/S6 = ปู่ · S1/S2/S4/S5 = ตา · การ์ด S7 มี ย่า 1 ที่) → แก้รวมใน 13.7.4
  - [x] 13.7.2b บทเรียน Stage 7 บท 026–050 (บทสอน 20 + ทบทวน 5 · เรื่องฟัง 20 เรื่อง คำถาม 80 ข้อ · พูดความเห็น 7 บท · เขียนสั้น 6 บท) — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · ทักษะสะสม a+b: SPEAK 30 / WRITE 25 (ตามแผน 60/50) · ความเห็น 027 028 031 033 036 041 047 · เขียน 026 032 033 042 043 046
        · แก้คำอ่านบท 001–025 จำนวน 14 บรรทัด: คำลงท้าย -s เติมการันต์ (ทีนส → ทีนส์) ให้เหมือนทั้งเว็บ
        · เครื่องมือ s7l/data-b.mjs · รัน verify.sh data-a.mjs data-b.mjs (ต้องใส่ทุกชุด)
        · ตรวจ: check-lessons-07 ผ่าน 4,420 กรณี (50 บท) · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · หลังผ่านแก้ข้อความตามข้อเสนอ 2 ข้อ (047 คำถามข้อ 4 · travelling → traveling บท 001 045) ตัวตรวจผ่านซ้ำ ไม่ได้ส่งรอบ 2
        · ค้าง: ลองเล่น mini-role-play จริง (033 · ชุดแรกของ 045) หลังมีเสียงใน 13.7.5 — พรีวิวข้ามเกมนี้เพราะยังไม่มีเสียง
  - [x] 13.7.2c บทเรียน Stage 7 บท 051–075 (บทสอน 20 + ทบทวน 5 · เรื่องฟัง 20 เรื่อง คำถาม 80 ข้อ · พูดความเห็น 7 บท · เขียนสั้น 6 บท) — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · ทักษะสะสม a–c: SPEAK 45 / WRITE 38 (ตามแผน 60/50) · ความเห็น 051 053 058 061 063 066 072 · เขียน 052 056 057 063 069 071
        · แก้ของเก่า (เฉพาะคำอ่าน เสียงไม่เปลี่ยน): read ที่เป็นอดีต รีด → เร็ด (S5 บท 067 · การ์ด S7 so far) · gently เจ็นท์-ลี่ → เจนท์-ลี่ (S4 การ์ด guinea pig + บทสนทนา 003)
        · เครื่องมือ scratchpad 272619721967/s7l (data-c.mjs) · รัน verify.sh data-a.mjs data-b.mjs data-c.mjs (ต้องใส่ทุกชุด)
        · ตรวจ: check-lessons-07 ผ่าน 6,702 กรณี (75 บท) · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · หลังผ่านแก้ตามข้อเสนอ 2 ข้อ (058 คำแปลประโยค 1 · tag fill-clash-eco ให้ ecosystem + food chain) ตัวตรวจผ่านซ้ำ ไม่ได้ส่งรอบ 2
        · ยังไม่ได้ทดสอบ: ไมค์จริง · จอมือถือ
        · ต่อไป: 13.7.2d บท 076–100 → ฉากทะเลทราย (6.9.4) → 13.7.3
  - [x] 13.7.2d บทเรียน Stage 7 บท 076–100 (บทสอน 20 + ทบทวน 5 · เรื่องฟัง 20 เรื่อง คำถาม 80 ข้อ · พูดความเห็น 7 บท · เขียนสั้น 6 บท · ครบ 100 บท) — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · บัญชีจริงไม่ได้เขียน)
        · ทักษะครบทั้ง Stage: SPEAK 60 / WRITE 50 ตามแผน · ความเห็น 077 082 086 087 093 097 099 · เขียน 076 081 091 092 096 099
        · เครื่องมือ scratchpad 272619721967/s7l (data-d.mjs) · รัน verify.sh data-a.mjs data-b.mjs data-c.mjs data-d.mjs (ต้องใส่ทุกชุด)
        · ตรวจ: check-lessons-07 ผ่าน 8,940 กรณี (100 บท) · คำอ่านทั้งเว็บ 0 คำที่เขียนหลายแบบ · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · หลังผ่านแก้ตามข้อเสนอ 4 ข้อ (ชื่อเรื่องฟัง 099 · ชื่อบท 088 · tag fill-clash-self / fill-clash-brave-act 5 คำ) ตัวตรวจผ่านซ้ำ ไม่ได้ส่งรอบ 2
        · ยังไม่ได้ทดสอบ: ไมค์จริง · จอมือถือ · เปิดเล่นบททบทวน 080 085 090 095
        · ต่อไป: 13.7.2e ฉากทะเลทรายหน้าแผนที่ Stage 7 (6.9.4) → 13.7.3
  - [x] 13.7.2e (= 6.9.4 ส่วน S7) ฉากทะเลทรายหน้าแผนที่ Stage 7 — แชททดสอบผ่าน 2027-01-01 (รอบ 1 · วัด 288–704px × ตัวอักษร 3 ขนาด · ไม่ใช่มือถือจริง · S2–S4 ไม่ได้เปิดดู · บัญชีจริงไม่ได้เขียน)
        · stage-scene-desert (พีระมิด เนินทราย แคคตัส ต้นปาล์มริมแอ่งน้ำ หิน ลายทราย) + stage-animals-desert (อูฐ จิ้งจอกเฟนเนก กิ้งก่า — แปลงจากภาพตัวอย่างแบบเรียบที่ผู้ใช้เลือก · อูฐ/จิ้งจอกสีเข้มขึ้นเล็กน้อยไม่ให้กลืนพื้นทราย)
        · ข้อเสนอค้างจาก 6.9.3: จอแคบ (17–34rem) ซ่อนลายพื้นในแถวที่มีสัตว์ตัวเล็ก (ทุกฉากยกเว้นทะเล) · ต้นอะคาเซียริมขอบฟ้า S5 ไม่โดนตัดบนจอ 320
        · ข้อเสนอแชททดสอบ (ไม่บังคับ) → ทำพร้อมฉาก S8 ใน 13.8: แผนที่ ≤ 320px พีระมิดเล็กโดนลูกใหญ่บัง ให้ย่อ/เลื่อนลูกใหญ่ไปซ้ายเฉพาะจอแคบ
        · S8 เมือง ทำใน 13.8 · ต่อไป: 13.7.3 บทสนทนา + สถานที่ 3 หัวข้อ
  - 13.7.3 บทสนทนา Stage 7 — แบ่ง: a 001–025 · b 026–050 · c 051–075 · d 076–100 · e สถานที่ 3 หัวข้อ (delays · make-an-appointment · lost-luggage)
  - [x] 13.7.3a บทสนทนาบท 001–025 (เนื้อหา) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · เล่น 001/009/015/022/018/024 จบผ่าน ui-preview (จำลองผลถอดเสียง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/07-middle-school/ 25 ไฟล์ · 9–10 เทิร์น · ผู้เรียน 4 เทิร์น · ยังไม่มีเสียง (13.7.5)
        · บท active: ผู้เรียนพูด = ประโยคการ์ด + คำตอบธรรมชาติ (หลักเดียวกับ 13.6.3) · บท passive (004 007 009 012 013 018 019 024): ตัวละครพูดคำ passive ≥ 5 คำ ผู้เรียนตอบด้วยคำง่าย ไม่ต้องพูดคำ passive (spec: คำ passive ไม่บังคับฝึกพูด)
        · บททบทวน: การ์ดบท active บทละ 1 ใบ + ตอบด้วยคำง่ายกับคำของบท passive
        · แก้ของเดิม: uniforms คำอ่านตกการันต์ → ยู-นิ-ฟอร์มส์ (vocab + บท 021)
        · ตรวจ: check-dialogues-07 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · เครื่องมือ scratchpad 272619721967/dlg7: gen-dialogues-07.mjs · dialogues-07a.mjs (EXTRA คำอ่าน 11 คำ) · check-dialogues-07.ts · verify.sh <from> <to> <data...>
        · รอบ 1 ไม่ผ่าน 8 (คำตอบสำรองทำให้เทิร์นถัดไปคุยไม่ต่อเนื่อง) → ตัดคำตอบ/ปรับคำพูด 018 020 024 + คำตอบธรรมชาติ ~15 แบบ (fix-a1.py) · บทถัดไป: อ่านคำตอบสำรองทุกตัวคู่กับเทิร์นถัดไปก่อนส่ง
        · พบในตัวตรวจการพูด (ยังไม่แก้): 005 "i stopped learning the guitar" 92 · 002 "i have already finished my dinner" 86 ยังผ่าน
        · ไม่ได้ทดสอบ: ไมค์จริง · หน้าบทจริง (Stage 7 ล็อกในบัญชี)
        · ต่อไป: 13.7.3b บท 026–050
  - [x] 13.7.3b บทสนทนาบท 026–050 (เนื้อหา) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · เล่น 030/037/042/046/049 จบผ่าน ui-preview (ไมค์จำลอง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/07-middle-school/ 026–050 · โครงและหลักเดียวกับ 13.7.3a (บท passive: 029 034 037 038 039 044 048 049) · คำพูดถัดไปเขียนให้เข้ากับทุกคำตอบที่รับ
        · ตรวจ: check-dialogues-07 (001–050) · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · เครื่องมือ dlg7/dialogues-07b.mjs (EXTRA +9 คำ)
        · แก้ของเดิม: คำอ่าน 3D → ธรี-ดี (vocab S7)
        · รอบ 1 ไม่ผ่าน 5 (ข้อความ): คำตอบสำรอง 043 045 047 ไม่เข้ากับเทิร์นถัดไป → ตัดออก · 046 คำแปลการ์ดใช้ "เธอ" แต่คุยกับปู่ → เปลี่ยนเป็นลีโอ · เพิ่มคำตอบธรรมชาติ 10 แบบ (fix-b1.py) · บทถัดไป: เช็กสรรพนามในคำแปลการ์ดให้เข้ากับคนที่คุยด้วย
        · ต่อไป: 13.7.3c บท 051–075
  - [x] 13.7.3c บทสนทนาบท 051–075 (เนื้อหา) — แชททดสอบผ่าน 2027-01-01 (รอบ 2 · เล่น 052/062/070/072 จบผ่าน ui-preview (ไมค์จำลอง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/07-middle-school/ 051–075 · โครงและหลักเดียวกับ 13.7.3a–b (บท passive: 054 059 062 064 067 068 073 074)
        · ตรวจ: check-dialogues-07 (001–075) ผิด 0 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · เครื่องมือ scratchpad 066790270728/dlg7/dialogues-07c.mjs (EXTRA +7 คำ) · รัน verify.sh ต้องใส่ data ทุกชุด (a b c) ไม่งั้นบทเก่าขึ้น FAIL ปลอม
        · รอบ 1 ไม่ผ่าน 2 (ข้อความ): คำตอบสำรอง 065 066 ไม่เข้ากับเทิร์นถัดไป → ตัด/เปลี่ยน · ข้อเสนอ: 051 ตัด "based on a book" · 073 กุญแจ → paper clip · คำแปลการ์ด success เอา "!" ออก (vocab S7) (fix-c1.py)
        · ต่อไป: 13.7.3d บท 076–100
  - [x] 13.7.3d บทสนทนาบท 076–100 (เนื้อหา) — แชททดสอบผ่าน 2027-01-01 (รอบ 3 · เล่น 076/088/092/100 จบผ่าน ui-preview (ไมค์จำลอง) · บัญชีจริงไม่ได้เขียน)
        · content/dialogues/07-middle-school/ 076–100 (ครบ 100 บท) · โครงและหลักเดียวกับ 13.7.3a–c (บท passive: 078 079 083 084 088 089 094 098)
        · ตรวจ: check-dialogues-07 (001–100) ผิด 0 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · เครื่องมือ scratchpad 066790270728/dlg7/dialogues-07d.mjs (EXTRA +4 คำ · verify.sh ใส่ data a b c d)
        · รอบ 1 ไม่ผ่าน 2 (ข้อความ): 081 เทิร์น 7 พูดถึงเสียงที่ผู้เรียนยังไม่ได้เล่า → ให้ลีโอเปิดเรื่องเอง + ตัดคำตอบเรื่องเสียง (รอบ 2) · 092 คำแปลการ์ด thoughtful ตัด "เธอ" (vocab S7) · ข้อเสนอ: 078 billions · 084 ตัด slept together · คำอ่าน battle → แบ-เดิ้ล (vocab + เรื่องฟัง 083) (fix-d1.py)
        · ต่อไป: 13.7.3e สถานที่ 3 หัวข้อ (delays · make-an-appointment · lost-luggage)
  - [x] 13.7.3e บทสนทนาสถานที่ที่เปิดใน Stage 7 (เนื้อหา · 3 หัวข้อ · minStage 7) — แชททดสอบผ่าน 2027-01-01 (รอบ 1 + แก้ข้อความ ไม่ต้องรอบ 2 · เล่นจบทั้ง 3 บทผ่าน ui-preview (ไมค์จำลอง) · บัญชีจริงไม่ได้เขียน)
        · station/delays (เคน) · hospital/make-an-appointment (แดน+หมอลี) · airport-hotel/lost-luggage (โซฟี) · ผู้เรียน 4 เทิร์นต่อหัวข้อ · ยังไม่มีเสียง (13.7.5)
        · เทิร์นผู้เรียน = ประโยคการ์ด S7 10 ใบที่ยังไม่เคยใช้ในบทสนทนาบท + ประโยคใหม่ 2 ประโยคใน lost-luggage (แจ้งกระเป๋าไม่มา · บอกลักษณะกระเป๋า — ไม่มีการ์ดตรง)
        · ตรวจ: check-place-07 30 ไฟล์ 4,550 เคส ไม่ผ่าน 0 · คำตอบผิดความหมาย 28 แบบไม่ผ่านเกณฑ์ครบ · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน
        · เครื่องมือ scratchpad 277214885023/place7: places-07e.mjs · gen-places-07.mjs · check-place-07.ts · neg.ts
        · ข้อเสนอที่ทำ: lost-luggage "supposed to arrive" · นัดหมอ "No problem!" · delays รับคำตอบ dad/family is waiting
        · ต่อไป: 13.7.4 ภาพคำศัพท์ Stage 7
  - 13.7.4 ภาพคำศัพท์ Stage 7 (800 คำ) — หลักเดียวกับ 13.6.4 · ขั้นละ 2 หน่วย (บทสอน 8 บท = 80 คำ) · a–j → ภาพ AI (เตรียมพรอมต์เมื่อผู้ใช้ขอ)
  - [x] 13.7.4a ภาพบท 001–004 + 006–009 (66/80 คำ · needsAi 14) — แชททดสอบ 2027-01-01 (รอบ 1 ขาด tag 6 กลุ่ม → เติมแล้ว แก้ tag อย่างเดียว ไม่ต้องรอบ 2 · บัญชีจริงไม่ได้เขียน)
        · เครื่องมือ scratchpad 277214885023/img7 (คัดจาก img6 · ชี้ 07-middle-school): run7a/b.sh (คำค้น) · st.mjs · needs.mjs · sent7a.cjs · tags.cjs '<json tag→คำ>' · ตัวตรวจ S7 อยู่ที่ 066790270728/s7, s7l, dlg7
          (ห้ามรัน s7/check-all.sh หลังใส่ภาพ — มันสร้างไฟล์ vocab ใหม่ทับ tag/voice/ประโยค ให้รันตัวตรวจทีละตัว)
        · needsAi (ค้นแล้วไม่ตรงความหมาย): ever · culture-shock · already · since · meanwhile · end-up · close-call · modest · bittersweet · personality · weakness · procrastinate · absent-minded · open-minded
        · ปรับประโยคตัวอย่างให้ตรงภาพ ~40 คำ + เสียงตามคนในภาพ (S7 ยังไม่มีเสียง) · phrase/rolePlay ไม่เปลี่ยน
        · ลบคำบนภาพ: so-far (CHECKLIST) · burst-into-tears (ข้อความบนหมวก)
        · tag ภาพคล้าย S1–S5, S7 · ไม่มี tag เดี่ยวทั้งเว็บ · ตรวจ slug ที่มาทุกภาพแล้ว
        · ตรวจ: check-vocab-07 ALL PASS 142,614 · check-lessons-07 8,940 ไม่ผ่าน 0 · check-dialogues-07 27,334 ผิด 0 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · tsc + eslint ผ่าน · แผ่นรวม ca1, ca2
        · tag ที่เติมหลังทดสอบ: face (emoji) · drink (cup, mug) · waterfall · boat · confetti · globe → ชุดต่อไปเทียบ "วัตถุเด่นในภาพ" กับคำนาม S1–S6 ก่อนส่ง
        · ภาพ AI เสริม (ไม่บังคับ): guilty (เห็นหน้าหมาสำนึกผิดชัด) · vent (คนหนึ่งเล่า อีกคนฟัง)
        · ต่อไป: 13.7.4b ภาพบท 011–014 + 016–019
  - [x] 13.7.4b ภาพบท 011–014 + 016–019 (76/80 คำ · needsAi 4: peer-pressure, stand-up-for, second-chance, mediator) — แชททดสอบ 2027-01-01 (รอบ 1 ขาด tag 5 กลุ่ม → เติมแล้ว ไม่ต้องรอบ 2)
        · แก้ประโยคตัวอย่าง/เสียงให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า tongue, wheelchair · gossip ใส่พื้นขาวแทนพื้นใส
        · ตรวจ: check-vocab-07 ALL PASS 142,718 · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · ภาพ AI เสริม (ไม่บังคับ): drift-apart (สองคนเดินแยกกัน), terrible-at (ทำอาหารพังชัดๆ)
        · ต่อไป: 13.7.4c ภาพบท 021–024 + 026–029
  - [x] 13.7.4c ภาพบท 021–024 + 026–029 (78/80 คำ · needsAi 2: fair-enough, self-driving-car) — แชททดสอบ 2027-01-01 (รอบ 1: voice 1 คำ + ขาด tag 8 กลุ่ม → แก้แล้ว ไม่ต้องรอบ 2)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า ghost, accordion, record, switch, hologram · evidence ใส่พื้นขาวแทนพื้นใส
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · ภาพ AI เสริม (ไม่บังคับ): settings (หน้าตั้งค่าบนมือถือ/รูปเฟือง)
  - [x] 13.7.4d ภาพบท 031–034 + 036–039 (80/80 คำ · ไม่มีคำที่รอ AI) — แชททดสอบ 2027-01-01 (รอบ 1: voice 4 คำ + ขาด tag 8 กลุ่ม + คำเฉลยในภาพ 3 ภาพ → แก้/เบลอแล้ว · รอบ 2 ผ่าน)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า vote, puppet, witness, festival, announcement · promote, breakthrough, exaggerate ใส่พื้นขาวแทนพื้นใส
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · เกมเลือกภาพของบทชุดนี้ถูกข้ามเพราะยังไม่มีเสียง → ทดสอบอีกครั้งหลัง 13.7.5
  - [x] 13.7.4e ภาพบท 041–044 + 046–049 (80/80 คำ) — แชททดสอบ 2027-01-01 (รอบ 1: ภาพ red-card + ขาด tag 6 กลุ่ม → แก้แล้ว · รอบ 2 ผ่าน)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า (ภูเขา, สถานที่เที่ยว, มวย, ยิมนาสติก, กีฬาลู่)
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · ภาพ AI เสริม (ไม่บังคับ): interpreter (ล่ามยืนกลางระหว่างคนสองชาติ)
  - [x] 13.7.4f ภาพบท 051–054 + 056–059 (79/80 คำ) — แชททดสอบ 2027-01-01 (รอบ 1: voice author + ขาด tag 10 กลุ่ม → แก้แล้ว เป็นข้อความ/tag ล้วน ไม่ต้องรอบ 2)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เบลอคำเฉลยในภาพ chapter · เติม look-alike tag รวมคำเก่า (หมาป่า/แกะ, ร่ม, เพนกวิน, คนป่วย, กุมหัว, กองถ่าย)
        · รอภาพ AI: subtitles (จอหนังที่มีแถบซับด้านล่าง)
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.4g ภาพบท 061–064 + 066–069 (80/80 คำ) — แชททดสอบ 2027-01-01 (รอบ 1: คำ "eco" ในภาพ eco-friendly + ขาด tag 12 กลุ่ม → แก้แล้ว + เบลอ DIRECTOR/SCENE ในภาพ soundtrack · รอบ 2 ผ่าน)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า (สัตว์, พายุ, โรงงาน/ควัน, ขยะ, ปลั๊ก, โซลาร์เซลล์)
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.4h ภาพบท 071–074 + 076–079 (80/80 คำ) — แชททดสอบ 2027-01-01 (รอบ 1: ขาด tag 11 กลุ่ม → เติมแล้ว + ข้อเสนอ 5 ข้อ · แก้ tag ล้วน ไม่ต้องรอบ 2)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เบลอชื่อบนเหรียญ nobel-prize · เติม look-alike tag รวมคำเก่า (แล็บ, อวกาศ, ดาวอังคาร, เมืองอนาคต, หุ่นยนต์)
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
  - [x] 13.7.4i ภาพบท 081–084 + 086–089 (80/80 คำ · ไม่มีคำที่รอ AI) — แชททดสอบ 2027-01-01 (รอบ 1: ขาด tag 5 คู่ → เติมแล้ว + แก้ประโยค religion · แก้ tag/ข้อความล้วน ไม่ต้องรอบ 2)
        · แก้ประโยคตัวอย่าง/voice ให้ตรงภาพ (S7 ยังไม่มีไฟล์เสียง) · เติม look-alike tag รวมคำเก่า (โบราณสถาน, ดาบ/เกราะ, ทหาร, อาหารไทย, เงิน/เหรียญ, กระเป๋า, นาฬิกา) · bad-luck, diversity, money-back-guarantee ใส่พื้นขาวแทนพื้นใส
        · ตรวจ: check-vocab-07 ALL PASS · lessons 8,940 · dialogues 27,334 · คำอ่าน 0/0 · media:check ผิดพลาด 0 · lint + typecheck ผ่าน
        · ต่อไป: 13.7.4j ภาพ 8 บทสอนสุดท้าย (091–094 + 096–099)
- [ ] 13.8 Stage 8

## บันทึกการแก้ spec
- 2026-12-29 (13.5 · ผู้ใช้เลือก): Stage 5 บทละ 10 คำ · phrase = ประโยคสมบูรณ์ 6–12 คำ + rolePlay ทุกคำ · บทสอนมี story (เรื่องสั้น + คำถาม 3 ข้อ + เสียงอ่าน) → เกม Story Quiz · แก้ "ข้อมูลคำศัพท์", "เกม", โครง public/media (audio/stories/)
- 2026-12-28 (13.4.3p · ผู้ใช้เลือก "แบบอเมริกา"): คำอ่านไทยตามเสียงอเมริกันที่เว็บพูด + คำเดียวกันเขียนแบบเดียวทั้งเว็บ · แก้ "ข้อมูลคำศัพท์"
- 2026-12-22 (13.4 · ผู้ใช้เลือก): Phonics Sound ใช้เสียงคำที่มีอยู่ (ฟังคำแล้วเลือกตัวอักษร/กลุ่มเสียงตาม phonicsFocus) แทนไฟล์เสียงหน่วยเสียง — Kokoro ออกเสียงหน่วยเสียงเดี่ยวไม่ได้ · Stage 4 บทละ 10 คำ (640 คำ) · แก้ "เกม" และ "ข้อมูลคำศัพท์" ในขั้น 13.4.0
- 2026-12-17 (13.3.6a · ผู้ใช้เลือก "คำถามต่อการ์ด"): Mini Role-play — การ์ดมี field rolePlay (ประโยคตัวละคร + คำตอบอื่น) · แก้ "ข้อมูลคำศัพท์"
- 2026-12-16 (13.3 · ผู้ใช้ "ตามที่แนะนำ"): Stage 3 บทละ 8 คำ (640 คำ) · field phrase ของ Stage 3 = ประโยคสั้น 2–7 คำตามรูปประโยคของหน่วย (Say the Sentence/บทสนทนาใช้) · Mini Role-play ทำหลังบทสนทนา Stage 3 · แก้ "ข้อมูลคำศัพท์"
- 2026-12-15 (13.2.6a · ผู้ใช้เลือกทำภาพ AI ก่อน Stage 3): ภาพ AI นำเข้าด้วย scripts/import-ai-image.ts + manifest.retiredVersions (ห้ามใช้ version ภาพซ้ำ) · แก้ "ระบบหาภาพ" และโครง scripts/
- 2026-12-14 (13.2.3g · Claude เลือก แจ้งผู้ใช้): เสียงเทิร์นผู้เรียนในบทสนทนาตามวัยของ stage (1–6 เด็ก · 7 วัยรุ่น · 8 ผู้ใหญ่ · สถานที่ใช้ speakStage) + ไม่ซ้ำเสียงตัวละครในบท (เพิ่ม voice child-female-2) · บทสนทนา 1 ไฟล์ต่อเทิร์น · แก้ "เสียง (TTS)"
- 2026-12-13 (13.2.1c · ผู้ใช้ให้เลือกแบบที่ดีที่สุด): Stage 2 ช่วงสองคำ — การ์ดยังเป็นคำใหม่ 1 คำ + ภาพ แต่มี field phrase (วลีสองคำ) + เสียงวลี (audio/phrases/) · เกม Two-Word Talk ฟังวลีแล้วพูดตาม · บทสนทนาใช้วลีเดียวกัน · แก้ spec "ข้อมูลคำศัพท์" และ "เกม"
- 2026-12-10 (11.5): ไฟล์ภาพ/เสียงย้ายจาก media/ (ไม่ขึ้น Git, R2) ไป public/media/ (ขึ้น Git, เสิร์ฟจาก Vercel) — ผู้ใช้เลือก: ใช้คนเดียว ไม่เกินโควตาฟรี, R2 ต้องผูกบัตร · แก้ส่วน "ไฟล์สื่อและโฮสติ้ง", โครงโฟลเดอร์, .gitignore, predeploy ข้อ 8–9, graphify, CLAUDE.md
- 2026-12-01 (ผู้ใช้สั่ง): UI ใช้ไอคอน (lucide-react) แทนอิโมจิ — เพิ่มกฎในหัวข้อ UI/UX ("ห้ามใช้อิโมจิใน UI ทั้งหมด
  รวมข้อความ i18n, ไอคอนประกอบข้อความ aria-hidden, ปุ่มไอคอนต้องมี aria-label") และเปลี่ยนจุดที่เคยระบุอิโมจิเป็นไอคอน:
  ปุ่มฟังปกติ/ช้า (ลำโพง/เต่า), สถานะไมค์ preparing/ready, สถานะสถานที่ locked/listen/speak (กุญแจ/หู/พูด),
  ตัวจับเวลา "หยุดนับชั่วคราว", ข้อความแจ้งเตือนพัก 4 ข้อ (ตัดอิโมจิออกจากข้อความ ไอคอนแสดงในป๊อปอัปแทน),
  placeholder ภาพ (ไอคอนรูปภาพ + ชื่อคำ), หัวข้อ UI/UX แผนที่เมือง/หน้าบทเรียน
  — ไม่แตะ ✅/❌ ใน predeploy-check (แสดงใน terminal ไม่ใช่ UI) · แก้ตามแล้ว: src/app/page.tsx (👋 → HandIcon), src/features/vocab/README.md
- 2026-12-04 ผู้ใช้เพิ่ม: หน้าหลักมีการ์ดบทถัดไปพร้อมรูปบท (ฝั่งขวา) · ปุ่ม "เริ่มบทแรก"/"เรียนบทถัดไป" (คงคำเดิม ไม่ใช้ "เรียนต่อ") · รูปบท = ภาพคำแรกที่มีภาพ (ไม่แก้โครง content) · ภารกิจ = ระบบสุ่ม 3 อันตาม spec เดิม · ทำเป็นขั้น 6.7 (spec UI/UX + เฟส 6 แก้แล้ว)
- 2026-12-04 (6.6.1) หลักการใช้งาน ข้อ 4: พื้นที่กด ≥ 44px ยกเว้นลิงก์ในประโยค (inline) ตาม WCAG 2.5.8 — ลิงก์บรรทัดของตัวเองต้อง ≥ 44px
- 2026-12-04 (6.6.3) หลักการใช้งาน ข้อ 2: ปุ่มย้อนกลับ (ลูกศร) ในแถบล่างของบทเรียน เป็นไอคอนอย่างเดียว + กรอบสีหลัก (ผู้ใช้เลือก)
- 2026-12-04 ผู้ใช้กำหนดเกมในบท (spec หลักการใช้งาน ข้อ 6 + ส่วน "เกม"): เกมต่อจากส่วนฟัง/พูดในหน้าบทเดิม · จบบท (ปลดล็อกบทถัดไป) = เล่นเกมครบ ·
  เกมเล่นครบทุกรายการที่เรียน (10 คำ = 10 ตา) · เกมฟัง: ฟังแล้วเลือก 1 ใน 4 รูป ผิด = "เลือกใหม่" จนถูก · นับถอยหลัง หมดเวลาไปข้อถัดไป ·
  ผิด/หมดเวลา → ทบทวนพรุ่งนี้ · ค้างตัดสินตอนวางแผนเฟส 7: 3 เกมต่อบทเล่นครบทุกเกมหรือแบ่งคำ · เกมรูปต้องมีภาพครบทุกคำ (Stage 1 ยังขาด)
  · ผลต่อ 6.7: ระหว่างยังไม่มีเกม การ์ด "เรียนบทถัดไป" นับบทจบจากผลส่วนเรียนที่บันทึกแล้ว — เฟส 7 เปลี่ยนเป็นนับเมื่อเล่นเกมครบ
- 2026-12-04 ผู้ใช้อนุมัติ (spec ส่วน "เกม" → "มินิเกม" + โครงโฟลเดอร์ + เฟส 7.6): เกมในบทเลือกตามรายการเกมของ stage · เมนู "มินิเกม" ใน sidebar
  (route (learn)/games/ ผู้ใช้อนุญาตโฟลเดอร์ใหม่) = ทบทวนคำที่เรียนแล้ว + ฝึกใช้จริง (ตัวเลข/ราคา, Speed Order, ป้าย/เมนู, ตอบให้ถูกสถานการณ์,
  เวลาและวัน) + Speed Tap · ใช้เฉพาะที่ปลดล็อก · ได้ XP + ผิดเข้าทบทวน · ไม่ปลดล็อกบท
- 2026-12-04 ผู้ใช้ตกลง: 3 เกมต่อบทแบ่งคำกัน (ทุกคำ 1 ครั้ง, 3 ช่วงตามลำดับ) · ภาพ Stage 1 ต้องครบก่อน 7.2 — ผู้ใช้ใส่ PIXABAY_API_KEY แล้ว (2026-12-04)
- 2026-12-06 ผู้ใช้สั่งปรับหน้าตาใหม่ทั้งเว็บ (spec UI/UX "แนวหน้าตา", "เมนู", "เมนู Stage 2 ชั้น" + เฟส 6.8 + โครงโฟลเดอร์ stage/ และ
  stage/[stageSlug]/): แนวสนุก สดใส แบบแอปเกมแต่ทันสมัย ไม่ใหญ่เกิน · sidebar คอม / แถบลอยมือถือ · Stage 2 ชั้น (รายการ + แผนที่เกาะ) ·
  ภาพ Stage 8 ภาพจาก Pixabay · หน้าหลักไม่แสดงเส้นทางบทแล้ว · หลักการใช้งาน ข้อ 3: เกมตอบถูกแล้วไปข้อถัดไปเอง (บทเรียนยังต้องกด "ต่อไป")
- 2026-12-04 spec "ระบบหาภาพจาก Pixabay API": ผู้ใช้อนุญาตให้ Claude เลือก/ดาวน์โหลดภาพแทน (ดูภาพตัวอย่างจริงทีละคำ, ช้าๆ ทีละบท, ผู้ใช้ตรวจ) — เริ่มบท 001 เป็นตัวอย่างก่อน
