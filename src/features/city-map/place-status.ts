import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";

import { RELATIONSHIP_LEVELS } from "./city-map.constants";

/**
 * สถานะสถานที่ในแผนที่เมือง (spec "แผนที่เมือง" · 9.1) — ใช้ทั้ง server (ตรวจสิทธิ์) และ browser (แผนที่/หน้าสถานที่)
 * stage ที่ไปถึง = stage ของบทแรกที่ยังไม่จบ (ตามลำดับเรียน) · จบทุกบทที่มีแล้ว = stage สุดท้าย + 1 (สูงสุด 8)
 *   → "เปิดเมื่อจบ Stage {unlockStage − 1}": จบ Stage 1 ครบ = ไปถึง Stage 2 = บ้านเปิด (ฟังได้)
 * locked: stage < unlockStage · listen: unlockStage ≤ stage < speakStage · speak: stage ≥ speakStage
 * topics/phrases: minStage ของตัวเอง (ไม่ใส่ = unlockStage ของสถานที่) + minRelationship (ระดับความสนิทกับคนประจำที่)
 */

export type PlaceStatus = "locked" | "listen" | "speak";
export type RelationshipLevel = (typeof RELATIONSHIP_LEVELS)[number];

export const MAX_STAGE = STAGE_SLUGS.length;

/** บทตามลำดับเรียน: key = "<stage>/<lessonSlug>" (เหมือน lessonKey ของ progress) */
export type StageLesson = { stage: number; key: string };

export function reachedStage(lessons: readonly StageLesson[], completed: ReadonlySet<string>): number {
  const next = lessons.find((lesson) => !completed.has(lesson.key));
  if (next) return next.stage;
  const last = lessons.at(-1);
  return last ? Math.min(last.stage + 1, MAX_STAGE) : 1;
}

/** บทที่ยังไม่จบใน stage ที่ต่ำกว่า target — "เรียนอีก n บท ถึง Stage {target}" (แบนเนอร์ 9.2) */
export function lessonsLeftBefore(lessons: readonly StageLesson[], completed: ReadonlySet<string>, targetStage: number): number {
  return lessons.filter((lesson) => lesson.stage < targetStage && !completed.has(lesson.key)).length;
}

export function placeStatus(place: { unlockStage: number; speakStage: number }, stage: number): PlaceStatus {
  if (stage < place.unlockStage) return "locked";
  return stage < place.speakStage ? "listen" : "speak";
}

/** สถานะไหน "ถึง" สถานะที่ต้องการแล้ว (speak ทำทุกอย่างของ listen ได้) */
export function statusAtLeast(status: PlaceStatus, needed: Exclude<PlaceStatus, "locked">): boolean {
  return needed === "listen" ? status !== "locked" : status === "speak";
}

export function relationshipAtLeast(level: RelationshipLevel, needed: RelationshipLevel): boolean {
  return RELATIONSHIP_LEVELS.indexOf(level) >= RELATIONSHIP_LEVELS.indexOf(needed);
}

export type ItemAccess =
  | { ok: true }
  /** ติด stage → บอกว่าเปิดที่ Stage ไหน */
  | { ok: false; reason: "stage"; stage: number }
  /** ติดความสนิท → บอกระดับที่ต้องถึง */
  | { ok: false; reason: "relationship"; level: RelationshipLevel };

/** topic/phrase ของสถานที่: ติด stage ก่อน (บอกเหตุผลเดียวที่ชัดที่สุด) แล้วค่อยความสนิท */
export function itemAccess(
  item: { minStage?: number; minRelationship?: RelationshipLevel },
  place: { unlockStage: number },
  stage: number,
  level: RelationshipLevel,
): ItemAccess {
  const minStage = item.minStage ?? place.unlockStage;
  if (stage < minStage) return { ok: false, reason: "stage", stage: minStage };
  if (item.minRelationship && !relationshipAtLeast(level, item.minRelationship)) return { ok: false, reason: "relationship", level: item.minRelationship };
  return { ok: true };
}

/** สถานที่ถัดไปที่จะเปิด (unlockStage ต่ำสุดที่ยังล็อก) — แบนเนอร์แผนที่ (9.2) · ไม่มี = เปิดครบแล้ว */
export function nextPlaceToUnlock<T extends { unlockStage: number }>(places: readonly T[], stage: number): T | undefined {
  return places.filter((place) => place.unlockStage > stage).sort((a, b) => a.unlockStage - b.unlockStage)[0];
}
