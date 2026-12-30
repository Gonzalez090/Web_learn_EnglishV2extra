"use client";

import {
  CalendarClockIcon,
  ClipboardListIcon,
  MailIcon,
  MegaphoneIcon,
  MessageCircleIcon,
  SignpostIcon,
  TagIcon,
  TicketIcon,
  UtensilsIcon,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import type { LessonReading } from "@/features/curriculum/lesson.schema";
import { cn } from "@/lib/utils";

/**
 * สิ่งที่อ่านจริงของบท (lesson.reading) วาดตามชนิด: ป้าย = ตัวใหญ่กลางกรอบหนา · แชท = ฟองซ้าย/ขวา ·
 * เมนู/ตาราง/ฉลาก/แบบฟอร์ม/ตั๋ว = แถวข้อความซ้าย ค่าขวา · ประกาศ/ข้อความ = ย่อหน้า · บรรทัดที่มีคำตอบ (หลังตอบผิด) พื้นเหลือง
 */

type Kind = LessonReading["kind"];
type Line = LessonReading["lines"][number];

const KIND_ICONS: Record<Kind, LucideIcon> = {
  sign: SignpostIcon,
  menu: UtensilsIcon,
  ticket: TicketIcon,
  chat: MessageCircleIcon,
  notice: MegaphoneIcon,
  label: TagIcon,
  schedule: CalendarClockIcon,
  form: ClipboardListIcon,
  note: MailIcon,
};

const FRAME: Partial<Record<Kind, string>> = {
  sign: "border-4 border-primary",
  ticket: "border-2 border-dashed border-primary/60",
};

export function ReadingItem({
  reading,
  evidence,
  showTranslation,
  translationButton,
}: {
  reading: LessonReading;
  evidence: number | null;
  showTranslation: boolean;
  translationButton: React.ReactNode;
}) {
  const t = useTranslations("game");
  const titleId = useId();
  const Icon = KIND_ICONS[reading.kind];
  const isChat = reading.kind === "chat";
  const isSign = reading.kind === "sign";

  return (
    <section aria-labelledby={titleId} className={cn("surface flex flex-col gap-3 px-4 py-4", FRAME[reading.kind])}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Icon className="size-4 shrink-0" aria-hidden />
            {t(`readingKinds.${reading.kind}`)}
          </p>
          <h3 id={titleId} lang="en" className="font-heading text-xl font-bold">
            {reading.title.en}
          </h3>
          {showTranslation && <p className="text-base text-muted-foreground">{reading.title.th}</p>}
        </div>
        {translationButton}
      </div>
      <ol className={cn("flex flex-col", isChat ? "gap-3" : "gap-1")}>
        {reading.lines.map((line, i) => (
          <li key={i} className={cn(isChat && "flex", isChat && line.mine && "justify-end")}>
            <ReadingLine line={line} chat={isChat} sign={isSign} marked={evidence === i} showTranslation={showTranslation} />
          </li>
        ))}
      </ol>
    </section>
  );
}

function ReadingLine({ line, chat, sign, marked, showTranslation }: { line: Line; chat: boolean; sign: boolean; marked: boolean; showTranslation: boolean }) {
  const t = useTranslations("game");
  return (
    <div
      className={cn(
        "rounded-xl border-2 px-3 py-1.5 transition-colors motion-reduce:transition-none",
        chat && "max-w-[85%] rounded-2xl",
        chat && (line.mine ? "border-primary-soft bg-primary-soft" : "border-muted bg-muted"),
        !chat && "border-transparent",
        sign && "text-center",
        marked && "border-warning bg-warning-soft",
      )}
    >
      {marked && <span className="sr-only">{t("readingEvidence")}: </span>}
      {line.from && (
        <p lang="en" className="text-sm font-bold text-muted-foreground">
          {line.from}
        </p>
      )}
      <div lang="en" className={cn("flex items-baseline justify-between gap-x-4 text-lg leading-relaxed", sign && "flex-wrap justify-center font-heading font-bold")}>
        <p className="min-w-0 [overflow-wrap:anywhere]">{line.en}</p>
        {line.detail && <p className={cn("font-bold tabular-nums", !sign && "ml-auto max-w-[60%] shrink-0 text-right")}>{line.detail}</p>}
      </div>
      {showTranslation && (
        <>
          <p className="text-sm text-muted-foreground">{line.thaiPhonetic}</p>
          <p className="text-base">{line.th}</p>
        </>
      )}
    </div>
  );
}
