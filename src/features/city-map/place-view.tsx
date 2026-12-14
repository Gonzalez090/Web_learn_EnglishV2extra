"use client";

import { ArrowLeftIcon, ArrowRightIcon, Gamepad2Icon, LockIcon, MessagesSquareIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import type { DialogueTurnView } from "@/features/dialogue/dialogue-view";
import { mediaUrl } from "@/features/media/media-url";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { vocabTextMode } from "@/features/vocab/vocab-card-data";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import { type CityLesson, type CityPlace, PLACE_ICON } from "./city-map-view";
import { PlaceConversation } from "./place-conversation";
import { type PlacePhrase, PlacePhrases } from "./place-phrases";
import {
  itemAccess,
  lessonsLeftBefore,
  nextRelationship,
  placeRelationshipLevel,
  placeStatus,
  reachedStage,
  type RelationshipLevel,
} from "./place-status";
import { PlaceStages, PlaceStatusBadge } from "./place-status-badge";

/**
 * หน้าสถานที่ (spec "แผนที่เมือง" + UI/UX · 9.3): ภาพปก (ยังไม่มีภาพ → ไอคอน) + ชื่อ/คำอธิบาย/ป้ายสถานะ + แบนเนอร์ตามสถานะ
 * listen: "ตอนนี้คุณฟังได้แล้ว เรียนถึง Stage {speakStage} อีก {n} บท…" · speak: "คุณพร้อมคุยที่นี่แล้ว…" · locked: บอกว่าเปิดเมื่อไร + ปุ่มไปบทถัดไป (ไม่แสดงเนื้อหา)
 * คนประจำที่ (9.4): ระดับความสนิท + แถบไปถึงระดับถัดไป ("คุยจบอีก n ครั้ง จะเป็น …") จาก GET /api/city/relationships
 *   ยังไม่ login (401) = เพิ่งรู้จักทุกคน + ชวนเข้าสู่ระบบ · ความสนิทเพิ่มเฉพาะคุยจบในสถานะพูดได้ (listen แสดงหมายเหตุ)
 * เรื่องที่คุยได้ (ล็อกบอกเหตุผล · บทสนทนาของสถานที่ยังไม่มีใน content → "เร็วๆ นี้") · วลีที่ใช้ที่นี่ (PlacePhrases) · เกมเฉพาะที่ ("เร็วๆ นี้")
 * เงื่อนไขความสนิทของหัวข้อ/วลี = ระดับสูงสุดในบรรดาคนประจำที่ · stage จากบทที่จบ (บัญชี + ในเครื่อง)
 */

export type PlaceDetail = CityPlace & {
  residents: { id: string; name: string }[];
  /** dialogue = บทสนทนาของหัวข้อ (content/place-dialogues — ยังไม่มีไฟล์ = ไม่มี → "เร็วๆ นี้") */
  topics: { slug: string; title: string; minStage?: number; minRelationship?: RelationshipLevel; dialogue?: DialogueTurnView[] }[];
  phrases: PlacePhrase[];
  games: { id: string; name: string }[];
};

type Relationship = { level: RelationshipLevel; conversationsCompleted: number };
/** undefined = กำลังโหลด · null = ยังไม่ login / โหลดไม่ได้ (ทุกคน = เพิ่งรู้จัก) */
type Relationships = Map<string, Relationship> | null | undefined;

const STRANGER: Relationship = { level: "STRANGER", conversationsCompleted: 0 };

async function loadRelationships(placeSlug: string): Promise<Map<string, Relationship> | null> {
  try {
    const response = await fetch(`/api/city/relationships?place=${encodeURIComponent(placeSlug)}`, { cache: "no-store" });
    if (!response.ok) return null;
    const body = (await response.json()) as { residents?: ({ residentId: string } & Relationship)[] };
    return new Map((body.residents ?? []).map(({ residentId, level, conversationsCompleted }) => [residentId, { level, conversationsCompleted }]));
  } catch {
    return null;
  }
}

export function PlaceView({ place, lessons }: { place: PlaceDetail; lessons: readonly CityLesson[] }) {
  const t = useTranslations("place");
  const tMap = useTranslations("cityMap");
  const [completed, setCompleted] = useState<ReadonlySet<string> | null>(null);
  const [relationships, setRelationships] = useState<Relationships>(undefined);
  // หัวข้อที่กำลังคุย (13.2.3f) · ปิด → กลับมาที่ปุ่มของหัวข้อนั้น
  const [activeTopic, setActiveTopic] = useState<string | null>(null);
  const returnFocusRef = useRef<string | null>(null);

  useEffect(() => {
    if (activeTopic !== null || !returnFocusRef.current) return;
    document.getElementById(`topic-${returnFocusRef.current}`)?.focus();
    returnFocusRef.current = null;
  }, [activeTopic]);

  useEffect(() => {
    let active = true;
    void Promise.all([loadCompletedLessons(), loadRelationships(place.slug)]).then(([done, levels]) => {
      if (!active) return;
      setCompleted(done);
      setRelationships(levels);
    });
    return () => {
      active = false;
    };
  }, [place.slug]);

  const back = (
    <Link href="/city" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "self-start")}>
      <ArrowLeftIcon aria-hidden />
      {t("backToMap")}
    </Link>
  );

  if (completed === null) {
    return (
      <div className="flex flex-col gap-4">
        {back}
        <div role="status" aria-busy="true" className="min-h-64 rounded-3xl bg-primary-soft">
          <span className="sr-only">{t("loading")}</span>
        </div>
      </div>
    );
  }

  const stage = reachedStage(lessons, completed);
  const status = placeStatus(place, stage);
  const nextLesson = lessons.find((lesson) => !completed.has(lesson.key));
  const Icon = PLACE_ICON[place.slug];
  const src = place.image ? mediaUrl(place.image.path) : null;
  const relationshipOf = (residentId: string): Relationship => relationships?.get(residentId) ?? STRANGER;
  const placeLevel = placeRelationshipLevel(place.residents.map((resident) => relationshipOf(resident.id).level));

  // คุยหัวข้อ (13.2.3f): เปิดได้เฉพาะหัวข้อที่ปลดล็อกแล้ว + มีบทสนทนา · listen = ฟัง/พูดตาม · speak = ตรวจ + บันทึกความสนิท
  const talking = activeTopic ? place.topics.find((topic) => topic.slug === activeTopic) : undefined;
  if (talking?.dialogue && status !== "locked" && itemAccess(talking, place, stage, placeLevel).ok) {
    const closeTalk = () => {
      returnFocusRef.current = talking.slug;
      setActiveTopic(null);
    };
    return (
      <div className="flex flex-col gap-6">
        {back}
        <PlaceConversation
          placeSlug={place.slug}
          topic={{ slug: talking.slug, title: talking.title }}
          turns={talking.dialogue}
          mode={status === "speak" ? "speak" : "listen"}
          textMode={vocabTextMode(stage)}
          speakStage={place.speakStage}
          residentName={(id) => place.residents.find((resident) => resident.id === id)?.name ?? id}
          levelName={(level) => tMap(`levels.${level}`)}
          onClose={closeTalk}
          onRecorded={() => void loadRelationships(place.slug).then(setRelationships)}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      {back}

      <header className="surface flex flex-col overflow-hidden">
        {src && place.image ? (
          <Image src={src} alt="" width={place.image.width} height={place.image.height} unoptimized className="aspect-[21/9] w-full object-cover" />
        ) : (
          <span
            aria-hidden
            className={cn(
              "flex aspect-[21/9] w-full items-center justify-center [&_svg]:size-20",
              status === "locked" ? "bg-muted text-muted-foreground" : "bg-primary-soft text-primary",
            )}
          >
            <Icon strokeWidth={1.5} />
          </span>
        )}
        <div className="flex flex-col gap-2 p-5">
          <h1 className="font-heading text-2xl font-bold md:text-3xl">{place.name}</h1>
          <p className="text-base text-muted-foreground">{place.description}</p>
          <PlaceStages unlockStage={place.unlockStage} speakStage={place.speakStage} />
          <span>
            <PlaceStatusBadge status={status} unlockStage={place.unlockStage} speakStage={place.speakStage} />
          </span>
        </div>
      </header>

      <section
        aria-label={t("bannerLabel")}
        className={cn(
          "flex flex-col gap-3 rounded-3xl p-5 md:flex-row md:items-center",
          status === "speak" ? "bg-success-soft" : status === "listen" ? "bg-primary-soft" : "bg-muted",
        )}
      >
        <p className="min-w-0 flex-1 text-base font-semibold">
          {status === "speak"
            ? t("banner.speak")
            : status === "listen"
              ? nextLesson
                ? t("banner.listen", { stage: place.speakStage, count: lessonsLeftBefore(lessons, completed, place.speakStage) })
                : t("banner.listenSoon", { stage: place.speakStage })
              : t("banner.locked", { stage: place.unlockStage - 1 })}
        </p>
        {status !== "speak" && nextLesson && (
          <Link href={nextLesson.href} className={cn(buttonVariants({ size: "lg" }), "shrink-0 self-start md:self-center")}>
            {tMap("banner.cta")}
            <ArrowRightIcon aria-hidden />
          </Link>
        )}
      </section>

      {status !== "locked" && (
        <>
          <section aria-labelledby="place-residents" className="flex flex-col gap-3">
            <h2 id="place-residents" className="font-heading text-xl font-bold">
              {t("residentsTitle")}
            </h2>
            {relationships === null ? (
              <p className="text-base text-muted-foreground">{t("relationship.signIn")}</p>
            ) : status === "listen" ? (
              <p className="text-base text-muted-foreground">{t("relationship.listenNote")}</p>
            ) : null}
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {place.residents.map((resident) => {
                const relationship = relationshipOf(resident.id);
                const next = nextRelationship(relationship.conversationsCompleted);
                return (
                  <li key={resident.id} className="surface flex items-start gap-3 p-4">
                    <span aria-hidden className="flex size-12 shrink-0 items-center justify-center rounded-full bg-speak-soft font-heading text-lg font-bold">
                      {resident.name.slice(0, 1)}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <span className="font-semibold">{resident.name}</span>
                      <span className="self-start rounded-full bg-primary-soft px-2.5 py-0.5 text-sm font-semibold text-primary">
                        {tMap(`levels.${relationship.level}`)}
                      </span>
                      {relationships !== undefined &&
                        (next ? (
                          <>
                            <span aria-hidden className="h-2 overflow-hidden rounded-full bg-muted">
                              <span
                                className="block h-full rounded-full bg-success"
                                style={{ width: `${Math.round(next.progress * 100)}%` }}
                              />
                            </span>
                            <span className="text-sm text-muted-foreground">
                              {t("relationship.toNext", {
                                done: relationship.conversationsCompleted,
                                count: next.needed,
                                level: tMap(`levels.${next.level}`),
                              })}
                            </span>
                          </>
                        ) : (
                          <span className="text-sm text-muted-foreground">{t("relationship.max")}</span>
                        ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="place-topics" className="flex flex-col gap-3">
            <h2 id="place-topics" className="font-heading text-xl font-bold">
              {t("topicsTitle")}
            </h2>
            <ul className="flex flex-col gap-2">
              {place.topics.map((topic) => {
                const access = itemAccess(topic, place, stage, placeLevel);
                return (
                  <li
                    key={topic.slug}
                    className={cn("flex items-start gap-3 rounded-2xl p-4", access.ok ? "surface" : "border border-dashed text-muted-foreground")}
                  >
                    {access.ok ? (
                      <MessagesSquareIcon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                    ) : (
                      <LockIcon className="mt-0.5 size-5 shrink-0" aria-hidden />
                    )}
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className={cn("font-semibold", !access.ok && "text-foreground")}>{topic.title}</span>
                      {access.ok && topic.dialogue ? (
                        <Button
                          id={`topic-${topic.slug}`}
                          size="lg"
                          variant={status === "speak" ? "default" : "outline"}
                          className="mt-1 self-start"
                          onClick={() => setActiveTopic(topic.slug)}
                        >
                          <MessagesSquareIcon aria-hidden />
                          {t(status === "speak" ? "topicStart" : "topicListen")}
                        </Button>
                      ) : (
                        <span className="text-sm">
                          {access.ok
                            ? t("topicSoon")
                            : access.reason === "stage"
                              ? tMap("topic.lockedStage", { stage: access.stage })
                              : tMap("topic.lockedRelationship", { level: tMap(`levels.${access.level}`) })}
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="place-phrases" className="flex flex-col gap-3">
            <h2 id="place-phrases" className="font-heading text-xl font-bold">
              {t("phrasesTitle")}
            </h2>
            {place.phrases.length > 0 ? (
              <PlacePhrases phrases={place.phrases} status={status} unlockStage={place.unlockStage} stage={stage} level={placeLevel} />
            ) : (
              <p className="text-base text-muted-foreground">{t("phrasesEmpty")}</p>
            )}
          </section>

          {place.games.length > 0 && (
            <section aria-labelledby="place-games" className="flex flex-col gap-3">
              <h2 id="place-games" className="font-heading text-xl font-bold">
                {t("gamesTitle")}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {place.games.map((game) => (
                  <li key={game.id} className="surface flex items-center gap-3 p-4">
                    <Gamepad2Icon className="size-6 shrink-0 text-muted-foreground" aria-hidden />
                    <span className="min-w-0 flex-1 font-semibold">{game.name}</span>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-sm text-muted-foreground">{t("comingSoon")}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
      )}
    </div>
  );
}
