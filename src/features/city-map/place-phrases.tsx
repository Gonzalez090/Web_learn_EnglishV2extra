"use client";

import { LanguagesIcon, LockIcon, SpeechIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { AudioButton } from "@/features/audio/audio-button";
import { DIALOGUE_SLOW_RATE } from "@/features/dialogue/dialogue-view";

import { itemAccess, type RelationshipLevel } from "./place-status";

/**
 * วลีที่ใช้ที่สถานที่นี้ (spec "แผนที่เมือง" + UI/UX หน้าสถานที่ · 9.3): ข้อความอังกฤษ + ปุ่มฟัง / ฟังช้า (rate 0.85 เหมือนบทสนทนา)
 * listen: แสดงคำแปลไทยตลอด · speak: ซ่อนคำแปล กด "ดูคำแปล" ได้ · คำอ่านไทยกดดูได้ทั้งสองแบบ
 * วลีที่ติดเงื่อนไข (minStage / minRelationship) = กุญแจ + เหตุผล (ไม่แสดงข้อความ)
 */

/** ปุ่มในการ์ดวลีตัดบรรทัด/หดได้ (แชททดสอบ 9.3: "Thai pronunciation" ตัวใหญ่ที่ 320 กว้าง 251px ดันการ์ดล้น) */
const TOOL_BUTTON = "h-auto min-h-11 max-w-full min-w-0 shrink py-2 whitespace-normal";

export type PlacePhrase = {
  id: string;
  text: string;
  thai: string;
  thaiPhonetic: string;
  audio?: string;
  minStage?: number;
  minRelationship?: RelationshipLevel;
};

export function PlacePhrases({
  phrases,
  status,
  unlockStage,
  stage,
  level,
}: {
  phrases: readonly PlacePhrase[];
  status: "listen" | "speak";
  unlockStage: number;
  stage: number;
  level: RelationshipLevel;
}) {
  const t = useTranslations("place");
  const tMap = useTranslations("cityMap");
  return (
    <ul className="flex flex-col gap-3">
      {phrases.map((phrase) => {
        const access = itemAccess(phrase, { unlockStage }, stage, level);
        if (!access.ok) {
          return (
            <li key={phrase.id} className="flex items-center gap-3 rounded-2xl border border-dashed p-4 text-muted-foreground">
              <LockIcon className="size-5 shrink-0" aria-hidden />
              <span className="text-base">
                {access.reason === "stage"
                  ? tMap("topic.lockedStage", { stage: access.stage })
                  : tMap("topic.lockedRelationship", { level: tMap(`levels.${access.level}`) })}
              </span>
            </li>
          );
        }
        return <PhraseRow key={phrase.id} phrase={phrase} showThaiAlways={status === "listen"} toolsLabel={t("phraseTools")} />;
      })}
    </ul>
  );
}

function PhraseRow({ phrase, showThaiAlways, toolsLabel }: { phrase: PlacePhrase; showThaiAlways: boolean; toolsLabel: string }) {
  const t = useTranslations("dialogue");
  const [showThai, setShowThai] = useState(false);
  const [showPhonetic, setShowPhonetic] = useState(false);
  return (
    <li className="surface flex flex-col gap-2 p-4">
      <p lang="en" className="text-lg font-semibold [overflow-wrap:anywhere]">
        {phrase.text}
      </p>
      {showPhonetic && <p className="text-base text-muted-foreground">{phrase.thaiPhonetic}</p>}
      {(showThaiAlways || showThai) && <p className="text-base">{phrase.thai}</p>}
      <div role="group" aria-label={toolsLabel} className="flex flex-wrap gap-2">
        <AudioButton path={phrase.audio} speed="normal" label={phrase.text} />
        <AudioButton path={phrase.audio} speed="slow" rate={DIALOGUE_SLOW_RATE} label={phrase.text} />
        {!showThaiAlways && (
          <Button variant="outline" aria-pressed={showThai} onClick={() => setShowThai((value) => !value)} className={TOOL_BUTTON}>
            <LanguagesIcon aria-hidden />
            {t("translation")}
          </Button>
        )}
        <Button variant="outline" aria-pressed={showPhonetic} onClick={() => setShowPhonetic((value) => !value)} className={TOOL_BUTTON}>
          <SpeechIcon aria-hidden />
          {t("phonetic")}
        </Button>
      </div>
    </li>
  );
}
