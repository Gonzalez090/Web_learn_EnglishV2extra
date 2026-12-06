import { ArrowRightIcon, MicIcon, Volume2Icon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import { Button } from "@/components/ui/button";

/**
 * ตัวอย่างชุดสี/ปุ่ม/การ์ดของแนวหน้าตาใหม่ (6.8.1) — dev only ให้แชททดสอบตรวจ contrast ทั้งโหมดสว่าง/มืด
 * ชื่อสีเป็นชื่อตัวแปร CSS (ไม่ใช่ข้อความ UI) จึงแสดงตรงๆ
 */

const SWATCHES = [
  ["bg-background", "text-foreground", "background / foreground"],
  ["bg-card", "text-card-foreground", "card"],
  ["bg-primary", "text-primary-foreground", "primary"],
  ["bg-primary-soft", "text-secondary-foreground", "primary-soft"],
  ["bg-muted", "text-muted-foreground", "muted"],
  ["bg-success", "text-success-foreground", "success"],
  ["bg-success-soft", "text-success", "success-soft"],
  ["bg-warning", "text-warning-foreground", "warning"],
  ["bg-warning-soft", "text-warning-text", "warning-soft / warning-text"],
  ["bg-speak-soft", "text-speak-foreground", "speak-soft"],
  ["bg-review-soft", "text-review", "review-soft"],
  ["bg-destructive", "text-destructive-foreground", "destructive"],
] as const;

export async function TokensPreview() {
  const t = await getTranslations("devUiPreview");
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-dashed p-4" aria-labelledby="preview-tokens">
      <h2 id="preview-tokens" className="font-heading text-xl font-bold">
        {t("tokensTitle")}
      </h2>
      <p className="text-base text-muted-foreground">{t("tokensNote")}</p>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {SWATCHES.map(([bg, fg, name]) => (
          <li key={name} className={`flex min-h-20 flex-col justify-between rounded-2xl border p-3 ${bg} ${fg}`}>
            <span className="text-base font-semibold">{t("tokensSample")}</span>
            <code className="text-sm">{name}</code>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3">
        <Button size="lg">
          {t("tokensPrimary")}
          <ArrowRightIcon aria-hidden />
        </Button>
        <Button size="lg" variant="soft">
          <Volume2Icon aria-hidden />
          {t("tokensSoft")}
        </Button>
        <Button size="lg" variant="outline">
          {t("tokensOutline")}
        </Button>
        <Button size="lg" variant="ghost">
          {t("tokensGhost")}
        </Button>
        <Button size="lg" disabled>
          {t("tokensDisabled")}
        </Button>
      </div>

      <div className="surface flex items-center gap-4 p-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-speak-soft text-speak-foreground">
          <MicIcon className="size-6" aria-hidden />
        </span>
        <span className="flex flex-col">
          <span className="text-base font-semibold">{t("tokensCardTitle")}</span>
          <span className="text-sm text-muted-foreground">{t("tokensCardNote")}</span>
        </span>
      </div>
    </section>
  );
}
