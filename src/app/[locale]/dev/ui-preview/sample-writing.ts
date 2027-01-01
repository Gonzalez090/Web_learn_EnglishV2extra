import type { LessonWriting } from "@/features/curriculum/lesson.schema";

/** เขียนสั้นๆ (13.7.0c) ยังไม่มีบท Stage 7 → หัวข้อตัวอย่างด้วยคำ Stage 1 · ไม่ขึ้นกับบทที่เลือก */
export const SAMPLE_WRITING: LessonWriting = {
  prompt: { en: "Write about a fun day with your family.", th: "เขียนเล่าวันสนุกๆ กับครอบครัวของคุณ" },
  words: ["family", "dog"],
  sample: [
    { en: "Last Sunday, my family went to the park.", th: "วันอาทิตย์ที่แล้ว ครอบครัวฉันไปสวนสาธารณะ", thaiPhonetic: "แลสท์ ซัน-เดย์ มาย แฟม-มิ-ลี่ เวนท์ ทู เดอะ พาร์ค" },
    { en: "We played with our dog all afternoon.", th: "พวกเราเล่นกับหมาทั้งบ่าย", thaiPhonetic: "วี เพลย์ด วิธ อาว-เออร์ ดอก ออล แอฟ-เทอร์-นูน" },
  ],
};
