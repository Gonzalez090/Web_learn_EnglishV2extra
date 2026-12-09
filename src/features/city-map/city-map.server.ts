import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { listLessonRoutes } from "@/features/curriculum/lessons.server";
import { completedLessonKeysForUser } from "@/features/progress/completed-lessons.server";
import { lessonKey } from "@/features/progress/load-progress";

import { type Place, placesFileSchema } from "./place.schema";
import { type PlaceStatus, placeStatus, reachedStage, type StageLesson, statusAtLeast } from "./place-status";

/**
 * แผนที่เมืองฝั่ง server (9.1): อ่าน content/places.json + ตรวจสิทธิ์เข้าสถานที่จาก stage ที่ผู้ใช้ไปถึงในบัญชี
 * (spec "ตรวจสิทธิ์เข้าสถานที่และบทสนทนาฝั่ง server ด้วย") — API ของหน้าสถานที่/บทสนทนา/XP (9.3–9.4) เรียก requirePlaceStatus ก่อนทำงาน
 * ความสนิทกับคนประจำที่ (topic/phrase ที่มี minRelationship) เพิ่มใน 9.4
 */

const CONTENT_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content");

export function loadPlaces(): Place[] {
  return placesFileSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ path.join(CONTENT_DIR, "places.json"), "utf-8"))).places;
}

/** ทุกบทตามลำดับเรียน (stage → เลขบท) ในรูปที่ reachedStage ใช้ */
export function stageLessons(): StageLesson[] {
  return listLessonRoutes().flatMap(({ stageSlug, lessonSlug }) => {
    const stage = STAGE_SLUGS.indexOf(stageSlug as (typeof STAGE_SLUGS)[number]) + 1;
    return stage > 0 ? [{ stage, key: lessonKey(stage, lessonSlug) }] : [];
  });
}

export type PlaceAccess =
  | { ok: true; place: Place; stage: number; status: PlaceStatus }
  /** not_found = ไม่มีสถานที่นี้ · locked = ยังไม่เปิด · listen_only = ต้องพูดได้ (speak) แต่ตอนนี้แค่ฟังได้ */
  | { ok: false; reason: "not_found" | "locked" | "listen_only"; stage: number };

/** ตรวจสิทธิ์จากชุดบทที่จบ (ไม่แตะฐานข้อมูล — ทดสอบได้) */
export function placeAccessFor(completed: ReadonlySet<string>, placeSlug: string, needed: Exclude<PlaceStatus, "locked">): PlaceAccess {
  const stage = reachedStage(stageLessons(), completed);
  const place = loadPlaces().find((item) => item.slug === placeSlug);
  if (!place) return { ok: false, reason: "not_found", stage };
  const status = placeStatus(place, stage);
  if (statusAtLeast(status, needed)) return { ok: true, place, stage, status };
  return { ok: false, reason: status === "locked" ? "locked" : "listen_only", stage };
}

/** ผู้ใช้ที่ login: เข้าสถานที่นี้ในระดับ needed ได้ไหม (listen = เข้า/ฟัง · speak = ตรวจคำตอบ/XP/ความสนิท) */
export async function requirePlaceStatus(userId: string, placeSlug: string, needed: Exclude<PlaceStatus, "locked">): Promise<PlaceAccess> {
  return placeAccessFor(await completedLessonKeysForUser(userId), placeSlug, needed);
}
