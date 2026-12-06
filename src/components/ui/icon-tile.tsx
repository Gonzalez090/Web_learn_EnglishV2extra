import { cn } from "@/lib/utils";

/**
 * กรอบไอคอนสีหน้าหัวข้อการ์ด (แนวหน้าตา 6.8: สีตามหน้าที่) — ตกแต่งเท่านั้น ใส่ไอคอนที่มี aria-hidden
 * tone = คลาสพื้น + สีไอคอน เช่น "bg-primary-soft text-primary"
 */
export function IconTile({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span aria-hidden className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5", tone)}>
      {children}
    </span>
  );
}
