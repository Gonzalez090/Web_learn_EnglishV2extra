/**
 * สร้างไฟล์เสียงคำศัพท์ (คำ + ประโยคตัวอย่าง × ปกติ/ช้า) ลง media/audio/ — docs/spec.md "scripts" และ "เสียง (TTS)"
 *
 * ใช้: npm run audio:generate -- --dry-run [--stage 1 | --stage 01-baby]
 *   --dry-run  นับไฟล์/ตัวอักษร + เทียบโควตาเดือนนี้ โดยไม่เรียก TTS และไม่เขียนไฟล์
 * 5.4.1: มีเฉพาะ --dry-run · การสร้างไฟล์จริงมาใน 5.4.2
 *
 * รันผ่าน tsx --conditions=react-server (server-only) + --env-file-if-exists=.env.local · ห้ามพิมพ์ค่า key ลง console
 */
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { type AudioJobStatus, checkMonthlyQuota, diffAudioPlan, planVocabAudio } from "@/features/audio/audio-plan";
import { voicesFileSchema } from "@/features/audio/voice.schema";
import { audioManifestSchema } from "@/features/media/media-manifest.schema";
import { type VocabEntry, vocabFileSchema } from "@/features/vocab/vocab.schema";
import { EnvError, parseEnvGroup } from "@/lib/env-validation";
import { serverEnv, ttsSettingsSchema } from "@/lib/env.server";
import { ttsUsageStore, usageMonthKey } from "@/lib/tts/tts-usage.server";

import { stages } from "../content/stages";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");
const MEDIA = path.join(ROOT, "media");

const fmt = (value: number) => value.toLocaleString("en-US");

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

/** คำศัพท์ทุก stage ที่มีไฟล์ (หรือเฉพาะ stage ที่เลือก) */
async function loadVocab(only?: { slug: string }): Promise<{ slug: string; words: VocabEntry[] }[]> {
  const files = (await readdir(path.join(CONTENT, "vocab"))).filter((file) => file.endsWith(".json")).sort();
  const result: { slug: string; words: VocabEntry[] }[] = [];
  for (const file of files) {
    const slug = file.replace(/\.json$/, "");
    if (only && slug !== only.slug) continue;
    const parsed = vocabFileSchema.parse(await readJson(path.join(CONTENT, "vocab", file)));
    result.push({ slug, words: parsed.words });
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

const STATUS_LABEL: Record<AudioJobStatus, string> = { new: "ใหม่", missing: "ไฟล์หาย", changed: "ข้อความ/เสียงเปลี่ยน" };

async function main() {
  const { values } = parseArgs({ options: { "dry-run": { type: "boolean", default: false }, stage: { type: "string" } } });
  const dryRun = values["dry-run"];
  const stage = pickStage(values.stage);

  const { settings, keyProblem } = loadTtsSettings(dryRun);
  const provider = settings.TTS_PROVIDER;

  // voices.json ต้องผ่าน schema ก่อน (มี female-main/male-main ที่คำศัพท์ใช้)
  voicesFileSchema.parse(await readJson(path.join(CONTENT, "voices.json")));
  const manifest = audioManifestSchema.parse((await readJson(path.join(CONTENT, "audio-manifest.json"))) ?? { files: [] });

  const groups = await loadVocab(stage);
  if (groups.length === 0) throw new Error(stage ? `ยังไม่มีคำศัพท์ของ ${stage.slug}` : "ยังไม่มีไฟล์คำศัพท์ใน content/vocab/");
  const words = groups.flatMap((group) => group.words);
  const planned = planVocabAudio(words);
  const diff = diffAudioPlan(planned, manifest.files, (file) => existsSync(path.join(MEDIA, file)));

  const chars = diff.jobs.reduce((sum, job) => sum + job.chars, 0);
  const month = usageMonthKey();
  const used = await ttsUsageStore.usedThisMonth(provider);
  // Kokoro รันในเครื่อง ฟรี — โควตารายเดือนใช้กับ Google เท่านั้น
  const quota = provider === "google" ? checkMonthlyQuota({ used, planned: chars, limit: settings.TTS_MONTHLY_CHAR_LIMIT }) : null;

  const counts = (status: AudioJobStatus) => diff.jobs.filter((job) => job.status === status).length;
  console.log(`สร้างไฟล์เสียงคำศัพท์${dryRun ? " — โหมดทดลอง (ไม่เรียก TTS · ไม่เขียนไฟล์)" : ""}`);
  console.log(`ระบบเสียง: ${provider}${keyProblem ? ` (ยังสร้างจริงไม่ได้: ${keyProblem})` : ""}`);
  for (const group of groups) console.log(`- ${group.slug}: ${fmt(group.words.length)} คำ → ${fmt(group.words.length * 4)} ไฟล์`);
  console.log(
    `ต้องสร้าง ${fmt(diff.jobs.length)} ไฟล์ (${(["new", "missing", "changed"] as const).map((s) => `${STATUS_LABEL[s]} ${fmt(counts(s))}`).join(" · ")}) · มีครบแล้ว ${fmt(diff.upToDate)} ไฟล์`,
  );
  if (diff.orphans.length > 0) console.log(`ใน audio-manifest แต่ไม่มีคำนี้แล้ว ${fmt(diff.orphans.length)} ไฟล์ (ไม่ลบ): ${diff.orphans.slice(0, 5).join(", ")}${diff.orphans.length > 5 ? " …" : ""}`);
  console.log(`ตัวอักษรที่จะใช้รอบนี้: ${fmt(chars)}`);

  if (!quota) {
    console.log(`โควตา: ไม่นับ (${provider} รันในเครื่อง ฟรี)`);
  } else {
    console.log(`ใช้ไปแล้วเดือนนี้ (${month} เวลาแปซิฟิก, ${provider}, นับจากเครื่องนี้): ${fmt(used)} / ${fmt(settings.TTS_MONTHLY_CHAR_LIMIT)}`);
    console.log(
      quota.ok
        ? `หลังรัน: ${fmt(quota.after)} → เหลือ ${fmt(quota.remaining)} · ไม่เกินโควตา`
        : `หลังรัน: ${fmt(quota.after)} → เกิน ${fmt(quota.over)} · จะไม่สร้าง (ลดด้วย --stage หรือรอเดือนหน้า)`,
    );
  }

  if (!dryRun) {
    console.error("ยังสร้างไฟล์จริงไม่ได้ในขั้นนี้ (มาใน 5.4.2) — ใช้ --dry-run");
    process.exitCode = 1;
    return;
  }
  if (quota && !quota.ok) process.exitCode = 2;
}

main().catch((error: unknown) => {
  // แสดงแค่ข้อความ (EnvError/ZodError ไม่มีค่า key) — ไม่พิมพ์ object ทั้งก้อน
  console.error(`ผิดพลาด: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
