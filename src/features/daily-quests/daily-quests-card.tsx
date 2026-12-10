"use client";

import { BookOpenIcon, CircleCheckIcon, Gamepad2Icon, GiftIcon, type LucideIcon, MessagesSquareIcon, MicIcon, RotateCcwIcon, StoreIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { signInWithGoogle } from "@/features/auth/auth.actions";
import { localDateKey } from "@/features/progress/save-game-results";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { GAME_SCORE_PERCENT, QUEST_BONUS_XP, QUEST_XP, type QuestType, type QuestView } from "./quests";

/**
 * การ์ดภารกิจประจำวันในหน้าหลัก (spec · 10.3.1): 3 อัน (ไอคอน + คำอธิบาย + แถบ progress + ✓ เมื่อครบ) กดแล้วพาไปทำทันที (deep link)
 * + โบนัสเมื่อครบ 3 · วันที่ตามเครื่อง (รีเซ็ตเที่ยงคืน) · ยังไม่ login = ชวนเข้าสู่ระบบ (ภารกิจเก็บในบัญชี) · ไม่มีภารกิจที่ทำได้ = ข้อความ
 */

const ICON: Record<QuestType, LucideIcon> = {
  LEARN_NEW_WORDS: BookOpenIcon,
  GAME_SCORE: Gamepad2Icon,
  FINISH_DIALOGUE: MessagesSquareIcon,
  PRONOUNCE_WORDS: MicIcon,
  REVIEW_MISTAKES: RotateCcwIcon,
  PLACE_CONVERSATION: StoreIcon,
};

/** undefined = กำลังโหลด · null = ยังไม่ login / โหลดไม่ได้ */
type Quests = QuestView[] | null | undefined;

export function DailyQuestsCard() {
  const t = useTranslations("quests");
  const tAuth = useTranslations("auth");
  const locale = useLocale();
  const [quests, setQuests] = useState<Quests>(undefined);

  useEffect(() => {
    let active = true;
    void fetch(`/api/quests?date=${localDateKey()}&locale=${locale}`, { cache: "no-store" })
      .then(async (response) => (response.ok ? ((await response.json()) as { quests?: QuestView[] }).quests ?? [] : null))
      .catch(() => null)
      .then((value) => {
        if (active) setQuests(value);
      });
    return () => {
      active = false;
    };
  }, [locale]);

  return (
    <section aria-labelledby="home-quests-title" className="flex flex-col gap-3">
      <h2 id="home-quests-title" className="font-heading text-lg font-bold">
        {t("title")}
      </h2>
      {quests === undefined ? (
        <div role="status" aria-busy="true" className="surface min-h-28">
          <span className="sr-only">{t("loading")}</span>
        </div>
      ) : quests === null ? (
        // ยังไม่ login: ข้อความ + ปุ่มเข้าสู่ระบบในการ์ด (ข้อเสนอแชททดสอบ 10.3.1) — server action เดียวกับปุ่มใน sidebar
        <form action={signInWithGoogle} className="surface flex flex-col items-start gap-3 p-4">
          <p className="text-base text-muted-foreground">{t("signIn")}</p>
          <Button type="submit" size="lg">
            {tAuth("signInWithGoogle")}
          </Button>
        </form>
      ) : quests.length === 0 ? (
        <p className="surface p-4 text-base text-muted-foreground">{t("none")}</p>
      ) : (
        <>
          <ul className="surface grid divide-y p-0">
            {quests.map((quest) => {
              const Icon = ICON[quest.type];
              return (
                <li key={quest.slot}>
                  <Link
                    href={quest.href}
                    className="flex items-center gap-3 p-4 outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "flex size-11 shrink-0 items-center justify-center rounded-xl [&_svg]:size-5",
                        quest.completed ? "bg-success-soft text-success" : "bg-primary-soft text-primary",
                      )}
                    >
                      {quest.completed ? <CircleCheckIcon /> : <Icon />}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="text-base font-semibold">
                        {t(`types.${quest.type}`, { goal: quest.goal, percent: GAME_SCORE_PERCENT })}
                        {quest.lesson && quest.type !== "LEARN_NEW_WORDS" && (
                          <span className="font-normal text-muted-foreground"> · {t("lesson", { number: quest.lesson.number, title: quest.lesson.title })}</span>
                        )}
                      </span>
                      <span aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
                        <span className="block h-full rounded-full bg-success" style={{ width: `${Math.round((quest.progress / quest.goal) * 100)}%` }} />
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {quest.completed ? t("done", { xp: QUEST_XP }) : t("progress", { progress: quest.progress, goal: quest.goal, xp: QUEST_XP })}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <GiftIcon className="size-4 shrink-0" aria-hidden />
            {quests.every((quest) => quest.completed) ? t("bonusDone", { xp: QUEST_BONUS_XP }) : t("bonus", { xp: QUEST_BONUS_XP })}
          </p>
        </>
      )}
    </section>
  );
}
