/**
 * สร้างข้อของเกมรูป (ฟังแล้วเลือกรูป / แตะรูปให้ทัน — docs/spec.md "หลักการใช้งาน" ข้อ 6): ฟังเสียง 1 คำ → เลือกจาก 4 รูป
 * ฟังก์ชันล้วน (ส่ง random เข้ามาได้ ไว้ทดสอบ) · ตัวหลอกมาจากคำของบทนี้และบทก่อนหน้า (pool) ที่มีภาพ
 * ห้ามอยู่ด้วยกันในข้อเดียว: คำเดียวกัน · ความหมายไทยเดียวกัน · ภาพไฟล์เดียวกัน (คำใช้ภาพร่วม) · มี tag look-alike-* เดียวกัน
 */

export type PictureItem = {
  id: string;
  thaiMeaning: string;
  lookAlike: readonly string[];
  image?: { path: string };
};

export type PictureRound<T extends PictureItem> = { target: T; options: T[] };

export const PICTURE_OPTION_COUNT = 4;

/** true = สองคำนี้ห้ามเป็นตัวเลือกในข้อเดียวกัน (ดูหรือฟังแล้วแยกไม่ออก) */
export function picturesClash(a: PictureItem, b: PictureItem): boolean {
  if (a.id === b.id || a.thaiMeaning === b.thaiMeaning) return true;
  if (a.image && b.image && a.image.path === b.image.path) return true;
  return a.lookAlike.some((tag) => b.lookAlike.includes(tag));
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** ตัวหลอกสูงสุด count รูป: มีภาพ · ไม่ชนกับคำตอบ · ไม่ชนกันเอง (pool เล็ก/ชนกันมาก → ได้น้อยกว่า count) */
export function pickDistractors<T extends PictureItem>(target: T, pool: readonly T[], count: number, random: () => number = Math.random): T[] {
  const chosen: T[] = [];
  for (const candidate of shuffle(pool, random)) {
    if (chosen.length >= count) break;
    if (!candidate.image || picturesClash(candidate, target)) continue;
    if (chosen.some((other) => picturesClash(other, candidate))) continue;
    chosen.push(candidate);
  }
  return chosen;
}

/** ข้อของเกม: คำที่เล่น (สลับลำดับ) ทีละคำ + ตัวเลือก 4 รูป (สลับตำแหน่ง) · คำที่ไม่มีภาพไม่ถูกเล่น (loader ของบทตรวจให้มีภาพครบแล้ว) */
export function buildPictureRounds<T extends PictureItem>(
  targets: readonly T[],
  pool: readonly T[],
  random: () => number = Math.random,
  optionCount: number = PICTURE_OPTION_COUNT,
): PictureRound<T>[] {
  return shuffle(
    targets.filter((target) => target.image),
    random,
  ).map((target) => ({
    target,
    options: shuffle([target, ...pickDistractors(target, pool, optionCount - 1, random)], random),
  }));
}
