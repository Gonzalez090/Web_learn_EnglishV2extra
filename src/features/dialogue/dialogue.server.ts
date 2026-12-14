import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { STAGE_SLUGS } from "@/features/curriculum/curriculum.constants";
import { type ImageEntry, imageManifestSchema } from "@/features/media/media-manifest.schema";

import { type Character, charactersFileSchema } from "./character.schema";
import { type DialogueTurn, lessonDialogueSchema } from "./dialogue.schema";
import type { DialogueTurnView } from "./dialogue-view";

/**
 * โหลดบทสนทนาของบท (8.3 · ฝั่ง server ตอน build) — content/dialogues/<stage-slug>/<lesson-slug>.json
 * ไม่มีไฟล์ = null (หน้าบทข้ามไปเกม — Stage 1 ไม่มีบทสนทนา · Stage 2+ มาพร้อมเนื้อหาเฟส 13)
 * ไฟล์ผิดรูปแบบ / stage-lesson ไม่ตรงชื่อไฟล์ / ตัวละครหรือภาพไม่มีจริง = throw (build ล้ม ให้แก้เนื้อหา ไม่ใช่ซ่อนเงียบ)
 * readFileSync: หน้าบทเรียน prerender แบบ static ได้ภายใต้ Cache Components (เหมือน lessons.server)
 */

const CONTENT_DIR = path.join(/*turbopackIgnore: true*/ process.cwd(), "content");

function readJsonOrNull(file: string): unknown {
  try {
    return JSON.parse(readFileSync(/*turbopackIgnore: true*/ file, "utf-8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

/**
 * บทสนทนา (ตรวจแล้ว — บทเรียนหรือสถานที่) → ข้อมูลที่หน้าเว็บใช้: ชื่อตัวละครจาก characters.json · ภาพฉากจาก image-manifest
 * (ไม่มี imageId = placeholder) · label = ชื่อไฟล์ไว้บอกใน error
 */
export function toDialogueTurns(
  dialogue: { turns: readonly DialogueTurn[] },
  characters: readonly Character[],
  images: readonly ImageEntry[],
  label: string,
): DialogueTurnView[] {
  const characterById = new Map(characters.map((character) => [character.id, character]));
  const imageById = new Map(images.map((image) => [image.id, image]));
  return dialogue.turns.map((turn) => {
    const image = turn.imageId ? imageById.get(turn.imageId) : undefined;
    if (turn.imageId && !image) throw new Error(`[dialogue] ${label} ${turn.id}: ไม่มีภาพ ${turn.imageId} ใน image-manifest`);
    const base = {
      id: turn.id,
      text: turn.text,
      thai: turn.thai,
      thaiPhonetic: turn.thaiPhonetic,
      audio: turn.audio,
      image: image ? { path: image.path, width: image.width, height: image.height } : undefined,
    };
    if (turn.kind === "learner") return { ...base, kind: "learner", acceptedAnswers: turn.acceptedAnswers };
    const character = characterById.get(turn.characterId);
    if (!character) throw new Error(`[dialogue] ${label} ${turn.id}: ไม่มีตัวละคร ${turn.characterId} ใน characters.json`);
    return { ...base, kind: "character", speaker: { id: character.id, name: character.name } };
  });
}

export function loadLessonDialogue(stageSlug: string, lessonSlug: string): DialogueTurnView[] | null {
  const raw = readJsonOrNull(path.join(CONTENT_DIR, "dialogues", path.basename(stageSlug), `${path.basename(lessonSlug)}.json`));
  if (raw === null) return null;
  const dialogue = lessonDialogueSchema.parse(raw);
  if (STAGE_SLUGS[dialogue.stage - 1] !== stageSlug || dialogue.lesson !== lessonSlug) {
    throw new Error(`[dialogue] dialogues/${stageSlug}/${lessonSlug}.json: stage/lesson ในไฟล์ไม่ตรงกับชื่อไฟล์`);
  }
  return loadDialogueTurnViews(dialogue, `${dialogue.stage}/${dialogue.lesson}`);
}

/** บทสนทนาที่ตรวจแล้ว (บทเรียน / สถานที่ 13.2.3f) → ข้อมูลหน้าเว็บ (อ่าน characters.json + image-manifest) */
export function loadDialogueTurnViews(dialogue: { turns: readonly DialogueTurn[] }, label: string): DialogueTurnView[] {
  const { characters } = charactersFileSchema.parse(readJsonOrNull(path.join(CONTENT_DIR, "characters.json")));
  const { images } = imageManifestSchema.parse(readJsonOrNull(path.join(CONTENT_DIR, "image-manifest.json")) ?? { images: [], words: {} });
  return toDialogueTurns(dialogue, characters, images, label);
}
