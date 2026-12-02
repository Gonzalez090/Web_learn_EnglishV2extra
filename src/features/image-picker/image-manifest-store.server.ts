import "server-only";

import { randomUUID } from "node:crypto";
import { readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import type { z } from "zod";

import { imageManifestSchema } from "@/features/media/media-manifest.schema";

/**
 * อ่าน/เขียน content/image-manifest.json จากหน้า /dev/image-picker (dev-only)
 * ทุกการแก้ผ่าน update() ซึ่งทำทีละคำขอ (คิว) → ตรวจ schema → เขียนผ่านไฟล์ tmp + rename
 * path ทุกจุดใส่ turbopackIgnore ไม่ให้ build รวมไฟล์เข้า output ของ server
 */

export type ImageManifest = z.infer<typeof imageManifestSchema>;

const EMPTY: ImageManifest = { images: [], words: {} };

/** 1 บรรทัดต่อภาพ/คำ (diff อ่านง่าย) เรียงตาม id · needsAi เขียนเฉพาะเมื่อมีรายการ */
export function formatManifest(manifest: ImageManifest): string {
  const images = [...manifest.images].sort((a, b) => a.id.localeCompare(b.id));
  const words = Object.entries(manifest.words).sort(([a], [b]) => a.localeCompare(b));
  const needsAi = [...(manifest.needsAi ?? [])].sort((a, b) => a.localeCompare(b));
  const block = (open: string, lines: string[], close: string) =>
    lines.length > 0 ? `${open}\n${lines.map((line) => `    ${line}`).join(",\n")}\n  ${close}` : `${open}${close}`;
  const parts = [
    block('"images": [', images.map((image) => JSON.stringify(image)), "]"),
    block('"words": {', words.map(([word, image]) => `${JSON.stringify(word)}: ${JSON.stringify(image)}`), "}"),
  ];
  if (needsAi.length > 0) parts.push(block('"needsAi": [', needsAi.map((id) => JSON.stringify(id)), "]"));
  return `{\n  ${parts.join(",\n  ")}\n}\n`;
}

export type ManifestChange<T> = {
  next: ImageManifest;
  result: T;
  /** เรียกเมื่อเขียน manifest ไม่สำเร็จ (เช่น ลบไฟล์ภาพที่เพิ่งเขียน) */
  rollback?: () => Promise<void>;
};

/** คิวต่อ 1 ไฟล์ — store ทุกตัวที่ชี้ไฟล์เดียวกันต้องรอคิวเดียวกัน ไม่งั้นเขียนทับกันได้ */
const queues = new Map<string, Promise<unknown>>();

export function createManifestStore(manifestFile: string) {
  const key = path.resolve(manifestFile);

  async function read(): Promise<ImageManifest> {
    try {
      return imageManifestSchema.parse(JSON.parse(await readFile(/*turbopackIgnore: true*/ manifestFile, "utf-8")));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return EMPTY;
      throw error;
    }
  }

  async function write(manifest: ImageManifest): Promise<void> {
    const tmp = `${manifestFile}.${process.pid}.${randomUUID()}.tmp`;
    await writeFile(/*turbopackIgnore: true*/ tmp, formatManifest(manifest));
    await rename(/*turbopackIgnore: true*/ tmp, manifestFile);
  }

  return {
    read,
    /** อ่าน → change(manifest) → ตรวจ schema → เขียน (ทำทีละคำขอ — กดพร้อมกันไม่ทับกัน) */
    update<T>(change: (manifest: ImageManifest) => Promise<ManifestChange<T>>): Promise<T> {
      const run = (queues.get(key) ?? Promise.resolve()).then(async () => {
        const { next, result, rollback } = await change(await read());
        try {
          imageManifestSchema.parse(next);
          await write(next);
        } catch (error) {
          await rollback?.();
          throw error;
        }
        return result;
      });
      queues.set(
        key,
        run.catch(() => undefined),
      );
      return run;
    },
  };
}

export type ManifestStore = ReturnType<typeof createManifestStore>;

export const manifestStore = createManifestStore(
  path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "image-manifest.json"),
);
