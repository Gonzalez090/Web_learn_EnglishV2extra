import { CompassIcon, HouseIcon, RouteIcon } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { DocumentTitle } from "@/components/layout/document-title";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * หน้า 404 ของเว็บ (ผู้ใช้สั่ง 2026-12-09 — แทนหน้า default ภาษาอังกฤษของ Next) — แสดงเมื่อหน้าใดใน [locale] เรียก notFound()
 * (slug บท/สถานที่/stage ผิด) และ URL ที่ไม่ตรง route ไหน ([...rest]/page.tsx) · อยู่ใน layout ของเว็บ (เมนู/ธีม/ภาษาเดิม) · ปุ่มกลับหน้าหลัก + ไปเลือกบทเรียน
 */
/** ชื่อแท็บ "ไม่พบหน้านี้" (แชททดสอบ: เดิมเป็นชื่อเว็บ — screen reader/ประวัติเบราว์เซอร์ไม่รู้ว่าเป็นหน้า 404) */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("metaTitle") };
}

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 p-6 text-center md:p-12">
      <DocumentTitle title={t("metaTitle")} />
      <span aria-hidden className="flex size-20 items-center justify-center rounded-3xl bg-primary-soft text-primary [&_svg]:size-10">
        <CompassIcon />
      </span>
      <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
      <p className="text-base text-muted-foreground">{t("body")}</p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
          <HouseIcon aria-hidden />
          {t("home")}
        </Link>
        <Link href="/stage" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
          <RouteIcon aria-hidden />
          {t("lessons")}
        </Link>
      </div>
    </div>
  );
}
