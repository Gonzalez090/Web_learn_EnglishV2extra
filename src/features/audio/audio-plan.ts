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
    rolePlay: `audio/roleplay/${wordId}.mp3`,
  };
}

/**
 * characterVoice (characterId → voiceId ใน characters.json) ใช้กับประโยคตัวละครของ rolePlay (Mini Role-play · 13.3.5b)
 * — 1 ไฟล์ความเร็วปกติ เหมือนเทิร์นบทสนทนา (ฟังช้าใช้ playbackRate) · ไม่ส่ง map = ไม่วางแผนเสียง rolePlay
 */
export function planVocabAudio(words: readonly VocabEntry[], characterVoice?: ReadonlyMap<string, string>): AudioFileEntry[] {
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
      ...(word.rolePlay && characterVoice ? [rolePlayEntry(word, word.rolePlay, characterVoice, paths.rolePlay)] : []),
    ];
  });
}

function rolePlayEntry(
  word: VocabEntry,
  rolePlay: NonNullable<VocabEntry["rolePlay"]>,
  characterVoice: ReadonlyMap<string, string>,
  path: string,
): AudioFileEntry {
  const voiceId = characterVoice.get(rolePlay.characterId);
  if (!voiceId) throw new Error(`${word.id}: ไม่มีเสียงของตัวละคร ${rolePlay.characterId} ใน characters.json`);
  return { path, text: rolePlay.en, voiceId, speed: "normal" };
}

/**
 * บทสนทนา (13.2.3g): 1 เทิร์น = 1 ไฟล์ความเร็วปกติ (ฟังช้าใช้ playbackRate 0.85 ตอนเล่น — spec "เสียง (TTS)")
 * ตัวละคร = voiceId ใน characters.json · เทิร์นผู้เรียน (เสียงตัวอย่างคำตอบ) = learnerVoiceId ของบทสนทนา (pickLearnerVoice)
 * path: บทเรียน audio/dialogues/<stage-slug>/<lesson-slug>/<turn-id>.mp3 · สถานที่ audio/places/<place>/<topic>/<turn-id>.mp3
 */
export type DialogueAudioSource = {
  /** โฟลเดอร์เสียงของบทสนทนา (ไม่มี / ท้าย) */
  folder: string;
  learnerVoiceId: string;
  turns: readonly { id: string; kind: "character" | "learner"; text: string; characterId?: string }[];
};

export const dialogueAudioFolder = (stageSlug: string, lessonSlug: string) => `audio/dialogues/${stageSlug}/${lessonSlug}`;
export const placeDialogueAudioFolder = (placeSlug: string, topicSlug: string) => `audio/places/${placeSlug}/${topicSlug}`;

/** เสียงผู้เรียนตามวัยของบทที่ผู้เรียนเล่น (เรียงตามลำดับที่เลือก): Stage 1–6 เด็ก · 7 วัยรุ่น · 8 ผู้ใหญ่ (สถานที่ใช้ speakStage) */
export function learnerVoiceCandidates(stage: number): readonly string[] {
  if (stage <= 6) return ["child-female", "child-male", "child-female-2"];
  if (stage === 7) return ["teen-female", "teen-male", "female-2"];
  return ["female-main", "female-2", "male-main", "male-2"];
}

/**
 * เสียงผู้เรียนของบทสนทนา 1 บท = เสียงแรกตามวัยที่ไม่มีตัวละครในบทนั้นใช้ — เสียงเดียวกันสลับไปมาฟังเหมือนพูดคนเดียว
 * ผู้เรียนแยกไม่ออกว่าตาไหนเป็นของตัวเอง (แชททดสอบ 13.2.3g: Lily เสียง child-female) · ใช้หมด = throw (เพิ่มเสียงใน voices.json)
 */
export function pickLearnerVoice(stage: number, characterVoiceIds: Iterable<string>, label = ""): string {
  const used = new Set(characterVoiceIds);
  const voice = learnerVoiceCandidates(stage).find((id) => !used.has(id));
  if (!voice) throw new Error(`${label}: เสียงผู้เรียนของ Stage ${stage} ถูกตัวละครในบทใช้หมด — เพิ่มเสียงใน voices.json`);
  return voice;
}

export function planDialogueAudio(dialogues: readonly DialogueAudioSource[], characterVoice: ReadonlyMap<string, string>): AudioFileEntry[] {
  return dialogues.flatMap((dialogue) =>
    dialogue.turns.map((turn) => {
      const voiceId = turn.kind === "character" ? characterVoice.get(turn.characterId ?? "") : dialogue.learnerVoiceId;
      if (!voiceId) throw new Error(`${dialogue.folder}/${turn.id}: ไม่มีเสียงของตัวละคร ${turn.characterId ?? "?"} ใน characters.json`);
      return { path: `${dialogue.folder}/${turn.id}.mp3`, text: turn.text, voiceId, speed: "normal" as const };
    }),
  );
}

/**
 * เรื่องสั้น Story Quiz (13.5.5): 1 ประโยค = 1 ไฟล์ความเร็วปกติ · ผู้อ่านคนเดียวทั้งเรื่อง
 * บทเลขคี่ = เสียงหญิง · เลขคู่ = เสียงชาย (สลับสม่ำเสมอ ไม่สุ่ม — spec "เสียง (TTS)")
 * path: audio/stories/<stage-slug>/<lesson-slug>/<ลำดับประโยคเริ่มที่ 1>.mp3
 */
export type StoryAudioSource = { folder: string; lessonNumber: number; sentences: readonly string[] };

export const storyAudioFolder = (stageSlug: string, lessonSlug: string) => `audio/stories/${stageSlug}/${lessonSlug}`;

export function planStoryAudio(stories: readonly StoryAudioSource[]): AudioFileEntry[] {
  return stories.flatMap((story) => {
    const voiceId = story.lessonNumber % 2 === 1 ? VOCAB_VOICE_IDS.female : VOCAB_VOICE_IDS.male;
    return story.sentences.map((text, i) => ({ path: `${story.folder}/${i + 1}.mp3`, text, voiceId, speed: "normal" as const }));
  });
}

/** เสียงปัจจุบัน (รวม version · มีไฟล์จริง) ในโฟลเดอร์บทสนทนา/เรื่องสั้น: turnId หรือเลขประโยค → path */
export function currentDialogueAudio(
  manifest: readonly AudioFileEntry[],
  folder: string,
  fileExists: (path: string) => boolean,
): Map<string, string> {
  const result = new Map<string, string>();
  for (const entry of manifest) {
    const slash = entry.path.lastIndexOf("/");
    if (entry.path.slice(0, slash) !== folder || !fileExists(entry.path)) continue;
    result.set(baseAudioPath(entry.path).slice(slash + 1, -".mp3".length), entry.path);
  }
  return result;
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
  "audio/roleplay": "audioRolePlay",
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
