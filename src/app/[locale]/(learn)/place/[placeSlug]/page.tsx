import { readFileSync } from "node:fs";
import path from "node:path";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { PLACE_SLUGS } from "@/features/city-map/city-map.constants";
import { cityLessons, loadPlaces, placeImage } from "@/features/city-map/city-map.server";
import { type PlaceDetail, PlaceView } from "@/features/city-map/place-view";
import { loadPlaceDialogue } from "@/features/city-map/relationships.server";
import { charactersFileSchema } from "@/features/dialogue/character.schema";
import { loadDialogueTurnViews } from "@/features/dialogue/dialogue.server";
import { StudyTimerBadge } from "@/features/study-timer/study-timer-badge";
import { routing } from "@/i18n/routing";

/**
 * /place/<place-slug> — หน้าสถานที่ (spec "แผนที่เมือง" · 9.3) · static ทุกสถานที่ (content ตอน build) · slug ที่ไม่มีจริง → 404
 * สถานะ (locked/listen/speak) คิดฝั่ง browser ใน PlaceView จากบทที่จบ · ชื่อคนประจำที่จาก characters.json
 * การกระทำที่ต้องตรวจสิทธิ์จริง (ตรวจคำตอบ/XP/ความสนิท) ทำผ่าน API ที่เรียก requirePlaceStatus (9.4)
 */

type Props = PageProps<"/[locale]/place/[placeSlug]">;

export function generateStaticParams() {
  return PLACE_SLUGS.map((placeSlug) => ({ placeSlug }));
}

function findPlace(slug: string) {
  return loadPlaces().find((place) => place.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, placeSlug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const place = findPlace(placeSlug);
  return place ? { title: place.name[locale] } : {};
}

function loadCharacterNames(): Map<string, string> {
  const file = path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "characters.json");
  const { characters } = charactersFileSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8")));
  return new Map(characters.map((character) => [character.id, character.name]));
}

/**
 * ไม่ใช้ <Suspense> ครอบการอ่าน params (เหมือนหน้าบท): ถ้าครอบ slug ผิดจะได้ HTTP 200 ก่อน notFound() ทำงาน
 * ทุกสถานที่ prerender ไว้แล้ว · instant = false ปิดคำเตือน instant-shell-url-data ของ dev (แชททดสอบ 9.3: console error ทุกครั้งที่เข้าหน้า)
 */
export const instant = false;

export default async function PlacePage({ params }: Props) {
  const { locale, placeSlug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const place = findPlace(placeSlug);
  if (!place) notFound();
  const t = await getTranslations("place");

  const names = loadCharacterNames();
  const image = placeImage(place.imageId);
  const detail: PlaceDetail = {
    slug: place.slug,
    name: place.name[locale],
    description: place.description[locale],
    unlockStage: place.unlockStage,
    speakStage: place.speakStage,
    ...(image ? { image } : {}),
    residents: place.residents.map((id) => ({ id, name: names.get(id) ?? id })),
    topics: place.topics.map((topic) => {
      // บทสนทนาของหัวข้อ (13.2.3f) — ยังไม่มีไฟล์ = ไม่ส่ง ("เร็วๆ นี้") · ไฟล์ผิด = build ล้ม (ตาม loadLessonDialogue)
      const dialogue = loadPlaceDialogue(place.slug, topic.slug);
      return {
        slug: topic.slug,
        title: topic.title[locale],
        ...(topic.minStage !== undefined ? { minStage: topic.minStage } : {}),
        ...(topic.minRelationship ? { minRelationship: topic.minRelationship } : {}),
        ...(dialogue ? { dialogue: loadDialogueTurnViews(dialogue, `${place.slug}/${topic.slug}`) } : {}),
      };
    }),
    phrases: place.phrases.map((phrase) => ({
      id: phrase.id,
      text: phrase.text,
      thai: phrase.thai,
      thaiPhonetic: phrase.thaiPhonetic,
      ...(phrase.audio ? { audio: phrase.audio } : {}),
      ...(phrase.minStage !== undefined ? { minStage: phrase.minStage } : {}),
      ...(phrase.minRelationship ? { minRelationship: phrase.minRelationship } : {}),
    })),
    // ชื่อเกมเฉพาะที่ (ยังไม่มีเกมจริง — เกมใหม่เพิ่มชื่อใน i18n place.gameNames)
    games: place.games.map((id) => ({ id, name: id === "speed-order" ? t("gameNames.speed-order") : id })),
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 p-4 md:p-8">
      <StudyTimerBadge className="-mb-3 self-end" />
      <PlaceView place={detail} lessons={cityLessons()} />
    </div>
  );
}
