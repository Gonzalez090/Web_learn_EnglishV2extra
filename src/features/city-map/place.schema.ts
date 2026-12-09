import { z } from "zod";

import {
  audioPathSchema,
  contentIdSchema,
  contentText,
  findDuplicates,
  gameIdSchema,
  localizedTextSchema,
  stageNumberSchema,
} from "@/features/curriculum/content.schema";
import type { Character } from "@/features/dialogue/character.schema";
import { dialogueBody, dialogueIssues } from "@/features/dialogue/dialogue.schema";

import { PLACE_SLUGS, RELATIONSHIP_LEVELS } from "./city-map.constants";

/**
 * สถานที่ในแผนที่เมือง: content/places.json · บทสนทนาในสถานที่: content/place-dialogues/<place-slug>/<topic-slug>.json
 * ตรวจข้ามไฟล์ (check script): residents มีใน characters.json, เกมมีใน registry, บทสนทนาตรงกับ topic ที่มีจริง
 */

export const placeSlugSchema = z.enum(PLACE_SLUGS);
export const relationshipLevelSchema = z.enum(RELATIONSHIP_LEVELS);

/** เงื่อนไขปลดล็อกเพิ่มเติม (ไม่ใส่ minStage = ใช้ unlockStage ของสถานที่) */
const unlockRule = {
  minStage: stageNumberSchema.optional(),
  minRelationship: relationshipLevelSchema.optional(),
};

export const placeTopicSchema = z.strictObject({
  slug: contentIdSchema,
  title: localizedTextSchema,
  ...unlockRule,
});

export const placePhraseSchema = z.strictObject({
  id: contentIdSchema,
  text: contentText(200),
  thai: contentText(200),
  thaiPhonetic: contentText(200),
  audio: audioPathSchema.optional(),
  ...unlockRule,
});

export const placeSchema = z
  .strictObject({
    id: contentIdSchema,
    slug: placeSlugSchema,
    name: localizedTextSchema,
    description: localizedTextSchema,
    imageId: contentIdSchema.optional(),
    /** เปิดให้เข้าและฟังได้ */
    unlockStage: stageNumberSchema,
    /** แนะนำให้พูด (ไมค์โหมด check) */
    speakStage: stageNumberSchema,
    /** คนประจำที่ (id ใน content/characters.json) */
    residents: z.array(contentIdSchema).min(1).max(6),
    topics: z.array(placeTopicSchema).min(1).max(30),
    phrases: z.array(placePhraseSchema).max(60),
    /** เกมเฉพาะสถานที่ (minStage = speakStage) */
    games: z.array(gameIdSchema).max(10),
  })
  .superRefine((place, ctx) => {
    const issue = (path: (string | number)[], message: string) => ctx.addIssue({ code: "custom", path, message });

    if (place.speakStage < place.unlockStage) issue(["speakStage"], "speakStage ต้องไม่น้อยกว่า unlockStage");

    for (const [field, items] of [
      ["topics", place.topics],
      ["phrases", place.phrases],
    ] as const) {
      items.forEach((item, index) => {
        if (item.minStage !== undefined && item.minStage < place.unlockStage) {
          issue([field, index, "minStage"], "minStage ต้องไม่น้อยกว่า unlockStage ของสถานที่");
        }
      });
    }
    place.phrases.forEach((phrase, index) => {
      if (phrase.audio && !phrase.audio.startsWith(`audio/places/${place.slug}/`)) {
        issue(["phrases", index, "audio"], `ไฟล์เสียงต้องอยู่ใน audio/places/${place.slug}/`);
      }
    });

    for (const [field, values] of [
      ["residents", place.residents],
      ["topics", place.topics.map((t) => t.slug)],
      ["phrases", place.phrases.map((p) => p.id)],
      ["games", place.games],
    ] as const) {
      const duplicates = findDuplicates(values);
      if (duplicates.length > 0) issue([field], `ห้ามซ้ำ: ${duplicates.join(", ")}`);
    }
  });

export type Place = z.infer<typeof placeSchema>;

/** places.json — ต้องมีครบทุกสถานที่ ไม่ซ้ำ */
export const placesFileSchema = z
  .strictObject({ places: z.array(placeSchema).length(PLACE_SLUGS.length) })
  .superRefine((file, ctx) => {
    for (const [field, values] of [
      ["slug", file.places.map((p) => p.slug)],
      ["id", file.places.map((p) => p.id)],
    ] as const) {
      const duplicates = findDuplicates(values);
      if (duplicates.length > 0) ctx.addIssue({ code: "custom", path: ["places"], message: `${field} ซ้ำ: ${duplicates.join(", ")}` });
    }
  });

/**
 * ตรวจข้ามไฟล์ places.json ↔ characters.json: residents มีจริง และแต่ละคนอยู่ได้สถานที่เดียว
 * (ความสนิทเก็บต่อ residentId ใน ResidentRelationship — ถ้าอยู่ 2 ที่ ความสนิทจะปนกัน)
 */
export function findPlaceResidentIssues(places: readonly Place[], characters: readonly Character[]): string[] {
  const characterIds = new Set(characters.map((character) => character.id));
  const placeOfResident = new Map<string, string>();
  const issues: string[] = [];
  for (const place of places) {
    for (const residentId of place.residents) {
      if (!characterIds.has(residentId)) issues.push(`${place.slug}: ไม่มีตัวละคร ${residentId} ใน characters.json`);
      const otherPlace = placeOfResident.get(residentId);
      if (otherPlace) issues.push(`${residentId}: เป็นคนประจำที่ทั้ง ${otherPlace} และ ${place.slug}`);
      else placeOfResident.set(residentId, place.slug);
    }
  }
  return issues;
}

/** บทสนทนาของ topic ในสถานที่ — คุยกับคนประจำที่ */
export const placeDialogueSchema = z
  .strictObject({
    place: placeSlugSchema,
    topic: contentIdSchema,
    residentId: contentIdSchema,
    ...unlockRule,
    ...dialogueBody,
  })
  .superRefine((dialogue, ctx) => {
    if (!dialogue.characters.includes(dialogue.residentId)) {
      ctx.addIssue({ code: "custom", path: ["characters"], message: "characters ต้องมี residentId" });
    }
    const folder = `audio/places/${dialogue.place}/${dialogue.topic}`;
    for (const issue of dialogueIssues(dialogue, folder)) ctx.addIssue({ code: "custom", ...issue });
  });

export type PlaceDialogue = z.infer<typeof placeDialogueSchema>;

/**
 * body ของ POST /api/city/relationships — คุยจบ 1 หัวข้อในสถานที่ (9.4) · คนที่คุยด้วย = residentId ในไฟล์บทสนทนา (ไม่รับจาก client)
 * turns = ผลของเทิร์นผู้เรียนทุกเทิร์น (server ตรวจว่าครบตรงกับไฟล์) · localDate = วันที่ตามเครื่อง (นับ/ให้ XP วันละครั้งต่อหัวข้อ)
 */
export const recordConversationSchema = z
  .strictObject({
    placeSlug: placeSlugSchema,
    topicSlug: contentIdSchema,
    localDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    turns: z
      .array(z.strictObject({ turnId: contentIdSchema, outcome: z.enum(["passed", "failed", "unavailable"]) }))
      .min(1)
      .max(40),
  });

export type RecordConversationInput = z.infer<typeof recordConversationSchema>;
