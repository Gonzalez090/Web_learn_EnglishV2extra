"use client";

import { MenuIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

import { NavLinks } from "./nav-links";
import { APP_NAME, LAYOUT_TEXT } from "./navigation.constants";

/** ปุ่มเมนู + ลิ้นชักเมนูจากด้านซ้าย — แสดงเฉพาะมือถือ (ต่ำกว่า md) */
export function MobileNavSheet() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="md:hidden" aria-label={LAYOUT_TEXT.openMenu} />}
      >
        <MenuIcon />
      </SheetTrigger>
      <SheetContent side="left" closeLabel={LAYOUT_TEXT.closeMenu}>
        <SheetHeader>
          <SheetTitle>{APP_NAME}</SheetTitle>
        </SheetHeader>
        <div className="px-3">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
