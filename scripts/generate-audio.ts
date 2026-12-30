/**
 * สร้างไฟล์เสียงคำศัพท์ (คำ + ประโยคตัวอย่าง + วลี × ปกติ/ช้า) + บทสนทนา (บทเรียน/สถานที่ — 1 ไฟล์ต่อเทิร์น)
 *   + เรื่องสั้น Story Quiz (1 ไฟล์ต่อประโยค) ลง media/audio/
 *   — docs/spec.md "scripts" และ "เสียง (TTS)"
 *
 * ใช้: npm run audio:generate -- [--dry-run] [--stage 1 | --stage 01-baby] [--limit 20] [--delay 250]
 *   --dry-run  นับไฟล์/ตัวอักษร + เทียบโควตาเดือนนี้ โดยไม่เรียก TTS และไม่เขียนไฟล์
 *   --limit    สร้างไม่เกิน N ไฟล์ในรอบนี้ (ลองฟังก่อนสร้างทั้งหมด)
 *   --delay    หน่วงระหว่างไฟล์ (มิลลิวินาที, ค่าเริ่มต้น 250)
 *   --force    สร้างใหม่ทับไฟล์เดิมทุกไฟล์ (เช่น เปลี่ยนวิธีแปลงเสียง) — ใช้ได้เฉพาะก่อนอัปโหลดขึ้น R2
 *              เพราะไฟล์บน R2 ตั้ง immutable (แก้ข้อความ/เสียงของคำ ไม่ต้องใช้ — สคริปต์สร้าง .v2 ให้เอง)
 * ขั้นตอนต่อไฟล์: TTS (ลองใหม่เมื่อล่ม/ถี่เกิน) → บวกยอดใช้ → ffmpeg (mono 48kbps, ตัดเงียบ, normalize) → media/audio/
 *   → content/audio-manifest.json · จบรอบ (หรือกด Ctrl+C) → ใส่ path เสียงลง content/vocab/<stage>.json + field audio ของเทิร์นบทสนทนาและประโยคเรื่องสั้น
 * โควตา Google: หยุดก่อนเริ่มถ้าจะเกิน TTS_MONTHLY_CHAR_LIMIT และเช็กซ้ำก่อนทุกไฟล์ (ยอดสะสม .cache/tts-usage.json)
 *
 * exit: 0 ครบ · 1 error/มีไฟล์ที่สร้างไม่สำเร็จ · 2 จะเกินโควตา · 130 ผู้ใช้กด Ctrl+C
 * รันผ่าน tsx --conditions=react-server (server-only) + --env-file-if-exists=.env.local · ห้ามพิมพ์ค่า key ลง console
 */
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

import {
  type AudioFileEntry,
  type AudioJobStatus,
  checkMonthlyQuota,
  currentDialogueAudio,
  currentVocabAudio,
  type DialogueAudioSource,
  dialogueAudioFolder,
  diffAudioPlan,
  formatAudioManifest,
  pickLearnerVoice,
  placeDialogueAudioFolder,
  planDialogueAudio,
  planStoryAudio,
  planVocabAudio,
  storyAudioFolder,
  type StoryAudioSource,
  upsertAudioEntry,
} from "@/features/audio/audio-plan";
import { type Voice, voicesFileSchema } from "@/features/audio/voice.schema";
import { placeDialogueSchema, placesFileSchema } from "@/features/city-map/place.schema";
import { lessonSchema } from "@/features/curriculum/lesson.schema";
import { applyStoryAudioFields } from "@/features/curriculum/story-audio-fields";
import { charactersFileSchema } from "@/features/dialogue/character.schema";
import { lessonDialogueSchema } from "@/features/dialogue/dialogue.schema";
import { audioManifestSchema } from "@/features/media/media-manifest.schema";
import { applyVocabAudioFields, VOCAB_AUDIO_FIELDS, type VocabAudioUpdate } from "@/features/vocab/vocab-audio-fields";
import { type VocabEntry, vocabFileSchema } from "@/features/vocab/vocab.schema";
import { writeFileAtomic } from "@/lib/atomic-write.server";
import { EnvError, parseEnvGroup } from "@/lib/env-validation";
import { serverEnv, ttsSettingsSchema } from "@/lib/env.server";
import { AudioProcessError, normalizeMp3 } from "@/lib/tts/audio-postprocess.server";
import { NORMAL_SPEAKING_RATE, SLOW_SPEAKING_RATE, synthesizeWithRetry, TtsError } from "@/lib/tts/tts-provider";
import { createTtsProvider } from "@/lib/tts/tts.server";
import { ttsUsageStore, usageMonthKey } from "@/lib/tts/tts-usage.server";

import { stages } from "../content/stages";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const MEDIA = path.join(ROOT, "public", "media");
const MANIFEST_FILE = path.join(CONTENT, "audio-manifest.json");

const fmt = (value: number) => value.toLocaleString("en-US");
const fileExists = (file: string) => existsSync(path.join(MEDIA, file));

async function readJson(file: string): Promise<unknown | null> {
  try {
    return JSON.parse(await readFile(file, "utf-8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

function pickStage(value: string | undefined) {
  if (value === undefined) return undefined;
  const stage = stages.find((s) => String(s.number) === value || s.slug === value);
  if (!stage) throw new Error(`ไม่มี stage "${value}" — ใช้เลข 1–8 หรือ slug เช่น 01-baby`);
  return stage;
}

function positiveInt(value: string | undefined, name: string, fallback?: number): number | undefined {
  if (value === undefined) return fallback;
  const number = Number(value);
  if (!Number.isInteger(number) || number < 0) throw new Error(`${name} ต้องเป็นจำนวนเต็มไม่ติดลบ`);
  return number;
}

type VocabGroup = { slug: string; file: string; words: VocabEntry[] };

/** ไฟล์บทสนทนา 1 ไฟล์ (บทเรียน/สถานที่) + แหล่งวางแผนเสียง · label = ชื่อสั้นไว้แสดง */
type DialogueFile = { file: string; label: string; source: DialogueAudioSource };

async function jsonFiles(dir: string): Promise<string[]> {
  try {
    return (await readdir(dir)).filter((name) => name.endsWith(".json")).sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

/**
 * บทสนทนาที่ต้องมีเสียง (13.2.3g): บทเรียน content/dialogues/<stage>/ · สถานที่ content/place-dialogues/<place>/
 * --stage N = บทเรียนของ stage N + หัวข้อสถานที่ของ stage N (minStage ของหัวข้อ · ไม่ใส่ = unlockStage ของสถานที่) · เสียงผู้เรียนตามวัยที่ไม่ชนตัวละครในบท (pickLearnerVoice)
 */
async function loadDialogues(characterVoice: ReadonlyMap<string, string>, only?: { slug: string; number: number }): Promise<DialogueFile[]> {
  const voicesOf = (ids: readonly string[]) => ids.flatMap((id) => characterVoice.get(id) ?? []);
  const result: DialogueFile[] = [];
  for (const stage of stages) {
    if (only && stage.slug !== only.slug) continue;
    const dir = path.join(CONTENT, "dialogues", stage.slug);
    for (const name of await jsonFiles(dir)) {
      const dialogue = lessonDialogueSchema.parse(await readJson(path.join(dir, name)));
      const folder = dialogueAudioFolder(stage.slug, dialogue.lesson);
      result.push({ file: path.join(dir, name), label: `${stage.slug}/${dialogue.lesson}`, source: { folder, learnerVoiceId: pickLearnerVoice(stage.number, voicesOf(dialogue.characters), folder), turns: dialogue.turns } });
    }
  }
  const places = placesFileSchema.parse(await readJson(path.join(CONTENT, "places.json"))).places;
  for (const place of places) {
    // --stage: นับตาม stage ของหัวข้อ (minStage · ไม่ใส่ = unlockStage ของสถานที่) — หัวข้อ S3 ในสถานที่ที่เปิดตั้งแต่ S2 (home/bedtime) ต้องติดมาด้วย (13.3.5)
    const topicStage = new Map(place.topics.map((topic) => [topic.slug, topic.minStage ?? place.unlockStage]));
    const dir = path.join(CONTENT, "place-dialogues", place.slug);
    for (const name of await jsonFiles(dir)) {
      const dialogue = placeDialogueSchema.parse(await readJson(path.join(dir, name)));
      if (only && (topicStage.get(dialogue.topic) ?? place.unlockStage) !== only.number) continue;
      const folder = placeDialogueAudioFolder(place.slug, dialogue.topic);
      result.push({ file: path.join(dir, name), label: `${place.slug}/${dialogue.topic}`, source: { folder, learnerVoiceId: pickLearnerVoice(place.speakStage, voicesOf(dialogue.characters), folder), turns: dialogue.turns } });
    }
  }
  return result;
}

/**
 * ให้ field audio ของแต่ละเทิร์นตรงกับไฟล์ที่มีจริง (เหมือน syncVocabAudioFields) — คืนจำนวนไฟล์บทสนทนาที่อัปเดต
 * แก้ JSON เดิมทีละเทิร์น (คงลำดับ field อื่น) · ไม่มีไฟล์เสียง = ลบ audio ออก
 */
async function syncDialogueAudioFields(dialogues: DialogueFile[], manifest: readonly AudioFileEntry[]): Promise<number> {
  let updated = 0;
  for (const dialogue of dialogues) {
    const current = currentDialogueAudio(manifest, dialogue.source.folder, fileExists);
    const raw = (await readJson(dialogue.file)) as { turns: Record<string, unknown>[] };
    let changed = false;
    raw.turns = raw.turns.map((turn) => {
      const desired = current.get(String(turn.id)) ?? null;
      if ((turn.audio ?? null) === desired) return turn;
      changed = true;
      const rest = { ...turn };
      delete rest.audio;
      return desired ? { ...rest, audio: desired } : rest;
    });
    if (!changed) continue;
    await writeFileAtomic(dialogue.file, `${JSON.stringify(raw, null, 2)}\n`);
    updated++;
  }
  return updated;
}

/** ไฟล์บทเรียนที่มีเรื่องสั้น + แหล่งวางแผนเสียง (13.5.5) */
type StoryFile = { file: string; source: StoryAudioSource };

async function loadStories(only?: { slug: string }): Promise<StoryFile[]> {
  const result: StoryFile[] = [];
  for (const stage of stages) {
    if (only && stage.slug !== only.slug) continue;
    const dir = path.join(CONTENT, "lessons", stage.slug);
    for (const name of await jsonFiles(dir)) {
      const lesson = lessonSchema.parse(await readJson(path.join(dir, name)));
      if (!lesson.story) continue;
      const sentences = lesson.story.sentences.map((sentence) => sentence.en);
      result.push({ file: path.join(dir, name), source: { folder: storyAudioFolder(stage.slug, lesson.slug), lessonNumber: lesson.number, sentences } });
    }
  }
  return result;
}

/** ให้ field audio ของแต่ละประโยคในเรื่องสั้นตรงกับไฟล์ที่มีจริง — คืนจำนวนไฟล์บทเรียนที่อัปเดต */
async function syncStoryAudioFields(stories: StoryFile[], manifest: readonly AudioFileEntry[]): Promise<number> {
  let updated = 0;
  for (const story of stories) {
    const current = currentDialogueAudio(manifest, story.source.folder, fileExists);
    const text = await readFile(story.file, "utf-8");
    const next = applyStoryAudioFields(text, story.source.sentences.map((_, i) => current.get(String(i + 1)) ?? null));
    if (next === text) continue;
    await writeFileAtomic(story.file, next);
    updated++;
  }
  return updated;
}

/** คำศัพท์ทุก stage ที่มีไฟล์ (หรือเฉพาะ stage ที่เลือก) */
async function loadVocab(only?: { slug: string }): Promise<VocabGroup[]> {
  const files = (await readdir(path.join(CONTENT, "vocab"))).filter((file) => file.endsWith(".json")).sort();
  const result: VocabGroup[] = [];
  for (const name of files) {
    const slug = name.replace(/\.json$/, "");
    if (only && slug !== only.slug) continue;
    const file = path.join(CONTENT, "vocab", name);
    result.push({ slug, file, words: vocabFileSchema.parse(await readJson(file)).words });
  }
  return result;
}

/** ค่าตั้ง TTS — โหมดทดลองไม่ต้องมี key (แค่เตือน) · โหมดสร้างจริงต้องผ่านครบ */
function loadTtsSettings(dryRun: boolean) {
  try {
    return { settings: serverEnv.tts, keyProblem: undefined };
  } catch (error) {
    if (!dryRun || !(error instanceof EnvError)) throw error;
    return { settings: parseEnvGroup("tts", ttsSettingsSchema, process.env), keyProblem: error.message };
  }
}

/**
 * ให้ field เสียงในไฟล์คำศัพท์ตรงกับไฟล์ที่มีจริง (เฉพาะคำที่เปลี่ยน) — คืนจำนวนคำที่อัปเดต
 * ไฟล์ใน manifest ที่มีอยู่ = ใส่ path · ไม่มีไฟล์ (หาย/สร้างไม่สำเร็จ/หยุดกลางคัน) แต่คำมี field อยู่ = ลบ field ออก
 */
async function syncVocabAudioFields(groups: VocabGroup[], manifest: readonly AudioFileEntry[]): Promise<number> {
  let updatedWords = 0;
  for (const group of groups) {
    const current = currentVocabAudio(manifest, new Set(group.words.map((word) => word.id)), fileExists);
    const updates = new Map<string, VocabAudioUpdate>();
    for (const word of group.words) {
      const fields = current.get(word.id) ?? {};
      const update: VocabAudioUpdate = {};
      for (const field of VOCAB_AUDIO_FIELDS) {
        // คำที่ไม่มี phrase (เช่น ลบวลีออกภายหลัง) ห้ามได้เสียงวลีกลับจากไฟล์เก่าใน manifest — schema ไม่ยอม (แชททดสอบ 13.2.1c)
        const isPhraseField = field === "audioPhrase" || field === "audioPhraseSlow";
        // เสียง rolePlay (13.3.5b) เช่นกัน: คำที่ไม่มี rolePlay ห้ามได้ field คืน
        const orphan = (isPhraseField && !word.phrase) || (field === "audioRolePlay" && !word.rolePlay);
        const desired = orphan ? null : (fields[field] ?? null);
        if ((word[field] ?? null) !== desired) update[field] = desired;
      }
      if (Object.keys(update).length > 0) updates.set(word.id, update);
    }
    if (updates.size === 0) continue;
    const text = await readFile(group.file, "utf-8");
    const next = applyVocabAudioFields(text, updates);
    if (next !== text) await writeFileAtomic(group.file, next);
    updatedWords += updates.size;
  }
  return updatedWords;
}

const STATUS_LABEL: Record<AudioJobStatus, string> = { new: "ใหม่", missing: "ไฟล์หาย", changed: "ข้อความ/เสียงเปลี่ยน" };

async function main(): Promise<number> {
  const { values } = parseArgs({
    options: {
      "dry-run": { type: "boolean", default: false },
      stage: { type: "string" },
      limit: { type: "string" },
      force: { type: "boolean", default: false },
      delay: { type: "string" },
    },
  });
  const dryRun = values["dry-run"];
  const stage = pickStage(values.stage);
  const limit = positiveInt(values.limit, "--limit");
  const delayMs = positiveInt(values.delay, "--delay", 250) ?? 250;

  const { settings, keyProblem } = loadTtsSettings(dryRun);
  const providerId = settings.TTS_PROVIDER;

  const voices = new Map<string, Voice>(
    voicesFileSchema.parse(await readJson(path.join(CONTENT, "voices.json"))).voices.map((voice) => [voice.id, voice]),
  );
  let manifest = audioManifestSchema.parse((await readJson(MANIFEST_FILE)) ?? { files: [] }).files;

  const groups = await loadVocab(stage);
  if (groups.length === 0) throw new Error(stage ? `ยังไม่มีคำศัพท์ของ ${stage.slug}` : "ยังไม่มีไฟล์คำศัพท์ใน content/vocab/");
  const characterVoice = new Map(
    charactersFileSchema.parse(await readJson(path.join(CONTENT, "characters.json"))).characters.map((character) => [character.id, character.voiceId]),
  );
  const dialogues = await loadDialogues(characterVoice, stage);
  const stories = await loadStories(stage);
  const storyPlan = planStoryAudio(stories.map((story) => story.source));
  const vocabPlan = groups.map((group) => ({ group, entries: planVocabAudio(group.words, characterVoice) }));
  const dialoguePlan = planDialogueAudio(dialogues.map((dialogue) => dialogue.source), characterVoice);
  // --force: ทำเหมือนไม่มีไฟล์ → ทุกไฟล์ใน manifest ถูกสร้างใหม่ที่ path เดิม
  const diff = diffAudioPlan([...vocabPlan.flatMap((plan) => plan.entries), ...dialoguePlan, ...storyPlan], manifest, values.force ? () => false : fileExists);
  const jobs = limit === undefined ? diff.jobs : diff.jobs.slice(0, limit);

  const chars = jobs.reduce((sum, job) => sum + job.chars, 0);
  const month = usageMonthKey();
  const usedAtStart = await ttsUsageStore.usedThisMonth(providerId);
  // Kokoro รันในเครื่อง ฟรี — โควตารายเดือนใช้กับ Google เท่านั้น
  const monthlyLimit = providerId === "google" ? settings.TTS_MONTHLY_CHAR_LIMIT : null;
  const quota = monthlyLimit === null ? null : checkMonthlyQuota({ used: usedAtStart, planned: chars, limit: monthlyLimit });

  const counts = (status: AudioJobStatus) => diff.jobs.filter((job) => job.status === status).length;
  console.log(`สร้างไฟล์เสียง (คำศัพท์ + บทสนทนา + เรื่องสั้น)${dryRun ? " — โหมดทดลอง (ไม่เรียก TTS · ไม่เขียนไฟล์)" : ""}`);
  console.log(`ระบบเสียง: ${providerId}${keyProblem ? ` (ยังสร้างจริงไม่ได้: ${keyProblem})` : ""}`);
  if (values.force) console.log("--force: สร้างใหม่ทับไฟล์เดิมทั้งหมด (นับเป็น \"ไฟล์หาย\") — ใช้เฉพาะก่อนอัปโหลดขึ้น R2");
  // นับจากแผนจริง (คำที่มีวลี = 6 ไฟล์ · บทสนทนา 1 ไฟล์ต่อเทิร์น)
  for (const { group, entries } of vocabPlan) console.log(`- ${group.slug}: ${fmt(group.words.length)} คำ → ${fmt(entries.length)} ไฟล์`);
  const lessonDialogues = dialogues.filter((dialogue) => dialogue.source.folder.startsWith("audio/dialogues/"));
  const placeDialogues = dialogues.filter((dialogue) => dialogue.source.folder.startsWith("audio/places/"));
  const turnsOf = (list: DialogueFile[]) => list.reduce((sum, dialogue) => sum + dialogue.source.turns.length, 0);
  if (lessonDialogues.length > 0) console.log(`- บทสนทนาในบทเรียน: ${fmt(lessonDialogues.length)} บท → ${fmt(turnsOf(lessonDialogues))} ไฟล์`);
  if (placeDialogues.length > 0) console.log(`- บทสนทนาในสถานที่: ${fmt(placeDialogues.length)} หัวข้อ → ${fmt(turnsOf(placeDialogues))} ไฟล์`);
  if (stories.length > 0) console.log(`- เรื่องสั้น: ${fmt(stories.length)} บท → ${fmt(storyPlan.length)} ไฟล์`);
  console.log(
    `ต้องสร้าง ${fmt(diff.jobs.length)} ไฟล์ (${(["new", "missing", "changed"] as const).map((s) => `${STATUS_LABEL[s]} ${fmt(counts(s))}`).join(" · ")}) · มีครบแล้ว ${fmt(diff.upToDate)} ไฟล์`,
  );
  if (limit !== undefined && jobs.length < diff.jobs.length) console.log(`รอบนี้ทำแค่ ${fmt(jobs.length)} ไฟล์ (--limit ${limit})`);
  // --stage วางแผนแค่ stage เดียว → ไฟล์ของ stage อื่นใน manifest ไม่ใช่ไฟล์เก่า (ไม่รายงาน — แชททดสอบ 13.2.1c)
  if (!stage && diff.orphans.length > 0) {
    console.log(`ใน audio-manifest แต่ไม่มีคำนี้แล้ว ${fmt(diff.orphans.length)} ไฟล์ (ไม่ลบ): ${diff.orphans.slice(0, 5).join(", ")}${diff.orphans.length > 5 ? " …" : ""}`);
  }
  console.log(`ตัวอักษรที่จะใช้รอบนี้: ${fmt(chars)}`);
  if (!quota) {
    console.log(`โควตา: ไม่นับ (${providerId} รันในเครื่อง ฟรี)`);
  } else {
    console.log(`ใช้ไปแล้วเดือนนี้ (${month} เวลาแปซิฟิก, ${providerId}, นับจากเครื่องนี้): ${fmt(usedAtStart)} / ${fmt(monthlyLimit ?? 0)}`);
    console.log(
      quota.ok
        ? `หลังรัน: ${fmt(quota.after)} → เหลือ ${fmt(quota.remaining)} · ไม่เกินโควตา`
        : `หลังรัน: ${fmt(quota.after)} → เกิน ${fmt(quota.over)} · จะไม่สร้าง (ลดด้วย --stage/--limit หรือรอเดือนหน้า)`,
    );
  }

  if (quota && !quota.ok) return 2;
  if (dryRun) return 0;

  // ---------- สร้างจริง ----------
  const provider = createTtsProvider(settings);
  const controller = new AbortController();
  const onSigint = () => {
    if (controller.signal.aborted) process.exit(130); // กดซ้ำ = ออกทันที
    console.log("\nกำลังหยุด… (รอไฟล์ปัจจุบัน แล้วบันทึกสิ่งที่ทำไปแล้ว · กด Ctrl+C อีกครั้งเพื่อออกทันที)");
    controller.abort();
  };
  process.on("SIGINT", onSigint);

  let created = 0;
  let usedChars = 0;
  let used = usedAtStart;
  let stopReason: "quota" | "aborted" | "fatal" | null = null;
  const failures: string[] = [];

  try {
    for (const [index, job] of jobs.entries()) {
      if (controller.signal.aborted) {
        stopReason = "aborted";
        break;
      }
      if (monthlyLimit !== null && used + job.chars > monthlyLimit) {
        stopReason = "quota";
        console.log(`หยุด: ไฟล์ถัดไปจะทำให้ยอดเดือนนี้เกิน ${fmt(monthlyLimit)} (ใช้ไป ${fmt(used)})`);
        break;
      }
      const voice = voices.get(job.entry.voiceId);
      if (!voice) {
        failures.push(`${job.entry.path}: ไม่มีเสียง ${job.entry.voiceId} ใน voices.json`);
        continue;
      }
      const label = `[${index + 1}/${jobs.length}] ${job.entry.path}`;
      try {
        const audio = await synthesizeWithRetry(
          provider,
          { text: job.entry.text, voice, speakingRate: job.entry.speed === "slow" ? SLOW_SPEAKING_RATE : NORMAL_SPEAKING_RATE },
          {
            signal: controller.signal,
            onRetry: ({ attempt, delayMs: wait, error }) => console.log(`  ${label}: ${error.code} — ลองใหม่ครั้งที่ ${attempt} ในอีก ${Math.round(wait / 1000)} วินาที`),
          },
        );
        // provider คิดตัวอักษรแล้วตั้งแต่ตอบสำเร็จ — บวกยอดก่อนขั้นอื่นที่อาจพัง
        used = await ttsUsageStore.add(providerId, job.chars);
        usedChars += job.chars;

        const data = await normalizeMp3(audio.data, { signal: controller.signal });
        const target = path.join(MEDIA, job.entry.path);
        await mkdir(path.dirname(target), { recursive: true });
        await writeFileAtomic(target, data);
        manifest = upsertAudioEntry(manifest, job.entry);
        await writeFileAtomic(MANIFEST_FILE, formatAudioManifest(manifest));
        created++;
        console.log(`${label} (${fmt(job.chars)} ตัวอักษร, ${(data.length / 1024).toFixed(1)} KB)${job.status === "changed" ? ` แทน ${job.previousPath}` : ""}`);
      } catch (error) {
        if (controller.signal.aborted) {
          stopReason = "aborted";
          break;
        }
        if (error instanceof TtsError && (error.code === "auth" || error.code === "quota_exceeded" || error.retryable)) {
          // key ผิด/โควตา provider หมด/ล่มจนลองใหม่ครบแล้ว — ไฟล์ถัดไปก็จะพังเหมือนกัน
          failures.push(`${job.entry.path}: ${error.message}`);
          stopReason = "fatal";
          break;
        }
        if (error instanceof TtsError || error instanceof AudioProcessError) {
          failures.push(`${job.entry.path}: ${error.message}`);
          continue;
        }
        throw error;
      }
      if (index < jobs.length - 1 && delayMs > 0) await sleep(delayMs, undefined, { signal: controller.signal }).catch(() => undefined);
    }
  } finally {
    process.off("SIGINT", onSigint);
    // บันทึกสิ่งที่ทำไปแล้วเสมอ (รวมกรณีหยุดกลางคัน) — ไฟล์คำศัพท์ชี้ไปไฟล์เสียงที่มีจริงเท่านั้น
    const updatedWords = await syncVocabAudioFields(groups, manifest);
    const updatedDialogues = await syncDialogueAudioFields(dialogues, manifest);
    const updatedStories = await syncStoryAudioFields(stories, manifest);
    console.log("");
    console.log(`สร้างสำเร็จ ${fmt(created)}/${fmt(jobs.length)} ไฟล์ · อัปเดตไฟล์คำศัพท์ ${fmt(updatedWords)} คำ · บทสนทนา ${fmt(updatedDialogues)} ไฟล์ · เรื่องสั้น ${fmt(updatedStories)} บท`);
    console.log(`ใช้ตัวอักษรรอบนี้ ${fmt(usedChars)} · ยอดเดือนนี้ (${providerId}) ${fmt(used)}${monthlyLimit !== null ? ` / ${fmt(monthlyLimit)} → เหลือ ${fmt(Math.max(0, monthlyLimit - used))}` : ""}`);
    if (failures.length > 0) {
      console.log(`ไม่สำเร็จ ${fmt(failures.length)} ไฟล์:`);
      for (const failure of failures.slice(0, 10)) console.log(`  - ${failure}`);
      if (failures.length > 10) console.log(`  … อีก ${fmt(failures.length - 10)} ไฟล์`);
    }
  }

  if (stopReason === "aborted") return 130;
  if (stopReason === "quota") return 2;
  return failures.length > 0 ? 1 : 0;
}

main().then(
  (code) => {
    process.exitCode = code;
  },
  (error: unknown) => {
    // แสดงแค่ข้อความ (EnvError/ZodError/TtsError ไม่มีค่า key) — ไม่พิมพ์ object ทั้งก้อน
    console.error(`ผิดพลาด: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  },
);
