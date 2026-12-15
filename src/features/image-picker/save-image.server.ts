import "server-only";

import { access, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

import sharp, { type OutputInfo } from "sharp";

import type { ImageEntry } from "@/features/media/media-manifest.schema";

import { createManifestStore, type ManifestStore, manifestStore } from "./image-manifest-store.server";
import type { PickerItem } from "./image-picker-data.server";
import { type PixabayClient, pixabayClient } from "./pixabay-client.server";
import type { PixabayImage, PixabaySearchQuery } from "./pixabay.schema";
import type { SaveImageErrorCode, SaveImageResponse } from "./save-image.schema";

/**
 * บันทึกภาพจาก Pixabay ที่ผู้ใช้กดเลือก (dev-only — spec: ห้าม bulk download อัตโนมัติ)
 * ดาวน์โหลด largeImageURL → sharp แปลงเป็น .webp ตามมาตรฐาน public/media/images (600px / ปกสถานที่ 1000px, quality 75, ≤ 60KB)
 * → บันทึก public/media/images/<folder>/<id>.webp (ห้ามเขียนทับ/ห้ามใช้ชื่อซ้ำ: แทนภาพเดิม → version ถัดไป <id>.vN.webp) → อัปเดต content/image-manifest.json
 * path ของไฟล์ทุกจุดใส่ turbopackIgnore — route นี้ใช้เฉพาะ dev และห้ามให้ build รวม media/ เข้า output ของ server
 */

const MAX_DOWNLOAD_BYTES = 20 * 1024 * 1024;
const DOWNLOAD_TIMEOUT_MS = 20_000;
const MAX_REDIRECTS = 3;
const TARGET_BYTES = 60 * 1024;
const QUALITIES = [75, 65, 55, 50];
const MAX_HEIGHT = 2000; // ตรงกับ imageEntrySchema
const PIXABAY_HOST = /^(?:[a-z0-9-]+\.)*pixabay\.com$/;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export class SaveImageError extends Error {
  constructor(readonly code: SaveImageErrorCode) {
    super(`save image: ${code}`);
    this.name = "SaveImageError";
  }
}

export type ImageSaverDeps = {
  client?: PixabayClient;
  fetchImpl?: typeof fetch;
  /** โฟลเดอร์สื่อ (ค่าเริ่มต้น <project>/public/media) */
  mediaDir?: string;
  /** ใช้ไฟล์ manifest อื่น (ทดสอบ) — ไม่ใส่ = content/image-manifest.json ผ่านคิวกลาง */
  manifestFile?: string;
};

export type SaveImageInput = { item: PickerItem; pixabayId: number; search: PixabaySearchQuery };

function isPixabayHttps(url: URL): boolean {
  return url.protocol === "https:" && PIXABAY_HOST.test(url.hostname);
}

/** เลข version ของไฟล์ภาพ: <id>.webp = 1 · <id>.vN.webp = N */
function imageVersion(relative: string): number {
  const match = /\.v(\d+)\.webp$/.exec(relative);
  return match ? Number(match[1]) : 1;
}

/** อ่าน body ทีละส่วน หยุดทันทีเมื่อเกิน maxBytes (ไม่โหลดไฟล์ใหญ่ทั้งก้อนเข้าหน่วยความจำ) */
async function readLimited(response: Response, maxBytes: number): Promise<Buffer> {
  if (!response.body) return Buffer.alloc(0);
  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      throw new SaveImageError("too_large");
    }
    chunks.push(value);
  }
  return Buffer.concat(chunks);
}

export function createImageSaver(deps: ImageSaverDeps = {}) {
  const client = deps.client ?? pixabayClient;
  const fetchImpl = deps.fetchImpl ?? fetch;
  const mediaDir = deps.mediaDir ?? path.join(/*turbopackIgnore: true*/ process.cwd(), "public", "media");
  const store: ManifestStore = deps.manifestFile ? createManifestStore(deps.manifestFile) : manifestStore;

  async function findImage(search: PixabaySearchQuery, pixabayId: number, fresh: boolean): Promise<PixabayImage> {
    const result = await client.search(search, { fresh });
    const image = result.images.find((candidate) => candidate.pixabayId === pixabayId);
    if (!image) throw new SaveImageError("image_not_found");
    return image;
  }

  /**
   * ดาวน์โหลดเฉพาะ https *.pixabay.com — ตาม redirect เองทีละขั้นหลังตรวจ Location (ไม่เรียกโดเมนอื่นเลย)
   * null = ลิงก์หมดอายุ (Pixabay ให้ใช้ได้ ~24 ชม.)
   */
  async function download(url: string): Promise<Buffer | null> {
    let current = new URL(url);
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      if (!isPixabayHttps(current)) throw new SaveImageError("download_failed");
      let response: Response;
      try {
        response = await fetchImpl(current.toString(), {
          signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS),
          cache: "no-store",
          redirect: "manual",
        });
      } catch {
        throw new SaveImageError("download_failed");
      }
      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) throw new SaveImageError("download_failed");
        current = new URL(location, current);
        continue;
      }
      if (response.url && !isPixabayHttps(new URL(response.url))) throw new SaveImageError("download_failed");
      if ([403, 404, 410].includes(response.status)) return null;
      if (!response.ok) throw new SaveImageError("download_failed");
      const type = (response.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
      if (!IMAGE_TYPES.includes(type)) throw new SaveImageError("invalid_image");
      if (Number(response.headers.get("content-length") ?? 0) > MAX_DOWNLOAD_BYTES) throw new SaveImageError("too_large");
      return readLimited(response, MAX_DOWNLOAD_BYTES);
    }
    throw new SaveImageError("download_failed"); // redirect เกินจำนวน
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

  async function exists(file: string): Promise<boolean> {
    return access(/*turbopackIgnore: true*/ file).then(
      () => true,
      () => false,
    );
  }

  /**
   * path ใหม่ที่ยังไม่มีไฟล์และเลข version มากกว่าภาพปัจจุบัน: <id>.webp → <id>.v2.webp → <id>.v3.webp …
   * ห้ามย้อนไปใช้ชื่อที่เคยเสิร์ฟแล้ว (ไฟล์เก่าอาจถูกลบไปแล้ว) — /media ส่ง cache immutable 1 ปี เบราว์เซอร์จะโชว์ภาพเก่า
   */
  async function nextFreePath(folder: string, id: string, currentVersion: number): Promise<string> {
    for (let version = currentVersion + 1; version < 100; version++) {
      const relative = `images/${folder}/${id}${version === 1 ? "" : `.v${version}`}.webp`;
      if (!(await exists(path.join(/*turbopackIgnore: true*/ mediaDir, relative)))) return relative;
    }
    throw new SaveImageError("invalid_image");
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

      return store.update(async (manifest) => {
        const current = manifest.images.find((entry) => entry.id === item.id);
        const replaced = current !== undefined;
        const relative = await nextFreePath(item.folder, item.id, current ? imageVersion(current.path) : 0);
        const entry: ImageEntry = {
          id: item.id,
          path: relative,
          width: info.width,
          height: info.height,
          source: { provider: "pixabay", pageUrl: image.pageUrl, author: image.author.trim().slice(0, 100) || "Pixabay" },
        };
        const file = path.join(/*turbopackIgnore: true*/ mediaDir, relative);
        await mkdir(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
        await writeFile(/*turbopackIgnore: true*/ file, data, { flag: "wx" }); // wx = ห้ามเขียนทับไฟล์ที่มีอยู่
        const needsAi = (manifest.needsAi ?? []).filter((id) => id !== item.id); // ได้ภาพแล้ว → ไม่ต้องรอภาพ AI
        return {
          next: {
            images: [...manifest.images.filter((existing) => existing.id !== item.id), entry],
            words: item.kind === "vocab" ? { ...manifest.words, [item.id]: item.id } : manifest.words,
            ...(needsAi.length > 0 ? { needsAi } : {}),
          },
          result: { imageId: item.id, path: relative, width: info.width, height: info.height, bytes: data.byteLength, replaced },
          rollback: () => rm(/*turbopackIgnore: true*/ file, { force: true }), // manifest เขียนไม่ได้ → ไม่ทิ้งไฟล์ที่ไม่มีใครอ้างถึง
        };
      });
    },
  };
}

export const imageSaver = createImageSaver();
