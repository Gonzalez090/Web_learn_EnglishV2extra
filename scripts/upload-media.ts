/**
 * อัปโหลดไฟล์สื่อจาก media/ ขึ้น Cloudflare R2 เฉพาะไฟล์ใหม่/ไฟล์ที่เปลี่ยน (เทียบ MD5 กับ ETag บน R2) — spec "ไฟล์สื่อและโฮสติ้ง" · 11.2
 *
 * ใช้: npm run media:upload -- [--dry-run] [--prefix images/] [--concurrency 4] [--overwrite]
 *   --dry-run      แสดงว่าจะอัปโหลดอะไร โดยไม่อัปโหลด (ยังไม่ได้ตั้ง R2 = นับว่าทุกไฟล์เป็นไฟล์ใหม่)
 *   --prefix       เฉพาะไฟล์ใต้ path นี้ (เช่น images/ หรือ audio/words/)
 *   --concurrency  อัปโหลดพร้อมกันกี่ไฟล์ (1–16 ค่าเริ่มต้น 4)
 *   --overwrite    อัปโหลดทับไฟล์ที่มีบน R2 แล้วแต่เนื้อหาไม่ตรง — ปกติไม่ควรใช้: ไฟล์บน R2 ตั้ง immutable
 *                  (browser/CDN อาจจำไฟล์เก่าไว้ 1 ปี) ให้เปลี่ยนชื่อเป็น .v2 แทน · ไม่ใส่ = ข้ามแล้วเตือน
 * กติกา: key บน R2 = path ใน media/ ตรงตัว · ข้าม README.md (ไม่สนตัวพิมพ์) · ไฟล์ชื่อ/นามสกุลไม่ตรงรูปแบบ = ไม่อัปโหลด + เตือน ·
 *   ไม่ลบไฟล์บน R2 (ไฟล์ที่มีแค่บน R2 แค่นับให้ดู) · Ctrl+C = หยุดหลังไฟล์ที่กำลังส่ง
 * exit: 0 ครบ · 1 มีไฟล์ที่อัปโหลดไม่สำเร็จ/error · 2 ยังไม่ได้ตั้งค่า R2 (ไม่ใช่ dry-run) · 130 ผู้ใช้กด Ctrl+C
 * รันผ่าน tsx --conditions=react-server (server-only) + --env-file-if-exists=.env.local · ห้ามพิมพ์ค่า key ลง console
 */
import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";

import { isMediaPath } from "@/features/media/media-url";
import { EnvError } from "@/lib/env-validation";
import { createR2Bucket, listR2Objects, putR2Object, type R2Bucket, type R2Object } from "@/lib/r2.server";

const MEDIA = path.join(process.cwd(), "public", "media");
const LIST_PREVIEW = 20;

type LocalFile = { key: string; size: number; md5Hex: string };

const fmt = (value: number) => value.toLocaleString("en-US");
const formatBytes = (bytes: number) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

/** ทุกไฟล์ใต้ media/ เป็น path แบบ a/b/c.ext (ใช้ / เสมอ ตรงกับ key บน R2) */
async function walk(dir: string, prefix = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...(await walk(path.join(dir, entry.name), relative)));
    else if (entry.isFile()) files.push(relative);
  }
  return files.sort();
}

const readBody = (key: string) => readFile(path.join(MEDIA, ...key.split("/")));
const md5Of = (body: Buffer) => createHash("md5").update(body).digest();

function printList(title: string, keys: string[]): void {
  if (keys.length === 0) return;
  console.log(`\n${title} (${fmt(keys.length)})`);
  for (const key of keys.slice(0, LIST_PREVIEW)) console.log(`  - ${key}`);
  if (keys.length > LIST_PREVIEW) console.log(`  … และอีก ${fmt(keys.length - LIST_PREVIEW)} ไฟล์`);
}

function connect(): R2Bucket | null {
  try {
    return createR2Bucket();
  } catch (error) {
    if (error instanceof EnvError) {
      console.log(`\nยังไม่ได้ตั้งค่า R2: ${error.message}`);
      console.log("วิธีตั้งค่าดู docs/api-keys.md ข้อ 7 (ใส่ใน .env.local)");
      return null;
    }
    throw error;
  }
}

async function upload(bucket: R2Bucket, keys: string[], concurrency: number): Promise<number> {
  let stop = false;
  process.once("SIGINT", () => {
    stop = true;
    console.log("\nกด Ctrl+C — หยุดหลังไฟล์ที่กำลังส่ง");
  });
  let done = 0;
  const failed: string[] = [];
  const queue = [...keys];
  async function worker(): Promise<void> {
    for (let key = queue.shift(); key && !stop; key = queue.shift()) {
      try {
        const body = await readBody(key);
        await putR2Object(bucket, key, body, md5Of(body).toString("base64"));
        done += 1;
        if (done % 25 === 0 || done === keys.length) console.log(`  อัปโหลดแล้ว ${fmt(done)}/${fmt(keys.length)}`);
      } catch (error) {
        failed.push(key);
        console.error(`  ✗ ${key}: ${error instanceof Error ? error.name : "error"}`);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, keys.length) }, () => worker()));

  console.log(`\nเสร็จ: อัปโหลด ${fmt(done)} · ไม่สำเร็จ ${fmt(failed.length)} · ยังไม่ได้ส่ง ${fmt(queue.length)}`);
  if (stop) return 130;
  return failed.length > 0 ? 1 : 0;
}

const OPTIONS = {
  "dry-run": { type: "boolean", default: false },
  prefix: { type: "string", default: "" },
  concurrency: { type: "string", default: "4" },
  overwrite: { type: "boolean", default: false },
} as const;

/** argument ผิด/พิมพ์ผิด (เช่น --dryrun) → บอกชัดๆ แล้วหยุด (แชททดสอบ 11.2: เดิมได้แค่ "TypeError") */
function readArgs() {
  try {
    return parseArgs({ options: OPTIONS }).values;
  } catch (error) {
    console.error(`argument ไม่ถูกต้อง: ${error instanceof Error ? error.message : "unknown"}`);
    console.error("วิธีใช้ดู scripts/README.md (npm run media:upload -- [--dry-run] [--prefix images/] [--concurrency 4] [--overwrite])");
    return null;
  }
}

async function main(): Promise<number> {
  const values = readArgs();
  if (!values) return 1;
  const dryRun = values["dry-run"];
  const prefix = values.prefix.replace(/^\/+/, "");
  const concurrency = Number(values.concurrency);
  if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 16) {
    console.error("--concurrency ต้องเป็นจำนวนเต็ม 1–16");
    return 1;
  }

  // 1) ไฟล์ในเครื่อง
  const all = (await walk(MEDIA)).filter((key) => key.startsWith(prefix));
  const isReadme = (key: string) => path.posix.basename(key).toLowerCase() === "readme.md";
  const candidates = all.filter((key) => !isReadme(key));
  const invalid = candidates.filter((key) => !isMediaPath(key));
  const locals = new Map<string, LocalFile>();
  for (const key of candidates.filter((key) => isMediaPath(key))) {
    const body = await readBody(key);
    locals.set(key, { key, size: body.length, md5Hex: md5Of(body).toString("hex") });
  }
  const localBytes = [...locals.values()].reduce((sum, file) => sum + file.size, 0);
  console.log(`public/media/${prefix} → ${fmt(locals.size)} ไฟล์ (${formatBytes(localBytes)})${dryRun ? " · dry-run (ไม่อัปโหลด)" : ""}`);
  printList("ข้าม — ชื่อ/นามสกุลไม่ตรงรูปแบบ images|audio/…/<ชื่อ>.webp|mp3 (ไม่อัปโหลด)", invalid);

  // 2) เทียบกับ R2
  const bucket = connect();
  if (!bucket && !dryRun) return 2;
  let remote = new Map<string, R2Object>();
  if (bucket) {
    remote = await listR2Objects(bucket, prefix || undefined);
    console.log(`R2 → ${fmt(remote.size)} ไฟล์ใต้ "${prefix || "/"}"`);
  } else {
    console.log("(dry-run โดยไม่มี R2 → นับว่าทุกไฟล์เป็นไฟล์ใหม่)");
  }

  const fresh: string[] = [];
  const changed: string[] = [];
  let same = 0;
  for (const file of locals.values()) {
    const existing = remote.get(file.key);
    if (!existing) fresh.push(file.key);
    else if (existing.etag !== file.md5Hex) changed.push(file.key);
    else same += 1;
  }
  const remoteOnly = [...remote.keys()].filter((key) => !locals.has(key));

  printList("ไฟล์ใหม่ (จะอัปโหลด)", fresh);
  printList(
    values.overwrite
      ? "ไฟล์ที่เนื้อหาไม่ตรงกับบน R2 (จะอัปโหลดทับ — --overwrite)"
      : "ไฟล์ที่เนื้อหาไม่ตรงกับบน R2 (ข้าม — ไฟล์บน R2 เป็น immutable ให้เปลี่ยนชื่อเป็น .v2 หรือใช้ --overwrite)",
    changed,
  );
  printList("มีแค่บน R2 (ไม่ลบ)", remoteOnly);

  const toUpload = [...fresh, ...(values.overwrite ? changed : [])];
  const uploadBytes = toUpload.reduce((sum, key) => sum + (locals.get(key)?.size ?? 0), 0);
  console.log(
    `\nสรุป: ใหม่ ${fmt(fresh.length)} · ไม่ตรง ${fmt(changed.length)} · เหมือนเดิม ${fmt(same)} · มีแค่บน R2 ${fmt(remoteOnly.length)}` +
      ` → อัปโหลด ${fmt(toUpload.length)} ไฟล์ (${formatBytes(uploadBytes)})`,
  );
  if (dryRun || !bucket || toUpload.length === 0) return 0;
  return upload(bucket, toUpload, concurrency);
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error: unknown) => {
    // ไม่พิมพ์ stack/ข้อความเต็ม (อาจมี URL ที่มี account id) — แค่ชื่อ error
    console.error(`upload-media ล้มเหลว: ${error instanceof Error ? error.name : "unknown"}`);
    process.exitCode = 1;
  });
