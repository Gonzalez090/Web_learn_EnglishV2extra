import "server-only";

import { readFileSync } from "node:fs";
import path from "node:path";

import { charactersFileSchema } from "@/features/dialogue/character.schema";
import { imageManifestSchema } from "@/features/media/media-manifest.schema";

import { toVocabCardData, type VocabCardData } from "./vocab-card-data";
import { vocabFileSchema } from "./vocab.schema";

/**
 * โหลดข้อมูลการ์ดคำศัพท์ของ stage (ฝั่ง server) — content/vocab/<stage-slug>.json + content/image-manifest.json
 * readFileSync: หน้าแบบ static prerender ได้ภายใต้ Cache Components (เหมือน /credits)
 * ids = เรียงตามลำดับที่ส่งมา (เช่น lesson.vocab) · ไม่ส่ง = ทุกคำของ stage · id ที่ไม่มีจริงถูกข้าม · id ซ้ำนับครั้งเดียว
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

export function loadVocabCards(stageSlug: string, ids?: readonly string[]): VocabCardData[] {
  const raw = readJsonOrNull(path.join(CONTENT_DIR, "vocab", `${path.basename(stageSlug)}.json`));
  if (raw === null) return [];
  const words = vocabFileSchema.parse(raw).words;
  const manifest = imageManifestSchema.parse(readJsonOrNull(path.join(CONTENT_DIR, "image-manifest.json")) ?? { images: [], words: {} });

  const byId = new Map(words.map((word) => [word.id, word]));
  // id ซ้ำ → การ์ดเดียว (เก็บตำแหน่งแรก)
  const selected = ids ? [...new Set(ids)].flatMap((id) => byId.get(id) ?? []) : words;
  const characterNames = selected.some((word) => word.rolePlay) ? loadCharacterNames() : undefined;
  return selected.map((word) => {
    // Mini Role-play (13.3.6a): ตัวละครต้องมีจริง — ไม่มี = content ผิด → build ล้ม (เหมือนบทสนทนา)
    if (word.rolePlay && !characterNames?.has(word.rolePlay.characterId)) {
      throw new Error(`[vocab] ${stageSlug}/${word.id}: rolePlay.characterId "${word.rolePlay.characterId}" ไม่มีใน characters.json`);
    }
    return toVocabCardData(word, manifest, characterNames);
  });
}

function loadCharacterNames(): Map<string, string> {
  const { characters } = charactersFileSchema.parse(readJsonOrNull(path.join(CONTENT_DIR, "characters.json")));
  return new Map(characters.map((character) => [character.id, character.name]));
}

/** id คำ passive ของ stage (ฝึกด้วยเกมฟัง/อ่าน ไม่ใช้ในเกมพูด) — มินิเกมกรองคำของเกมพูด (7.6.1) */
export function listPassiveVocabIds(stageSlug: string): string[] {
  const raw = readJsonOrNull(path.join(CONTENT_DIR, "vocab", `${path.basename(stageSlug)}.json`));
  if (raw === null) return [];
  return vocabFileSchema
    .parse(raw)
    .words.filter((word) => word.usage === "passive")
    .map((word) => word.id);
}
