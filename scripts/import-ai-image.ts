/**
 * นำเข้าภาพ AI ของคำศัพท์ (13.2.6a) — คำที่หาภาพจาก Pixabay ไม่ได้ (manifest.needsAi) ผู้ใช้สร้างภาพเองแล้วส่งไฟล์มา
 *
 * ใช้: npm run image:import-ai -- --id <คำ> --file <ไฟล์ png|jpg|webp> --tool "<ชื่อเครื่องมือ AI>" [--voice male|female] [--dry-run]
 *   --voice    คนในภาพเป็นเพศชัด → ตั้ง field voice ของคำให้ตรง (spec "เสียง (TTS)") · ต้องสร้างเสียงใหม่เองถ้าเปลี่ยน
 *   --dry-run  แปลงและตรวจเท่านั้น ไม่เขียนไฟล์
 * ทำ: แปลงเป็น .webp ตามมาตรฐานเดียวกับ /dev/image-picker (600px · ≤ 60KB) → public/media/images/vocab/<tag แรก>/<id>[.vN].webp
 *   (ห้ามเขียนทับ · ห้ามใช้ version ที่เคยใช้ — retiredVersions) → manifest: entry source ai + words[id] = id + เอาออกจาก needsAi
 * กันซ้ำ: ไฟล์ที่ได้ตรงกับภาพคำศัพท์ที่มีอยู่ทุก byte = ไม่นำเข้า (ส่งไฟล์เดิมซ้ำให้อีกคำ)
 * exit: 0 สำเร็จ · 1 ผิดพลาด/argument ผิด · รันผ่าน tsx --conditions=react-server (โมดูล server-only)
 */
import { createHash } from "node:crypto";
import { readdir, readFile, rm } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { contentIdSchema } from "@/features/curriculum/content.schema";
import { convertToWebp, nextFreeImagePath, writeNewImageFile } from "@/features/image-picker/image-file.server";
import { manifestStore, usedVersion, withImageSaved } from "@/features/image-picker/image-manifest-store.server";
import { vocabVoiceWriter } from "@/features/image-picker/vocab-voice.server";
import type { ImageEntry } from "@/features/media/media-manifest.schema";
import { vocabFileSchema } from "@/features/vocab/vocab.schema";

const ROOT = process.cwd();
const MEDIA = path.join(ROOT, "public", "media");
const VOCAB_DIR = path.join(ROOT, "content", "vocab");
const VOCAB_IMAGES = path.join(MEDIA, "images", "vocab");
const VOCAB_WIDTH = 600;
const INPUT_TYPES = /\.(?:png|jpe?g|webp)$/i;
const MAX_INPUT_BYTES = 20 * 1024 * 1024;
const TARGET_BYTES = 60 * 1024; // มาตรฐานภาพ (เหมือน image-file.server / check-assets)

const USAGE = 'npm run image:import-ai -- --id <คำ> --file <ไฟล์ png|jpg|webp> --tool "<ชื่อเครื่องมือ AI>" [--voice male|female] [--dry-run]';

type Args = { id: string; file: string; tool: string; voice?: "male" | "female"; dryRun: boolean };

function readArgs(): Args | null {
  try {
    const { values } = parseArgs({
      options: {
        id: { type: "string" },
        file: { type: "string" },
        tool: { type: "string" },
        voice: { type: "string" },
        "dry-run": { type: "boolean", default: false },
      },
    });
    const parsedId = contentIdSchema.safeParse(values.id);
    if (!parsedId.success) throw new Error("--id ต้องเป็น id คำแบบ kebab-case (a-z 0-9 -) เช่น come-in");
    const id = parsedId.data;
    if (!values.file || !INPUT_TYPES.test(values.file)) throw new Error("--file ต้องเป็นไฟล์ .png / .jpg / .webp");
    const tool = values.tool?.trim() ?? "";
    if (tool.length === 0 || tool.length > 60) throw new Error("--tool ต้องมี 1–60 ตัวอักษร (แสดงในหน้า /credits)");
    if (values.voice !== undefined && values.voice !== "male" && values.voice !== "female") throw new Error("--voice ต้องเป็น male หรือ female");
    return { id, file: values.file, tool, voice: values.voice, dryRun: values["dry-run"] };
  } catch (error) {
    console.error(`argument ไม่ถูกต้อง: ${error instanceof Error ? error.message : "unknown"}`);
    console.error(`วิธีใช้: ${USAGE}`);
    return null;
  }
}

/** คำนี้อยู่ใน stage ไหน + โฟลเดอร์ภาพ (tag แรก — เหมือน /dev/image-picker) */
async function findWord(id: string): Promise<{ stageSlug: string; folder: string } | null> {
  for (const file of (await readdir(VOCAB_DIR)).filter((name) => name.endsWith(".json")).sort()) {
    const vocab = vocabFileSchema.parse(JSON.parse(await readFile(path.join(VOCAB_DIR, file), "utf-8")));
    const word = vocab.words.find((entry) => entry.id === id);
    if (word) return { stageSlug: file.replace(/\.json$/, ""), folder: `vocab/${word.tags[0] ?? "uncategorized"}` };
  }
  return null;
}

const sha256 = (data: Buffer) => createHash("sha256").update(data).digest("hex");

/** ภาพคำศัพท์ที่มีอยู่ซึ่งเนื้อไฟล์ตรงกับ data ทุก byte (path relative กับ public/media) */
async function findIdenticalImage(data: Buffer): Promise<string | null> {
  const target = sha256(data);
  const entries = await readdir(VOCAB_IMAGES, { recursive: true, withFileTypes: true });
  for (const entry of entries.filter((item) => item.isFile() && item.name.endsWith(".webp"))) {
    const full = path.join(entry.parentPath, entry.name);
    if (sha256(await readFile(full)) === target) return path.relative(MEDIA, full).split(path.sep).join("/");
  }
  return null;
}

async function main(): Promise<number> {
  const args = readArgs();
  if (!args) return 1;

  const word = await findWord(args.id);
  if (!word) {
    console.error(`ไม่พบคำ "${args.id}" ใน content/vocab/ (นำเข้าได้เฉพาะภาพคำศัพท์)`);
    return 1;
  }
  let input: Buffer;
  try {
    input = await readFile(args.file);
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    console.error(code === "ENOENT" ? `ไม่พบไฟล์ ${args.file}` : `อ่านไฟล์ ${args.file} ไม่ได้ (${code ?? "unknown"})`);
    return 1;
  }
  if (input.byteLength > MAX_INPUT_BYTES) {
    console.error("ไฟล์ใหญ่เกิน 20 MB");
    return 1;
  }
  let converted: Awaited<ReturnType<typeof convertToWebp>>;
  try {
    converted = await convertToWebp(input, VOCAB_WIDTH);
  } catch {
    console.error("อ่านไฟล์ภาพไม่ได้ (ต้องเป็น png / jpg / webp ที่ไม่เสีย)");
    return 1;
  }
  const { data, info } = converted;
  const identical = await findIdenticalImage(data);
  if (identical) {
    console.error(`ภาพนี้ตรงกับไฟล์ที่มีอยู่แล้วทุก byte: ${identical} — ถ้าตั้งใจใช้ภาพเดียวกัน ให้ใช้ "ใช้ภาพที่มีอยู่" ใน /dev/image-picker`);
    return 1;
  }

  const manifest = await manifestStore.read();
  const wasNeedsAi = (manifest.needsAi ?? []).includes(args.id);
  const summary = `${info.width}×${info.height} · ${(data.byteLength / 1024).toFixed(1)} KB`;
  if (data.byteLength > TARGET_BYTES) {
    console.warn(`คำเตือน: บีบถึง quality ต่ำสุดแล้วยังเกิน 60 KB (${summary}) — นำเข้าได้ แต่ media:check จะเตือน · ลองภาพที่รายละเอียดน้อยลง`);
  }
  if (args.dryRun) {
    const relative = await nextFreeImagePath(MEDIA, word.folder, args.id, usedVersion(manifest, args.id));
    console.log(`[dry-run] ${args.id} → ${relative} (${summary}) · ${wasNeedsAi ? "อยู่ใน needsAi" : "ไม่อยู่ใน needsAi"} · ไม่ได้เขียนไฟล์`);
    return 0;
  }

  const relative = await manifestStore.update(async (current) => {
    const next = await nextFreeImagePath(MEDIA, word.folder, args.id, usedVersion(current, args.id));
    const entry: ImageEntry = { id: args.id, path: next, width: info.width, height: info.height, source: { provider: "ai", tool: args.tool } };
    const file = await writeNewImageFile(MEDIA, next, data);
    return {
      next: withImageSaved(
        {
          ...current,
          images: [...current.images.filter((existing) => existing.id !== args.id), entry],
          words: { ...current.words, [args.id]: args.id },
        },
        args.id,
      ),
      result: next,
      rollback: () => rm(file, { force: true }), // manifest เขียนไม่ได้ → ไม่ทิ้งไฟล์ที่ไม่มีใครอ้างถึง
    };
  });
  console.log(`นำเข้า ${args.id} → ${relative} (${summary})${wasNeedsAi ? " · เอาออกจาก needsAi แล้ว" : ""}`);

  if (args.voice) {
    const { changed } = await vocabVoiceWriter.setVoice(word.stageSlug, args.id, args.voice);
    console.log(changed ? `ตั้ง voice = ${args.voice} (content/vocab/${word.stageSlug}.json) → ต้องสร้างเสียงของคำนี้ใหม่` : `voice = ${args.voice} อยู่แล้ว`);
  }
  return 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error: unknown) => {
    console.error(`import-ai-image ล้มเหลว: ${error instanceof Error ? `${error.name}: ${error.message}` : "unknown"}`);
    process.exitCode = 1;
  });
