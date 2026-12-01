import { APP_NAME, LAYOUT_TEXT } from "./navigation.constants";

/** ส่วนท้ายหน้า (ลิงก์ /credits จะเพิ่มในขั้น 4.4) */
export function SiteFooter() {
  return (
    <footer className="border-t px-4 py-6 text-center text-sm text-muted-foreground md:px-6 md:text-left">
      <p className="font-medium text-foreground">{APP_NAME}</p>
      <p>{LAYOUT_TEXT.footerNote}</p>
    </footer>
  );
}
