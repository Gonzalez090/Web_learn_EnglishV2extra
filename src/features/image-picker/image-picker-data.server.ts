import "server-only";

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { placesFileSchema } from "@/features/city-map/place.schema";
import { lessonSchema, type Lesson } from "@/features/curriculum/lesson.schema";
import { vocabFileSchema, type VocabEntry } from "@/features/vocab/vocab.schema";

import { stages } from "../../../content/stages";
import { VOCAB_IMAGE_PREFIX } from "./image-actions.server";
import { manifestStore } from "./image-manifest-store.server";
import type { SaveImageTarget } from "./save-image.schema";

/**
 * ข้อมูลของหน้า /dev/image-picker (dev-only): รายการ stage/บท/สถานที่ และคำหรือเรื่องที่ต้องหาภาพ
 * อ่านไฟล์ใน content/ ตอน request (แก้ content แล้วรีเฟรชเห็นทันที) · slug จาก URL ต้องตรงกับที่มีจริงก่อนใช้เป็น path
 */

const CONTENT_DIR = path.join(process.cwd(), "content");

export type PickerItem = {
  /** id คำ (vocab) · id ภาพของสถานที่ (place) · stage-<slug> (stage) */
  id: string;
  kind: "vocab" | "place" | "stage";
  /** คำ/ชื่อภาษาอังกฤษ */
  label: string;
  /** ความหมายไทย */
  hint: string;
  /** คำค้นเริ่มต้น (searchQuery ของคำ ถ้ามี) */
  query: string;
  /** id ภาพที่มีแล้ว (ยังไม่มี = undefined) */
  imageId?: string;
  /** โฟลเดอร์ใน media/images/ ที่จะบันทึกภาพ เช่น vocab/animals, places/home */
  folder: string;
  /** ความกว้างภาพที่บันทึก (spec: 600px · ภาพปกสถานที่ 1000px) */
  maxWidth: number;
  /** ทำเครื่องหมายไว้ว่าต้องใช้ภาพ AI (manifest.needsAi) */
  needsAi: boolean;
  /** เสียงของคำ (เฉพาะคำศัพท์) — ตั้งตามเพศคนในภาพได้ */
  voice?: VocabEntry["voice"];
};

const VOCAB_WIDTH = 600;
const PLACE_COVER_WIDTH = 1000;

export type PickerIndex = {
  stages: { number: number; slug: string; lessons: Pick<Lesson, "slug" | "number" | "kind" | "title">[] }[];
  places: { slug: string; name: { th: string; en: string } }[];
};

/** id ภาพของสถานที่: ปก = <place>-cover · เรื่องที่คุย = <place>-<topic> (ชื่อไฟล์ใน media/images/places/<place>/) */
export function placeImageId(placeSlug: string, topicSlug?: string): string {
  return `${placeSlug}-${topicSlug ?? "cover"}`;
}

async function readJson(file: string): Promise<unknown | null> {
  try {
    return JSON.parse(await readFile(file, "utf-8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

async function loadPlaces() {
  return placesFileSchema.parse(await readJson(path.join(CONTENT_DIR, "places.json"))).places;
}

async function loadLessons(stageSlug: string): Promise<Lesson[]> {
  let files: string[];
  try {
    files = await readdir(path.join(CONTENT_DIR, "lessons", stageSlug));
  } catch {
    return [];
  }
  const lessons = await Promise.all(
    files
      .filter((file) => file.endsWith(".json"))
      .map(async (file) => lessonSchema.parse(await readJson(path.join(CONTENT_DIR, "lessons", stageSlug, file)))),
  );
  return lessons.sort((a, b) => a.number - b.number);
}

async function loadVocab(stageSlug: string): Promise<VocabEntry[]> {
  const raw = await readJson(path.join(CONTENT_DIR, "vocab", `${stageSlug}.json`));
  return raw === null ? [] : vocabFileSchema.parse(raw).words;
}

/** stage ที่มีบทเรียนแล้ว + สถานที่ทั้งหมด */
export async function loadPickerIndex(): Promise<PickerIndex> {
  const withLessons = await Promise.all(
    stages.map(async (stage) => ({
      number: stage.number,
      slug: stage.slug,
      lessons: (await loadLessons(stage.slug)).map(({ slug, number, kind, title }) => ({ slug, number, kind, title })),
    })),
  );
  const places = await loadPlaces();
  return {
    stages: withLessons.filter((stage) => stage.lessons.length > 0),
    places: places.map(({ slug, name }) => ({ slug, name })),
  };
}

/** คำของบท (บททบทวน = คำของบทที่ทบทวน) — stage/บทไม่มีจริง = null */
export async function loadLessonItems(stageSlug: string, lessonSlug: string): Promise<PickerItem[] | null> {
  const stage = stages.find((s) => s.slug === stageSlug);
  if (!stage) return null;
  const lesson = (await loadLessons(stage.slug)).find((l) => l.slug === lessonSlug);
  if (!lesson) return null;

  const [vocab, manifest] = await Promise.all([loadVocab(stage.slug), manifestStore.read()]);
  const needsAi = new Set(manifest.needsAi ?? []);
  const byId = new Map(vocab.map((word) => [word.id, word]));
  return lesson.vocab.flatMap((id) => {
    const word = byId.get(id);
    if (!word) return [];
    return [{
      id: word.id,
      kind: "vocab" as const,
      label: word.word,
      hint: word.thaiMeaning,
      query: word.searchQuery ?? word.word,
      imageId: word.imageId ?? manifest.words[word.id],
      // หมวดภาพ = tag แรกของคำ (family, body, animals …) — spec: media/images/vocab/<category>/
      folder: `vocab/${word.tags[0] ?? "uncategorized"}`,
      maxWidth: VOCAB_WIDTH,
      needsAi: needsAi.has(word.id),
      voice: word.voice,
    }];
  });
}

/** ภาพปกสถานที่ + ภาพของแต่ละเรื่องที่คุย — สถานที่ไม่มีจริง = null */
export async function loadPlaceItems(placeSlug: string): Promise<PickerItem[] | null> {
  const place = (await loadPlaces()).find((p) => p.slug === placeSlug);
  if (!place) return null;

  const manifest = await manifestStore.read();
  const existing = new Set(manifest.images.map((image) => image.id));
  const needsAi = new Set(manifest.needsAi ?? []);
  const item = (id: string, label: string, hint: string, maxWidth = VOCAB_WIDTH): PickerItem => ({
    id, kind: "place", label, hint, query: label, imageId: existing.has(id) ? id : undefined,
    folder: `places/${place.slug}`, maxWidth, needsAi: needsAi.has(id),
  });
  const cover = item(placeImageId(place.slug), place.name.en, place.name.th, PLACE_COVER_WIDTH);
  if (place.imageId) cover.imageId = place.imageId;
  return [cover, ...place.topics.map((topic) => item(placeImageId(place.slug, topic.slug), topic.title.en, topic.title.th))];
}

/**
 * ภาพประจำ Stage (6.8.4 — spec UI/UX "เมนู Stage 2 ชั้น"): ภาพถ่ายตามช่วงวัย 1 ภาพต่อ Stage → images/stages/stage-<slug>.webp
 * คำค้นเริ่มต้น = แนวภาพที่ผู้ใช้ OK ในภาพตัวอย่าง (2026-12-06)
 */
const STAGE_IMAGE_QUERIES: Record<string, { query: string; hint: string }> = {
  "01-baby": { query: "baby face smiling", hint: "ทารกยิ้ม" },
  "02-toddler": { query: "toddler first steps", hint: "เด็กเตาะแตะหัดเดิน" },
  "03-preschool": { query: "children playing blocks", hint: "เด็กเล่นตัวต่อ" },
  "04-kindergarten": { query: "child reading book", hint: "เด็กอ่านหนังสือ (เริ่มอ่าน)" },
  "05-early-grade": { query: "child writing pencil", hint: "เด็กเขียนดินสอ (เริ่มเขียน)" },
  "06-grade-school": { query: "school children classroom", hint: "เด็กนักเรียน" },
  "07-middle-school": { query: "students discussion", hint: "นักเรียนคุยกัน (เล่าเรื่อง แสดงความเห็น)" },
  "08-teen-real-life": { query: "young traveler airport", hint: "เดินทาง/ใช้ชีวิตจริง" },
};

export function stageImageId(stageSlug: string): string {
  return `stage-${stageSlug}`;
}

export async function loadStageItems(): Promise<PickerItem[]> {
  const manifest = await manifestStore.read();
  const existing = new Set(manifest.images.map((image) => image.id));
  const needsAi = new Set(manifest.needsAi ?? []);
  return stages.map((stage) => {
    const id = stageImageId(stage.slug);
    const preset = STAGE_IMAGE_QUERIES[stage.slug] ?? { query: stage.slug, hint: stage.slug };
    return {
      id,
      kind: "stage" as const,
      label: `Stage ${stage.number} · ${stage.slug}`,
      hint: preset.hint,
      query: preset.query,
      imageId: existing.has(id) ? id : undefined,
      folder: "stages",
      maxWidth: VOCAB_WIDTH,
      needsAi: needsAi.has(id),
    };
  });
}

/** รายการของเป้าหมายที่ client ส่งมา (คำของบท / ภาพสถานที่ / ภาพ Stage) — server หา item จาก content จริงเสมอ · ไม่มีจริง = null */
export async function loadTargetItems(target: SaveImageTarget): Promise<PickerItem[] | null> {
  switch (target.kind) {
    case "vocab":
      return loadLessonItems(target.stage, target.lesson);
    case "place":
      return loadPlaceItems(target.place);
    case "stage":
      return loadStageItems();
  }
}

/** ภาพคำศัพท์ใน manifest (ให้คำอื่นเลือกใช้ร่วมกันได้ — ไม่รวมภาพสถานที่) เรียงตาม id */
export async function loadVocabImages(): Promise<{ id: string; path: string }[]> {
  const manifest = await manifestStore.read();
  return manifest.images
    .filter((image) => image.path.startsWith(VOCAB_IMAGE_PREFIX))
    .map(({ id, path: imagePath }) => ({ id, path: imagePath }))
    .sort((a, b) => a.id.localeCompare(b.id));
}
