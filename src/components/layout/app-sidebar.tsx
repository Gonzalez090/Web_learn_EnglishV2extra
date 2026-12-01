import { NavLinks } from "./nav-links";

/** เมนูด้านซ้าย — แสดงเฉพาะจอกว้าง (md ขึ้นไป) บนมือถือใช้ลิ้นชักเมนูใน navbar แทน */
export function AppSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-sidebar text-sidebar-foreground md:block">
      <div className="sticky top-16 p-3">
        <NavLinks />
      </div>
    </aside>
  );
}
