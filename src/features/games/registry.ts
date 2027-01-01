import type { Skill } from "@/features/curriculum/content.schema";

import { stages } from "../../../content/stages";

/**
 * รายการเกมทั้งหมด (docs/spec.md "เกม") — บทเรียนอ้างเกมด้วย id ใน content/lessons/<stage>/<lesson>.json → games
 * เกมเลือกได้เมื่อ stage ≥ minStage และทักษะที่เกมใช้ทุกตัวอยู่ใน skills ของบทนั้น (บทมีทักษะตามที่ stage ปลดล็อก)
 * เพิ่มเกมของ stage อื่นในขั้นที่ทำเกมนั้น (7.3–7.5) · ไม่ใส่ component ที่นี่ (ไฟล์นี้ใช้ทั้งฝั่ง server และ client)
 */

export type GameDefinition = {
  /** kebab-case ตรงกับชื่อโฟลเดอร์ใน features/games/ */
  id: string;
  /** ทักษะที่เกมใช้ — ทุกตัวต้องปลดล็อกแล้วในบท */
  skills: readonly Skill[];
  /** stage แรกที่เล่นเกมนี้ได้ */
  minStage: number;
  /** true = ต้องมีภาพครบทุกคำที่เล่น (เกมรูป) */
  needsImages: boolean;
  /** เสียงที่เกมต้องเล่นให้ฟังก่อนตอบ (word/sentence/phrase) — คำที่ไม่มีไฟล์เสียงนี้เล่นไม่ได้ (ต้องเดา) · ไม่มี = ไม่ต้องใช้เสียง (13.2.4a) */
  /** sentence = ประโยคที่ฝึก (sentencePrompt: ประโยคสั้นของการ์ด ถ้าไม่มีใช้ประโยคตัวอย่าง) · example = ประโยคตัวอย่างเสมอ (Dictation) */
  needsAudio?: "word" | "sentence" | "phrase" | "example";
  /** true = มีนับถอยหลังต่อข้อ หมดเวลาแล้วไปข้อถัดไปเอง (หยุดรอที่หน้าผลเกม — หลักการใช้งาน ข้อ 3) */
  timed: boolean;
  /** วินาทีต่อข้อ (เฉพาะ timed) — Stage 1–2 ให้เผื่อมาก (หลักการใช้งาน ข้อ 4 "ทันเวลาแบบไม่กดดัน") */
  roundSeconds?: number;
  /** false = ใช้ได้เฉพาะคำ active (คำ passive ใช้เฉพาะเกมฟัง/อ่าน — spec "เกม") */
  allowsPassiveWords: boolean;
  /** ใช้ได้เฉพาะ n บทท้ายของ stage (Type the Word: 20 บทท้ายของ Stage 4 — spec "เกม") */
  lastLessonsOfStage?: number;
  /** true = คำต้องมี rolePlay (ประโยคตัวละคร — Mini Role-play 13.3.6a) · ไม่มี = เกมข้ามคำนั้น */
  needsRolePlay?: boolean;
  /** true = คำต้องมี phonicsFocus (Phonics Sound 13.4.0) · ไม่มี = เกมข้ามคำนั้น */
  needsPhonics?: boolean;
};

export const GAMES = [
  // Stage 1 — ฟังล้วน ห้ามมีตัวหนังสือในเกม
  { id: "listen-and-pick-picture", skills: ["LISTEN"], minStage: 1, needsImages: true, needsAudio: "word", timed: true, roundSeconds: 20, allowsPassiveWords: true },
  { id: "sound-memory", skills: ["LISTEN"], minStage: 1, needsImages: true, needsAudio: "word", timed: false, allowsPassiveWords: true },
  { id: "tap-the-picture", skills: ["LISTEN"], minStage: 1, needsImages: true, needsAudio: "word", timed: true, roundSeconds: 12, allowsPassiveWords: true },
  // Stage 2 — พูดคำเดียว / สองคำ
  { id: "say-it", skills: ["SPEAK"], minStage: 2, needsImages: true, timed: false, allowsPassiveWords: false },
  { id: "two-word-talk", skills: ["SPEAK"], minStage: 2, needsImages: true, needsAudio: "phrase", timed: false, allowsPassiveWords: false },
  // Stage 3 — ประโยคสั้น (ยังไม่มีตัวหนังสือ) · Listen & Pick Scene: ฟังประโยคตัวอย่างของคำ → เลือกรูปของคำนั้น (7.3.1)
  { id: "listen-and-pick-scene", skills: ["LISTEN"], minStage: 3, needsImages: true, needsAudio: "sentence", timed: true, roundSeconds: 25, allowsPassiveWords: true },
  // Say the Sentence: ฟังประโยคตัวอย่างแล้วพูดตาม (7.3.2)
  { id: "say-the-sentence", skills: ["SPEAK"], minStage: 3, needsImages: true, needsAudio: "sentence", timed: false, allowsPassiveWords: false },
  // Mini Role-play (spec "เกม" 2–3 เทิร์น · 13.3.6a): ฉากละ 2–3 การ์ด ตัวละครพูด (rolePlay) → ผู้เรียนพูดประโยคสั้นของการ์ดตอบ ·
  // ภาพ = ใบ้ว่าจะตอบเรื่องอะไร + โหมดกดเลือกรูปตอนไมค์ใช้ไม่ได้ · ไม่ต้องรอเสียงตัวละคร (ยังไม่มีไฟล์ = ปุ่มฟังแจ้ง "ไม่มีเสียง")
  { id: "mini-role-play", skills: ["SPEAK"], minStage: 3, needsImages: true, needsRolePlay: true, timed: false, allowsPassiveWords: false },
  // Stage 4 — Phonics Sound (13.4.0 · ผู้ใช้เลือก 2026-12-22): ฟังเสียงคำ (+ ภาพ) → เลือกตัวอักษร/กลุ่มเสียง phonicsFocus ของคำจาก 4 ตัวเลือก ·
  // ใช้ไฟล์เสียงคำที่มีอยู่ (Kokoro ออกเสียงหน่วยเสียงเดี่ยวไม่ได้) · ไม่จับเวลา
  { id: "phonics-sound", skills: ["LISTEN", "READ"], minStage: 4, needsImages: true, needsAudio: "word", needsPhonics: true, timed: false, allowsPassiveWords: true },
  // Stage 4 — เริ่มอ่าน (7.3.3): อ่านคำแล้วเลือกรูป · จับคู่คำกับรูป (ไม่มีเสียง · ไม่จับเวลา)
  { id: "read-and-pick-picture", skills: ["READ"], minStage: 4, needsImages: true, timed: false, allowsPassiveWords: true },
  { id: "memory-cards", skills: ["READ"], minStage: 4, needsImages: true, timed: false, allowsPassiveWords: true },
  // Word Builder: เรียงตัวอักษรเป็นคำตามรูป (สะกด = เขียน) · ไม่จับเวลา (7.3.4)
  { id: "word-builder", skills: ["READ", "WRITE"], minStage: 4, needsImages: true, timed: false, allowsPassiveWords: true },
  // Type the Word: ดูรูปแล้วพิมพ์คำ — เฉพาะ 20 บทท้ายของ stage (7.3.5)
  { id: "type-the-word", skills: ["READ", "WRITE"], minStage: 4, needsImages: true, timed: false, allowsPassiveWords: true, lastLessonsOfStage: 20 },
  // Stage 5 — อ่านและเขียนประโยค (7.4): เติมคำในช่องว่างของประโยคตัวอย่าง (ไม่ใช้รูป)
  { id: "fill-in-the-blank", skills: ["READ"], minStage: 5, needsImages: false, timed: false, allowsPassiveWords: true },
  // Sentence Order: เรียงคำเป็นประโยคตัวอย่าง (7.4.2)
  { id: "sentence-order", skills: ["READ", "WRITE"], minStage: 5, needsImages: false, timed: false, allowsPassiveWords: true },
  // Story Quiz (13.5.0): อ่านเรื่องสั้นของบท (lesson.story) แล้วตอบ 3 ข้อ — ข้อมาจากเรื่อง ไม่ใช่จากคำ →
  // ไม่อยู่ใน PLAYABLE_GAME_IDS (ไม่หมุนเวียนกับเกมคำ · ไม่อยู่ในมินิเกม/ทบทวน) · บทที่มี story เล่นต่อจากเกมของบท (13.5.0b)
  { id: "story-quiz", skills: ["READ"], minStage: 5, needsImages: false, timed: false, allowsPassiveWords: true },
  // Stage 6 — Read the Situation (13.6.0): อ่านป้าย/เมนู/ตั๋ว/แชทของบท (lesson.reading) แล้วตอบ 3 ข้อ — แบบเดียวกับ Story Quiz (ไม่อยู่ใน PLAYABLE_GAME_IDS)
  { id: "read-the-situation", skills: ["READ"], minStage: 6, needsImages: false, timed: false, allowsPassiveWords: true },
  // Stage 6 — Dictation: ฟังประโยคตัวอย่างแล้วพิมพ์ (7.4.3)
  { id: "dictation", skills: ["LISTEN", "WRITE"], minStage: 6, needsImages: false, needsAudio: "example", timed: false, allowsPassiveWords: true },
  // Answer the Question (13.6.0b): ตัวละครพูด (rolePlay) → ผู้เรียนเลือกพูดหรือพิมพ์ตอบ · ภาพ = ใบ้เรื่องที่ตอบ
  { id: "answer-the-question", skills: ["SPEAK", "WRITE"], minStage: 6, needsImages: true, needsRolePlay: true, timed: false, allowsPassiveWords: false },
  // Stage 7 — Listening Comprehension (13.7.0): ฟังเรื่องยาวของบท (lesson.listening) แล้วตอบ 4–5 ข้อ — แบบเดียวกับ Story Quiz (ไม่อยู่ใน PLAYABLE_GAME_IDS)
  // ไม่ใส่ needsAudio: ใช้เสียงของเรื่อง ไม่ใช่เสียงของคำ · เรื่องที่ยังไม่มีเสียงครบ = เปิดอ่านบทพูดแทนได้
  { id: "listening-comprehension", skills: ["LISTEN"], minStage: 7, needsImages: false, timed: false, allowsPassiveWords: true },
  // Opinion Speaking (13.7.0b): ตอบคำถามความเห็นของบท (lesson.opinion) อย่างอิสระ 2–3 ข้อ — ตรวจจากรูปประโยค + คำของบท (ไม่อยู่ใน PLAYABLE_GAME_IDS) · ไมค์ใช้ไม่ได้ = พิมพ์
  { id: "opinion-speaking", skills: ["SPEAK"], minStage: 7, needsImages: false, timed: false, allowsPassiveWords: false },
  // Short Writing (13.7.0c): เขียนอย่างน้อย 2 ประโยคตามหัวข้อของบท (lesson.writing) ใช้คำที่กำหนด — ไม่อยู่ใน PLAYABLE_GAME_IDS
  { id: "short-writing", skills: ["WRITE"], minStage: 7, needsImages: false, timed: false, allowsPassiveWords: false },
] as const satisfies readonly GameDefinition[];

export type GameId = (typeof GAMES)[number]["id"];

/**
 * เกมที่มี component แล้ว (เล่นในบทได้จริง) — เพิ่มเมื่อทำเกมเสร็จ (7.2.5 เกมพูด ฯลฯ)
 * ใช้ทั้ง client (features/games/lesson-games.tsx — ต้องมี component ครบทุกตัวในนี้) และ server (ตรวจชุดคำของเกมตอนบันทึกคะแนน)
 */
export const PLAYABLE_GAME_IDS = [
  "listen-and-pick-picture",
  "sound-memory",
  "tap-the-picture",
  "say-it",
  "two-word-talk",
  "listen-and-pick-scene",
  "say-the-sentence",
  "mini-role-play",
  "phonics-sound",
  "read-and-pick-picture",
  "memory-cards",
  "word-builder",
  "type-the-word",
  "fill-in-the-blank",
  "sentence-order",
  "dictation",
  "answer-the-question",
] as const satisfies readonly GameId[];
export type PlayableGameId = (typeof PLAYABLE_GAME_IDS)[number];

export function isPlayableGame(id: string): id is PlayableGameId {
  return (PLAYABLE_GAME_IDS as readonly string[]).includes(id);
}

const GAMES_BY_ID: ReadonlyMap<string, GameDefinition> = new Map(GAMES.map((game) => [game.id, game]));

export function findGame(id: string): GameDefinition | undefined {
  return GAMES_BY_ID.get(id);
}

/** เหตุที่เกมใช้ในบทไม่ได้ (null = ใช้ได้) — ข้อความไว้ใน error ของ content (ไม่แสดงผู้ใช้) */
export function gameProblemForLesson(gameId: string, lesson: { stage: number; number: number; skills: readonly Skill[] }): string | null {
  const game = findGame(gameId);
  if (!game) return `ไม่มีเกม "${gameId}" ใน features/games/registry.ts`;
  if (lesson.stage < game.minStage) return `เกม "${gameId}" เล่นได้ตั้งแต่ Stage ${game.minStage}`;
  const locked = game.skills.filter((skill) => !lesson.skills.includes(skill));
  if (locked.length > 0) return `เกม "${gameId}" ใช้ทักษะ ${locked.join(", ")} ที่บทนี้ยังไม่มี`;
  if (game.lastLessonsOfStage !== undefined) {
    const lessonCount = stages.find((stage) => stage.number === lesson.stage)?.lessonCount ?? 0;
    const firstAllowed = lessonCount - game.lastLessonsOfStage + 1;
    if (lesson.number < firstAllowed) return `เกม "${gameId}" ใช้ได้เฉพาะ ${game.lastLessonsOfStage} บทท้ายของ Stage ${lesson.stage} (บท ${firstAllowed} ขึ้นไป)`;
  }
  return null;
}
