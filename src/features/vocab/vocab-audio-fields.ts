import { type VocabEntry, type VocabFile, vocabFileSchema } from "./vocab.schema";

/**
 * ใส่ path ไฟล์เสียง (audioWord, audioWordSlow, audioSentence, audioSentenceSlow) ลงข้อความไฟล์ content/vocab/<stage>.json
 * แก้เฉพาะบรรทัดของ field เหล่านี้ (มีแล้ว = แทนค่า · ยังไม่มี = แทรกก่อนบรรทัด "stage" ของคำนั้น) — รูปแบบไฟล์ส่วนอื่นคงเดิม
 * แล้วตรวจซ้ำ: parse + vocabFileSchema + ข้อมูลอื่นเหมือนเดิมทุกอย่าง (เหมือน image-picker/vocab-voice)
 * ใช้ใน scripts/generate-audio.ts (pure — ไม่แตะไฟล์)
 */

export const VOCAB_AUDIO_FIELDS = ["audioWord", "audioWordSlow", "audioSentence", "audioSentenceSlow", "audioPhrase", "audioPhraseSlow", "audioRolePlay"] as const;
export type VocabAudioField = (typeof VOCAB_AUDIO_FIELDS)[number];
/** string = ตั้งค่า · null = ลบ field ออก (ไฟล์เสียงไม่มีจริงแล้ว) */
export type VocabAudioUpdate = Partial<Record<VocabAudioField, string | null>>;

export class VocabAudioFieldsError extends Error {
  constructor(message: string) {
    super(`vocab audio fields: ${message}`);
    this.name = "VocabAudioFieldsError";
  }
}

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** ช่วงข้อความของคำ id นี้: ตั้งแต่ "id": "<id>" ถึงก่อน "id" ตัวถัดไป */
function blockOf(text: string, wordId: string): { start: number; end: number } {
  const matches = [...text.matchAll(new RegExp(`"id"\\s*:\\s*"${escape(wordId)}"`, "g"))];
  if (matches.length !== 1) throw new VocabAudioFieldsError(matches.length === 0 ? `ไม่พบคำ ${wordId}` : `id ${wordId} ซ้ำ`);
  const start = matches[0].index;
  const afterId = start + matches[0][0].length;
  const next = text.slice(afterId).search(/"id"\s*:\s*"/);
  return { start, end: next < 0 ? text.length : afterId + next };
}

function applyToBlock(block: string, wordId: string, update: VocabAudioUpdate): string {
  let result = block;
  for (const field of VOCAB_AUDIO_FIELDS) {
    const value = update[field];
    if (value === undefined) continue;
    if (value === null) {
      // ลบทั้งบรรทัด (field เสียงอยู่ก่อน "stage" เสมอ จึงลงท้ายด้วย , ทุกครั้ง)
      result = result.replace(new RegExp(`\\n[ \\t]*"${field}"\\s*:\\s*"[^"\\\\]*",`), "");
      continue;
    }
    const existing = new RegExp(`("${field}"\\s*:\\s*)"[^"\\\\]*"`);
    if (existing.test(result)) {
      result = result.replace(existing, `$1${JSON.stringify(value)}`);
      continue;
    }
    // แทรกก่อนบรรทัด "stage" (ลำดับ field ตาม schema: … audio* → stage → lesson → tags) ด้วยย่อหน้าเดียวกัน
    const stageLine = /\n([ \t]*)"stage"\s*:/.exec(result);
    if (!stageLine) throw new VocabAudioFieldsError(`คำ ${wordId} ไม่มีบรรทัด "stage" ให้แทรก`);
    const insert = `\n${stageLine[1]}${JSON.stringify(field)}: ${JSON.stringify(value)},`;
    result = result.slice(0, stageLine.index) + insert + result.slice(stageLine.index);
  }
  return result;
}

/** คืนข้อความไฟล์ใหม่ + ตรวจว่าผลลัพธ์ = ข้อมูลเดิม + field เสียงที่สั่งเท่านั้น · ไม่มีอะไรเปลี่ยน = ข้อความเดิม */
export function applyVocabAudioFields(text: string, updates: ReadonlyMap<string, VocabAudioUpdate>): string {
  const before: VocabFile = vocabFileSchema.parse(JSON.parse(text));
  let next = text;
  for (const [wordId, update] of updates) {
    const { start, end } = blockOf(next, wordId);
    next = next.slice(0, start) + applyToBlock(next.slice(start, end), wordId, update) + next.slice(end);
  }

  const after = vocabFileSchema.parse(JSON.parse(next));
  const withUpdate = (word: VocabEntry): VocabEntry => {
    const merged: Record<string, unknown> = { ...word, ...updates.get(word.id) };
    for (const field of VOCAB_AUDIO_FIELDS) if (merged[field] === null) delete merged[field];
    return merged as VocabEntry;
  };
  const sortKeys = (word: VocabEntry) => JSON.stringify(Object.fromEntries(Object.entries(word).sort(([a], [b]) => a.localeCompare(b))));
  const expected = before.words.map((word) => sortKeys(withUpdate(word)));
  const actual = after.words.map(sortKeys);
  if (after.stage !== before.stage || JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new VocabAudioFieldsError("ผลลัพธ์ไม่ตรงกับที่คาด (ไม่เขียนไฟล์)");
  }
  return next;
}
