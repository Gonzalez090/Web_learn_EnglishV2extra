-- ถอนสิทธิ์ของ role ที่ Data API ของ Supabase ใช้ (anon, authenticated) ออกจากทุกตารางใน public
-- เหตุผล: เว็บไม่ใช้ Data API (ต่อผ่าน Prisma ด้วย role postgres) และ TRUNCATE ไม่ผ่าน RLS
-- RLS ยังเปิดไว้เป็นชั้นป้องกันที่สอง · ย้อนกลับได้ด้วย GRANT ... TO anon, authenticated
REVOKE ALL ON ALL TABLES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM anon, authenticated;
REVOKE ALL ON ALL FUNCTIONS IN SCHEMA public FROM anon, authenticated;

-- ตารางที่ postgres สร้างในอนาคต (migration ถัดไป) จะไม่ได้สิทธิ์ให้ anon/authenticated อัตโนมัติ
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON SEQUENCES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public REVOKE ALL ON FUNCTIONS FROM anon, authenticated;
