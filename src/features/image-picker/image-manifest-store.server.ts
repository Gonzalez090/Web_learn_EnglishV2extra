import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

import type { z } from "zod";

import { imageManifestSchema, imageVersion } from "@/features/media/media-manifest.schema";

import { writeFileAtomic } from "@/lib/atomic-write.server";

/**
 * อ่าน/เขียน content/image-manifest.json จากหน้า /dev/image-picker (dev-only)
 * ทุกการแก้ผ่าน update() ซึ่งทำทีละคำขอ (คิว) → ตรวจ schema → เขียนผ่านไฟล์ tmp + rename (writeFileAtomic)
 * path ทุกจุดใส่ turbopackIgnore ไม่ให้ build รวมไฟล์เข้า output ของ server
 */

export type ImageManifest = z.infer<typeof imageManifestSchema>;

const EMPTY: ImageManifest = { images: [], words: {} };

/** แทนรายการ needsAi (ว่าง = ไม่มีฟิลด์) — ฟิลด์อื่นคงเดิม (รวม retiredVersions) */
export function withNeedsAi(manifest: ImageManifest, needsAi: string[]): ImageManifest {
  const next: ImageManifest = { ...manifest };
  delete next.needsAi;
  if (needsAi.length > 0) next.needsAi = needsAi;
  return next;
}

/**
 * บันทึกไฟล์ภาพใหม่ของ id นี้แล้ว: เอาออกจาก needsAi และ retiredVersions (ภาพใหม่ได้ version สูงกว่าที่เคยใช้แล้ว
 * และ entry ใน images จำ version ล่าสุดแทน) · ฟิลด์อื่นคงเดิม
 */
export function withImageSaved(manifest: ImageManifest, id: string): ImageManifest {
  const next = withNeedsAi(manifest, (manifest.needsAi ?? []).filter((other) => other !== id));
  const retired = Object.entries(manifest.retiredVersions ?? {}).filter(([other]) => other !== id);
  delete next.retiredVersions;
  if (retired.length > 0) next.retiredVersions = Object.fromEntries(retired);
  return next;
}

/** version ต่ำสุดที่ห้ามใช้ซ้ำของ id: version ของภาพปัจจุบัน หรือที่บันทึกไว้ใน retiredVersions (ไม่มีทั้งคู่ = 0) */
export function usedVersion(manifest: ImageManifest, id: string): number {
  const current = manifest.images.find((entry) => entry.id === id);
  return Math.max(current ? imageVersion(current.path) : 0, manifest.retiredVersions?.[id] ?? 0);
}

/** 1 บรรทัดต่อภาพ/คำ (diff อ่านง่าย) เรียงตาม id · needsAi/retiredVersions เขียนเฉพาะเมื่อมีรายการ */
export function formatManifest(manifest: ImageManifest): string {
  const images = [...manifest.images].sort((a, b) => a.id.localeCompare(b.id));
  const words = Object.entries(manifest.words).sort(([a], [b]) => a.localeCompare(b));
  const needsAi = [...(manifest.needsAi ?? [])].sort((a, b) => a.localeCompare(b));
  const retired = Object.entries(manifest.retiredVersions ?? {}).sort(([a], [b]) => a.localeCompare(b));
  const block = (open: string, lines: string[], close: string) =>
    lines.length > 0 ? `${open}\n${lines.map((line) => `    ${line}`).join(",\n")}\n  ${close}` : `${open}${close}`;
  const parts = [
    block('"images": [', images.map((image) => JSON.stringify(image)), "]"),
    block('"words": {', words.map(([word, image]) => `${JSON.stringify(word)}: ${JSON.stringify(image)}`), "}"),
  ];
  if (needsAi.length > 0) parts.push(block('"needsAi": [', needsAi.map((id) => JSON.stringify(id)), "]"));
  if (retired.length > 0) {
    parts.push(block('"retiredVersions": {', retired.map(([id, version]) => `${JSON.stringify(id)}: ${version}`), "}"));
  }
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
    await writeFileAtomic(manifestFile, formatManifest(manifest));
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
