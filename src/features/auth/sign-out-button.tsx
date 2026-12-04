"use client";

import { AlertDialog } from "@base-ui/react/alert-dialog";
import { LogOutIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";

import { signOutUser } from "./auth.actions";

/**
 * ปุ่มออกจากระบบ + ยืนยันก่อน (หลักการใช้งาน ข้อ 5: การกระทำที่ย้อนไม่ได้ต้องยืนยัน)
 * ไอคอน + ข้อความ (จอ ≥ sm) · จอแคบเหลือไอคอน (aria-label + tooltip) เพราะ navbar ไม่พอ
 * ป๊อปอัป: AlertDialog ของ Base UI (focus อยู่ในป๊อปอัป, Esc = ยกเลิก, focus กลับปุ่มเดิมเมื่อปิด)
 */
export function SignOutButton({ redirectTo }: { redirectTo: string }) {
  const t = useTranslations("auth");
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger
        render={<Button variant="ghost" className="min-w-11 px-2.5 sm:px-3" aria-label={t("signOut")} title={t("signOut")} />}
      >
        <LogOutIcon aria-hidden />
        <span className="hidden sm:inline">{t("signOut")}</span>
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <AlertDialog.Popup className="fixed top-1/2 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col gap-4 rounded-3xl border bg-popover p-6 text-popover-foreground shadow-lg outline-none">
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
  );
}
