import "server-only";

import { type ManifestStore, manifestStore } from "./image-manifest-store.server";
import type { PickerItem } from "./image-picker-data.server";
import type { ImageActionErrorCode, ImageActionResponse } from "./save-image.schema";
import { type VocabVoice, vocabVoiceWriter } from "./vocab-voice.server";

/**
 * จัดการภาพของคำโดยไม่ดาวน์โหลดใหม่ (dev-only) — แก้เฉพาะ content/image-manifest.json
 * reuse: ภาพเดียวใช้หลายคำได้ (spec: run/running, big/large) · needsAi: รายการที่รอสร้างภาพ AI
 * setVoice: เพศคนในภาพ → field voice ของคำ (แก้ content/vocab/<stage>.json)
 */

/** ภาพที่คำศัพท์ใช้ร่วมกันได้ = ภาพคำศัพท์เท่านั้น (ไม่ใช่ภาพปก/เรื่องของสถานที่) */
export const VOCAB_IMAGE_PREFIX = "images/vocab/";

export class ImageActionError extends Error {
  constructor(readonly code: ImageActionErrorCode) {
    super(`image action: ${code}`);
    this.name = "ImageActionError";
  }
}

export function createImageActions(store: ManifestStore = manifestStore, voiceWriter = vocabVoiceWriter) {
  return {
    /** ให้คำนี้ใช้ภาพคำศัพท์ที่มีอยู่แล้ว (เฉพาะคำศัพท์ — ภาพสถานที่ใช้ id ของตัวเอง) และเอาออกจากรายการรอภาพ AI */
    reuse(item: PickerItem, imageId: string): Promise<ImageActionResponse> {
      if (item.kind !== "vocab") return Promise.reject(new ImageActionError("not_vocab"));
      return store.update(async (manifest) => {
        const image = manifest.images.find((candidate) => candidate.id === imageId);
        if (!image) throw new ImageActionError("image_not_found");
        if (!image.path.startsWith(VOCAB_IMAGE_PREFIX)) throw new ImageActionError("not_vocab_image");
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

    /** ภาพเป็นคนที่เห็นเพศชัด → ใช้เสียงตามคนในภาพ (spec "เสียง (TTS)") · ค่าเดิมอยู่แล้ว = ไม่แก้ไฟล์ */
    setVoice(item: PickerItem, stageSlug: string, voice: VocabVoice): Promise<ImageActionResponse> {
      if (item.kind !== "vocab") return Promise.reject(new ImageActionError("not_vocab"));
      return voiceWriter.setVoice(stageSlug, item.id, voice);
    },
  };
}

export const imageActions = createImageActions();
