import { HandIcon } from "lucide-react";

// หน้าแรกชั่วคราว (ขั้น 1.6) — หน้าหลักจริง (แผนที่ stage, ภารกิจ, เวลาเรียน) มาในเฟสถัดไป
// TODO(1.7): ย้ายข้อความไป i18n

export default function HomePlaceholderPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 md:p-8">
      <section className="flex flex-col gap-2 rounded-2xl border bg-card p-6 text-card-foreground">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground">
          <HandIcon className="size-6" aria-hidden />
        </span>
        <h1 className="font-heading text-2xl font-bold">ยินดีต้อนรับ</h1>
        <p className="text-muted-foreground">
          เรียนภาษาอังกฤษตามลำดับที่เด็กเจ้าของภาษาเรียนรู้ ตั้งแต่ฟัง พูด อ่าน จนถึงเขียน
        </p>
        <p className="text-sm text-muted-foreground">หน้าหลัก (แผนที่ stage, ภารกิจประจำวัน, เวลาเรียน) กำลังสร้าง</p>
      </section>
    </div>
  );
}
