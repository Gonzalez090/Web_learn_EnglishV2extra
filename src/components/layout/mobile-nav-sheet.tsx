"use client";

import { MenuIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { NavLinks } from "./nav-links";

/** ปุ่มเมนู + ลิ้นชักเมนูจากด้านซ้าย — แสดงเฉพาะมือถือ (ต่ำกว่า md) */
export function MobileNavSheet() {
  const [open, setOpen] = useState(false);
  const t = useTranslations("layout");

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label={t("openMenu")} />}
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left" closeLabel={t("closeMenu")}>
        <SheetHeader>
          <SheetTitle>{t("appName")}</SheetTitle>
        </SheetHeader>
        <div className="px-3">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
