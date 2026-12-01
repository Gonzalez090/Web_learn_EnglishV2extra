# features/auth/

Login ด้วย Google (Auth.js / NextAuth v5) และการอ่าน session

- ตั้งค่า Auth.js อยู่ที่ `src/lib/auth.server.ts` · route อยู่ที่ `src/app/api/auth/[...nextauth]/`
- ที่นี่เก็บ: ปุ่ม login/logout, hook/ฟังก์ชันอ่าน session, guard สำหรับหน้าที่ต้อง login
- ตัวอย่างชื่อไฟล์: `sign-in-button.tsx`, `require-session.server.ts`
- กฎ: API ที่แก้ข้อมูลต้องใช้ userId จาก session เท่านั้น ห้ามรับจาก body/query ·
  cookie ต้อง httpOnly/secure/sameSite=lax · ห้าม log token หรืออีเมล
