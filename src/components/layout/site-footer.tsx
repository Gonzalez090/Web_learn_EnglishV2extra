import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

/** ส่วนท้ายหน้า + ลิงก์หน้าเครดิตภาพ/เสียง */
export function SiteFooter() {
  const t = useTranslations("layout");

  return (
    <footer className="border-t px-4 py-6 text-center text-sm text-muted-foreground md:px-6 md:text-left">
      <p className="font-medium text-foreground">{t("appName")}</p>
      <p>{t("footerNote")}</p>
      <Link href="/credits" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 hover:text-foreground">
        {t("footerCredits")}
      </Link>
    </footer>
  );
}
