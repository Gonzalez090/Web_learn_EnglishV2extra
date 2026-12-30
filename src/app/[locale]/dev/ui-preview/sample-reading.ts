import type { LessonReading } from "@/features/curriculum/lesson.schema";

/**
 * อ่านสถานการณ์ (13.6.0) ยังไม่มีบท Stage 6 → ตัวอย่าง 4 ชนิดครบทุกแบบการวาด (เมนู = แถว · แชท = ฟอง · ป้าย = กลาง · ข้อความ = ย่อหน้า)
 * เลือกบทใน "ลองเกมจริง" บทที่ 1/2/3/4 (วนซ้ำ) = ตัวอย่างที่ 1/2/3/4 · word ของคำถามใช้คำ Stage 1
 */
export const SAMPLE_READINGS: LessonReading[] = [
  {
    kind: "menu",
    title: { en: "Sunny Cafe", th: "ร้านกาแฟซันนี่" },
    lines: [
      { en: "Warm milk", th: "นมอุ่น", thaiPhonetic: "วอร์ม มิลค์", detail: "$2.00" },
      { en: "Apple juice", th: "น้ำแอปเปิล", thaiPhonetic: "แอพ-เพิ่ล จูส", detail: "$2.50" },
      { en: "Banana cake", th: "เค้กกล้วย", thaiPhonetic: "เบอะ-แน-นา เคค", detail: "$3.75" },
      { en: "Egg sandwich with tomato and cheese", th: "แซนด์วิชไข่ใส่มะเขือเทศกับชีส", thaiPhonetic: "เอ็ก แซนด์-วิช วิธ ทะ-เม-โท่ แอนด์ ชีส", detail: "$5.25" },
      { en: "Free water with every meal", th: "น้ำเปล่าฟรีทุกมื้อ", thaiPhonetic: "ฟรี วา-เท่อร์ วิธ เอฟ-วรี มีล" },
    ],
    questions: [
      { word: "milk", question: { en: "How much is the warm milk?", th: "นมอุ่นราคาเท่าไร" }, options: ["$2.00", "$2.50", "$3.75"], answer: 0, evidence: 0 },
      { word: "banana", question: { en: "What costs $3.75?", th: "อะไรราคา $3.75" }, options: ["Apple juice", "Egg sandwich", "Banana cake", "Warm milk"], answer: 2, evidence: 2 },
      { word: "water", question: { en: "What is free with a meal?", th: "สั่งอาหารแล้วได้อะไรฟรี" }, options: ["Juice", "Water", "Cake"], answer: 1, evidence: 4 },
    ],
  },
  {
    kind: "chat",
    title: { en: "Lily and Mom", th: "ลิลลี่กับแม่" },
    lines: [
      { from: "Mom", en: "I'm at the store. Do we need milk?", th: "แม่อยู่ที่ร้าน ต้องซื้อนมไหม", thaiPhonetic: "ไอม์ แอท เดอะ สตอร์ ดู วี นีด มิลค์" },
      { from: "Lily", mine: true, en: "No, but we need bananas.", th: "ไม่ต้องค่ะ แต่ต้องซื้อกล้วย", thaiPhonetic: "โน บัท วี นีด เบอะ-แน-นาส" },
      { from: "Mom", en: "OK. Where is the dog?", th: "โอเค หมาอยู่ไหน", thaiPhonetic: "โอ-เค แวร์ อิซ เดอะ ดอก" },
      { from: "Lily", mine: true, en: "He is asleep under the table.", th: "มันหลับอยู่ใต้โต๊ะค่ะ", thaiPhonetic: "ฮี อิซ อะ-สลีพ อัน-เดอร์ เดอะ เท-เบิ้ล" },
    ],
    questions: [
      { word: "milk", question: { en: "Where is Mom?", th: "แม่อยู่ที่ไหน" }, options: ["At home", "At the store", "At school"], answer: 1, evidence: 0 },
      { word: "banana", question: { en: "What do they need?", th: "ต้องซื้ออะไร" }, options: ["Bananas", "Milk", "Bread"], answer: 0, evidence: 1 },
      { word: "dog", question: { en: "Where is the dog?", th: "หมาอยู่ที่ไหน" }, options: ["In the car", "On the bed", "Under the table"], answer: 2, evidence: 3 },
    ],
  },
  {
    kind: "sign",
    title: { en: "City Park", th: "สวนสาธารณะ" },
    lines: [
      { en: "Open every day", th: "เปิดทุกวัน", thaiPhonetic: "โอ-เพิ่น เอฟ-วรี เดย์", detail: "6:00 – 20:00" },
      { en: "Keep your dog on a leash", th: "ใส่สายจูงหมา", thaiPhonetic: "คีพ ยัวร์ ดอก อาน อะ ลีช" },
      { en: "Do not feed the birds", th: "ห้ามให้อาหารนก", thaiPhonetic: "ดู นาท ฟีด เดอะ เบิร์ดส" },
      { en: "No ball games near the water", th: "ห้ามเล่นบอลใกล้น้ำ", thaiPhonetic: "โน บอล เกมส์ เนียร์ เดอะ วา-เท่อร์" },
    ],
    questions: [
      { word: "dog", question: { en: "What must a dog have?", th: "หมาต้องมีอะไร" }, options: ["A leash", "A ball", "A hat"], answer: 0, evidence: 1 },
      { word: "bird", question: { en: "What must you not feed?", th: "ห้ามให้อาหารอะไร" }, options: ["The dogs", "The fish", "The birds"], answer: 2, evidence: 2 },
      { word: "ball", question: { en: "Where can't you play ball?", th: "ห้ามเล่นบอลที่ไหน" }, options: ["Near the gate", "Near the water", "Near the trees"], answer: 1, evidence: 3 },
    ],
  },
  {
    kind: "note",
    title: { en: "A note from Grandma", th: "ข้อความจากคุณยาย" },
    lines: [
      { en: "Dear Max,", th: "แม็กซ์หลานรัก", thaiPhonetic: "เดียร์ แม็กซ์" },
      { en: "There is warm milk and a banana on the table for you.", th: "มีนมอุ่นกับกล้วยอยู่บนโต๊ะให้หลานนะ", thaiPhonetic: "แดร์ อิซ วอร์ม มิลค์ แอนด์ อะ เบอะ-แน-นา อาน เดอะ เท-เบิ้ล ฟอร์ ยู" },
      { en: "Please feed the cat before you go to school.", th: "ช่วยให้อาหารแมวก่อนไปโรงเรียนด้วย", thaiPhonetic: "พลีซ ฟีด เดอะ แคท บี-ฟอร์ ยู โก ทู สคูล" },
      { en: "I will be home at five.", th: "ยายจะกลับถึงบ้านตอนห้าโมงเย็น", thaiPhonetic: "ไอ วิล บี โฮม แอท ไฟว์" },
    ],
    questions: [
      { word: "milk", question: { en: "Where is the milk?", th: "นมอยู่ที่ไหน" }, options: ["In the bag", "On the table", "In the car"], answer: 1, evidence: 1 },
      { word: "cat", question: { en: "What should Max do before school?", th: "แม็กซ์ต้องทำอะไรก่อนไปโรงเรียน" }, options: ["Feed the cat", "Wash the cup", "Call Grandma"], answer: 0, evidence: 2 },
      { word: "banana", question: { en: "What fruit is for Max?", th: "ผลไม้ของแม็กซ์คืออะไร" }, options: ["An apple", "An orange", "A banana"], answer: 2, evidence: 1 },
    ],
  },
];
