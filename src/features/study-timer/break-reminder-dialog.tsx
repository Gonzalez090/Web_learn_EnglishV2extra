"use client";

import { Dialog } from "@base-ui/react/dialog";
import { DumbbellIcon, FlameIcon, MoonIcon, PartyPopperIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { IconTile } from "@/components/ui/icon-tile";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { useStudyTimer } from "./study-timer-badge";
import { type BreakMilestone, closeBreakReminder } from "./study-timer-store";

/**
 * ป๊อปอัปแจ้งเตือนพักกลางจอ (spec "เวลาเรียนและการแจ้งเตือนพัก" · 10.5.2) — ไม่บังคับ: ปิดด้วย Esc/แตะพื้นหลัง = เรียนต่อ
 * store เป็นคนตัดสินว่าแสดงเมื่อไร (ถึงขั้น + อยู่หน้าเรียน + ไม่มีข้อค้าง) · ไอคอนประจำข้อความอยู่ที่นี่ ไม่อยู่ใน i18n
 * mount ครั้งเดียวที่ layout
 */

const LOOK: Record<BreakMilestone["kind"], { Icon: typeof FlameIcon; tone: string }> = {
  goal: { Icon: PartyPopperIcon, tone: "bg-success-soft text-success" },
  twenty: { Icon: FlameIcon, tone: "bg-speak-soft text-speak-foreground" },
  thirty: { Icon: DumbbellIcon, tone: "bg-primary-soft text-secondary-foreground" },
  forty: { Icon: MoonIcon, tone: "bg-warning-soft text-warning-text" },
};

/** ปุ่มรอง (ซ้าย) พาไปที่ไหน · ปุ่มหลัก = ปิดแล้วเรียนต่อ */
const SECONDARY: Record<BreakMilestone["kind"], { label: "rest" | "review" | "endDay"; href: "/" | "/review" }> = {
  goal: { label: "rest", href: "/" },
  twenty: { label: "rest", href: "/" },
  thirty: { label: "review", href: "/review" },
  forty: { label: "endDay", href: "/" },
};

export function BreakReminderDialog() {
  const t = useTranslations("breakReminder");
  const router = useRouter();
  const { reminder } = useStudyTimer();
  // เก็บข้อความล่าสุดไว้ระหว่างแอนิเมชันปิด (reminder เป็น null ทันทีที่กดปิด)
  const [shown, setShown] = useState<BreakMilestone | null>(null);
  if (reminder && reminder !== shown) setShown(reminder);
  if (!shown) return null;

  const { Icon, tone } = LOOK[shown.kind];
  const secondary = SECONDARY[shown.kind];
  return (
    <Dialog.Root
      open={reminder !== null}
      onOpenChange={(next) => {
        if (!next) closeBreakReminder();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/40 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 overflow-y-auto rounded-[1.75rem] border bg-popover p-6 text-center text-popover-foreground shadow-[0_24px_60px_rgb(16_24_40/0.25)] outline-none transition-[opacity,scale] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
          <IconTile tone={cn("size-16 rounded-2xl [&_svg]:size-8", tone)}>
            <Icon />
          </IconTile>
          <Dialog.Title className="font-heading text-xl font-bold text-balance">{t(`${shown.kind}.message`, { n: shown.minutes })}</Dialog.Title>
          <Dialog.Description className="sr-only">{t("description")}</Dialog.Description>
          <div className="flex w-full flex-wrap gap-3">
            <Button
              variant="outline"
              size="lg"
              className="h-auto min-h-12 flex-1 py-2 whitespace-normal"
              onClick={() => {
                closeBreakReminder();
                router.push(secondary.href);
              }}
            >
              {t(secondary.label)}
            </Button>
            <Dialog.Close render={<Button size="lg" className="h-auto min-h-12 flex-1 py-2 whitespace-normal" />}>
              {shown.kind === "forty" ? t("more") : t("continue")}
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
