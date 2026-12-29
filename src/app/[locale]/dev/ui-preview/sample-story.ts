import type { LessonStory } from "@/features/curriculum/lesson.schema";

/**
 * อ่านเรื่องแล้วตอบ (13.5.0) ยังไม่มีบท Stage 5 → เรื่องตัวอย่างจากประโยคตัวอย่าง Stage 1 (มีเสียงจริง 4 ประโยค · ประโยคสุดท้ายไม่มีเสียง) ไม่ขึ้นกับบทที่เลือก
 * ใช้ทั้ง "ลองเกมจริง" และบทจำลอง (เกมของบท → Story Quiz ท้ายสุด · 13.5.0b)
 */
export const SAMPLE_STORY: LessonStory = {
  title: { en: "A Busy Day at Home", th: "วันวุ่นๆ ที่บ้าน" },
  sentences: [
    { en: "The baby drinks warm milk from a bottle.", th: "ลูกดื่มนมอุ่นๆ จากขวด", thaiPhonetic: "เดอะ เบ-บี้ ดริงค์ส วอร์ม มิลค์ ฟรัม อะ บา-เทิ่ล", audio: "audio/sentences/normal/milk.mp3" },
    { en: "Roll the ball to Dad.", th: "กลิ้งลูกบอลไปหาพ่อสิ", thaiPhonetic: "โรล เดอะ บอล ทู แดด", audio: "audio/sentences/normal/ball.mp3" },
    { en: "The dog says woof and wags its tail.", th: "หมาเห่าโฮ่งๆ แล้วกระดิกหาง", thaiPhonetic: "เดอะ ดอก เซส วูฟ แอนด์ แว็กส์ อิทส์ เทล", audio: "audio/sentences/normal/dog.mp3" },
    { en: "The cat says meow and sleeps in the sun.", th: "แมวร้องเหมียวแล้วนอนอาบแดด", thaiPhonetic: "เดอะ แคท เซส มี-แอว แอนด์ สลีพส์ อิน เดอะ ซัน", audio: "audio/sentences/normal/cat.mp3" },
    { en: "Then everyone takes a warm bath.", th: "แล้วทุกคนก็อาบน้ำอุ่น", thaiPhonetic: "เธน เอฟ-วรี-วัน เทคส์ อะ วอร์ม แบธ" },
  ],
  questions: [
    { word: "milk", question: { en: "What does the baby drink?", th: "ลูกดื่มอะไร" }, options: ["Milk", "Juice", "Water"], answer: 0, evidence: 0 },
    { word: "dog", question: { en: "What does the dog say?", th: "หมาร้องว่าอะไร" }, options: ["Meow", "Woof", "Quack", "Moo"], answer: 1, evidence: 2 },
    { word: "cat", question: { en: "Where does the cat sleep?", th: "แมวนอนที่ไหน" }, options: ["In the bath", "Under the bed", "In the sun"], answer: 2, evidence: 3 },
  ],
};
