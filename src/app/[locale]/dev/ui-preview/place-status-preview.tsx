"use client";

import { CircleCheckIcon, LockIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { RELATIONSHIP_LEVELS } from "@/features/city-map/city-map.constants";
import type { Place } from "@/features/city-map/place.schema";
import { itemAccess, MAX_STAGE, placeStatus, type RelationshipLevel } from "@/features/city-map/place-status";
import { PlaceStages, PlaceStatusBadge } from "@/features/city-map/place-status-badge";

/**
 * สถานะสถานที่ตาม stage (9.1 · dev-only): เลือก stage ที่ไปถึง + ระดับความสนิท → สถานะทุกสถานที่ + topic ที่เปิด/ติดอะไร
 * logic จริงอยู่ที่ features/city-map/place-status.ts (server ใช้ตัวเดียวกันตรวจสิทธิ์)
 */
export function PlaceStatusPreview({ places }: { places: readonly Place[] }) {
  const t = useTranslations("devUiPreview");
  const tMap = useTranslations("cityMap");
  const locale = useLocale() === "en" ? "en" : "th";
  const levelId = useId();
  const [stage, setStage] = useState(2);
  const [level, setLevel] = useState<RelationshipLevel>("STRANGER");

  return (
    <div className="flex flex-col gap-4">
      <div role="group" aria-label={t("placeStageLabel")} className="flex flex-wrap gap-2">
        {Array.from({ length: MAX_STAGE }, (_, i) => i + 1).map((value) => (
          <Button key={value} variant={value === stage ? "default" : "outline"} aria-pressed={value === stage} onClick={() => setStage(value)}>
            {t("placeStageOption", { stage: value })}
          </Button>
        ))}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={levelId} className="text-base font-semibold">
          {t("placeLevelLabel")}
        </label>
        <select
          id={levelId}
          value={level}
          onChange={(event) => setLevel(event.target.value as RelationshipLevel)}
          className="min-h-12 w-full max-w-xs rounded-xl border bg-background px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {RELATIONSHIP_LEVELS.map((value) => (
            <option key={value} value={value}>
              {tMap(`levels.${value}`)}
            </option>
          ))}
        </select>
      </div>

      <ul className="grid gap-3 md:grid-cols-2">
        {places.map((place) => (
          <li key={place.slug} className="surface flex flex-col gap-2 p-4">
            <span className="font-heading text-lg font-bold">{place.name[locale]}</span>
            <PlaceStages unlockStage={place.unlockStage} speakStage={place.speakStage} />
            <span>
              <PlaceStatusBadge status={placeStatus(place, stage)} unlockStage={place.unlockStage} speakStage={place.speakStage} />
            </span>
            <ul className="flex flex-col gap-1 text-sm">
              {place.topics.map((topic) => {
                const access = itemAccess(topic, place, stage, level);
                return (
                  <li key={topic.slug} className="flex items-start gap-2">
                    {access.ok ? (
                      <CircleCheckIcon className="mt-0.5 size-4 shrink-0 text-success" aria-hidden />
                    ) : (
                      <LockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
                    )}
                    <span>
                      {topic.title[locale]} —{" "}
                      {access.ok
                        ? tMap("topic.open")
                        : access.reason === "stage"
                          ? tMap("topic.lockedStage", { stage: access.stage })
                          : tMap("topic.lockedRelationship", { level: tMap(`levels.${access.level}`) })}
                    </span>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
