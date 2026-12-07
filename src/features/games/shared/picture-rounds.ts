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

/** กฎเพิ่มของเกมนั้น: true = ตัวหลอกนี้ใช้กับคำตอบนี้ไม่ได้ (เช่น ประโยคของคำตอบเอ่ยถึงคำของตัวหลอก) */
export type ExtraClash<T> = (target: T, candidate: T) => boolean;

/** ตัวหลอกสูงสุด count รูป: มีภาพ · ไม่ชนกับคำตอบ · ไม่ชนกันเอง (pool เล็ก/ชนกันมาก → ได้น้อยกว่า count) */
export function pickDistractors<T extends PictureItem>(
  target: T,
  pool: readonly T[],
  count: number,
  random: () => number = Math.random,
  extraClash?: ExtraClash<T>,
): T[] {
  const chosen: T[] = [];
  for (const candidate of shuffle(pool, random)) {
    if (chosen.length >= count) break;
    if (!candidate.image || picturesClash(candidate, target) || extraClash?.(target, candidate)) continue;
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
  extraClash?: ExtraClash<T>,
): PictureRound<T>[] {
  return shuffle(
    targets.filter((target) => target.image),
    random,
  ).map((target) => ({
    target,
    options: shuffle([target, ...pickDistractors(target, pool, optionCount - 1, random, extraClash)], random),
  }));
}

/**
 * แบ่งคำเป็นชุด ชุดละไม่เกิน maxPerGroup โดยคำที่ชนกัน (picturesClash) อยู่คนละชุด — เกมที่เห็นหลายรูปพร้อมกัน (จับคู่เสียงกับรูป)
 * เริ่มจากจำนวนชุดน้อยที่สุด (ขนาดเท่าๆ กัน) · จัดไม่ได้ → เพิ่มทีละชุด · ทุกจำนวนชุดจัดไม่ได้ → คืนแบบชนน้อยที่สุดที่หาได้ (best effort)
 */
export function groupWithoutClashes<T extends PictureItem>(items: readonly T[], maxPerGroup: number, random: () => number = Math.random): T[][] {
  if (items.length === 0) return [];
  const minGroups = Math.ceil(items.length / maxPerGroup);
  let best: { groups: T[][]; clashes: number } | null = null;
  for (let groupCount = minGroups; groupCount <= items.length; groupCount++) {
    const result = fillGroups(items, groupCount, random);
    if (result.clashes === 0) return result.groups;
    if (!best || result.clashes < best.clashes) best = result;
  }
  return best ? best.groups : [];
}

/** ใส่คำทีละคำ (คำที่ชนกับคำอื่นมากใส่ก่อน) ลงชุดที่ยังว่างและไม่ชน · ชุดเต็มขนาดตามที่แบ่งเท่าๆ กัน · นับจำนวนครั้งที่ต้องยอมชน */
function fillGroups<T extends PictureItem>(items: readonly T[], groupCount: number, random: () => number): { groups: T[][]; clashes: number } {
  const base = Math.floor(items.length / groupCount);
  const extra = items.length % groupCount;
  const capacity = Array.from({ length: groupCount }, (_, i) => base + (i < extra ? 1 : 0));
  const groups: T[][] = Array.from({ length: groupCount }, () => []);
  const clashCount = (item: T) => items.filter((other) => other !== item && picturesClash(item, other)).length;
  const ordered = shuffle(items, random).sort((a, b) => clashCount(b) - clashCount(a));
  let clashes = 0;
  for (const item of ordered) {
    const open = groups.map((group, i) => ({ group, i })).filter(({ group, i }) => group.length < capacity[i]);
    const clean = open.filter(({ group }) => !group.some((other) => picturesClash(other, item)));
    const pool = clean.length > 0 ? clean : open;
    if (clean.length === 0) clashes++;
    // ชุดที่ยังว่างมากที่สุดก่อน (กระจายคำ) · เท่ากันเลือกชุดแรก
    const target = pool.reduce((most, current) => (capacity[current.i] - current.group.length > capacity[most.i] - most.group.length ? current : most));
    target.group.push(item);
  }
  return { groups, clashes };
}

/**
 * คำ (หรือคำแทน) อยู่ในประโยคแบบทั้งคำ ไม่สนตัวพิมพ์ — รวมรูปที่เติมท้าย s/es/'s/ing/ed/d และ y → ies
 * ("baby" ตรงกับ "the baby's ear", "babies" · "hand" ตรงกับ "hands" · "play" ตรงกับ "plays" · ไม่ตรงกับ "babysitter" — แชททดสอบ 7.3.1)
 */
export function sentenceMentions(sentence: string, words: readonly string[]): boolean {
  const lower = sentence.toLowerCase();
  return words.some((word) => {
    const base = word.toLowerCase();
    const forms = [`${escapeRegExp(base)}(?:s|es|'s|ing|ed|d)?`];
    if (/[^aeiou]y$/.test(base)) forms.push(`${escapeRegExp(base.slice(0, -1))}ies`);
    return new RegExp(`(^|[^a-z0-9])(?:${forms.join("|")})($|[^a-z0-9])`).test(lower);
  });
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
