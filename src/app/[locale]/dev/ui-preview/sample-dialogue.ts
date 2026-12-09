import type { DialogueTurnView } from "@/features/dialogue/dialogue-view";
import type { VocabCardData } from "@/features/vocab/vocab-card-data";

/**
 * บทสนทนาตัวอย่าง (dev-only · 8.1–8.3): ยังไม่มีไฟล์ content/dialogues (บทสนทนาเริ่ม Stage 2 — เนื้อหาเฟส 13)
 * → ใช้ประโยคตัวอย่างของคำ Stage 1 ที่มีเสียงแล้ว: Emma = ประโยคเสียงหญิง · Tom = ประโยคเสียงชาย · ผู้เรียน = ประโยคเสียงหญิง
 * ภาพฉาก = ภาพของคำ · เทิร์นสุดท้ายไม่มีภาพ (ลอง placeholder) · คำอ่านไทย = คำอ่านของคำ (ตัวอย่างเท่านั้น)
 * ไฟล์ธรรมดา (ไม่ใช่ "use client") → หน้า server (บทจำลอง) และ component ฝั่ง browser (dialogue-preview) ใช้ร่วมกันได้
 */

function turnOf(card: VocabCardData, kind: DialogueTurnView["kind"], speaker?: DialogueTurnView["speaker"]): DialogueTurnView {
  return {
    id: `${kind}-${card.id}`,
    kind,
    speaker,
    text: card.exampleSentence.en,
    thai: card.exampleSentence.th,
    thaiPhonetic: card.thaiPhonetic,
    audio: card.audio.sentence,
    image: card.image,
    // ตัวอย่าง: พูดแค่คำหลัก = คำตอบอื่นที่ยอมรับ (ลองคำแนะนำ "ประโยคที่เป็นธรรมชาติกว่า" — 8.2)
    acceptedAnswers: kind === "learner" ? [card.word] : undefined,
  };
}

export function sampleDialogueTurns(female: readonly VocabCardData[], male: readonly VocabCardData[]): DialogueTurnView[] {
  const emma = { id: "mom-emma", name: "Emma" };
  const tom = { id: "dad-tom", name: "Tom" };
  const plan: [VocabCardData | undefined, DialogueTurnView["kind"], DialogueTurnView["speaker"]?][] = [
    [female[0], "character", emma],
    [female[1], "learner"],
    [male[0], "character", tom],
    [female[2], "learner"],
    [male[1], "character", tom],
  ];
  const turns = plan.flatMap(([card, kind, speaker]) => (card ? [turnOf(card, kind, speaker)] : []));
  const lastTurn = turns.at(-1);
  if (lastTurn) turns[turns.length - 1] = { ...lastTurn, image: undefined };
  return turns;
}
