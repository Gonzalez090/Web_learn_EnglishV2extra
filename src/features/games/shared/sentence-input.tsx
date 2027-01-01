"use client";

import { cn } from "@/lib/utils";

/**
 * ช่องพิมพ์ประโยคอังกฤษ 1 ประโยค (Dictation 7.4.3 · Answer the Question 13.6.0) หรือหลายประโยค (multiline — Short Writing 13.7.0c) — ผู้เรียกใส่ label (htmlFor = id) และตัวช่วย (hintId) เอง
 * Enter = ส่งตรวจ (ไม่ขึ้นบรรทัดใหม่) · ปิดตัวช่วยสะกดของเบราว์เซอร์ · กรอบบอกสถานะ (ผิด/ถูก/เฉลย)
 */
export type SentenceInputStatus = "typing" | "wrong" | "correct" | "revealed";

export function SentenceInput({
  ref,
  id,
  hintId,
  value,
  status,
  multiline = false,
  onChange,
  onSubmit,
}: {
  ref?: React.Ref<HTMLTextAreaElement>;
  id: string;
  hintId: string;
  value: string;
  status: SentenceInputStatus;
  /** true = Enter ขึ้นบรรทัดใหม่ (ส่งด้วยปุ่ม) · พิมพ์ได้ 600 ตัวอักษร · มือถือขึ้นต้นประโยคเป็นตัวใหญ่ตามปกติ */
  multiline?: boolean;
  onChange: (value: string) => void;
  onSubmit: () => void;
}) {
  const wrong = status === "wrong";
  return (
    <textarea
      ref={ref}
      id={id}
      lang="en"
      rows={3}
      value={value}
      readOnly={status === "correct" || status === "revealed"}
      onChange={(event) => onChange(multiline ? event.target.value : event.target.value.replace(/\n/g, " "))}
      onKeyDown={(event) => {
        // Enter = ตรวจ (ประโยคบรรทัดเดียว — ไม่ขึ้นบรรทัดใหม่) · ไม่ตัดตอนพิมพ์ภาษาที่ใช้ IME ค้างอยู่
        if (!multiline && event.key === "Enter" && !event.nativeEvent.isComposing) {
          event.preventDefault();
          onSubmit();
        }
      }}
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize={multiline ? "sentences" : "none"}
      spellCheck={false}
      enterKeyHint={multiline ? "enter" : "done"}
      maxLength={multiline ? 600 : 200}
      aria-invalid={wrong || undefined}
      aria-describedby={wrong ? hintId : undefined}
      className={cn(
        // สูงตามเนื้อหา (field-sizing) — เห็นทั้งประโยคขณะพิมพ์บนจอแคบ/ตัวใหญ่ (แชททดสอบ 7.4.3) · เบราว์เซอร์ที่ไม่รองรับใช้ rows 3 + เลื่อนได้
        "min-h-24 w-full resize-none rounded-xl [field-sizing:content] border-2 bg-card px-4 py-3 font-heading text-xl leading-relaxed font-bold outline-none",
        "focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        status === "correct" && "border-success bg-success-soft",
        status === "revealed" && "border-warning bg-warning-soft",
        wrong && "border-destructive",
        status === "typing" && "border-muted-foreground/75",
      )}
    />
  );
}
