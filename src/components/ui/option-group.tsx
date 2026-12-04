"use client";

import { CircleCheckIcon } from "lucide-react";
import { useId } from "react";

import { cn } from "@/lib/utils";

/**
 * กลุ่มตัวเลือกแบบการ์ด (เลือกได้ 1 อัน) — ใช้ <input type="radio"> จริง: ลูกศรเลื่อนตัวเลือก, screen reader อ่านเป็นกลุ่ม radio
 * ตัวที่เลือกบอกด้วย สี + กรอบหนา + ไอคอนถูก (ไม่พึ่งสีอย่างเดียว) · การ์ดสูง ≥ 56px · focus ring ที่การ์ด
 */
export function OptionGroup<T extends string | number>({
  legend,
  description,
  options,
  value,
  onChange,
  className,
}: {
  legend: string;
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
      <legend className="mb-1 font-heading text-lg font-bold">{legend}</legend>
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
                "relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-2 p-3 text-center transition-colors motion-reduce:transition-none",
                "has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-2 has-[:focus-visible]:ring-offset-background",
                checked ? "border-primary bg-primary/10" : "hover:bg-muted",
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
