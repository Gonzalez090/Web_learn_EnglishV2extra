"use client";

import { ArrowRightIcon, BookOpenIcon, PartyPopperIcon, PlayIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { mediaUrl } from "@/features/media/media-url";
import { lessonKey, loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { LessonSummary } from "./lessons.server";

/**
 * การ์ดบทถัดไปในหน้าหลัก (spec UI/UX — ผู้ใช้เพิ่ม 2026-12-04): ข้อความซ้าย + รูปบทขวา + ปุ่มเด่นปุ่มเดียว
 * ยังไม่เคยจบบทไหน = "เริ่มบทแรก" · จบแล้วบางบท = "เรียนบทถัดไป" (บทแรกตามลำดับที่ยังไม่จบ) · จบครบ = แจ้งว่าเรียนครบแล้ว
 * อ่านความคืบหน้าฝั่ง browser (หน้าหลักเป็น static) — ระหว่างอ่านแสดงกรอบว่าง (aria-busy)
 */
export function NextLessonCard({ lessons }: { lessons: LessonSummary[] }) {
  const t = useTranslations("nextLesson");
  const [completed, setCompleted] = useState<Set<string> | null>(null);

  useEffect(() => {
    let active = true;
    void loadCompletedLessons().then((done) => {
      if (active) setCompleted(done);
    });
    return () => {
      active = false;
    };
  }, []);

  if (completed === null) {
    // ความสูงใกล้การ์ดจริง (rem — ขยายตามขนาดตัวอักษร) ลดหน้ากระโดดตอนการ์ดขึ้น
    return <div aria-busy="true" aria-label={t("loading")} className="min-h-52 rounded-3xl border bg-card shadow-sm" />;
  }

  const next = lessons.find((lesson) => !completed.has(lessonKey(lesson.stage, lesson.slug)));
  if (!next) {
    return (
      <section className="flex items-center gap-4 rounded-3xl border bg-card p-5 text-card-foreground shadow-sm md:p-6">
        <PartyPopperIcon className="size-10 shrink-0 text-success" aria-hidden />
        <div className="flex flex-col gap-1">
          <h2 className="font-heading text-xl font-bold">{t("allDoneTitle")}</h2>
          <p className="text-base text-muted-foreground">{t("allDoneBody")}</p>
        </div>
      </section>
    );
  }

  // ป้าย "บทแรก" ดูจากบทที่รู้จักเท่านั้น (รายการใน storage ที่ไม่ใช่บทจริงไม่นับ)
  const firstTime = !lessons.some((lesson) => completed.has(lessonKey(lesson.stage, lesson.slug)));
  const imageSrc = next.image ? mediaUrl(next.image.path) : null;
  return (
    <section
      aria-labelledby="next-lesson-title"
      className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-4 rounded-3xl border bg-card p-5 text-card-foreground shadow-sm md:gap-x-6 md:p-6"
    >
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-sm font-semibold text-muted-foreground">
          {firstTime ? t("firstLabel") : t("nextLabel")} · {t("stageLesson", { stage: next.stage, number: next.number })}
        </p>
        <h2 id="next-lesson-title" className="font-heading text-2xl font-bold">
          {next.title}
        </h2>
      </div>
      {/* รูปบทฝั่งขวาของชื่อบท (ตกแต่ง — ชื่อบทอยู่ในหัวข้อแล้ว) · จอแคบย่อเหลือ 64px ให้ชื่อบทมีที่ */}
      <div className="size-16 shrink-0 overflow-hidden rounded-2xl bg-muted min-[360px]:size-24 sm:size-36">
        {next.image && imageSrc ? (
          <Image src={imageSrc} alt="" width={next.image.width} height={next.image.height} unoptimized className="size-full object-cover" />
        ) : (
          <div className="flex size-full items-center justify-center text-muted-foreground">
            <BookOpenIcon className="size-8 sm:size-10" aria-hidden />
          </div>
        )}
      </div>
      {/* ปุ่มแถวล่างเต็มความกว้างการ์ด (จอแคบ/ตัวอักษรใหญ่ไม่ตัดคำแปลก) · จอกว้างชิดซ้ายตามความยาวข้อความ */}
      <Link
        href={`/stage/${next.stageSlug}/lesson/${next.slug}`}
        className={cn(buttonVariants({ size: "lg", className: "col-span-2 h-auto min-h-12 w-full py-2 whitespace-normal sm:w-auto sm:justify-self-start" }))}
      >
        {firstTime ? <PlayIcon aria-hidden /> : null}
        {firstTime ? t("startFirst") : t("startNext")}
        {firstTime ? null : <ArrowRightIcon aria-hidden />}
      </Link>
    </section>
  );
}
