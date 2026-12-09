import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { awardDailyXp, isPlausibleLocalDate } from "@/features/progress/daily-xp.server";
import { db } from "@/lib/db.server";

import { loadPlaces, requirePlaceStatus } from "./city-map.server";
import { type Place, type PlaceDialogue, placeDialogueSchema, type RecordConversationInput } from "./place.schema";
import {
  conversationCounts,
  itemAccess,
  levelForConversations,
  PLACE_CONVERSATION_XP,
  type RelationshipLevel,
} from "./place-status";

/**
 * ความสนิทกับคนประจำที่ฝั่ง server (9.4)
 * GET: ระดับ + จำนวนคุยจบของคนประจำที่ในสถานที่ (ไม่มีแถว = เพิ่งรู้จัก 0 ครั้ง)
 * POST (คุยจบ): ตรวจ: วันที่สมเหตุสมผล · สถานที่อยู่ในสถานะพูดได้ (requirePlaceStatus speak) · หัวข้อมีจริง + มีไฟล์บทสนทนา
 *   (content/place-dialogues/<place>/<topic>.json — ยังไม่มีใน content = 400 ทุกครั้งจนเฟส 13) · หัวข้อ/บทสนทนาเปิดแล้วตาม stage + ความสนิท ·
 *   turns = เทิร์นผู้เรียนของไฟล์ครบพอดีไม่ซ้ำ → ไม่ผ่าน = null (400)
 *   นับ: พูดผ่าน ≥ 60% · วันละครั้งต่อหัวข้อ (ผูกกับ XP วันละครั้ง: ได้ XP = นับ) → conversations +1 · ระดับคิดใหม่จากจำนวน
 */

const CONTENT_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content");

export type ResidentRelationshipView = { residentId: string; level: RelationshipLevel; conversationsCompleted: number };

export async function getPlaceRelationships(userId: string, placeSlug: string): Promise<ResidentRelationshipView[] | null> {
  const place = loadPlaces().find((item) => item.slug === placeSlug);
  if (!place) return null;
  const rows = await db().residentRelationship.findMany({
    where: { userId, residentId: { in: place.residents } },
    select: { residentId: true, level: true, conversationsCompleted: true },
  });
  const byId = new Map(rows.map((row) => [row.residentId, row]));
  return place.residents.map((residentId) => {
    const row = byId.get(residentId);
    return { residentId, level: row?.level ?? "STRANGER", conversationsCompleted: row?.conversationsCompleted ?? 0 };
  });
}

export function loadPlaceDialogue(placeSlug: string, topicSlug: string): PlaceDialogue | null {
  try {
    const file = path.join(CONTENT_DIR, "place-dialogues", path.basename(placeSlug), `${path.basename(topicSlug)}.json`);
    const dialogue = placeDialogueSchema.parse(JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8")));
    return dialogue.place === placeSlug && dialogue.topic === topicSlug ? dialogue : null;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export type ConversationCheck =
  | { ok: true; residentId: string; counts: boolean }
  | { ok: false; reason: "no_topic" | "no_dialogue" | "locked" | "turns" };

/** ตรวจผลคุยจบกับ content (ไม่แตะฐานข้อมูล — ทดสอบได้) · level = ความสนิทปัจจุบันกับ residentId ของบทสนทนา */
export function checkConversation(
  input: Pick<RecordConversationInput, "topicSlug" | "turns">,
  place: Place,
  dialogue: PlaceDialogue | null,
  stage: number,
  level: RelationshipLevel,
): ConversationCheck {
  const topic = place.topics.find((item) => item.slug === input.topicSlug);
  if (!topic) return { ok: false, reason: "no_topic" };
  if (!dialogue || !place.residents.includes(dialogue.residentId)) return { ok: false, reason: "no_dialogue" };
  if (!itemAccess(topic, place, stage, level).ok || !itemAccess(dialogue, place, stage, level).ok) return { ok: false, reason: "locked" };
  const learnerIds = dialogue.turns.filter((turn) => turn.kind === "learner").map((turn) => turn.id);
  const sent = input.turns.map((turn) => turn.turnId);
  if (new Set(sent).size !== sent.length || sent.length !== learnerIds.length || !learnerIds.every((id) => sent.includes(id))) {
    return { ok: false, reason: "turns" };
  }
  return { ok: true, residentId: dialogue.residentId, counts: conversationCounts(input.turns.map((turn) => turn.outcome)) };
}

export type ConversationResult = {
  counted: boolean;
  xpAwarded: number;
  residentId: string;
  level: RelationshipLevel;
  conversationsCompleted: number;
  leveledUp: boolean;
};

export async function recordConversation(userId: string, input: RecordConversationInput, now: Date = new Date()): Promise<ConversationResult | null> {
  if (!isPlausibleLocalDate(input.localDate, now)) return null;
  const access = await requirePlaceStatus(userId, input.placeSlug, "speak");
  if (!access.ok) return null;
  const dialogue = loadPlaceDialogue(input.placeSlug, input.topicSlug);
  const residentId = dialogue?.residentId ?? "";
  const current = residentId
    ? await db().residentRelationship.findUnique({
        where: { userId_residentId: { userId, residentId } },
        select: { level: true, conversationsCompleted: true },
      })
    : null;
  const before = { level: current?.level ?? ("STRANGER" as RelationshipLevel), conversationsCompleted: current?.conversationsCompleted ?? 0 };
  const check = checkConversation(input, access.place, dialogue, access.stage, before.level);
  if (!check.ok) return null;
  if (!check.counts) return { counted: false, xpAwarded: 0, residentId: check.residentId, ...before, leveledUp: false };

  return db().$transaction(async (tx) => {
    const scope = `${input.placeSlug}/${input.topicSlug}`;
    const xpAwarded = await awardDailyXp(tx, {
      userId,
      prefix: "place",
      scope,
      localDate: input.localDate,
      amount: PLACE_CONVERSATION_XP,
      source: "PLACE_CONVERSATION",
      sourceRef: `place:${scope}`,
    });
    // วันนี้หัวข้อนี้นับไปแล้ว (ไม่ได้ XP) → ไม่เพิ่มความสนิทซ้ำ
    if (xpAwarded === 0) return { counted: false, xpAwarded: 0, residentId: check.residentId, ...before, leveledUp: false };
    // เพิ่มแบบ atomic (increment) — ส่งพร้อมกันหลายหัวข้อกับคนเดียวกันไม่ทำให้นับหาย · แล้วคิดระดับจากจำนวนจริง
    const where = { userId_residentId: { userId, residentId: check.residentId } };
    const row = await tx.residentRelationship.upsert({
      where,
      create: { userId, residentId: check.residentId, level: levelForConversations(1), conversationsCompleted: 1 },
      update: { conversationsCompleted: { increment: 1 } },
      select: { level: true, conversationsCompleted: true },
    });
    const level = levelForConversations(row.conversationsCompleted);
    if (level !== row.level) await tx.residentRelationship.update({ where, data: { level } });
    return {
      counted: true,
      xpAwarded,
      residentId: check.residentId,
      level,
      conversationsCompleted: row.conversationsCompleted,
      leveledUp: level !== before.level,
    };
  });
}
