"use client";

import { CheckIcon, Gamepad2Icon, RotateCcwIcon, XIcon, ZapIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button, buttonVariants } from "@/components/ui/button";
import { ResultHero, StatTile } from "@/components/ui/result-hero";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { SPEED_TAP_SECONDS } from "../mini-games";
import type { GameAnswer } from "../shared/game-scoring";

/** หน้าผล Speed Tap (7.6.3.1): ตอบถูก (คะแนน) + แตะผิด · เล่นอีกครั้ง / กลับหน้ามินิเกม — XP + สถิติดีสุดเพิ่มใน 7.6.3.2 */
export function SpeedTapResult({
  headingRef,
  answers,
  onPlayAgain,
}: {
  headingRef?: React.Ref<HTMLHeadingElement>;
  answers: readonly GameAnswer[];
  onPlayAgain: () => void;
}) {
  const t = useTranslations("miniGames.speed");
  const tResult = useTranslations("game.result");
  const score = answers.filter((answer) => answer.outcome === "correct").length;
  const wrong = answers.length - score;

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
        statCount={2}
        stats={
          <>
            <StatTile icon={<CheckIcon />} tone="bg-success-soft text-success" value={String(score)} label={t("statCorrect")} />
            <StatTile icon={<XIcon />} tone="bg-destructive/10 text-destructive" value={String(wrong)} label={t("statWrong")} />
          </>
        }
      />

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
