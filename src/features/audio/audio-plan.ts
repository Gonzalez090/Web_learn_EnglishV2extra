import type { z } from "zod";

import type { audioFileEntrySchema } from "@/features/media/media-manifest.schema";
import type { VocabEntry } from "@/features/vocab/vocab.schema";
import { billableCharacters } from "@/lib/tts/tts-provider";

import { VOCAB_VOICE_IDS } from "./voice.schema";

/**
 * วางแผนไฟล์เสียงที่ต้องสร้าง (pure — ไม่แตะไฟล์/เน็ต) ใช้ใน scripts/generate-audio.ts
 * คำศัพท์ 1 คำ = 4 ไฟล์: คำ (ปกติ/ช้า) + ประโยคตัวอย่าง (ปกติ/ช้า) · เสียงตาม field voice ของคำ (spec "เสียง (TTS)")
 * เทียบกับ content/audio-manifest.json: ไม่มี → สร้างใหม่ · ตรงแต่ไฟล์หาย → สร้างที่ path เดิม
 * ข้อความ/เสียงเปลี่ยน → สร้างเป็น version ใหม่ (dog.v2.mp3) ไม่เขียนทับ (spec: ไฟล์บน R2 ตั้ง immutable)
 */

export type AudioFileEntry = z.infer<typeof audioFileEntrySchema>;

export type AudioJobStatus = "new" | "missing" | "changed";

export type AudioJob = {
  status: AudioJobStatus;
  /** entry ที่จะเขียนลง manifest (path = path ที่จะสร้างจริง รวม version) */
  entry: AudioFileEntry;
  /** path เดิมใน manifest (status changed) */
  previousPath?: string;
  /** ตัวอักษรที่นับเทียบโควตา */
  chars: number;
};

export type AudioPlanDiff = {
  jobs: AudioJob[];
  /** มีครบและตรงแล้ว ไม่ต้องสร้าง */
  upToDate: number;
  /** อยู่ใน manifest แต่ไม่อยู่ในแผนแล้ว (เช่น ลบคำออก) — แค่รายงาน ไม่ลบ */
  orphans: string[];
};

/** path ไฟล์เสียงของคำ (ยังไม่มี version) — ประโยคตัวอย่างใช้ id ของคำ (1 คำ 1 ประโยค) */
export function vocabAudioPaths(wordId: string) {
  return {
    wordNormal: `audio/words/normal/${wordId}.mp3`,
    wordSlow: `audio/words/slow/${wordId}.mp3`,
    sentenceNormal: `audio/sentences/normal/${wordId}.mp3`,
    sentenceSlow: `audio/sentences/slow/${wordId}.mp3`,
    phraseNormal: `audio/phrases/normal/${wordId}.mp3`,
    phraseSlow: `audio/phrases/slow/${wordId}.mp3`,
  };
}

export function planVocabAudio(words: readonly VocabEntry[]): AudioFileEntry[] {
  return words.flatMap((word) => {
    const voiceId = VOCAB_VOICE_IDS[word.voice];
    const paths = vocabAudioPaths(word.id);
    const sentence = word.exampleSentence.en;
    return [
      { path: paths.wordNormal, text: word.word, voiceId, speed: "normal" as const },
      { path: paths.wordSlow, text: word.word, voiceId, speed: "slow" as const },
      { path: paths.sentenceNormal, text: sentence, voiceId, speed: "normal" as const },
      { path: paths.sentenceSlow, text: sentence, voiceId, speed: "slow" as const },
      // วลีสองคำ (Stage 2 บท 11–40) — มีเฉพาะคำที่มี phrase · ชื่อไฟล์ = id คำ (1 คำ 1 วลี)
      ...(word.phrase
        ? [
            { path: paths.phraseNormal, text: word.phrase.en, voiceId, speed: "normal" as const },
            { path: paths.phraseSlow, text: word.phrase.en, voiceId, speed: "slow" as const },
          ]
        : []),
    ];
  });
}

const VERSION = /(?:\.v(\d+))?\.mp3$/;

/** audio/words/normal/dog.v2.mp3 → audio/words/normal/dog.mp3 */
export function baseAudioPath(path: string): string {
  return path.replace(VERSION, ".mp3");
}

/** dog.mp3 → dog.v2.mp3 · dog.v2.mp3 → dog.v3.mp3 */
export function nextVersionPath(path: string): string {
  const version = Number(VERSION.exec(path)?.[1] ?? "1");
  return path.replace(VERSION, `.v${version + 1}.mp3`);
}

export function diffAudioPlan(
  planned: readonly AudioFileEntry[],
  manifest: readonly AudioFileEntry[],
  fileExists: (path: string) => boolean,
): AudioPlanDiff {
  const current = new Map(manifest.map((entry) => [baseAudioPath(entry.path), entry]));
  const plannedBases = new Set<string>();
  const jobs: AudioJob[] = [];
  let upToDate = 0;

  for (const entry of planned) {
    const base = baseAudioPath(entry.path);
    plannedBases.add(base);
    const existing = current.get(base);
    const chars = billableCharacters(entry.text);
    if (!existing) {
      jobs.push({ status: "new", entry: { ...entry, path: base }, chars });
    } else if (existing.text !== entry.text || existing.voiceId !== entry.voiceId || existing.speed !== entry.speed) {
      jobs.push({ status: "changed", entry: { ...entry, path: nextVersionPath(existing.path) }, previousPath: existing.path, chars });
    } else if (!fileExists(existing.path)) {
      jobs.push({ status: "missing", entry: { ...entry, path: existing.path }, chars });
    } else {
      upToDate++;
    }
  }

  const orphans = manifest.filter((entry) => !plannedBases.has(baseAudioPath(entry.path))).map((entry) => entry.path);
  return { jobs, upToDate, orphans };
}

const VOCAB_FIELD_BY_FOLDER = {
  "audio/words/normal": "audioWord",
  "audio/words/slow": "audioWordSlow",
  "audio/sentences/normal": "audioSentence",
  "audio/sentences/slow": "audioSentenceSlow",
  "audio/phrases/normal": "audioPhrase",
  "audio/phrases/slow": "audioPhraseSlow",
} as const;
type VocabAudioField = (typeof VOCAB_FIELD_BY_FOLDER)[keyof typeof VOCAB_FIELD_BY_FOLDER];

/** audio/words/slow/dog.v2.mp3 → { wordId: "dog", field: "audioWordSlow" } · ไม่ใช่ไฟล์เสียงคำศัพท์ = null */
export function vocabFieldForPath(path: string): { wordId: string; field: VocabAudioField } | null {
  const slash = path.lastIndexOf("/");
  const folder = path.slice(0, slash) as keyof typeof VOCAB_FIELD_BY_FOLDER;
  const field = VOCAB_FIELD_BY_FOLDER[folder];
  if (!field) return null;
  return { wordId: baseAudioPath(path).slice(slash + 1, -".mp3".length), field };
}

/** path ไฟล์เสียงปัจจุบัน (รวม version) ของแต่ละคำ จาก manifest — เฉพาะไฟล์ที่มีอยู่จริง */
export function currentVocabAudio(
  manifest: readonly AudioFileEntry[],
  wordIds: ReadonlySet<string>,
  fileExists: (path: string) => boolean,
): Map<string, Partial<Record<VocabAudioField, string>>> {
  const result = new Map<string, Partial<Record<VocabAudioField, string>>>();
  for (const entry of manifest) {
    const target = vocabFieldForPath(entry.path);
    if (!target || !wordIds.has(target.wordId) || !fileExists(entry.path)) continue;
    result.set(target.wordId, { ...result.get(target.wordId), [target.field]: entry.path });
  }
  return result;
}

/** content/audio-manifest.json: 1 บรรทัดต่อไฟล์ เรียงตาม path (diff อ่านง่าย) */
export function formatAudioManifest(files: readonly AudioFileEntry[]): string {
  const sorted = [...files].sort((a, b) => a.path.localeCompare(b.path));
  if (sorted.length === 0) return `{\n  "files": []\n}\n`;
  return `{\n  "files": [\n${sorted.map((file) => `    ${JSON.stringify(file)}`).join(",\n")}\n  ]\n}\n`;
}

/** ใส่/แทน entry ใน manifest ตาม path ฐาน (version ใหม่แทน version เก่า) */
export function upsertAudioEntry(files: readonly AudioFileEntry[], entry: AudioFileEntry): AudioFileEntry[] {
  const base = baseAudioPath(entry.path);
  return [...files.filter((file) => baseAudioPath(file.path) !== base), entry];
}

/** ตรวจโควตารายเดือน — used = ใช้ไปแล้วเดือนนี้, planned = ที่จะใช้รอบนี้ */
export function checkMonthlyQuota({ used, planned, limit }: { used: number; planned: number; limit: number }) {
  const after = used + planned;
  return { ok: after <= limit, after, remaining: Math.max(0, limit - after), over: Math.max(0, after - limit) };
}
