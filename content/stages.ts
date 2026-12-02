import { type Stage, stagesSchema } from "@/features/curriculum/stage.schema";

/**
 * 8 stage ของหลักสูตร (docs/spec.md "โครงสร้างหลักสูตร") — รวม 600 บท, 6,000 คำ
 * ชื่อ stage / ทักษะหลัก / คำอธิบาย อยู่ใน i18n: stages.<slug>.name / focus / description
 * ตรวจด้วย zod ตอน import → ข้อมูลผิดจะ error ทันที (ไม่ต้องรอถึงหน้าเว็บ)
 */
export const stages: readonly Stage[] = stagesSchema.parse([
  {
    number: 1,
    slug: "01-baby",
    level: "communicate",
    ageFrom: 0,
    ageTo: 1,
    lessonCount: 20,
    targetWordCount: 150,
    // ฟังล้วน — ห้ามมีตัวหนังสือในเกม
    skills: ["LISTEN"],
  },
  {
    number: 2,
    slug: "02-toddler",
    level: "communicate",
    ageFrom: 1,
    ageTo: 3,
    lessonCount: 40,
    targetWordCount: 350,
    // บท 1–10 คำเดียว, บท 11–40 สองคำ · ตัวหนังสือแสดงแค่เป็นตัวเลือกเสริม (ไม่นับเป็นทักษะอ่าน)
    skills: ["LISTEN", "SPEAK"],
  },
  {
    number: 3,
    slug: "03-preschool",
    level: "communicate",
    ageFrom: 3,
    ageTo: 5,
    lessonCount: 100,
    targetWordCount: 600,
    skills: ["LISTEN", "SPEAK"],
  },
  {
    number: 4,
    slug: "04-kindergarten",
    level: "communicate",
    ageFrom: 5,
    ageTo: 6,
    lessonCount: 80,
    targetWordCount: 650,
    skills: ["LISTEN", "SPEAK", "READ", "WRITE"],
    // 20 บทท้ายเริ่มเขียนคำ
    skillRules: { WRITE: { fromLesson: 61 } },
  },
  {
    number: 5,
    slug: "05-early-grade",
    level: "communicate",
    ageFrom: 6,
    ageTo: 8,
    lessonCount: 80,
    targetWordCount: 650,
    skills: ["LISTEN", "SPEAK", "READ", "WRITE"],
  },
  {
    number: 6,
    slug: "06-grade-school",
    level: "communicate",
    ageFrom: 8,
    ageTo: 10,
    lessonCount: 80,
    targetWordCount: 600,
    skills: ["LISTEN", "SPEAK", "READ", "WRITE"],
  },
  {
    number: 7,
    slug: "07-middle-school",
    level: "fluent",
    ageFrom: 10,
    ageTo: 13,
    lessonCount: 100,
    targetWordCount: 1500,
    // ทุกบทมีฟัง+อ่าน, พูด 60 บท, เขียน 50 บท
    skills: ["LISTEN", "SPEAK", "READ", "WRITE"],
    skillRules: { SPEAK: { lessonCount: 60 }, WRITE: { lessonCount: 50 } },
  },
  {
    number: 8,
    slug: "08-teen-real-life",
    level: "fluent",
    ageFrom: 13,
    ageTo: null,
    lessonCount: 100,
    targetWordCount: 1500,
    skills: ["LISTEN", "SPEAK", "READ", "WRITE"],
    skillRules: { SPEAK: { lessonCount: 60 }, WRITE: { lessonCount: 50 } },
  },
]);

/** หา stage จากเลข 1–8 (ไม่มี → undefined) */
export function findStageByNumber(stageNumber: number): Stage | undefined {
  return stages.find((stage) => stage.number === stageNumber);
}

/** หา stage จาก slug ใน URL (ไม่มี → undefined) */
export function findStageBySlug(slug: string): Stage | undefined {
  return stages.find((stage) => stage.slug === slug);
}
