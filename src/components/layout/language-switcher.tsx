"use client";

import { useLocale, useTranslations } from "next-intl";

import { getPathname, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * ปุ่มสลับภาษา TH/EN — อยู่หน้าเดิม (เช่น /th/city ↔ /en/city)
 *
 * ใช้ <a> ธรรมดา (โหลดหน้าใหม่ทั้งหน้า) แทน Link โดยตั้งใจ: <html> อยู่ใน [locale]/layout.tsx
 * การสลับแบบ client ทำให้ tree ของภาษาเดิมถูกเก็บซ่อนไว้ (cacheComponents) แล้ว ThemeProvider ตัวเก่า
 * เอาค่าธีมเก่ามาทับเมื่อกลับไปภาษานั้น + script ของ next-themes ไม่ทำงาน — โหลดใหม่จึงถูกต้องที่สุด
 *
 * ทรงแคปซูล (เข้าชุดกับปุ่มธีม/วงกลมบัญชี — ผู้ใช้ขอ 2026-12-08)
 * ชื่อที่ screen reader อ่าน = "TH ภาษาไทย" (มีคำที่เห็นบนปุ่ม ตาม WCAG 2.5.3) · ไม่ใช้อิโมจิธงชาติ
 */
export function LanguageSwitcher() {
  const pathname = usePathname();
  const currentLocale = useLocale();
  const t = useTranslations("languageSwitcher");

  return (
    <div role="group" aria-label={t("label")} className="flex shrink-0 items-center rounded-full border bg-muted p-0.5">
      {routing.locales.map((locale) => {
        const isCurrent = locale === currentLocale;
        return (
          <a
            key={locale}
            href={getPathname({ href: pathname, locale })}
            lang={locale}
            hrefLang={locale}
            aria-current={isCurrent ? "true" : undefined}
            className={cn(
              "flex h-11 min-w-12 items-center justify-center rounded-full px-3 text-base font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              isCurrent
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-background hover:text-foreground",
            )}
          >
            {locale.toUpperCase()}
            <span className="sr-only"> {t(locale)}</span>
          </a>
        );
      })}
    </div>
  );
}
