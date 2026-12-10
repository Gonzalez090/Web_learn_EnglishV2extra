import "server-only";

import { ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

import { serverEnv } from "./env.server";

/**
 * Cloudflare R2 ผ่าน S3-compatible SDK (spec "ไฟล์สื่อและโฮสติ้ง" · 11.1) — ใช้จากสคริปต์ในเครื่องเท่านั้น (ไม่ถูกเรียกจากหน้าเว็บ)
 * key ของ object = path ใน media/ ตรงตัว (เช่น audio/words/normal/mom.mp3) — โครงสร้างใน R2 ต้องตรงกับ media/
 * ไฟล์ทุกไฟล์ตั้ง Cache-Control immutable → แก้ไฟล์ให้เปลี่ยนชื่อ (dog.v2.webp) แทนเขียนทับ
 * ค่า key/secret อ่านจาก serverEnv.r2 (ขาด = EnvError บอกชื่อ key) · ห้ามพิมพ์ค่าเหล่านี้ลง console
 */

export const MEDIA_CACHE_CONTROL = "public, max-age=31536000, immutable";

const CONTENT_TYPES: Record<string, string> = { webp: "image/webp", mp3: "audio/mpeg" };

export type R2Bucket = { client: S3Client; bucket: string };
/** etag = MD5 ของไฟล์ (hex ตัวเล็ก ไม่มีเครื่องหมายคำพูด — อัปโหลดแบบ PutObject ครั้งเดียว) */
export type R2Object = { etag: string; size: number };

export function contentTypeFor(key: string): string | null {
  const extension = key.split(".").pop()?.toLowerCase() ?? "";
  return CONTENT_TYPES[extension] ?? null;
}

export function createR2Bucket(): R2Bucket {
  const env = serverEnv.r2;
  return {
    bucket: env.R2_BUCKET,
    client: new S3Client({
      region: "auto",
      endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
      credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
    }),
  };
}

/** object ทั้งหมดใต้ prefix (อ่านทีละ 1,000) → Map<key, { etag, size }> */
export async function listR2Objects({ client, bucket }: R2Bucket, prefix?: string): Promise<Map<string, R2Object>> {
  const objects = new Map<string, R2Object>();
  let token: string | undefined;
  do {
    const page = await client.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken: token }));
    for (const item of page.Contents ?? []) {
      if (!item.Key) continue;
      objects.set(item.Key, { etag: (item.ETag ?? "").replaceAll('"', "").toLowerCase(), size: item.Size ?? 0 });
    }
    token = page.IsTruncated ? page.NextContinuationToken : undefined;
  } while (token);
  return objects;
}

/** อัปโหลด 1 ไฟล์ (ชนิดไฟล์จากนามสกุล + immutable cache) — ส่ง MD5 ไปให้ R2 ตรวจว่าไฟล์ไม่เสียระหว่างทาง */
export async function putR2Object(
  { client, bucket }: R2Bucket,
  key: string,
  body: Uint8Array,
  md5Base64: string,
): Promise<void> {
  const contentType = contentTypeFor(key);
  if (!contentType) throw new Error(`ไม่รู้จักชนิดไฟล์: ${key}`);
  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: MEDIA_CACHE_CONTROL,
      ContentMD5: md5Base64,
    }),
  );
}
