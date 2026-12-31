"use client";

import { Popover } from "@base-ui/react/popover";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { MuteButton, useVolumeLevel, VolumeIcon, VolumeSlider } from "./volume-slider";

let openCount = 0;

/** กล่องปรับเสียงเปิดอยู่ไหม — เกมจับเวลาหยุดเวลาระหว่างนี้ (ผู้ใช้เลือก 2026-12-31) */
export function isVolumeBoxOpen(): boolean {
  return openCount > 0;
}

/**
 * ปุ่มลำโพง 44px → กล่องปรับความดัง (ภาพตัวอย่างที่ผู้ใช้เลือก 2026-12-31)
 * lesson = แถวบนของบทเรียน/เกม (โหมดเต็มจอไม่มีเมนู ต้องมีปุ่มที่นี่) · sidebar = แถวล่างของเมนูคอม (เปิดขึ้นด้านบน)
 */
export function VolumeButton({ placement = "lesson" }: { placement?: "lesson" | "sidebar" }) {
  const t = useTranslations("audio.volume");
  const level = useVolumeLevel();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    openCount += 1;
    return () => {
      openCount -= 1; // ปิดกล่อง หรือออกจากหน้าทั้งที่ยังเปิดอยู่
    };
  }, [open]);
  const label = level === 0 ? t("buttonMuted") : t("button", { level });
  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger
        aria-label={label}
        title={label}
        className={cn(
          "inline-flex size-11 shrink-0 items-center justify-center rounded-full outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background data-popup-open:bg-primary-soft data-popup-open:text-secondary-foreground [&_svg]:size-5",
          placement === "lesson" && "border bg-card data-popup-open:border-primary",
          level === 0 && "text-destructive data-popup-open:text-destructive",
        )}
      >
        <VolumeIcon level={level} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side={placement === "sidebar" ? "top" : "bottom"}
          align={placement === "sidebar" ? "start" : "end"}
          sideOffset={8}
          collisionPadding={12}
          className="z-50 outline-none"
        >
          <Popover.Popup className="flex w-[min(18rem,calc(100vw-1.5rem))] flex-col gap-3 rounded-2xl border bg-popover p-4 text-popover-foreground shadow-float outline-none transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none">
            <div className="flex items-baseline justify-between gap-3 text-base font-bold">
              <Popover.Title className="text-base font-bold">{t("title")}</Popover.Title>
              <span className="text-secondary-foreground tabular-nums">{level}%</span>
            </div>
            <VolumeSlider />
            <MuteButton />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
