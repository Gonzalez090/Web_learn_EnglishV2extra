/**
 * เช็กลิสต์ความปลอดภัยก่อน push (spec "เช็กลิสต์ก่อน push" · 12.2) — อ่าน/ตรวจอย่างเดียว ไม่แก้ไฟล์ในโปรเจกต์ (ยกเว้น .next จาก build)
 *
 * ใช้: npm run predeploy -- [--skip-build]
 *   --skip-build  ใช้ .next ที่ build ไว้แล้ว (ไม่ build ใหม่ — ต้องเป็น build ล่าสุดของโค้ดตอนนี้)
 * ตรวจ:
 *   1 gitleaks ประวัติ commit ทั้งหมด · 2 ไม่มีไฟล์ .env* (ยกเว้น .env.example) ใน git · 3 build แล้วหาค่าลับ/ชื่อตัวแปรลับใน .next/static ·
 *   4 ไม่มีไฟล์ .map ใน .next/static · 5 หน้า/route dev ตอบ 404 ใน production (next start ชั่วคราวที่ 127.0.0.1:3005) ·
 *   6 npm audit ไม่มี high/critical · 7 lint + typecheck (+ test ถ้ามี script "test") ·
 *   8 public/ นอก public/media/ ≤ 10 MB และ public/media/ มีแต่ .webp/.mp3 · 9 check-assets ไม่มีข้อผิดพลาด · 10 commit ล่าสุดไม่ใช่ wip:
 * ผล: รายการ ✅/❌ · มี ❌ = exit 1 ("ยังไม่ควร push") · ค่าลับอ่านจาก .env.local เพื่อค้นหาเท่านั้น ไม่พิมพ์ออกมา
 * next typegen/build เขียน next-env.d.ts ไปชี้ type ของ production → dev server ที่เปิดอยู่รีโหลดวน (แชททดสอบ 12.3.2)
 *   สคริปต์คืน next-env.d.ts เป็นแบบเดิมตอนจบ · ถ้า dev เปิดอยู่ ให้รีสตาร์ท dev หลังรันทุกครั้ง (ทั้งแบบ build และ --skip-build)
 */
import { spawn, spawnSync } from "node:child_process";
import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { setTimeout as sleep } from "node:timers/promises";
import { parseArgs } from "node:util";

const ROOT = process.cwd();
const STATIC_DIR = path.join(ROOT, ".next", "static");
const PUBLIC_DIR = path.join(ROOT, "public");
const PUBLIC_LIMIT_BYTES = 10 * 1024 * 1024;
const CHECK_PORT = 3005;
const NEXT_ENV_FILE = path.join(ROOT, "next-env.d.ts");

/** ชื่อตัวแปรลับที่ต้องไม่โผล่ในไฟล์ฝั่ง browser + ค่าของตัวแปรเหล่านี้ (ถ้าตั้งไว้) ต้องไม่โผล่ด้วย */
const SECRET_NAMES = [
  "DATABASE_URL",
  "AUTH_SECRET",
  "AUTH_GOOGLE_SECRET",
  "PIXABAY_API_KEY",
  "GOOGLE_TTS_API_KEY",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
];
/** ค่าสั้นกว่านี้ไม่ค้น (กันเจอคำทั่วไปโดยบังเอิญ) */
const MIN_SECRET_LENGTH = 12;

/** path dev ที่ production ต้องตอบ 404 */
const DEV_PATHS: { method: "GET" | "POST"; path: string }[] = [
  { method: "GET", path: "/th/dev/image-picker" },
  { method: "GET", path: "/th/dev/ui-preview" },
  { method: "GET", path: "/api/dev/pixabay?q=dog" },
  { method: "POST", path: "/api/dev/images" },
  { method: "POST", path: "/api/dev/images/actions" },
];

type Result = { name: string; ok: boolean; detail: string };
const results: Result[] = [];

function record(name: string, ok: boolean, detail: string): void {
  results.push({ name, ok, detail });
  console.log(`${ok ? "✅" : "❌"} ${name} — ${detail}`);
}

/** รันคำสั่ง (ผ่าน shell เพื่อหา npm/gitleaks บน Windows) — คืน exit code + output */
function run(command: string, args: string[]): { code: number; output: string } {
  const result = spawnSync(command, args, { cwd: ROOT, shell: true, encoding: "utf-8", maxBuffer: 64 * 1024 * 1024 });
  return { code: result.status ?? 1, output: `${result.stdout ?? ""}${result.stderr ?? ""}` };
}

const tail = (text: string, lines = 6) => text.trim().split(/\r?\n/).slice(-lines).join("\n    ");

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const files: string[] = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function checkGitleaks(): void {
  const { code, output } = run("gitleaks", ["git", "--redact", "--no-banner", "--log-level", "warn"]);
  if (code !== 0 && /not recognized|command not found|ENOENT/i.test(output)) {
    record("1 gitleaks (ประวัติ commit)", false, "ไม่พบ gitleaks — ติดตั้ง: winget install Gitleaks.Gitleaks");
  } else {
    record("1 gitleaks (ประวัติ commit)", code === 0, code === 0 ? "ไม่เจอ secret" : `เจอสิ่งที่อาจเป็น secret:\n    ${tail(output, 12)}`);
  }
}

function checkTrackedEnv(): void {
  const tracked = run("git", ["ls-files"])
    .output.split(/\r?\n/)
    .filter((file) => /(^|\/)\.env(\..*)?$/.test(file) && !file.endsWith(".env.example"));
  record("2 ไฟล์ .env* ใน git", tracked.length === 0, tracked.length === 0 ? "ไม่มี (มีแค่ .env.example)" : `ถูก track: ${tracked.join(", ")}`);
}

async function checkStaticBundle(): Promise<void> {
  const files = await walk(STATIC_DIR);
  if (files.length === 0) {
    record("3 ค่าลับใน .next/static", false, "ไม่พบ .next/static — build ก่อน");
    record("4 ไฟล์ .map ใน .next/static", false, "ไม่พบ .next/static — build ก่อน");
    return;
  }
  const values = SECRET_NAMES.map((name) => ({ name, value: process.env[name]?.trim() ?? "" })).filter(
    ({ value }) => value.length >= MIN_SECRET_LENGTH,
  );
  const found: string[] = [];
  for (const file of files) {
    const text = await readFile(file, "utf-8");
    const relative = path.relative(ROOT, file).replaceAll("\\", "/");
    for (const name of SECRET_NAMES) if (text.includes(name)) found.push(`ชื่อ ${name} ใน ${relative}`);
    // ไม่พิมพ์ค่า — บอกแค่ชื่อตัวแปรที่ค่าหลุด
    for (const { name, value } of values) if (text.includes(value)) found.push(`ค่าของ ${name} ใน ${relative}`);
  }
  record(
    "3 ค่าลับใน .next/static",
    found.length === 0,
    found.length === 0
      ? `ไม่เจอ (ตรวจ ${files.length} ไฟล์ · ชื่อ ${SECRET_NAMES.length} ตัว · ค่าจาก .env.local ${values.length} ตัว)`
      : found.slice(0, 10).join(" · "),
  );
  const maps = files.filter((file) => file.endsWith(".map"));
  record("4 ไฟล์ .map ใน .next/static", maps.length === 0, maps.length === 0 ? "ไม่มี" : `${maps.length} ไฟล์`);
}

/** พอร์ตว่างไหม — ลองเปิดแล้วปิดทันที (กันไปทดสอบกับ server ตัวอื่นที่ค้างอยู่ — แชททดสอบ 12.2) */
function isPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.once("error", () => resolve(false));
    probe.listen(port, "127.0.0.1", () => probe.close(() => resolve(true)));
  });
}

async function checkDevRoutes(): Promise<void> {
  const name = "5 route dev ตอบ 404 ใน production";
  const base = `http://127.0.0.1:${CHECK_PORT}`;
  if (!(await isPortFree(CHECK_PORT))) {
    record(name, false, `พอร์ต ${CHECK_PORT} ถูกโปรแกรมอื่นใช้อยู่ — ปิดก่อนแล้วรันใหม่ (ไม่ได้ตรวจ build นี้)`);
    return;
  }
  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(CHECK_PORT), "-H", "127.0.0.1"], {
    cwd: ROOT,
    stdio: "ignore",
    env: { ...process.env, NODE_ENV: "production" },
  });
  let exited = false;
  server.once("exit", () => {
    exited = true;
  });
  try {
    // พร้อม = server ของเรายังทำงานอยู่ และหน้า /th ตอบ 200 (ไม่ใช่แค่ "ตอบอะไรก็ได้")
    let ready = false;
    for (let attempt = 0; attempt < 60 && !ready && !exited; attempt += 1) {
      await sleep(500);
      ready = await fetch(`${base}/th`).then(
        (response) => response.status === 200,
        () => false,
      );
    }
    if (!ready || exited) {
      record(name, false, `เปิด next start ที่ ${base} ไม่สำเร็จ${exited ? " (โปรเซสปิดไปก่อน — build ไม่สมบูรณ์/พอร์ตถูกใช้?)" : " (ไม่ได้ 200 จาก /th ใน 30 วิ)"}`);
      return;
    }
    const wrong: string[] = [];
    for (const { method, path: devPath } of DEV_PATHS) {
      const response = await fetch(`${base}${devPath}`, {
        method,
        headers: method === "POST" ? { "Content-Type": "application/json", Origin: base } : undefined,
        body: method === "POST" ? "{}" : undefined,
        redirect: "manual",
      });
      if (response.status !== 404) wrong.push(`${method} ${devPath} → ${response.status}`);
    }
    if (exited) wrong.push("next start ปิดไประหว่างตรวจ");
    record(
      name,
      wrong.length === 0,
      wrong.length === 0 ? `${DEV_PATHS.length} path ได้ 404 ทั้งหมด` : wrong.join(" · "),
    );
  } finally {
    server.kill();
  }
}

function checkAudit(): void {
  const { output } = run("npm", ["audit", "--json", "--omit=dev"]);
  try {
    const counts = (JSON.parse(output.slice(output.indexOf("{"))) as { metadata?: { vulnerabilities?: Record<string, number> } })
      .metadata?.vulnerabilities;
    if (!counts) throw new Error("no metadata");
    const high = (counts.high ?? 0) + (counts.critical ?? 0);
    const summary = Object.entries(counts)
      .filter(([key, value]) => key !== "total" && value > 0)
      .map(([key, value]) => `${key} ${value}`)
      .join(" · ");
    record(
      "6 npm audit (dependencies ที่ใช้จริง)",
      high === 0,
      high === 0 ? summary || "ไม่มีช่องโหว่" : `high/critical ${high} (${summary}) — ดู npm audit`,
    );
  } catch {
    record("6 npm audit (dependencies ที่ใช้จริง)", false, "อ่านผล npm audit ไม่ได้ (ออฟไลน์?)");
  }
}

function checkLintTypecheckTest(): void {
  for (const [label, script] of [
    ["7 lint", "lint"],
    ["7 typecheck", "typecheck"],
  ] as const) {
    const { code, output } = run("npm", ["run", script]);
    record(label, code === 0, code === 0 ? "ผ่าน" : tail(output, 10));
  }
  const testScript = run("npm", ["pkg", "get", "scripts.test"]).output.trim();
  if (testScript === "{}" || testScript === "") record("7 test", true, "ข้าม — ยังไม่มี script test ใน package.json");
  else {
    const { code, output } = run("npm", ["test"]);
    record("7 test", code === 0, code === 0 ? "ผ่าน" : tail(output, 10));
  }
}

async function checkPublic(): Promise<void> {
  const files = await walk(PUBLIC_DIR);
  const mediaDir = path.join(PUBLIC_DIR, "media") + path.sep;
  let otherBytes = 0;
  const nonMedia: string[] = [];
  for (const file of files) {
    if (file.startsWith(mediaDir)) {
      if (!/\.(?:webp|mp3)$/.test(file)) nonMedia.push(path.relative(ROOT, file).replaceAll("\\", "/"));
    } else {
      otherBytes += (await stat(file)).size;
    }
  }
  const sizeOk = otherBytes <= PUBLIC_LIMIT_BYTES;
  record(
    "8 public/",
    sizeOk && nonMedia.length === 0,
    `นอก public/media ${(otherBytes / 1024 / 1024).toFixed(2)} MB${sizeOk ? "" : " (เกิน 10 MB)"}` +
      (nonMedia.length === 0 ? " · public/media มีแต่ .webp/.mp3" : ` · ไฟล์ที่ไม่ใช่สื่อใน public/media: ${nonMedia.slice(0, 5).join(", ")}`),
  );
}

function checkAssets(): void {
  const { code, output } = run("npm", ["run", "media:check", "--", "--skip-remote"]);
  record("9 check-assets", code === 0, output.match(/สรุป:[^\n]*/)?.[0] ?? tail(output, 3));
}

function checkLastCommit(): void {
  const subject = run("git", ["log", "-1", "--format=%s"]).output.trim();
  const wip = /^wip:/i.test(subject);
  record("10 commit ล่าสุด", !wip, wip ? `ยังเป็น wip: (จะไม่ถูก deploy) — ${subject}` : subject);
}

function readArgs(): { skipBuild: boolean } | null {
  try {
    const { values } = parseArgs({ options: { "skip-build": { type: "boolean", default: false } } });
    return { skipBuild: values["skip-build"] };
  } catch (error) {
    console.error(`argument ไม่ถูกต้อง: ${error instanceof Error ? error.message : "unknown"}`);
    console.error("วิธีใช้: npm run predeploy -- [--skip-build]");
    return null;
  }
}

async function main(): Promise<number> {
  const args = readArgs();
  if (!args) return 1;
  const originalNextEnv = await readFile(NEXT_ENV_FILE, "utf-8").catch(() => null);
  try {
    return await runChecks(args);
  } finally {
    // คืน next-env.d.ts (typegen/build เปลี่ยนไปชี้ .next/types ของ production) — ไฟล์นี้ไม่ขึ้น Git
    const current = await readFile(NEXT_ENV_FILE, "utf-8").catch(() => null);
    if (originalNextEnv !== null && current !== originalNextEnv) await writeFile(NEXT_ENV_FILE, originalNextEnv);
  }
}

async function runChecks(args: { skipBuild: boolean }): Promise<number> {

  checkGitleaks();
  checkTrackedEnv();
  if (args.skipBuild) console.log("… ข้าม build (--skip-build) — ใช้ .next ที่มีอยู่");
  else {
    console.log("… npm run build (ราว 1 นาที)");
    const build = run("npm", ["run", "build"]);
    record("3 build production", build.code === 0, build.code === 0 ? "ผ่าน" : tail(build.output, 12));
  }
  await checkStaticBundle();
  await checkDevRoutes();
  checkAudit();
  checkLintTypecheckTest();
  await checkPublic();
  checkAssets();
  checkLastCommit();

  const failed = results.filter((result) => !result.ok);
  console.log(`\nสรุป: ✅ ${results.length - failed.length} · ❌ ${failed.length}`);
  if (failed.length > 0) {
    console.log("❌ ยังไม่ควร push — แก้ข้อที่ ❌ ก่อน");
    for (const result of failed) console.log(`  - ${result.name}`);
  } else {
    console.log("✅ push ได้");
  }
  console.log("ถ้า dev server เปิดอยู่ ให้รีสตาร์ท dev (typegen/build ทำให้ dev ใช้ไฟล์เก่าหรือรีโหลดวน)");
  return failed.length > 0 ? 1 : 0;
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error: unknown) => {
    console.error(`predeploy-check ล้มเหลว: ${error instanceof Error ? error.name : "unknown"}`);
    process.exitCode = 1;
  });
