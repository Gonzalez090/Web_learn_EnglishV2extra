"use client";

import { TypeIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { IconTile } from "@/components/ui/icon-tile";
import { OptionGroup } from "@/components/ui/option-group";

import { DEFAULT_FONT_SIZE, FONT_SIZES, readFontSize, setFontSize, subscribeFontSize } from "./font-size";

/** ตัวอย่างตัวอักษรในแต่ละตัวเลือก (ขนาดคงที่ px — ไม่ขยายตามค่าที่เลือกอยู่ จะได้เทียบกันได้) */
const PREVIEW_PX = { small: 16, medium: 18, large: 20 } as const;

/** เลือกขนาดตัวอักษร (หน้าตั้งค่า) — มีผลทันทีทั้งเว็บ */
export function FontSizePicker() {
  const t = useTranslations("settings.fontSize");
  const size = useSyncExternalStore(subscribeFontSize, readFontSize, () => DEFAULT_FONT_SIZE);
  return (
    <OptionGroup
      legend={t("title")}
      icon={
        <IconTile tone="bg-primary-soft text-primary">
          <TypeIcon />
        </IconTile>
      }
      description={t("description")}
      // จอแคบ (< 360px) หรือ ตัวใหญ่ + < 480px: 1 คอลัมน์ (3 คอลัมน์แต่ละปุ่มกว้าง ~64px ตัวอย่าง/ชื่อตัดบรรทัด สูง 149px — แชททดสอบ 6.8.7)
      className="grid-cols-3 max-[360px]:grid-cols-1 [html[data-font-size=large]_&]:max-[480px]:grid-cols-1"
      value={size}
      onChange={setFontSize}
      options={FONT_SIZES.map((value) => ({
        value,
        label: t(`options.${value}`),
        preview: (
          <span aria-hidden className="font-bold whitespace-nowrap" style={{ fontSize: `${PREVIEW_PX[value] * 1.25}px`, lineHeight: 1.2 }}>
            {t("sample")}
          </span>
        ),
      }))}
    />
  );
}
