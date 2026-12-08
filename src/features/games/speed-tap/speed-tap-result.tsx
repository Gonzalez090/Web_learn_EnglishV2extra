"use client";

import { CheckIcon, CloudCheckIcon, Gamepad2Icon, LoaderCircleIcon, RotateCcwIcon, TrophyIcon, XIcon, ZapIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { ResultHero, StatTile } from "@/components/ui/result-hero";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { SPEED_TAP_SECONDS, speedTapXp } from "../mini-games";
import type { GameAnswer } from "../shared/game-scoring";

export type SpeedTapSaveState =
  /** ยังไม่ login / ส่งไม่สำเร็จ → XP ตามกติกา ไม่มีสถิติ */
  | { kind: "guest" }
  | { kind: "saving" }
  | { kind: "saved"; xpAwarded: number; best: number; newBest: boolean };

/**
 * หน้าผล Speed Tap: ตอบถูก (คะแนน) + แตะผิด + XP (7.6.3.2) · สถิติใหม่ / สถิติดีสุด (บัญชีเท่านั้น) ·
 * วันนี้ได้ XP Speed Tap แล้ว → กล่องเหลือง (ข้อความเดียวกับมินิเกม ก.) · เล่นอีกครั้ง / กลับหน้ามินิเกม
 */
export function SpeedTapResult({
  headingRef,
  answers,
  save,
  onPlayAgain,
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  answers: readonly GameAnswer[];
  save: SpeedTapSaveState;
  onPlayAgain: () => void;
}) {
  const t = useTranslations("miniGames.speed");
  const tResult = useTranslations("game.result");
  const score = answers.filter((answer) => answer.outcome === "correct").length;
  const wrong = answers.length - score;
  const ruleXp = speedTapXp(score);
  const xpText = save.kind === "saving" ? "…" : `+${save.kind === "saved" ? save.xpAwarded : ruleXp}`;
  const xpUsedToday = save.kind === "saved" && save.xpAwarded === 0 && ruleXp > 0;

  return (
    <div className="flex flex-col gap-5">
      <ResultHero
        exitLabel={tResult("backToGames")}
        exitHref="/games"
        headingRef={headingRef}
        title={t("resultTitle")}
        subtitle={t("resultSubtitle", { score, seconds: SPEED_TAP_SECONDS })}
        visual={
          <span aria-hidden className="flex size-20 items-center justify-center rounded-full bg-white/15 [&_svg]:size-11">
            <ZapIcon className="fill-[#ffc531] text-[#ffe7a0]" strokeWidth={1.5} />
          </span>
        }
        statCount={3}
        stats={
          <>
            <StatTile icon={<CheckIcon />} tone="bg-success-soft text-success" value={String(score)} label={t("statCorrect")} />
            <StatTile icon={<XIcon />} tone="bg-destructive/10 text-destructive" value={String(wrong)} label={t("statWrong")} />
            <StatTile icon={<ZapIcon className="fill-[#ffc531]" />} tone="bg-warning-soft text-warning-text" value={xpText} label={tResult("statXp")} />
          </>
        }
      />

      {save.kind === "saved" &&
        (save.newBest ? (
          <p className="flex items-center gap-3 rounded-2xl bg-warning-soft px-4 py-3 text-base font-semibold">
            <TrophyIcon className="size-6 shrink-0 text-warning-text" aria-hidden />
            {t("newBest", { best: save.best })}
          </p>
        ) : (
          <p className="flex items-center gap-3 rounded-2xl border px-4 py-3 text-base">
            <TrophyIcon className="size-5 shrink-0 text-muted-foreground" aria-hidden />
            {t("bestSoFar", { best: save.best })}
          </p>
        ))}

      {xpUsedToday && (
        <p className="flex items-center gap-3 rounded-2xl bg-warning-soft px-4 py-3 text-base">
          <ZapIcon className="size-5 shrink-0 text-warning-text" aria-hidden />
          {tResult("xpUsedToday")}
        </p>
      )}

      {save.kind === "guest" ? (
        <p className="px-1 text-sm text-muted-foreground">{t("signInForBest")}</p>
      ) : (
        <p role="status" className="flex items-center gap-2 px-1 text-sm text-muted-foreground">
          {save.kind === "saving" ? (
            <LoaderCircleIcon className="size-4 shrink-0 motion-safe:animate-spin" aria-hidden />
          ) : (
            <CloudCheckIcon className="size-4 shrink-0" aria-hidden />
          )}
          {tResult(save.kind === "saving" ? "save.saving" : "save.account")}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <Button size="lg" className="w-full" onClick={onPlayAgain}>
          <RotateCcwIcon aria-hidden />
          {tResult("playAgain")}
        </Button>
        <Link href="/games" className={cn(buttonVariants({ variant: "outline", size: "lg", className: "w-full" }))}>
          <Gamepad2Icon aria-hidden />
          {tResult("backToGames")}
        </Link>
      </div>
    </div>
  );
}
