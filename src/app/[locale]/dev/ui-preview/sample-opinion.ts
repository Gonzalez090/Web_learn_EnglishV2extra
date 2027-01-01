import type { LessonOpinion } from "@/features/curriculum/lesson.schema";

/** พูดแสดงความเห็น (13.7.0b) ยังไม่มีบท Stage 7 → คำถามตัวอย่างด้วยคำ Stage 1 (ไม่มีเสียงตัวอย่าง) · ไม่ขึ้นกับบทที่เลือก */
export const SAMPLE_OPINION: LessonOpinion = {
  questions: [
    {
      word: "dog",
      question: { en: "Which is a better pet, a dog or a cat?", th: "หมากับแมว สัตว์เลี้ยงแบบไหนดีกว่ากัน" },
      sample: { en: "I think a dog is better because it loves to play.", th: "ฉันคิดว่าหมาดีกว่าเพราะมันชอบเล่น", thaiPhonetic: "ไอ ธิงค์ อะ ดอก อิซ เบท-เทอร์ บิ-คอส อิท ลัฟส์ ทู เพลย์" },
    },
    {
      word: "family",
      question: { en: "Is it important to eat dinner with your family?", th: "การกินข้าวเย็นกับครอบครัวสำคัญไหม" },
      sample: { en: "In my opinion, every family should eat dinner together.", th: "ในความเห็นของฉัน ทุกครอบครัวควรกินข้าวเย็นด้วยกัน", thaiPhonetic: "อิน มาย อะ-พิน-เยิ่น เอฟ-วรี แฟม-มิ-ลี่ ชูด อีท ดิน-เนอร์ ทู-เกธ-เทอร์" },
    },
  ],
};
