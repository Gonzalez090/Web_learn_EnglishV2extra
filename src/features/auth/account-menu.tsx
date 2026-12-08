"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Menu } from "@base-ui/react/menu";
import { Tooltip } from "@base-ui/react/tooltip";
import { LogOutIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { signOutUser } from "./auth.actions";

/**
 * บัญชีแบบรูปวงกลม (ผู้ใช้ขอ 2026-12-08 — แบบ Gmail): วงกลมตัวอักษรแรกของชื่อ (ไม่เก็บรูป Google — auth.server.ts)
 * ชี้/โฟกัส → ป้ายชื่อ + อีเมล · กด → เมนู (ชื่อ + อีเมล + "ออกจากระบบ") → ยืนยันก่อนออก (หลักการใช้งาน ข้อ 5)
 * ชื่อที่ screen reader อ่าน = "บัญชี: ชื่อ" · ปุ่ม 44px · Esc ปิดเมนู/ป๊อปอัป · ปิดยืนยันแล้ว focus กลับมาที่วงกลม
 * placement: sidebar (คอม — เมนูเปิดขึ้นด้านบน) · navbar (มือถือ — เปิดลงด้านล่าง)
 */
export function AccountMenu({
  name,
  email,
  redirectTo,
  placement,
}: {
  name: string;
  email: string;
  redirectTo: string;
  placement: "sidebar" | "navbar";
}) {
  const t = useTranslations("auth");
  const [confirmOpen, setConfirmOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const side = placement === "sidebar" ? "top" : "bottom";
  const displayName = name || email;

  return (
    <>
      <Menu.Root>
        <Tooltip.Root>
          <Tooltip.Trigger
            delay={300}
            render={
              <Menu.Trigger
                ref={triggerRef}
                aria-label={t("accountOf", { name: displayName })}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-popup-open:ring-2 data-popup-open:ring-primary/40"
              />
            }
          >
            <Initial name={displayName} className="size-10 text-lg" />
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner side={side} align="end" sideOffset={8} className="z-50">
              <Tooltip.Popup className="max-w-64 rounded-xl bg-foreground px-3 py-2 text-sm text-background shadow-lg transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
                <span className="block font-semibold [overflow-wrap:anywhere]">{displayName}</span>
                {name && email && <span className="block opacity-80 [overflow-wrap:anywhere]">{email}</span>}
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>

        <Menu.Portal>
          {/* ไม่ใช้ scale ตอนเปิด: ตำแหน่งคำนวณจากขนาดที่ย่ออยู่ → เมนูล้นขอบขวา 22px ที่ 375 + ตัวใหญ่ (แชททดสอบ) · กว้างไม่เกินจอ − 1.5rem */}
          <Menu.Positioner side={side} align={placement === "sidebar" ? "start" : "end"} sideOffset={8} collisionPadding={12} className="z-50 outline-none">
            <Menu.Popup className="flex w-[min(18rem,calc(100vw-1.5rem))] flex-col gap-1 rounded-2xl border bg-popover p-2 text-popover-foreground shadow-lg outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
              <div className="flex items-center gap-3 px-2 py-2">
                <Initial name={displayName} className="size-12 text-xl" />
                <div className="flex min-w-0 flex-col">
                  <span className="font-semibold [overflow-wrap:anywhere]">{displayName}</span>
                  {name && email && <span className="text-sm text-muted-foreground [overflow-wrap:anywhere]">{email}</span>}
                </div>
              </div>
              <Menu.Separator className="my-1 h-px bg-border" />
              <Menu.Item
                onClick={() => setConfirmOpen(true)}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 text-base outline-none select-none data-highlighted:bg-muted [&_svg]:size-5 [&_svg]:shrink-0"
              >
                <LogOutIcon aria-hidden />
                {t("signOut")}
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <AlertDialog.Root open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialog.Portal>
          <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
          <AlertDialog.Popup
            finalFocus={triggerRef}
            className="fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-3xl border bg-popover p-6 text-popover-foreground shadow-lg outline-none"
          >
            <AlertDialog.Title className="font-heading text-xl font-bold">{t("signOutConfirmTitle")}</AlertDialog.Title>
            <AlertDialog.Description className="text-base text-muted-foreground">{t("signOutConfirmBody")}</AlertDialog.Description>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <AlertDialog.Close render={<Button variant="outline" size="lg" />}>{t("cancel")}</AlertDialog.Close>
              <form action={signOutUser}>
                <input type="hidden" name="redirectTo" value={redirectTo} />
                <Button type="submit" size="lg" className="w-full">
                  <LogOutIcon aria-hidden />
                  {t("signOut")}
                </Button>
              </form>
            </div>
          </AlertDialog.Popup>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  );
}

/** วงกลมตัวอักษรแรกของชื่อ (ตกแต่ง — ชื่ออยู่ใน aria-label/ข้อความข้างๆ แล้ว) */
function Initial({ name, className }: { name: string; className?: string }) {
  const first = Array.from(name.trim())[0]?.toLocaleUpperCase() ?? "?";
  return (
    <span aria-hidden className={cn("flex shrink-0 items-center justify-center rounded-full bg-primary font-heading font-bold text-primary-foreground", className)}>
      {first}
    </span>
  );
}
