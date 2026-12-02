import "server-only";

import { access, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import sharp, { type OutputInfo } from "sharp";

import { type ImageEntry, imageManifestSchema } from "@/features/media/media-manifest.schema";

import type { PickerItem } from "./image-picker-data.server";
import { type PixabayClient, pixabayClient } from "./pixabay-client.server";
import type { PixabayImage, PixabaySearchQuery } from "./pixabay.schema";
import type { SaveImageErrorCode, SaveImageResponse } from "./save-image.schema";

/**
 * บันทึกภาพจาก Pixabay ที่ผู้ใช้กดเลือก (dev-only — spec: ห้าม bulk download อัตโนมัติ)
 * ดาวน์โหลด largeImageURL → sharp แปลงเป็น .webp ตามมาตรฐาน media/images (600px / ปกสถานที่ 1000px, quality 75, ≤ 60KB)
 * → บันทึก media/images/<folder>/<id>.webp (ห้ามเขียนทับ: มีแล้ว → <id>.v2.webp) → อัปเดต content/image-manifest.json
 */

// path ของไฟล์ทั้งหมดในไฟล์นี้ใส่ /*turbopackIgnore: true*/ — route นี้ใช้เฉพาะ dev และห้ามให้ build รวม media/ เข้า output ของ server
const MAX_DOWNLOAD_BYTES = 20 * 1024 * 1024;
const DOWNLOAD_TIMEOUT_MS = 20_000;
const TARGET_BYTES = 60 * 1024;
const QUALITIES = [75, 65, 55, 50];
const MAX_HEIGHT = 2000; // ตรงกับ imageEntrySchema
const PIXABAY_HOST = /^(?:[a-z0-9-]+\.)*pixabay\.com$/;

export class SaveImageError extends Error {
  constructor(readonly code: SaveImageErrorCode) {
    super(`save image: ${code}`);
    this.name = "SaveImageError";
  }
}

type Manifest = { images: ImageEntry[]; words: Record<string, string> };

export type ImageSaverDeps = {
  client?: PixabayClient;
  fetchImpl?: typeof fetch;
  /** โฟลเดอร์ media/ (ค่าเริ่มต้น <project>/media) */
  mediaDir?: string;
  manifestFile?: string;
};

export type SaveImageInput = { item: PickerItem; pixabayId: number; search: PixabaySearchQuery };

/** content/image-manifest.json แบบ 1 บรรทัดต่อภาพ/คำ (diff อ่านง่าย) เรียงตาม id */
function formatManifest(manifest: Manifest): string {
  const images = [...manifest.images].sort((a, b) => a.id.localeCompare(b.id));
  const words = Object.entries(manifest.words).sort(([a], [b]) => a.localeCompare(b));
  const imageLines = images.map((image) => `    ${JSON.stringify(image)}`).join(",\n");
  const wordLines = words.map(([word, image]) => `    ${JSON.stringify(word)}: ${JSON.stringify(image)}`).join(",\n");
  const block = (open: string, lines: string, close: string) => (lines ? `${open}\n${lines}\n  ${close}` : `${open}${close}`);
  return `{\n  ${block('"images": [', imageLines, "]")},\n  ${block('"words": {', wordLines, "}")}\n}\n`;
}

export function createImageSaver(deps: ImageSaverDeps = {}) {
  const client = deps.client ?? pixabayClient;
  const fetchImpl = deps.fetchImpl ?? fetch;
  const mediaDir = deps.mediaDir ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "media");
  const manifestFile = deps.manifestFile ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "image-manifest.json");
  let queue: Promise<unknown> = Promise.resolve();

  /** ทำทีละคำขอ — กดเลือกติดกันเร็วๆ จะไม่เขียน manifest ทับกัน */
  function serialize<T>(task: () => Promise<T>): Promise<T> {
    const run = queue.then(task, task);
    queue = run.catch(() => undefined);
    return run;
  }

  async function findImage(search: PixabaySearchQuery, pixabayId: number, fresh: boolean): Promise<PixabayImage> {
    const result = await client.search(search, { fresh });
    const image = result.images.find((candidate) => candidate.pixabayId === pixabayId);
    if (!image) throw new SaveImageError("image_not_found");
    return image;
  }

  /** null = ลิงก์หมดอายุ (Pixabay ให้ใช้ได้ ~24 ชม.) */
  async function download(url: string): Promise<Buffer | null> {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || !PIXABAY_HOST.test(parsed.hostname)) throw new SaveImageError("download_failed");

    let response: Response;
    try {
      response = await fetchImpl(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS), cache: "no-store" });
    } catch {
      throw new SaveImageError("download_failed");
    }
    const finalHost = response.url ? new URL(response.url).hostname : parsed.hostname;
    if (!PIXABAY_HOST.test(finalHost)) throw new SaveImageError("download_failed"); // redirect ไปโดเมนอื่น
    if ([403, 404, 410].includes(response.status)) return null;
    if (!response.ok) throw new SaveImageError("download_failed");
    if (!(response.headers.get("content-type") ?? "").startsWith("image/")) throw new SaveImageError("invalid_image");
    if (Number(response.headers.get("content-length") ?? 0) > MAX_DOWNLOAD_BYTES) throw new SaveImageError("too_large");

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength > MAX_DOWNLOAD_BYTES) throw new SaveImageError("too_large");
    return buffer;
  }

  async function toWebp(input: Buffer, maxWidth: number) {
    try {
      let last: { data: Buffer; info: OutputInfo } | undefined;
      for (const quality of QUALITIES) {
        last = await sharp(input, { limitInputPixels: 50_000_000 })
          .rotate() // หมุนตาม EXIF
          .resize({ width: maxWidth, height: MAX_HEIGHT, fit: "inside", withoutEnlargement: true })
          .webp({ quality })
          .toBuffer({ resolveWithObject: true });
        if (last.data.byteLength <= TARGET_BYTES) break; // ใหญ่เกินเป้า → ลด quality ทีละขั้น (ต่ำสุด 50)
      }
      return last!;
    } catch {
      throw new SaveImageError("invalid_image");
    }
  }

  async function readManifest(): Promise<Manifest> {
    try {
      return imageManifestSchema.parse(JSON.parse(await readFile(/*turbopackIgnore: true*/ manifestFile, "utf-8")));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return { images: [], words: {} };
      throw error;
    }
  }

  async function exists(file: string): Promise<boolean> {
    return access(file).then(
      () => true,
      () => false,
    );
  }

  /** path ใหม่ที่ยังไม่มีไฟล์: <id>.webp → <id>.v2.webp → <id>.v3.webp … */
  async function nextFreePath(folder: string, id: string): Promise<string> {
    for (let version = 1; version < 100; version++) {
      const relative = `images/${folder}/${id}${version === 1 ? "" : `.v${version}`}.webp`;
      if (!(await exists(path.join(/*turbopackIgnore: true*/ mediaDir, relative)))) return relative;
    }
    throw new SaveImageError("invalid_image");
  }

  async function writeManifest(manifest: Manifest): Promise<void> {
    const tmp = `${manifestFile}.${process.pid}.tmp`;
    await writeFile(tmp, formatManifest(manifest));
    await rename(tmp, manifestFile);
  }

  return {
    async save({ item, pixabayId, search }: SaveImageInput): Promise<SaveImageResponse> {
      let image = await findImage(search, pixabayId, false);
      let original = await download(image.largeImageUrl);
      if (original === null) {
        image = await findImage(search, pixabayId, true); // ลิงก์ใน cache หมดอายุ → ค้นใหม่เอาลิงก์ใหม่
        original = await download(image.largeImageUrl);
        if (original === null) throw new SaveImageError("download_failed");
      }
      const { data, info } = await toWebp(original, item.maxWidth);

      return serialize(async () => {
        const manifest = await readManifest();
        const replaced = manifest.images.some((entry) => entry.id === item.id);
        const relative = await nextFreePath(item.folder, item.id);
        const entry: ImageEntry = {
          id: item.id,
          path: relative,
          width: info.width,
          height: info.height,
          source: { provider: "pixabay", pageUrl: image.pageUrl, author: image.author.trim().slice(0, 100) || "Pixabay" },
        };
        const next: Manifest = {
          images: [...manifest.images.filter((existing) => existing.id !== item.id), entry],
          words: item.kind === "vocab" ? { ...manifest.words, [item.id]: item.id } : manifest.words,
        };
        imageManifestSchema.parse(next); // ข้อมูลผิด → ไม่เขียนอะไรเลย

        const file = path.join(/*turbopackIgnore: true*/ mediaDir, relative);
        await mkdir(path.dirname(file), { recursive: true });
        await writeFile(file, data, { flag: "wx" }); // wx = ห้ามเขียนทับไฟล์ที่มีอยู่
        try {
          await writeManifest(next);
        } catch (error) {
          await rm(file, { force: true }); // manifest เขียนไม่ได้ → ไม่ทิ้งไฟล์ภาพที่ไม่มีใครอ้างถึง
          throw error;
        }
        return { imageId: item.id, path: relative, width: info.width, height: info.height, bytes: data.byteLength, replaced };
      });
    },
  };
}

export const imageSaver = createImageSaver();
