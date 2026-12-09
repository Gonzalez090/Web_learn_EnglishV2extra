import { readFileSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { loadPlaces } from "@/features/city-map/city-map.server";
import { type CityLesson, CityMapView, type CityPlace } from "@/features/city-map/city-map-view";
import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { listLessonRoutes } from "@/features/curriculum/lessons.server";
import { imageManifestSchema } from "@/features/media/media-manifest.schema";
import { lessonKey } from "@/features/progress/load-progress";
import { routing } from "@/i18n/routing";

/**
 * /city — แผนที่เมือง (spec "แผนที่เมือง" · 9.2) · static (สถานที่/บทจาก content ตอน build) · stage ที่ไปถึงคิดฝั่ง browser ใน CityMapView
 * ไม่ต้อง login (เหมือนหน้าบท/มินิเกม: ยังไม่ login ใช้ความคืบหน้าในเครื่อง) · ภาพสถานที่ = imageId ใน image-manifest (ยังไม่มี → ไอคอน)
 */

export async function generateMetadata({ params }: PageProps<"/[locale]/city">): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: "cityMap" });
  return { title: t("metaTitle") };
}

function loadImages() {
  const file = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "image-manifest.json");
  return imageManifestSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8"))).images;
}

export default async function CityPage({ params }: PageProps<"/[locale]/city">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations("cityMap");

  const images = new Map(loadImages().map((image) => [image.id, image]));
  const places: CityPlace[] = loadPlaces().map((place) => {
    const image = place.imageId ? images.get(place.imageId) : undefined;
    return {
      slug: place.slug,
      name: place.name[locale],
      description: place.description[locale],
      unlockStage: place.unlockStage,
      speakStage: place.speakStage,
      ...(image ? { image: { path: image.path, width: image.width, height: image.height } } : {}),
    };
  });
  const lessons: CityLesson[] = listLessonRoutes().flatMap(({ stageSlug, lessonSlug }) => {
    const stage = STAGE_SLUGS.indexOf(stageSlug as (typeof STAGE_SLUGS)[number]) + 1;
    return stage > 0 ? [{ stage, key: lessonKey(stage, lessonSlug), href: `/stage/${stageSlug}/lesson/${lessonSlug}` }] : [];
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-4 md:p-8">
      <header className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-bold md:text-3xl">{t("title")}</h1>
        <p className="text-base text-muted-foreground">{t("intro")}</p>
      </header>
      <CityMapView places={places} lessons={lessons} />
    </div>
  );
}
