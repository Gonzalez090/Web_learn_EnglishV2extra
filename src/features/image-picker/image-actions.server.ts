import "server-only";

import { type ManifestStore, manifestStore } from "./image-manifest-store.server";
import type { PickerItem } from "./image-picker-data.server";
import type { ImageActionErrorCode, ImageActionResponse } from "./save-image.schema";

/**
 * จัดการภาพของคำโดยไม่ดาวน์โหลดใหม่ (dev-only) — แก้เฉพาะ content/image-manifest.json
 * reuse: ภาพเดียวใช้หลายคำได้ (spec: run/running, big/large) · needsAi: รายการที่รอสร้างภาพ AI
 */

export class ImageActionError extends Error {
  constructor(readonly code: ImageActionErrorCode) {
    super(`image action: ${code}`);
    this.name = "ImageActionError";
  }
}

export function createImageActions(store: ManifestStore = manifestStore) {
  return {
    /** ให้คำนี้ใช้ภาพที่มีอยู่แล้ว (เฉพาะคำศัพท์ — ภาพสถานที่ใช้ id ของตัวเอง) และเอาออกจากรายการรอภาพ AI */
    reuse(item: PickerItem, imageId: string): Promise<ImageActionResponse> {
      if (item.kind !== "vocab") return Promise.reject(new ImageActionError("not_vocab"));
      return store.update(async (manifest) => {
        if (!manifest.images.some((image) => image.id === imageId)) throw new ImageActionError("image_not_found");
        const needsAi = (manifest.needsAi ?? []).filter((id) => id !== item.id);
        return {
          next: { images: manifest.images, words: { ...manifest.words, [item.id]: imageId }, ...(needsAi.length > 0 ? { needsAi } : {}) },
          result: { imageId, needsAi: false },
        };
      });
    },

    /** ทำเครื่องหมาย/ยกเลิก "ต้องใช้ภาพ AI" (ทำซ้ำได้ ผลเหมือนเดิม) */
    setNeedsAi(item: PickerItem, needsAi: boolean): Promise<ImageActionResponse> {
      return store.update(async (manifest) => {
        const others = (manifest.needsAi ?? []).filter((id) => id !== item.id);
        const list = needsAi ? [...others, item.id] : others;
        return {
          next: { images: manifest.images, words: manifest.words, ...(list.length > 0 ? { needsAi: list } : {}) },
          result: { needsAi },
        };
      });
    },
  };
}

export const imageActions = createImageActions();
