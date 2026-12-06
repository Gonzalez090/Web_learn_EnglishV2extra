"use client";

import { CircleCheckIcon } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * กลุ่มตัวเลือกแบบการ์ด (เลือกได้ 1 อัน) — ใช้ <input type="radio"> จริง: ลูกศรเลื่อนตัวเลือก, screen reader อ่านเป็นกลุ่ม radio
 * ตัวที่เลือกบอกด้วย สี + กรอบหนา + ไอคอนถูก (ไม่พึ่งสีอย่างเดียว) · การ์ดสูง ≥ 56px · focus ring ที่การ์ด
 * 6.8.7: ขอบการ์ดที่ไม่ได้เลือก ≥ 3:1 กับพื้น (WCAG 1.4.11 — เดิม 1.23:1) + ขอบล่างหนาแบบกดยุบ · icon = ไอคอนสีหน้าหัวข้อ (ไม่บังคับ)
 */
export function OptionGroup<T extends string | number>({
  legend,
  icon,
  description,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
  /** ไอคอนในกรอบสีหน้าหัวข้อ เช่น <span className="bg-primary-soft text-primary"><TypeIcon aria-hidden /></span> */
  icon?: React.ReactNode;
  description?: string;
  options: readonly { value: T; label: string; hint?: string; preview?: React.ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  /** grid ของตัวเลือก เช่น "grid-cols-3" */
  className?: string;
}) {
  const name = useId();
  const descriptionId = `${name}-description`;
  return (
    <fieldset className="flex flex-col gap-3" aria-describedby={description ? descriptionId : undefined}>
      <legend className="mb-1 font-heading text-lg font-bold">
        <span className="flex items-center gap-3">
          {icon}
          {legend}
        </span>
      </legend>
      {description && (
        <p id={descriptionId} className="text-base text-muted-foreground">
          {description}
        </p>
      )}
      <div className={cn("grid gap-3", className)}>
        {options.map((option) => {
          const checked = option.value === value;
          return (
            <label
              key={option.value}
              className={cn(
                "relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 border-b-4 p-3 text-center transition-colors motion-reduce:transition-none",
                "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
                checked ? "border-primary border-b-primary-edge bg-primary-soft" : "border-muted-foreground/75 bg-card hover:bg-muted",
              )}
            >
              <input
                type="radio"
                name={name}
                value={String(option.value)}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {checked && <CircleCheckIcon className="absolute top-2 right-2 size-5 text-primary" aria-hidden />}
              {option.preview}
              <span className="text-base font-semibold">{option.label}</span>
              {option.hint && <span className="text-sm text-muted-foreground">{option.hint}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
