import "server-only";

import { readFile } from "node:fs/promises";
import path from "node:path";

import { vocabFileSchema, type VocabEntry } from "@/features/vocab/vocab.schema";

import { writeFileAtomic } from "@/lib/atomic-write.server";

/**
 * ตั้ง field voice ของคำใน content/vocab/<stage-slug>.json ตามเพศคนในภาพ (dev-only — spec "ระบบหาภาพ")
 * แก้เฉพาะค่า voice ของคำนั้นในข้อความไฟล์ (รูปแบบไฟล์/บรรทัดอื่นคงเดิม → diff เห็นแค่บรรทัดเดียว)
 * แล้วตรวจซ้ำ: parse ได้ + ผ่าน schema + ข้อมูลอื่นเหมือนเดิมทุกอย่าง ก่อนเขียน (writeFileAtomic)
 */

export type VocabVoice = VocabEntry["voice"];

export class VocabVoiceError extends Error {
  constructor(readonly reason: "word_not_found" | "ambiguous" | "verify_failed") {
    super(`vocab voice: ${reason}`);
    this.name = "VocabVoiceError";
  }
}

const VOICE_PATTERN = /("voice"\s*:\s*")(male|female)(")/g;

/** แทนค่า voice ของคำ id นี้ในข้อความไฟล์ (pure — ไม่แตะไฟล์) */
export function replaceVoiceInText(text: string, wordId: string, voice: VocabVoice): string {
  // id เป็น kebab-case (contentIdSchema) แต่ escape ไว้กันพลาด · ใน JSON ข้อความ "id": "x" อยู่ในค่า string ไม่ได้ (เครื่องหมาย " ถูก escape)
  const escaped = wordId.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const idMatches = [...text.matchAll(new RegExp(`"id"\\s*:\\s*"${escaped}"`, "g"))];
  if (idMatches.length === 0) throw new VocabVoiceError("word_not_found");
  if (idMatches.length > 1) throw new VocabVoiceError("ambiguous");

  const start = idMatches[0].index;
  const afterId = start + idMatches[0][0].length;
  const nextId = text.slice(afterId).search(/"id"\s*:\s*"/);
  const end = nextId < 0 ? text.length : afterId + nextId;
  const block = text.slice(start, end);
  if ([...block.matchAll(VOICE_PATTERN)].length !== 1) throw new VocabVoiceError("ambiguous");

  return text.slice(0, start) + block.replace(VOICE_PATTERN, `$1${voice}$3`) + text.slice(end);
}

/** คิวต่อ 1 ไฟล์ — กดพร้อมกันหลายครั้งไม่เขียนทับกัน */
const queues = new Map<string, Promise<unknown>>();

export function createVocabVoiceWriter(vocabDir: string) {
  return {
    /** ตั้งเสียงของคำ — ค่าเดิมอยู่แล้ว = ไม่เขียนไฟล์ (changed: false) */
    setVoice(stageSlug: string, wordId: string, voice: VocabVoice): Promise<{ voice: VocabVoice; changed: boolean }> {
      const file = path.join(/*turbopackIgnore: true*/ vocabDir, `${stageSlug}.json`);
      const key = path.resolve(/*turbopackIgnore: true*/ file);
      const run = (queues.get(key) ?? Promise.resolve()).then(async () => {
        const text = await readFile(/*turbopackIgnore: true*/ file, "utf-8");
        const before = vocabFileSchema.parse(JSON.parse(text));
        const word = before.words.find((entry) => entry.id === wordId);
        if (!word) throw new VocabVoiceError("word_not_found");
        if (word.voice === voice) return { voice, changed: false };

        const nextText = replaceVoiceInText(text, wordId, voice);
        const after = vocabFileSchema.parse(JSON.parse(nextText));
        const expected = { ...before, words: before.words.map((entry) => (entry.id === wordId ? { ...entry, voice } : entry)) };
        if (JSON.stringify(after) !== JSON.stringify(expected)) throw new VocabVoiceError("verify_failed");

        await writeFileAtomic(file, nextText);
        return { voice, changed: true };
      });
      queues.set(
        key,
        run.catch(() => undefined),
      );
      return run;
    },
  };
}

export const vocabVoiceWriter = createVocabVoiceWriter(
  path.join(/*turbopackIgnore: true*/ process.cwd(), "content", "vocab"),
);
