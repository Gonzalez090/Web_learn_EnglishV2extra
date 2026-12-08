import { XIcon } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * ส่วนหัวหน้าผล (จบบท 6.8.7 / ผลเกม 6.8.8): การ์ดฟ้าไล่เฉด + กล่องสถิติขาวลอยทับขอบล่าง
 * โหมดเต็มจอ: กากบาทมุมซ้ายบน = กลับหน้าหลัก (exitLabel = ชื่อปุ่ม) · ป้ายมุมขวาบน (ไม่บังคับ) พื้นน้ำเงินเข้มทึบ ≈ 8.6:1
 * ตัวอักษรขาวบนฟ้า #1d64d8–#2563eb ≥ 4.5:1 · ของตกแต่งอยู่ข้าง visual เท่านั้น (ไม่ทับข้อความ)
 */
export function ResultHero({
  exitLabel,
  exitHref = "/",
  badge,
  visual,
  headingRef,
  title,
  subtitle,
  stats,
  statCount,
}: {
  exitLabel: string;
  /** กากบาทมุมซ้ายบนพาไปที่ไหน (ค่าเริ่มต้น หน้าหลัก · มินิเกม = /games) */
  exitHref?: string;
  badge?: string;
  /** ถ้วย/ดาว ใต้แถวบน (ตกแต่ง — ใส่ aria-hidden หรือมีข้อความใน subtitle แทน) */
  visual: React.ReactNode;
  headingRef?: React.Ref<HTMLHeadingElement>;
  title: string;
  subtitle?: React.ReactNode;
  /** <StatTile /> / <RingStatTile /> */
  stats: React.ReactNode;
  statCount: 1 | 2 | 3;
}) {
  return (
    <div>
      <section className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1d64d8,#2563eb)] px-4 pt-3 pb-16 text-white shadow-[0_14px_30px_rgb(29_100_216/0.28)] md:px-6 dark:bg-[linear-gradient(135deg,#1a4fb3,#1f5cd0)]">
        {/* ของตกแต่ง: ข้าง visual (แถวที่ไม่มีข้อความ) + วงจางมุมล่าง (ใต้กล่องสถิติ) */}
        <span aria-hidden className="pointer-events-none absolute top-20 left-[12%] size-2.5 rotate-12 rounded-[3px] bg-[#ffc531]" />
        <span aria-hidden className="pointer-events-none absolute top-28 left-[22%] size-2 rounded-full bg-white/60" />
        <span aria-hidden className="pointer-events-none absolute top-[4.5rem] right-[16%] size-2 rounded-full bg-[#8fe3b4]" />
        <span aria-hidden className="pointer-events-none absolute top-28 right-[10%] h-1.5 w-3 -rotate-[30deg] rounded-[3px] bg-[#ff9c6e]" />
        <span aria-hidden className="pointer-events-none absolute -right-12 -bottom-16 size-48 rounded-full bg-white/5" />

        <div className="relative flex min-h-11 items-center justify-between gap-3">
          <Link
            href={exitHref}
            aria-label={exitLabel}
            title={exitLabel}
            className="-ml-1 inline-flex size-11 shrink-0 items-center justify-center rounded-xl outline-none hover:bg-white/15 focus-visible:ring-2 focus-visible:ring-white [&_svg]:size-6"
          >
            <XIcon aria-hidden />
          </Link>
          {badge && (
            // ขึ้น 2 บรรทัดได้ (en + ตัวใหญ่ + 320) — มุมเป็น px ไม่ให้กลายเป็นแคปซูลตอนสูงขึ้น (ข้อสังเกตแชททดสอบ 6.8.7)
            <span className="min-w-0 rounded-[12px] bg-[#14449a] px-3 py-1 text-center text-sm font-semibold">{badge}</span>
          )}
        </div>

        <div className="relative mt-2 flex flex-col items-center gap-2 text-center">
          {visual}
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="rounded-md font-heading text-2xl font-bold outline-none focus-visible:ring-2 focus-visible:ring-white md:text-3xl"
          >
            {title}
          </h1>
          {subtitle && <p className="text-base font-medium">{subtitle}</p>}
        </div>
      </section>

      {/* สถิติ: ตัวเลขก่อนแล้วคำอธิบาย (screen reader อ่านต่อกันเป็นประโยค เช่น "8 คำที่ฟังครบ") */}
      <StatGrid count={statCount} className="relative mx-3 -mt-12 md:mx-6" listClassName="surface p-4">
        {stats}
      </StatGrid>
    </div>
  );
}

/**
 * แถวกล่องสถิติ: กว้างพอ = เรียงเป็นช่อง (ไอคอนบน ตัวเลข ป้าย) · แคบ (จอ 320 / ตัวอักษรใหญ่) = เรียงเป็นแถว ไอคอน + ตัวเลข + ป้าย
 * (ข้อเสนอแชททดสอบ: ช่องละ ~34px ป้ายขึ้น 3–5 บรรทัด) — วัดจากความกว้างกล่องเอง (container query เป็น rem → ตัวใหญ่สลับเร็วขึ้นเอง)
 */
// แถว = ไอคอนซ้าย + (ตัวเลข / ป้าย ซ้อนกัน) กินที่ที่เหลือทั้งหมด (รอบ 2: ไอคอน+ตัวเลข+ป้ายเรียงข้างกัน ป้ายเหลือ 18–55px)
const STAT_GRID: Record<1 | 2 | 3, string> = {
  1: "grid-cols-1",
  2: "grid-cols-2 @max-[15rem]:grid-cols-1 @max-[15rem]:[&>li]:flex-row @max-[15rem]:[&>li]:gap-3 @max-[15rem]:[&>li]:text-left @max-[15rem]:[&>li>:last-child]:flex-1 @max-[15rem]:[&>li>:last-child]:items-start @max-[15rem]:[&>li>:last-child]:gap-0.5",
  3: "grid-cols-3 @max-[19rem]:grid-cols-1 @max-[19rem]:[&>li]:flex-row @max-[19rem]:[&>li]:gap-3 @max-[19rem]:[&>li]:text-left @max-[19rem]:[&>li>:last-child]:flex-1 @max-[19rem]:[&>li>:last-child]:items-start @max-[19rem]:[&>li>:last-child]:gap-0.5",
};

export function StatGrid({
  count,
  className,
  listClassName,
  children,
}: {
  count: 1 | 2 | 3;
  className?: string;
  listClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("@container", className)}>
      <ul className={cn("grid gap-2", STAT_GRID[count], listClassName)}>{children}</ul>
    </div>
  );
}

export function StatTile({ icon, tone, value, label }: { icon: React.ReactNode; tone: string; value: string; label: string }) {
  return (
    <li className="flex min-w-0 flex-col items-center gap-1.5 text-center">
      <span aria-hidden className={cn("flex size-12 shrink-0 items-center justify-center rounded-2xl [&_svg]:size-6", tone)}>
        {icon}
      </span>
      <span className="flex min-w-0 flex-col items-center gap-1.5">
        <span className="font-heading text-lg leading-tight font-bold">{value}</span>
        <span className="text-sm text-muted-foreground [overflow-wrap:anywhere]">{label}</span>
      </span>
    </li>
  );
}

/** วงความคืบหน้าสีเขียว + % (เช่น พูดผ่าน / ตอบถูก) */
export function RingStatTile({ percent, label }: { percent: number; label: string }) {
  return (
    <li className="flex min-w-0 flex-col items-center gap-1.5 text-center">
      <span
        aria-hidden
        className="flex size-12 shrink-0 items-center justify-center rounded-full"
        style={{ background: `conic-gradient(var(--success) 0 ${percent}%, var(--border) ${percent}% 100%)` }}
      >
        <span className="size-9 rounded-full bg-card" />
      </span>
      <span className="flex min-w-0 flex-col items-center gap-1.5">
        {/* 0% = สีเทา (ไม่ใช้สีสำเร็จคู่กับดาวว่าง — ผู้ใช้สั่ง 2026-12-08) */}
        <span className={cn("font-heading text-lg leading-tight font-bold", percent > 0 ? "text-success" : "text-muted-foreground")}>
          {percent}%
        </span>
        <span className="text-sm text-muted-foreground [overflow-wrap:anywhere]">{label}</span>
      </span>
    </li>
  );
}
