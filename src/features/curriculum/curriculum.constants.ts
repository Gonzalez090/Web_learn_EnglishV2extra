/** โครงหลักสูตร (docs/spec.md "โครงสร้างหลักสูตร") — ใช้ร่วมกันทั้ง content schema และ progress */

export const STAGE_MIN = 1;
export const STAGE_MAX = 8;

/** slug ของ stage ตามลำดับ 1–8 (ชื่อโฟลเดอร์ใน content/lessons, content/vocab ฯลฯ) */
export const STAGE_SLUGS = [
  "01-baby",
  "02-toddler",
  "03-preschool",
  "04-kindergarten",
  "05-early-grade",
  "06-grade-school",
  "07-middle-school",
  "08-teen-real-life",
] as const;

/** Stage 1–6 = ระดับ "พูดสื่อสารได้" · Stage 7–8 = "พูดคล่อง" */
export const COMMUNICATE_LAST_STAGE = 6;

/** ทุก 5 บทมีบททบทวน 1 บท (บทที่ 5, 10, 15, …) */
export const REVIEW_LESSON_INTERVAL = 5;

/** เรื่องสั้น + Story Quiz ในบทสอน เริ่ม Stage 5 (spec "เกม" · 13.5.0) */
export const STORY_MIN_STAGE = 5;

/** สิ่งที่อ่านจริง (ป้าย เมนู แชท …) + เกม Read the Situation ในบทสอน เริ่ม Stage 6 แทน story (spec "เกม" · 13.6.0) */
export const READING_MIN_STAGE = 6;

/** เรื่องฟังยาว + เกม Listening Comprehension ในบทสอน เริ่ม Stage 7 แทน reading (spec "เกม" · 13.7.0) */
export const LISTENING_MIN_STAGE = 7;

/** คำถามความเห็น + เกม Opinion Speaking เริ่ม Stage 7 (spec "เกม" · 13.7.0b) */
export const OPINION_MIN_STAGE = 7;

/** หัวข้อเขียนสั้น + เกม Short Writing เริ่ม Stage 7 (spec "เกม" · 13.7.0c) */
export const WRITING_MIN_STAGE = 7;

/** ความยาวบทเรียน (นาที) */
export const LESSON_MINUTES_MIN = 5;
export const LESSON_MINUTES_MAX = 8;

/** เกมอย่างน้อยต่อบท */
export const MIN_GAMES_PER_LESSON = 3;
