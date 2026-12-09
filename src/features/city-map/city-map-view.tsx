"use client";

import {
  ArrowRightIcon,
  BriefcaseIcon,
  CoffeeIcon,
  HospitalIcon,
  HouseIcon,
  LandmarkIcon,
  type LucideIcon,
  MapPinnedIcon,
  PartyPopperIcon,
  PlaneIcon,
  SchoolIcon,
  StoreIcon,
  TrainFrontIcon,
  TreesIcon,
  UtensilsIcon,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import { mediaUrl } from "@/features/media/media-url";
import { loadCompletedLessons } from "@/features/progress/load-progress";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

import type { PLACE_SLUGS } from "./city-map.constants";
import {
  lessonsLeftBefore,
  nextPlaceToUnlock,
  placeStatus,
  reachedStage,
  type StageLesson,
} from "./place-status";
import { PlaceStages, PlaceStatusBadge } from "./place-status-badge";

/**
 * หน้าแผนที่เมือง (spec "แผนที่เมือง" + UI/UX · 9.2): แบนเนอร์ (stage ที่ไปถึง + สถานที่ถัดไปที่จะเปิด + เหลืออีกกี่บท → ปุ่มไปบทถัดไป)
 * + grid การ์ดสถานที่ (ภาพ/ไอคอน · ชื่อ · ป้ายสถานะ · "ฟังได้ Stage x · พูดได้ Stage y") · ล็อก = สีจาง + กุญแจ
 * stage คิดจากบทที่จบ (บัญชี + ในเครื่อง — เหมือนหน้าหลัก) · การ์ดเป็นลิงก์ไปหน้าสถานที่ (9.3 · ล็อกก็กดได้ — หน้าสถานที่บอกว่าเปิดเมื่อไร)
 * ยังไม่มีภาพสถานที่ใน content → ไอคอนประจำสถานที่แทน
 */

export type CityPlace = {
  slug: (typeof PLACE_SLUGS)[number];
  name: string;
  description: string;
  unlockStage: number;
  speakStage: number;
  image?: { path: string; width: number; height: number };
};

/** บทตามลำดับเรียน + ลิงก์ของบท (ปุ่มไปบทถัดไปในแบนเนอร์) */
export type CityLesson = StageLesson & { href: string };

/** ไอคอนประจำสถานที่ (แทนภาพจนกว่าจะมีภาพใน content) — ใช้ในแผนที่และหน้าสถานที่ */
export const PLACE_ICON: Record<CityPlace["slug"], LucideIcon> = {
  home: HouseIcon,
  park: TreesIcon,
  store: StoreIcon,
  cafe: CoffeeIcon,
  school: SchoolIcon,
  restaurant: UtensilsIcon,
  station: TrainFrontIcon,
  hospital: HospitalIcon,
  "airport-hotel": PlaneIcon,
  "bank-post": LandmarkIcon,
  office: BriefcaseIcon,
};

export function CityMapView({
  places,
  lessons,
}: {
  places: readonly CityPlace[];
  lessons: readonly CityLesson[];
}) {
  const t = useTranslations("cityMap");
  const [completed, setCompleted] = useState<ReadonlySet<string> | null>(null);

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
    return (
      <div
        role="status"
        aria-busy="true"
        className="min-h-40 rounded-3xl bg-primary-soft"
      >
        <span className="sr-only">{t("loading")}</span>
      </div>
    );
  }

  const stage = reachedStage(lessons, completed);
  const nextLesson = lessons.find((lesson) => !completed.has(lesson.key));
  const nextPlace = nextPlaceToUnlock(places, stage);

  return (
    <div className="flex flex-col gap-6">
      <section
        aria-labelledby="city-banner-title"
        className="flex flex-col gap-3 rounded-3xl bg-primary-soft p-5 md:flex-row md:items-center md:gap-5"
      >
        <span
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground [&_svg]:size-7"
        >
          {nextPlace ? <MapPinnedIcon /> : <PartyPopperIcon />}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h2 id="city-banner-title" className="font-heading text-xl font-bold">
            {t("banner.stage", { stage })}
          </h2>
          <p className="text-base">
            {nextPlace
              ? nextLesson
                ? t("banner.nextPlace", {
                    place: nextPlace.name,
                    stage: nextPlace.unlockStage - 1,
                    count: lessonsLeftBefore(
                      lessons,
                      completed,
                      nextPlace.unlockStage,
                    ),
                  })
                : t("banner.nextPlaceSoon", {
                    place: nextPlace.name,
                    stage: nextPlace.unlockStage - 1,
                  })
              : t("banner.allOpen")}
          </p>
        </div>
        {nextLesson && (
          <Link
            href={nextLesson.href}
            className={cn(
              buttonVariants({ size: "lg" }),
              "shrink-0 self-start md:self-center",
            )}
          >
            {t("banner.cta")}
            <ArrowRightIcon aria-hidden />
          </Link>
        )}
      </section>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {places.map((place) => {
          const status = placeStatus(place, stage);
          const locked = status === "locked";
          const Icon = PLACE_ICON[place.slug];
          const src = place.image ? mediaUrl(place.image.path) : null;
          return (
            // ล็อก = พื้น/ภาพจาง + กุญแจ (ไม่ใช้ opacity ทั้งใบ — ข้อความต้องยังอ่านได้ ≥ 4.5:1)
            <li key={place.slug}>
              <Link
                href={`/place/${place.slug}`}
                className={cn(
                  "surface flex h-full flex-col overflow-hidden transition-colors outline-none hover:border-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  locked && "border-dashed bg-muted/40",
                )}
              >
                {src && place.image ? (
                  <Image
                    src={src}
                    alt=""
                    width={place.image.width}
                    height={place.image.height}
                    unoptimized
                    className={cn(
                      "aspect-[16/9] w-full object-cover",
                      locked && "grayscale",
                    )}
                  />
                ) : (
                  <span
                    aria-hidden
                    className={cn(
                      "flex aspect-[16/9] w-full items-center justify-center [&_svg]:size-14",
                      locked
                        ? "bg-muted text-muted-foreground"
                        : "bg-primary-soft text-primary",
                    )}
                  >
                    <Icon strokeWidth={1.5} />
                  </span>
                )}
                <div className="flex flex-1 flex-col gap-2 p-4">
                  <h3 className="font-heading text-lg font-bold">
                    {place.name}
                  </h3>
                  <p className="text-base text-muted-foreground">
                    {place.description}
                  </p>
                  <PlaceStages
                    unlockStage={place.unlockStage}
                    speakStage={place.speakStage}
                  />
                  <span className="mt-auto pt-1">
                    <PlaceStatusBadge
                      status={status}
                      unlockStage={place.unlockStage}
                      speakStage={place.speakStage}
                    />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
