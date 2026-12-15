import "server-only";

import { access, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import sharp, { type OutputInfo } from "sharp";

/**
 * แปลง/บันทึกไฟล์ภาพตามมาตรฐาน public/media/images — ใช้ร่วมกันระหว่าง /dev/image-picker (save-image) และ scripts/import-ai-image.ts
 * มาตรฐาน: .webp กว้างไม่เกิน maxWidth (600px / ปกสถานที่ 1000px) · quality 75 ลดทีละขั้นจน ≤ 60KB (ต่ำสุด 50)
 * ชื่อไฟล์: <id>.webp → <id>.v2.webp … ห้ามใช้ version ที่เคยเสิร์ฟแล้ว (/media ส่ง cache immutable 1 ปี) และห้ามเขียนทับ
 * path ของไฟล์ทุกจุดใส่ turbopackIgnore — ห้ามให้ build รวม media/ เข้า output ของ server
 */

const TARGET_BYTES = 60 * 1024;
const QUALITIES = [75, 65, 55, 50];
const MAX_HEIGHT = 2000; // ตรงกับ imageEntrySchema
const MAX_VERSION = 99; // ตรงกับ retiredVersions ใน imageManifestSchema

/** แปลงเป็น webp ตามมาตรฐาน — ไฟล์ไม่ใช่ภาพ/อ่านไม่ได้ = throw */
export async function convertToWebp(input: Buffer, maxWidth: number): Promise<{ data: Buffer; info: OutputInfo }> {
  let last: { data: Buffer; info: OutputInfo } | undefined;
  for (const quality of QUALITIES) {
    last = await sharp(input, { limitInputPixels: 50_000_000 })
      .rotate() // หมุนตาม EXIF
      .resize({ width: maxWidth, height: MAX_HEIGHT, fit: "inside", withoutEnlargement: true })
      .webp({ quality })
      .toBuffer({ resolveWithObject: true });
    if (last.data.byteLength <= TARGET_BYTES) break; // ใหญ่เกินเป้า → ลด quality ทีละขั้น
  }
  return last!;
}

async function exists(file: string): Promise<boolean> {
  return access(/*turbopackIgnore: true*/ file).then(
    () => true,
    () => false,
  );
}

/**
 * path ใหม่ (relative กับ mediaDir) ที่ยังไม่มีไฟล์และ version มากกว่า usedVersion: <id>.webp → <id>.v2.webp → …
 * usedVersion = version สูงสุดที่ id นี้เคยใช้ (ดู usedVersion ใน image-manifest-store) · เกิน v99 = throw
 */
export async function nextFreeImagePath(mediaDir: string, folder: string, id: string, usedVersion: number): Promise<string> {
  for (let version = usedVersion + 1; version <= MAX_VERSION; version++) {
    const relative = `images/${folder}/${id}${version === 1 ? "" : `.v${version}`}.webp`;
    if (!(await exists(path.join(/*turbopackIgnore: true*/ mediaDir, relative)))) return relative;
  }
  throw new Error(`image version ของ ${id} เกิน v${MAX_VERSION}`);
}

/** เขียนไฟล์ใหม่ (สร้างโฟลเดอร์ให้) — มีไฟล์ชื่อนี้อยู่แล้ว = throw (flag wx ห้ามเขียนทับ) · คืน path เต็ม */
export async function writeNewImageFile(mediaDir: string, relative: string, data: Buffer): Promise<string> {
  const file = path.join(/*turbopackIgnore: true*/ mediaDir, relative);
  await mkdir(/*turbopackIgnore: true*/ path.dirname(file), { recursive: true });
  await writeFile(/*turbopackIgnore: true*/ file, data, { flag: "wx" });
  return file;
}
