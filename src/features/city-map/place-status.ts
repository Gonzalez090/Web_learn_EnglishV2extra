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

/**
 * ความสนิทกับคนประจำที่ (9.4 · ผู้ใช้ให้เลือกแบบเน้นพูดและใช้ได้จริง 2026-12-09):
 * ขึ้นระดับเมื่อ "คุยจบ" รวมครบ 2 / 5 / 10 ครั้ง (คนคุ้นหน้า / เพื่อน / เพื่อนสนิท)
 * คุยจบ = จบบทสนทนาของหัวข้อในสถานะพูดได้ + พูดผ่าน ≥ 60% ของเทิร์นผู้เรียน · หัวข้อเดิมนับได้วันละครั้ง (ต้องกลับมาพูดหลายวัน/หลายหัวข้อ)
 */
export const RELATIONSHIP_THRESHOLDS: Record<RelationshipLevel, number> = { STRANGER: 0, ACQUAINTANCE: 2, FRIEND: 5, CLOSE_FRIEND: 10 };
export const CONVERSATION_PASS_RATIO = 0.6;
/** XP ต่อการคุยจบที่นับ (วันละครั้งต่อหัวข้อ) */
export const PLACE_CONVERSATION_XP = 20;

export function levelForConversations(count: number): RelationshipLevel {
  return [...RELATIONSHIP_LEVELS].reverse().find((level) => count >= RELATIONSHIP_THRESHOLDS[level]) ?? "STRANGER";
}

/**
 * ระดับถัดไป + ต้องคุยจบอีกกี่ครั้ง (ระดับสูงสุดแล้ว = null)
 * progress = ความคืบหน้าเฉพาะช่วงของระดับปัจจุบัน 0–1 (ผู้ใช้สั่ง 2026-12-09: เช่น 3 ครั้ง ช่วง 2→5 = 1/3 ไม่ใช่ 3/5)
 */
export function nextRelationship(count: number): { level: RelationshipLevel; needed: number; target: number; progress: number } | null {
  const next = RELATIONSHIP_LEVELS.find((level) => RELATIONSHIP_THRESHOLDS[level] > count);
  if (!next) return null;
  const target = RELATIONSHIP_THRESHOLDS[next];
  const from = RELATIONSHIP_THRESHOLDS[levelForConversations(count)];
  return { level: next, needed: target - count, target, progress: (count - from) / (target - from) };
}

/** ระดับที่ใช้ตรวจหัวข้อ/วลีของสถานที่ = ระดับสูงสุดในบรรดาคนประจำที่ของที่นั้น */
export function placeRelationshipLevel(levels: readonly RelationshipLevel[]): RelationshipLevel {
  return levels.reduce<RelationshipLevel>((best, level) => (relationshipAtLeast(level, best) ? level : best), "STRANGER");
}

/** คุยจบนับไหม: พูดผ่าน ≥ 60% ของเทิร์นผู้เรียน (ไมค์ใช้ไม่ได้ = ไม่ผ่าน) */
export function conversationCounts(outcomes: readonly ("passed" | "failed" | "unavailable")[]): boolean {
  if (outcomes.length === 0) return false;
  return outcomes.filter((outcome) => outcome === "passed").length / outcomes.length >= CONVERSATION_PASS_RATIO;
}

export type PlaceUnlock<T> = { place: T; kind: "open" | "speak" | "openSpeak" };

/**
 * สถานที่ที่เพิ่งเปิด/เพิ่งพูดได้ ตอน stage เปลี่ยนจาก fromStage → toStage (toast 9.5)
 * open = เพิ่งเปิดให้ฟัง · speak = เพิ่งถึง speakStage · openSpeak = เปิดและพูดได้พร้อมกัน (unlockStage = speakStage เช่น สวน 3/3)
 */
export function newlyUnlockedPlaces<T extends { unlockStage: number; speakStage: number }>(
  places: readonly T[],
  fromStage: number,
  toStage: number,
): PlaceUnlock<T>[] {
  if (toStage <= fromStage) return [];
  return places.flatMap((place): PlaceUnlock<T>[] => {
    const opened = fromStage < place.unlockStage && place.unlockStage <= toStage;
    const speaking = fromStage < place.speakStage && place.speakStage <= toStage;
    if (opened && speaking) return [{ place, kind: "openSpeak" }];
    if (opened) return [{ place, kind: "open" }];
    if (speaking) return [{ place, kind: "speak" }];
    return [];
  });
}
