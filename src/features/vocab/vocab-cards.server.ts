import "server-only";

import { readFileSync, statSync } from "node:fs";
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

/**
 * ผล parse + ตรวจ schema ของไฟล์ (ต่อโปรเซส) — key = path · ใช้ซ้ำเมื่อ mtime/ขนาดไฟล์ไม่เปลี่ยน (dev แก้ไฟล์แล้วอ่านใหม่เอง)
 * 13.4.7: เดิม parse ไฟล์คำศัพท์ทั้ง stage + image-manifest ทุกครั้ง (listLessonSummaries 240 บท ≈ 5 วิ/ครั้ง) → build หน้า stage เกิน 60 วิ
 * ค่าที่คืนใช้ร่วมกันทุกคนเรียก — ห้ามแก้ (toVocabCardData สร้าง object ใหม่)
 */
const parsedCache = new Map<string, { mtimeMs: number; size: number; value: unknown }>();

function readParsedOrNull<T>(file: string, parse: (raw: unknown) => T): T | null {
  let stat;
  try {
    stat = statSync(/*turbopackIgnore: true*/ file);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
  const hit = parsedCache.get(file);
  if (hit && hit.mtimeMs === stat.mtimeMs && hit.size === stat.size) return hit.value as T;
  const raw = readJsonOrNull(file);
  if (raw === null) return null;
  const value = parse(raw);
  parsedCache.set(file, { mtimeMs: stat.mtimeMs, size: stat.size, value });
  return value;
}

const EMPTY_MANIFEST = imageManifestSchema.parse({ images: [], words: {} });

export function loadVocabCards(stageSlug: string, ids?: readonly string[]): VocabCardData[] {
  const words = readParsedOrNull(path.join(CONTENT_DIR, "vocab", `${path.basename(stageSlug)}.json`), (raw) => vocabFileSchema.parse(raw).words);
  if (words === null) return [];
  const manifest = readParsedOrNull(path.join(CONTENT_DIR, "image-manifest.json"), (raw) => imageManifestSchema.parse(raw)) ?? EMPTY_MANIFEST;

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
