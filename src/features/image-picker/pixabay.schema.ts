import { z } from "zod";

/**
 * คำค้นที่หน้า /dev/image-picker ส่งมา และรูปแบบผลจาก Pixabay API (https://pixabay.com/api/docs/)
 */

/** spec: แสดง 6–9 ภาพให้เลือก */
export const PIXABAY_PER_PAGE = 9;

export const pixabaySearchQuerySchema = z.strictObject({
  /** คำค้นภาษาอังกฤษ (word หรือ searchQuery ของคำ) — Pixabay จำกัด 100 ตัวอักษร */
  q: z.string().trim().min(1).max(100),
  /** spec: photo | illustration */
  imageType: z.enum(["photo", "illustration"]).default("photo"),
  page: z.coerce.number().int().min(1).max(20).default(1),
});

export type PixabaySearchQuery = z.infer<typeof pixabaySearchQuerySchema>;

const httpsUrl = z.url({ protocol: /^https$/ });

/** ผลจาก Pixabay — ใช้ z.object (ไม่ strict) เพราะ Pixabay อาจเพิ่ม field ใหม่ */
export const pixabayResponseSchema = z.object({
  total: z.number().int().min(0),
  totalHits: z.number().int().min(0),
  hits: z.array(
    z.object({
      id: z.number().int().positive(),
      pageURL: httpsUrl,
      tags: z.string(),
      previewURL: httpsUrl,
      webformatURL: httpsUrl,
      webformatWidth: z.number().int().positive(),
      webformatHeight: z.number().int().positive(),
      largeImageURL: httpsUrl,
      imageWidth: z.number().int().positive(),
      imageHeight: z.number().int().positive(),
      user: z.string(),
    }),
  ),
});

/** ภาพที่ส่งให้หน้า image-picker (ชื่อ field แบบของเรา) */
export type PixabayImage = {
  pixabayId: number;
  pageUrl: string;
  author: string;
  tags: string[];
  previewUrl: string;
  webformatUrl: string;
  webformatWidth: number;
  webformatHeight: number;
  /** ใช้ดาวน์โหลดฝั่ง server ตอนกดเลือก (4.3) — ห้าม hotlink ในเว็บจริง */
  largeImageUrl: string;
  width: number;
  height: number;
};

export type PixabaySearchResult = {
  totalHits: number;
  images: PixabayImage[];
};

export function toSearchResult(response: z.infer<typeof pixabayResponseSchema>): PixabaySearchResult {
  return {
    totalHits: response.totalHits,
    images: response.hits.map((hit) => ({
      pixabayId: hit.id,
      pageUrl: hit.pageURL,
      author: hit.user,
      tags: hit.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      previewUrl: hit.previewURL,
      webformatUrl: hit.webformatURL,
      webformatWidth: hit.webformatWidth,
      webformatHeight: hit.webformatHeight,
      largeImageUrl: hit.largeImageURL,
      width: hit.imageWidth,
      height: hit.imageHeight,
    })),
  };
}
