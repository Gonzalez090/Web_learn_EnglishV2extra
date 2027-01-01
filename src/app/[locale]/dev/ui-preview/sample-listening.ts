import type { LessonListening } from "@/features/curriculum/lesson.schema";

/** ฟังเรื่องแล้วตอบ (13.7.0) ยังไม่มีบท Stage 7 → เรื่องตัวอย่างจากประโยคตัวอย่าง Stage 1 ที่มีเสียงผู้หญิงจริงครบ 8 ประโยค · ไม่ขึ้นกับบทที่เลือก */
const audio = (id: string) => `audio/sentences/normal/${id}.mp3`;

export const SAMPLE_LISTENING: LessonListening = {
  title: { en: "A Visit to the Farm", th: "ไปเที่ยวฟาร์ม" },
  sentences: [
    { en: "Mom is holding the baby and singing a soft song.", th: "แม่กำลังอุ้มลูกและร้องเพลงเบาๆ", thaiPhonetic: "มาม อิซ โฮล-ดิ้ง เดอะ เบ-บี้ แอนด์ ซิง-งิ้ง อะ ซอฟท์ ซอง", audio: audio("mom") },
    { en: "Grandma gives the baby a warm hug.", th: "ยายกอดหลานอย่างอบอุ่น", thaiPhonetic: "แกรนด์-มา กิฟส์ เดอะ เบ-บี้ อะ วอร์ม ฮัก", audio: audio("grandma") },
    { en: "The baby crawls on hands and knees.", th: "ลูกคลานโดยใช้มือกับเข่า", thaiPhonetic: "เดอะ เบ-บี้ ครอลส์ ออน แฮนด์ส แอนด์ นีส", audio: audio("knee") },
    { en: "The dog says woof and wags its tail.", th: "หมาเห่าโฮ่งๆ แล้วกระดิกหาง", thaiPhonetic: "เดอะ ดอก เซส วูฟ แอนด์ แว็กส์ อิทส์ เทล", audio: audio("dog") },
    { en: "The cow says moo on the farm.", th: "วัวร้องมอในฟาร์ม", thaiPhonetic: "เดอะ คาว เซส มู ออน เดอะ ฟาร์ม", audio: audio("cow") },
    { en: "The pink pig says oink and plays in the mud.", th: "หมูสีชมพูร้องอู๊ดๆ แล้วเล่นโคลน", thaiPhonetic: "เดอะ พิงค์ พิก เซส ออยงค์ แอนด์ เพลย์ส อิน เดอะ มัด", audio: audio("pig") },
    { en: "The chicken says cluck and looks for food.", th: "ไก่ร้องกุ๊กๆ แล้วเดินหาอาหาร", thaiPhonetic: "เดอะ ชิค-เคิ่น เซส คลัค แอนด์ ลุคส์ ฟอร์ ฟูด", audio: audio("chicken") },
    { en: "The baby is sleeping in a little bed.", th: "เด็กทารกกำลังนอนหลับอยู่บนเตียงเล็กๆ", thaiPhonetic: "เดอะ เบ-บี้ อิซ สลีพ-ปิ้ง อิน อะ ลิท-เทิ่ล เบด", audio: audio("baby") },
  ],
  questions: [
    { word: "mom", question: { en: "What is Mom doing at the start?", th: "ตอนเริ่มเรื่องแม่กำลังทำอะไร" }, options: ["Singing a song", "Cooking dinner", "Reading a book"], answer: 0, evidence: 0 },
    { word: "dog", question: { en: "What does the dog do?", th: "หมาทำอะไร" }, options: ["It sleeps", "It wags its tail", "It eats grass", "It swims"], answer: 1, evidence: 3 },
    { word: "pig", question: { en: "Where does the pig play?", th: "หมูเล่นที่ไหน" }, options: ["In the pond", "On the grass", "In the mud"], answer: 2, evidence: 5 },
    { word: "baby", question: { en: "Where is the baby at the end?", th: "ตอนจบเรื่องลูกอยู่ที่ไหน" }, options: ["In a little bed", "On the floor", "In the bath"], answer: 0, evidence: 7 },
  ],
};
