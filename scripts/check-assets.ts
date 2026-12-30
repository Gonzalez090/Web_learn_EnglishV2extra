/**
 * ตรวจไฟล์สื่อ (ภาพ/เสียง) เทียบกับ content — spec "scripts: check-assets.ts" · 11.3 · อ่านอย่างเดียว ไม่แก้ไฟล์ใดๆ
 *
 * ใช้: npm run media:check -- [--skip-remote] [--strict]
 *   --skip-remote  ไม่เช็กว่าไฟล์อยู่บน R2 (ปกติเช็กเมื่อตั้ง NEXT_PUBLIC_MEDIA_BASE_URL — HEAD ผ่าน URL สาธารณะ ไม่ใช้ key)
 *   --strict       มีคำเตือนก็ถือว่าไม่ผ่าน (exit 1) — สำหรับเช็กก่อน deploy
 * ตรวจ:
 *   ผิดพลาด (exit 1): ไฟล์ที่ content อ้างถึงแต่ไม่มีใน public/media/ · imageId ที่ไม่มีใน image-manifest ·
 *     ไฟล์ที่ไม่ใช่สื่อ/ชื่อผิดรูปแบบ (รวม README — ทุกไฟล์ใน public/ เปิดได้จากเว็บ) ·
 *     ไฟล์เสียงของคำที่ชื่อไม่ตรง id คำ · ไฟล์ที่ content อ้างถึงแต่ยังไม่อยู่บน R2 ·
 *     ภาพต้นฉบับ (source.pageUrl) เดียวกันถูกบันทึกเป็นหลาย entry · ไฟล์ภาพคำศัพท์ต่าง entry ที่เนื้อไฟล์ตรงกันทุก byte (sha256 — ภาพ AI ไม่มี pageUrl)
 *   คำเตือน: ภาพ/เสียงที่ content ยังไม่มี (คำไม่มีภาพ/เสียงครบ 4 ไฟล์ รวม slow, ภาพ Stage, ภาพสถานที่, เสียงวลีของสถานที่) ·
 *     ไฟล์ใน public/media/ ที่ไม่มี content อ้างถึง (ชื่ออาจไม่ตรง id) · ขนาดเกินมาตรฐาน (ภาพ > 60 KB / กว้างเกิน 600 px — ภาพสถานที่ 1000 px
 *     อ่านจาก header WebP จริง + เทียบกับ width/height ใน image-manifest ·
 *     เสียงไม่ใช่ mono หรือเกิน 48 kbps)
 * ไฟล์สื่ออยู่ใน public/media/ (11.5 — เสิร์ฟจาก Vercel) · เช็ก "อยู่บนที่เก็บภายนอกแล้ว" เฉพาะเมื่อตั้ง NEXT_PUBLIC_MEDIA_BASE_URL
 * exit: 0 ผ่าน · 1 มีข้อผิดพลาด (หรือมีคำเตือนเมื่อใช้ --strict) / argument ผิด
 * รันผ่าน tsx --conditions=react-server + --env-file-if-exists=.env.local (อ่านแค่ NEXT_PUBLIC_MEDIA_BASE_URL ซึ่งไม่ใช่ค่าลับ)
 */
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { placeDialogueSchema, placesFileSchema } from "@/features/city-map/place.schema";
import { lessonSchema } from "@/features/curriculum/lesson.schema";
import { charactersFileSchema } from "@/features/dialogue/character.schema";
import { lessonDialogueSchema } from "@/features/dialogue/dialogue.schema";
import { audioManifestSchema, imageManifestSchema } from "@/features/media/media-manifest.schema";
import { isMediaPath } from "@/features/media/media-url";
import { vocabFileSchema } from "@/features/vocab/vocab.schema";

import { stages } from "../content/stages";

const ROOT = process.cwd();
const MEDIA = path.join(ROOT, "public", "media");
const CONTENT = path.join(ROOT, "content");
const LIST_PREVIEW = 20;

const IMAGE_MAX_BYTES = 60 * 1024;
const IMAGE_MAX_WIDTH = 600;
const PLACE_IMAGE_MAX_WIDTH = 1000;
const AUDIO_MAX_KBPS = 48;
const REMOTE_CONCURRENCY = 8;

const VOCAB_AUDIO_FIELDS = ["audioWord", "audioWordSlow", "audioSentence", "audioSentenceSlow"] as const;
const PHRASE_AUDIO_FIELDS = ["audioPhrase", "audioPhraseSlow"] as const;

const fmt = (value: number) => value.toLocaleString("en-US");
const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
/** ชื่อไฟล์ไม่รวมนามสกุลและ .vN — dog.v2.webp → dog */
const baseId = (file: string) => path.posix.basename(file).replace(/(?:\.v\d+)?\.(?:webp|mp3)$/, "");

type Report = { errors: Map<string, string[]>; warnings: Map<string, string[]> };

function add(bucket: Map<string, string[]>, title: string, item: string): void {
  const list = bucket.get(title) ?? [];
  list.push(item);
  bucket.set(title, list);
}

function printBucket(label: string, bucket: Map<string, string[]>): void {
  for (const [title, items] of bucket) {
    console.log(`\n${label} ${title} (${fmt(items.length)})`);
    for (const item of items.slice(0, LIST_PREVIEW)) console.log(`  - ${item}`);
    if (items.length > LIST_PREVIEW) console.log(`  … และอีก ${fmt(items.length - LIST_PREVIEW)} รายการ`);
  }
}

async function walk(dir: string, prefix = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch((error: NodeJS.ErrnoException) => {
    if (error.code === "ENOENT") return [];
    throw error;
  });
  const files: string[] = [];
  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...(await walk(path.join(dir, entry.name), relative)));
    else if (entry.isFile()) files.push(relative);
  }
  return files.sort();
}

async function readJson(file: string): Promise<unknown> {
  return JSON.parse(await readFile(path.join(CONTENT, ...file.split("/")), "utf-8"));
}

/** ทุกค่าใน JSON: string ที่เป็น path สื่อ + ค่าของ key "imageId" (รวมบทสนทนา/สถานที่ที่ยังไม่มี schema ในสคริปต์นี้) */
function collectRefs(value: unknown, into: { paths: Set<string>; imageIds: Set<string> }, key = ""): void {
  if (typeof value === "string") {
    if (key === "imageId") into.imageIds.add(value);
    else if (isMediaPath(value)) into.paths.add(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectRefs(item, into, key);
  } else if (value && typeof value === "object") {
    for (const [childKey, child] of Object.entries(value)) collectRefs(child, into, childKey);
  }
}

const MPEG1_L3_KBPS = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
const MPEG2_L3_KBPS = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160];

/** bitrate + mono จาก frame แรกของ MP3 (ข้าม ID3v2) — ไฟล์จาก generate-audio เป็น CBR 48 kbps mono */
function mp3Info(buffer: Buffer): { kbps: number; mono: boolean } | null {
  let offset = 0;
  if (buffer.subarray(0, 3).toString("latin1") === "ID3" && buffer.length > 10) {
    const size = ((buffer[6] & 0x7f) << 21) | ((buffer[7] & 0x7f) << 14) | ((buffer[8] & 0x7f) << 7) | (buffer[9] & 0x7f);
    offset = 10 + size + (buffer[5] & 0x10 ? 10 : 0);
  }
  for (let i = offset; i < buffer.length - 4; i += 1) {
    if (buffer[i] !== 0xff || (buffer[i + 1] & 0xe0) !== 0xe0) continue;
    const version = (buffer[i + 1] >> 3) & 0b11; // 3 = MPEG1 · 2 = MPEG2 · 0 = MPEG2.5
    const layer = (buffer[i + 1] >> 1) & 0b11; // 1 = Layer III
    const bitrateIndex = buffer[i + 2] >> 4;
    if (version === 1 || layer !== 1 || bitrateIndex === 0 || bitrateIndex === 15) continue;
    const kbps = (version === 3 ? MPEG1_L3_KBPS : MPEG2_L3_KBPS)[bitrateIndex] ?? 0;
    return { kbps, mono: buffer[i + 3] >> 6 === 0b11 };
  }
  return null;
}

/** กว้าง×สูงจาก header ของ WebP (VP8 lossy / VP8L lossless / VP8X extended) — อ่านไม่ได้ = null */
function webpSize(buffer: Buffer): { width: number; height: number } | null {
  if (buffer.length < 30 || buffer.toString("latin1", 0, 4) !== "RIFF" || buffer.toString("latin1", 8, 12) !== "WEBP") return null;
  const chunk = buffer.toString("latin1", 12, 16);
  if (chunk === "VP8X") return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
  if (chunk === "VP8 ") return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

/** ไฟล์ไหนยังไม่อยู่บน R2 — HEAD ผ่าน URL สาธารณะ (NEXT_PUBLIC_MEDIA_BASE_URL) */
async function findNotUploaded(base: string, files: string[]): Promise<{ missing: string[]; failed: string[] }> {
  const missing: string[] = [];
  const failed: string[] = [];
  const queue = [...files];
  async function worker(): Promise<void> {
    for (let file = queue.shift(); file; file = queue.shift()) {
      try {
        const response = await fetch(`${base.replace(/\/+$/, "")}/${file}`, { method: "HEAD" });
        if (response.status === 404) missing.push(file);
        else if (!response.ok) failed.push(`${file} (HTTP ${response.status})`);
      } catch {
        failed.push(`${file} (เชื่อมต่อไม่ได้)`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(REMOTE_CONCURRENCY, files.length) }, () => worker()));
  return { missing: missing.sort(), failed: failed.sort() };
}

function readArgs(): { skipRemote: boolean; strict: boolean } | null {
  try {
    const { values } = parseArgs({
      options: { "skip-remote": { type: "boolean", default: false }, strict: { type: "boolean", default: false } },
    });
    return { skipRemote: values["skip-remote"], strict: values.strict };
  } catch (error) {
    console.error(`argument ไม่ถูกต้อง: ${error instanceof Error ? error.message : "unknown"}`);
    console.error("วิธีใช้ดู scripts/README.md (npm run media:check -- [--skip-remote] [--strict])");
    return null;
  }
}

async function main(): Promise<number> {
  const args = readArgs();
  if (!args) return 1;
  const report: Report = { errors: new Map(), warnings: new Map() };

  // ---------- ไฟล์ใน public/media/ ----------
  const mediaFiles = await walk(MEDIA);
  for (const file of mediaFiles) {
    if (!isMediaPath(file)) {
      add(report.errors, "ไฟล์ที่ไม่ใช่สื่อ/ชื่อผิดรูปแบบ (ต้องเป็น images|audio/…/<ชื่อ a-z0-9->.webp|mp3 · ไฟล์ใน public/ เปิดได้จากเว็บ)", file);
    }
  }
  const onDisk = new Set(mediaFiles.filter((file) => isMediaPath(file)));

  // ---------- content ----------
  const imageManifest = imageManifestSchema.parse(await readJson("image-manifest.json"));
  const audioManifest = audioManifestSchema.parse(await readJson("audio-manifest.json"));
  const places = placesFileSchema.parse(await readJson("places.json")).places;
  const characters = charactersFileSchema.parse(await readJson("characters.json")).characters;
  const imageById = new Map(imageManifest.images.map((image) => [image.id, image]));
  const needsAi = new Set(imageManifest.needsAi ?? []);

  const refs = { paths: new Set<string>(), imageIds: new Set<string>() };
  const contentFiles = (await walk(CONTENT)).filter((file) => file.endsWith(".json"));
  for (const file of contentFiles) collectRefs(await readJson(file), refs);
  for (const image of imageManifest.images) refs.paths.add(image.path);
  for (const file of audioManifest.files) refs.paths.add(file.path);
  for (const imageId of refs.imageIds) {
    const image = imageById.get(imageId);
    if (image) refs.paths.add(image.path);
    else add(report.errors, "imageId ที่ไม่มีใน image-manifest", imageId);
  }
  // ภาพต้นฉบับเดียวกันห้ามมีหลาย entry: การ์ดสองคำจะเป็นภาพเดียวกันเป๊ะ และเกมเทียบแค่ path จึงไม่กันชน
  // (ตั้งใจให้หลายคำใช้ภาพเดียวกัน → ใช้ action "reuse" ซึ่งชี้ words ไปที่ entry เดิม)
  const idsBySource = new Map<string, string[]>();
  for (const image of imageManifest.images) {
    const source = image.source;
    const pageUrl = image.path.startsWith("images/vocab/") && source && "pageUrl" in source ? source.pageUrl : undefined; // ภาพปก/สถานที่ใช้ภาพเดียวกับการ์ดได้
    if (pageUrl) idsBySource.set(pageUrl, [...(idsBySource.get(pageUrl) ?? []), image.id]);
  }
  for (const [pageUrl, ids] of idsBySource) {
    if (ids.length > 1) add(report.errors, "ภาพต้นฉบับเดียวกันถูกบันทึกเป็นหลาย entry (การ์ดหลายคำเป็นภาพเดียวกัน)", `${ids.join(", ")} ← ${pageUrl}`);
  }

  // คำศัพท์: ภาพ + เสียง 4 ไฟล์ (คำ/ประโยค × ปกติ/ช้า) · ชื่อไฟล์เสียงต้องตรง id คำ
  let wordCount = 0;
  for (const file of contentFiles.filter((name) => name.startsWith("vocab/"))) {
    const vocab = vocabFileSchema.parse(await readJson(file));
    for (const word of vocab.words) {
      wordCount += 1;
      if (!imageManifest.words[word.id]) {
        add(report.warnings, needsAi.has(word.id) ? "คำที่รอภาพ AI (needsAi)" : "คำที่ยังไม่มีภาพ", `${vocab.stage}/${word.id}`);
      }
      // เสียงวลี (audioPhrase*) ต้องมีเฉพาะคำที่มี phrase
      // เสียงประโยคตัวละคร (audioRolePlay · 13.3.5b) ต้องมีเฉพาะคำที่มี rolePlay
      const fields = [...VOCAB_AUDIO_FIELDS, ...(word.phrase ? PHRASE_AUDIO_FIELDS : []), ...(word.rolePlay ? (["audioRolePlay"] as const) : [])];
      for (const field of fields) {
        const audio = word[field];
        if (!audio) add(report.warnings, "คำที่ยังไม่มีไฟล์เสียง (รวม slow)", `${vocab.stage}/${word.id} · ${field}`);
        else if (baseId(audio) !== word.id) add(report.errors, "ไฟล์เสียงที่ชื่อไม่ตรง id คำ", `${word.id} · ${field} = ${audio}`);
      }
    }
  }
  // บทสนทนา (13.2.3g): schema ตรวจชื่อไฟล์เสียง = โฟลเดอร์ของบทสนทนา/<turn-id> · เทิร์นที่ยังไม่มีเสียง = คำเตือน (1 บรรทัดต่อไฟล์)
  let dialogueTurns = 0;
  for (const file of contentFiles.filter((name) => name.startsWith("dialogues/") || name.startsWith("place-dialogues/"))) {
    const raw = await readJson(file);
    const parsed = file.startsWith("dialogues/") ? lessonDialogueSchema.safeParse(raw) : placeDialogueSchema.safeParse(raw);
    if (!parsed.success) {
      add(report.errors, "ไฟล์บทสนทนาผิดรูปแบบ", `${file}: ${parsed.error.issues[0]?.message ?? "?"}`);
      continue;
    }
    dialogueTurns += parsed.data.turns.length;
    const missing = parsed.data.turns.filter((turn) => !turn.audio).length;
    if (missing > 0) add(report.warnings, "บทสนทนาที่ยังไม่มีเสียงครบ", `${file} (${missing}/${parsed.data.turns.length} เทิร์น)`);
  }
  // เรื่องสั้น Story Quiz (13.5.5): schema ตรวจว่า path ตรงบทและเลขประโยค · ประโยคที่ยังไม่มีเสียง = คำเตือน (1 บรรทัดต่อบท)
  for (const file of contentFiles.filter((name) => name.startsWith("lessons/"))) {
    const parsed = lessonSchema.safeParse(await readJson(file));
    if (!parsed.success) {
      add(report.errors, "ไฟล์บทเรียนผิดรูปแบบ", `${file}: ${parsed.error.issues[0]?.message ?? "?"}`);
      continue;
    }
    const sentences = parsed.data.story?.sentences ?? [];
    const missing = sentences.filter((sentence) => !sentence.audio).length;
    if (missing > 0) add(report.warnings, "เรื่องสั้นที่ยังไม่มีเสียงครบ", `${file} (${missing}/${sentences.length} ประโยค)`);
  }
  for (const stage of stages) {
    if (!imageById.has(`stage-${stage.slug}`)) add(report.warnings, "Stage ที่ยังไม่มีภาพประจำ Stage", `stage-${stage.slug}`);
  }
  for (const place of places) {
    if (!place.imageId) add(report.warnings, "สถานที่ที่ยังไม่มีภาพ", place.slug);
    for (const phrase of place.phrases) {
      if (!phrase.audio) add(report.warnings, "วลีของสถานที่ที่ยังไม่มีเสียง", `${place.slug}/${phrase.id}`);
    }
  }
  for (const character of characters) {
    if (!character.imageId) add(report.warnings, "ตัวละคร/คนประจำที่ที่ยังไม่มีภาพ", character.id);
  }

  // ---------- เทียบไฟล์ ----------
  const referenced = [...refs.paths].sort();
  for (const file of referenced) {
    if (!onDisk.has(file)) add(report.errors, "ไฟล์ที่ content อ้างถึงแต่ไม่มีใน public/media/", file);
  }
  for (const file of onDisk) {
    if (!refs.paths.has(file)) add(report.warnings, "ไฟล์ใน public/media/ ที่ไม่มี content อ้างถึง (ชื่ออาจไม่ตรง id / ไฟล์เก่า)", file);
  }

  // ---------- ขนาดตามมาตรฐาน ----------
  const imageByPath = new Map(imageManifest.images.map((image) => [image.path, image]));
  const idsByHash = new Map<string, string[]>(); // ภาพคำศัพท์ใน manifest: sha256 → id
  for (const file of onDisk) {
    const full = path.join(MEDIA, ...file.split("/"));
    if (file.endsWith(".webp")) {
      const buffer = await readFile(full);
      const entry = imageByPath.get(file);
      if (entry && file.startsWith("images/vocab/")) {
        const hash = createHash("sha256").update(buffer).digest("hex");
        idsByHash.set(hash, [...(idsByHash.get(hash) ?? []), entry.id]);
      }
      if (buffer.length > IMAGE_MAX_BYTES) add(report.warnings, "ภาพเกิน 60 KB", `${file} (${kb(buffer.length)})`);
      const maxWidth = file.startsWith("images/places/") ? PLACE_IMAGE_MAX_WIDTH : IMAGE_MAX_WIDTH;
      const actual = webpSize(buffer);
      const listed = imageByPath.get(file);
      if (!actual) add(report.warnings, "อ่านหัวไฟล์ WebP ไม่ได้", file);
      else {
        if (actual.width > maxWidth) add(report.warnings, "ภาพกว้างเกินมาตรฐาน", `${file} (${actual.width}px > ${maxWidth}px)`);
        if (listed && (listed.width !== actual.width || listed.height !== actual.height)) {
          add(
            report.warnings,
            "ขนาดภาพใน image-manifest ไม่ตรงกับไฟล์จริง",
            `${file} (manifest ${listed.width}×${listed.height} · ไฟล์ ${actual.width}×${actual.height})`,
          );
        }
      }
    } else {
      const info = mp3Info(await readFile(full));
      if (!info) add(report.warnings, "อ่านหัวไฟล์ MP3 ไม่ได้", file);
      else if (info.kbps > AUDIO_MAX_KBPS || !info.mono) {
        add(report.warnings, "เสียงไม่ตรงมาตรฐาน (mono ≤ 48 kbps)", `${file} (${info.kbps} kbps ${info.mono ? "mono" : "stereo"})`);
      }
    }
  }

  for (const ids of idsByHash.values()) {
    if (ids.length > 1) add(report.errors, "ไฟล์ภาพคำศัพท์ต่าง entry ที่เนื้อไฟล์ตรงกันทุก byte (การ์ดหลายคำเป็นภาพเดียวกัน)", ids.join(", "));
  }

  // ---------- บน R2 ----------
  const base = process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.trim();
  let remoteNote: string;
  if (args.skipRemote) remoteNote = "ข้าม (--skip-remote)";
  else if (!base) remoteNote = "ข้าม (ยังไม่ได้ตั้ง NEXT_PUBLIC_MEDIA_BASE_URL)";
  else {
    const uploadable = referenced.filter((file) => onDisk.has(file));
    const { missing, failed } = await findNotUploaded(base, uploadable);
    for (const file of missing) add(report.errors, "ไฟล์ที่ยังไม่อยู่บนที่เก็บภายนอก (NEXT_PUBLIC_MEDIA_BASE_URL)", file);
    for (const file of failed) add(report.errors, "เช็กที่เก็บภายนอกไม่สำเร็จ", file);
    remoteNote = `เช็ก ${fmt(uploadable.length)} ไฟล์ · ยังไม่ขึ้น ${fmt(missing.length)} · เช็กไม่ได้ ${fmt(failed.length)}`;
  }

  // ---------- สรุป ----------
  console.log(
    `public/media/ ${fmt(onDisk.size)} ไฟล์ · content อ้างถึง ${fmt(referenced.length)} ไฟล์ · คำ ${fmt(wordCount)} · เทิร์นบทสนทนา ${fmt(dialogueTurns)} · สถานที่ ${fmt(places.length)} · ที่เก็บภายนอก: ${remoteNote}`,
  );
  printBucket("✗", report.errors);
  printBucket("!", report.warnings);
  const errorCount = [...report.errors.values()].reduce((sum, items) => sum + items.length, 0);
  const warningCount = [...report.warnings.values()].reduce((sum, items) => sum + items.length, 0);
  console.log(`\nสรุป: ผิดพลาด ${fmt(errorCount)} · คำเตือน ${fmt(warningCount)}${args.strict ? " (--strict: คำเตือนนับว่าไม่ผ่าน)" : ""}`);
  return errorCount > 0 || (args.strict && warningCount > 0) ? 1 : 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error: unknown) => {
    console.error(`check-assets ล้มเหลว: ${error instanceof Error ? `${error.name}: ${error.message}` : "unknown"}`);
    process.exitCode = 1;
  });
