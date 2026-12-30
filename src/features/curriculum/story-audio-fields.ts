import { type Lesson, lessonSchema } from "./lesson.schema";

/**
 * ใส่ path เสียงอ่านเรื่องสั้น (story.sentences[].audio · 13.5.5) ลงข้อความไฟล์ content/lessons/<stage>/<lesson>.json
 * แก้เฉพาะ field audio ต่อท้าย thaiPhonetic ของแต่ละประโยค (มีแล้ว = แทนค่า · null = ลบออก) — รูปแบบไฟล์ส่วนอื่นคงเดิม
 * แล้วตรวจซ้ำ: parse + lessonSchema + ข้อมูลอื่นเหมือนเดิมทุกอย่าง (แบบเดียวกับ vocab-audio-fields)
 * ใช้ใน scripts/generate-audio.ts (pure — ไม่แตะไฟล์)
 */
export function applyStoryAudioFields(text: string, audio: readonly (string | null)[]): string {
  const before = lessonSchema.parse(JSON.parse(text));
  if (!before.story) throw new Error(`story audio: บท ${before.slug} ไม่มี story`);
  if (audio.length !== before.story.sentences.length) throw new Error(`story audio: บท ${before.slug} จำนวนเสียงไม่ตรงจำนวนประโยค`);

  const story = /"story"\s*:/.exec(text);
  const list = story && /"sentences"\s*:\s*\[/.exec(text.slice(story.index));
  if (!story || !list) throw new Error(`story audio: ไม่พบ story.sentences ใน ${before.slug}`);

  let cursor = story.index + list.index;
  let next = text;
  for (const path of audio) {
    const field = /("thaiPhonetic"\s*:\s*"(?:[^"\\]|\\.)*")(\s*,\s*"audio"\s*:\s*"[^"\\]*")?/g;
    field.lastIndex = cursor;
    const match = field.exec(next);
    if (!match) throw new Error(`story audio: ประโยคใน ${before.slug} ไม่มี thaiPhonetic ให้ต่อท้าย`);
    const replacement = path === null ? match[1] : `${match[1]}, "audio": ${JSON.stringify(path)}`;
    next = next.slice(0, match.index) + replacement + next.slice(match.index + match[0].length);
    cursor = match.index + replacement.length;
  }

  const sentences = before.story.sentences.map((sentence, i) => {
    const { en, th, thaiPhonetic } = sentence;
    return { en, th, thaiPhonetic, ...(audio[i] ? { audio: audio[i] } : {}) };
  });
  const expected: Lesson = { ...before, story: { ...before.story, sentences } };
  if (JSON.stringify(lessonSchema.parse(JSON.parse(next))) !== JSON.stringify(expected)) {
    throw new Error(`story audio: ผลลัพธ์ของ ${before.slug} ไม่ตรงกับที่คาด (ไม่เขียนไฟล์)`);
  }
  return next;
}
