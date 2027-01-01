/**
 * ตรวจคำตอบจากการพูดแบบ fuzzy match (spec "การพูด": ไม่สนตัวพิมพ์/เครื่องหมาย ยอมรับคำใกล้เคียง)
 * คะแนน 0–100 = ค่าสูงสุดจากทุกคู่ (สิ่งที่ระบบได้ยิน 3 ตัวเลือก × คำตอบที่ยอมรับ)
 * - ตรงกันเมื่อตัดช่องว่าง (ice cream = icecream, peek-a-boo = peekaboo) → 100
 * ตรวจแบบเจ้าของภาษา (ผู้ใช้เลือก 2026-12-03): เสียงต้องเป็นคำนั้นจริง — ออกเสียงเป็นคำอื่นไม่ผ่าน
 *   (did ≠ dad, cut ≠ cat, tree ≠ three, mum ≠ mom) · ยอมรับรูปคำที่เจ้าของภาษาใช้ (s/es/ed/ing/'s) และคำแทนใน accepted
 * - คำเดียว: ตรงกัน / รูปคำ (smiles ← smile) → 90 / คำเป้าหมาย + คำเกินไม่เกิน 1 คำ ("my mom") → 90
 *   · อย่างอื่นได้คะแนนตามความเหมือนของตัวอักษร แต่ไม่เกิน 70 (ไม่ผ่าน — คะแนนไว้บอกว่าใกล้แค่ไหน)
 * - ประโยค: เทียบทีละคำ (weighted word edit distance) — คำเนื้อหาผิด/หาย หัก 1.5, คำเล็ก (the, a, is …) 0.3,
 *   รูปคำ (lift/lifts) หัก 0.15 × น้ำหนัก · คำเกิน 0.5 (คำเล็ก 0.3)
 *   · เติม a/an/the เองหัก 0.05 · คำใน required (คำของการ์ดในวลี) นับเป็นคำเนื้อหาเสมอ
 *   · สลับเจ้าของ (my/your/his/her/our/their) → ไม่เกิน 70 (ไม่ผ่าน · 13.6.3c2–c3)
 *   · คำกลับความหมาย (on↔off, in↔out, up↔down, open↔close) หรือ not มี/ไม่มีไม่ตรงกัน → ไม่เกิน 70 (ไม่ผ่าน)
 *   · สลับตำแหน่ง/ทิศทาง (on/in ↔ under/behind, with ↔ without, to ↔ from, before ↔ after) → ไม่เกิน 70 · never นับเป็นคำปฏิเสธเหมือน not (13.6.3d2)
 * - ก่อนเทียบ (ทั้งสองฝั่ง): คำย่อ → รูปเต็ม (I'm = I am, don't = do not, what's = what is) · คำพ้องเสียง → ตัวแทนเดียวกัน
 *   (high/hi, too/two/to, ya/you — 13.2.1f)
 * ผ่านเมื่อคะแนน ≥ SPEECH_PASS_THRESHOLD (ผู้ใช้กำหนดให้มีเกณฑ์เป็นเปอร์เซ็นต์ — 6.4 ใช้ 80)
 */

export const SPEECH_PASS_THRESHOLD = 80;
const CONTAINS_SCORE = 90;
const INFLECTION_SCORE = 90;
/** คำเดี่ยวที่ไม่ใช่คำนั้น (แม้ตัวอักษรคล้าย) ได้ไม่เกินนี้ = ไม่ผ่าน */
const NOT_SAME_WORD_MAX = 70;
/** พูดคำเดียวพร้อมคำเกินได้ไม่เกินเท่านี้ ("my mom" ได้ · "hello mom how are you" ไม่ได้) */
const MAX_EXTRA_WORDS = 1;

/** คำเล็กที่พูดผิด/ตกหล่นแล้วหักน้อย */
const FUNCTION_WORDS = new Set([
  "a", "an", "the", "is", "are", "am", "was", "were", "be", "to", "of", "and", "or", "in", "on", "at", "for", "with",
  "up", "it", "its", "this", "that", "do", "does", "my", "your", "his", "her", "our", "their",
]);
const FUNCTION_WEIGHT = 0.3;
const CONTENT_WEIGHT = 1;
/** คำเนื้อหาผิดทั้งคำ = หัก 1.5 เท่าของน้ำหนัก → ผิด 1 คำในประโยค ~6 คำก็ไม่ผ่าน 80 */
const CONTENT_MISS_FACTOR = 1.5;
const INSERT_CONTENT_COST = 0.5;

const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
];

/**
 * คำย่อ → รูปเต็ม (ทำทั้งสองฝั่ง → "I'm hungry" = "I am hungry") · 's เฉพาะสรรพนาม/คำถาม (Daddy's = ความเป็นเจ้าของ ไม่ขยาย)
 * · รูปไม่มี ' เฉพาะที่ไม่ชนคำจริง (its/lets/were/well/id ไม่ขยาย)
 */
/** let's = คำเดียว "lets" (คำเนื้อหา — แบบเดิม) · พูดรูปเต็ม "let us" → "lets" (SPLIT_MISHEARS) */
const CONTRACTIONS: Record<string, string> = { "can't": "can not", "won't": "will not", "shan't": "shall not", "let's": "lets" };
const S_IS = new Set(["it", "that", "what", "where", "who", "he", "she", "there", "here", "how", "when", "why"]);
const ENDINGS: Record<string, string> = { re: "are", ve: "have", ll: "will", m: "am" };
const NO_APOSTROPHE: Record<string, string> = {
  dont: "do not", doesnt: "does not", didnt: "did not", cant: "can not", wont: "will not", isnt: "is not",
  arent: "are not", wasnt: "was not", havent: "have not", im: "i am", ive: "i have", youre: "you are",
  theyre: "they are", whats: "what is", wheres: "where is", thats: "that is", hes: "he is", shes: "she is",
  theres: "there is", heres: "here is",
  // พิมพ์ตอบไม่ใส่ ' (เกมตอบคำถาม 13.6.0b) — เฉพาะรูปที่ไม่ใช่คำอื่น
  shouldnt: "should not", couldnt: "could not", wouldnt: "would not", mustnt: "must not", werent: "were not", hasnt: "has not", hadnt: "had not",
  youll: "you will", theyll: "they will", itll: "it will", youve: "you have", weve: "we have", theyve: "they have",
  // whos (ไม่มี ') = who is · ฝั่งที่ได้ยินยังลองแบบ whose ด้วย (HEARD_HOMOPHONE_CONTRACTIONS) → ใช้ความหมายที่ตรงกับประโยคที่ต้องพูด (ผู้ใช้ 2026-12-16)
  whos: "who is",
  // ระบบฟังเสียงถอดภาษาพูดแบบนี้ (13.3.1f — "I'm going to pack" → "I'm gonna pack")
  gonna: "going to", wanna: "want to",
};
function expandContractions(text: string): string {
  return text
    .replace(/[’`]/g, "'")
    .replace(/\b[a-z]+'[a-z]+\b/g, (word) => {
      if (CONTRACTIONS[word]) return CONTRACTIONS[word];
      const [stem, ending] = word.split("'");
      if (ending === "t" && stem.endsWith("n")) return `${stem.slice(0, -1)} not`;
      if (ending === "s") return S_IS.has(stem) ? `${stem} is` : word;
      return ENDINGS[ending] ? `${stem} ${ENDINGS[ending]}` : word;
    })
    .replace(/\bcannot\b/g, "can not");
}

/**
 * คำพ้องเสียง → ตัวแทนเดียวกัน (ทำทั้งสองฝั่ง): ระบบฟังเสียงเลือกตัวสะกดเอง (high five → "hi five", me too → "me to")
 * — เสียงเดียวกันจริงจึงไม่ขัดหลัก "ออกเสียงเป็นคำอื่นไม่ผ่าน" · กลุ่มที่มีคำเล็กใช้คำเล็กเป็นตัวแทน
 */
const HOMOPHONES: Record<string, string> = {
  high: "hi", too: "to", two: "to", four: "for", ya: "you", by: "bye", buy: "bye", know: "no", write: "right",
  ate: "eight", won: "one", son: "sun", sea: "see", pear: "pair", flour: "flower", dear: "deer", knight: "night",
  // ตัวสะกดอีกแบบของคำเดียวกัน (13.3.1f)
  doughnut: "donut", songkhran: "songkran",
  // คำพ้องเสียง (อเมริกัน) ของคำการ์ดทุก Stage (13.6.2a) · รูปคำ s/ed/ing ดูจากคำที่พูดจริงด้วย (isFormOf)
  // · ไม่ใส่คู่ที่เสียงไม่เท่ากัน (red/read, tire/tier, ferry/fairy)
  cell: "sell", cells: "sells", pairs: "pears", doe: "dough", prey: "pray", steel: "steal", mane: "main", higher: "hire", isle: "aisle",
  brake: "break", brakes: "breaks", bored: "board", male: "mail", weight: "wait", weak: "week", peak: "peek", bare: "bear",
  hare: "hair", meat: "meet", rode: "road", reign: "rain", whole: "hole", stare: "stair", stares: "stairs", nit: "knit",
  where: "wear", tow: "toe", tows: "toes", stake: "steak", flee: "flea", heal: "heel", heals: "heels", pi: "pie", tee: "tea", rows: "rose", chews: "choose", guessed: "guest",
  be: "bee", pee: "pea", peace: "peas", aunt: "ant", aunts: "ants", serial: "cereal", wring: "ring", rap: "wrap",
  sight: "site", sights: "sites", soar: "sore", which: "witch", wail: "whale", role: "roll", roles: "rolls",
  principle: "principal", fir: "fur", jim: "gym", metal: "medal", knows: "nose", poor: "pour", roe: "row", thai: "tie",
  thrown: "throne", waive: "wave", way: "weigh", ways: "weighs", whether: "weather", bawled: "bald", bolder: "boulder",
  brayed: "braid", capitol: "capital", cheque: "check", fare: "fair", fares: "fairs", fined: "find", grate: "great", haul: "hall",
  hey: "hay", hoarse: "horse", jamb: "jam", quay: "key", leek: "leak", leeks: "leaks", mist: "missed", mousse: "moose",
  mourning: "morning", past: "passed", plumb: "plum", poll: "pole", root: "route", roots: "routes", slay: "sleigh",
  suite: "sweet", threw: "through", beech: "beach", byte: "bite", blew: "blue", cheep: "cheap", creek: "creak",
  genes: "jeans", towed: "toad", hear: "here", knew: "new", our: "hour",
};
/** หลายคำที่นับเป็นคำเดียว: ระบบฟังแยกคำผิด ("zipper up" → "zip her up") · let us = let's */
const SPLIT_MISHEARS: [RegExp, string][] = [
  [/\bzip her\b/g, "zipper"],
  [/\blet us\b/g, "lets"],
  // พูดคำเดียวว่า eye ระบบฟังมักถอดเป็น "I" (ในประโยค I เป็นคำอื่น จึงไม่อยู่ในตารางคำพ้องเสียง)
  [/^i$/, "eye"],
  // knot → not เฉพาะพูดคำเดียว — ในประโยคจะกลายเป็นคำปฏิเสธ ("I can't tie a knot" ต้องไม่เท่ากับ "I can tie a knot")
  [/^knot$/, "not"],
  // ชื่อไทยที่ระบบฟังสะกดได้หลายแบบ (13.6.2a)
  [/\b(?:loy|loi|lloyd) (?:krathong|kratong|kra ?th?ong)\b/g, "loy krathong"],
  [/\b(?:muay|muai|moy|moi) (?:thai|tai|tie)\b/g, "muay thai"],
];
/**
 * ระบบฟังส่งรูปไม่มี ' หรือสะกดพ้องเสียงที่ชนคำจริง — ฝั่งที่ได้ยินลองทั้งแบบเดิมและแบบขยาย แล้วเอาคะแนนสูงสุด
 * ("its okay" = "it's okay", "your nice" = "you're nice") · ฝั่งคำตอบไม่ขยาย (เป็นคำจริงได้)
 */
const AMBIGUOUS_NO_APOSTROPHE: Record<string, string> = {
  its: "it is", were: "we are", well: "we will", your: "you are", there: "they are", their: "they are",
};

/** คำที่พูด (ก่อนแปลงคำพ้องเสียง — ใช้หาน้ำหนักคำ: two/four เป็นคำเนื้อหา แม้ตัวแทนเป็น to/for) */
function spokenWords(text: string): string[] {
  const plain = text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // café → cafe (เดิมตัด é ทิ้งเหลือ "caf")
    .toLowerCase()
    .replace(/\b(\d{1,2}):00\b/g, "$1 oclock"); // ระบบฟังถอด "seven o'clock" เป็น "7:00"
  let normalized = expandContractions(plain)
    .replace(/'/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b\d+\b/g, (digits) => NUMBER_WORDS[Number(digits)] ?? digits)
    .replace(/\bok\b/g, "okay")
    .replace(/\s+/g, " ")
    .trim();
  for (const [pattern, replacement] of SPLIT_MISHEARS) normalized = normalized.replace(pattern, replacement);
  return normalized ? normalized.split(" ").flatMap((word) => NO_APOSTROPHE[word]?.split(" ") ?? [word]) : [];
}

/** ข้อความหลัง normalize: words = ใช้เทียบ (คำพ้องเสียง → ตัวแทน · แปลง 1:1) · spoken = คำเดิมตำแหน่งเดียวกัน ใช้หาน้ำหนัก */
type Normalized = { text: string; words: string[]; spoken: string[] };
function toNormalized(spoken: string[]): Normalized {
  const words = spoken.map((word) => HOMOPHONES[word] ?? word);
  return { text: words.join(" "), words, spoken };
}

/** ตัวพิมพ์เล็ก · คำย่อ → รูปเต็ม · ตัดเครื่องหมาย · ตัวเลข 0–20 → คำ · คำพ้องเสียง → ตัวแทน · ช่องว่างเดียว */
export function normalizeSpeech(text: string): string {
  return toNormalized(spokenWords(text)).text;
}

/** เหมือน normalizeSpeech แต่ไม่รวมคำพ้องเสียง — ใช้ดูว่าพิมพ์สะกดตรงไหม (cell ≠ sell) */
export function normalizeSpelling(text: string): string {
  return spokenWords(text).join(" ");
}

/**
 * คำพ้องเสียงที่ระบบฟังสะกดเป็นคำย่อ — ฝั่งที่ได้ยินลองแบบนี้เพิ่ม (เดิม who's ถูกขยายเป็น "who is"
 * → "Whose turn is it?" ไม่ผ่าน · 13.3.1f) · ฝั่งคำตอบไม่แปลง
 */
const HEARD_HOMOPHONE_CONTRACTIONS: [RegExp, string][] = [[/\bwho['’]?s\b/gi, "whose"]];

/** ฝั่งที่ได้ยิน: แบบปกติ + แบบขยาย its/lets/were/well (ถ้ามี) + แบบคำย่อพ้องเสียง who's → whose (ถ้ามี) */
function heardVariants(text: string): Normalized[] {
  const spoken = spokenWords(text);
  const expanded = spoken.flatMap((word) => AMBIGUOUS_NO_APOSTROPHE[word]?.split(" ") ?? [word]);
  const variants = expanded.length === spoken.length ? [toNormalized(spoken)] : [toNormalized(spoken), toNormalized(expanded)];
  const swapped = HEARD_HOMOPHONE_CONTRACTIONS.reduce((current, [pattern, word]) => current.replace(pattern, word), text);
  if (swapped !== text) variants.push(toNormalized(spokenWords(swapped)));
  return variants;
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

const SOUNDEX_CODES: Record<string, string> = {
  b: "1", f: "1", p: "1", v: "1",
  c: "2", g: "2", j: "2", k: "2", q: "2", s: "2", x: "2", z: "2",
  d: "3", t: "3", l: "4", m: "5", n: "5", r: "6",
};

/** American Soundex (ตัวอักษรแรก + เลข 3 หลัก) — ใช้จับคำที่ออกเสียงใกล้กัน */
export function soundex(word: string): string {
  const letters = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!letters) return "";
  let code = letters[0].toUpperCase();
  let last = SOUNDEX_CODES[letters[0]] ?? "";
  for (const letter of letters.slice(1)) {
    const digit = SOUNDEX_CODES[letter] ?? "";
    if (digit && digit !== last) code += digit;
    // h/w ไม่ตัดเลขซ้ำ · สระตัดเลขซ้ำ
    if (letter !== "h" && letter !== "w") last = digit;
    if (code.length === 4) break;
  }
  return code.padEnd(4, "0");
}

const similarity = (a: string, b: string) => (a || b ? 1 - levenshtein(a, b) / Math.max(a.length, b.length) : 1);

/** รูปคำเดียวกันที่เจ้าของภาษาใช้: เติม s/es/ed/d/ing/'s (หลัง normalize ' ถูกตัด → "moms") */
const INFLECTIONS = ["s", "es", "ed", "d", "ing"];
function isInflection(a: string, b: string): boolean {
  if (a === b) return false;
  const [short, long] = a.length <= b.length ? [a, b] : [b, a];
  const last = short.at(-1) ?? "";
  return INFLECTIONS.some(
    (ending) =>
      long === short + ending ||
      // dance → danced/dancing
      (last === "e" && long === short.slice(0, -1) + ending) ||
      // run → running, hug → hugged (พยัญชนะซ้ำ)
      (/[bcdfgklmnprstvz]/.test(last) && long === short + last + ending) ||
      // cry → cries/cried, baby → babies
      (last === "y" && (long === short.slice(0, -1) + "ies" || long === short.slice(0, -1) + "ied")),
  );
}
/**
 * คำที่ได้ยินตำแหน่ง i เป็นรูปคำของคำเป้าหมาย (คำจริง ไม่ใช่ตัวแทนคำพ้องเสียง — where → wear แล้ว "wearing" ต้องไม่นับเป็น where,
 * sea → see แล้ว "seed" ต้องไม่นับเป็น sea) · cells → sells นับเป็นรูปคำของ sell
 */
function isFormOf(heard: Normalized, i: number, target: string): boolean {
  return isInflection(heard.spoken[i], target) || isInflection(heard.words[i], target);
}
/** รูปคำในประโยคหัก 0.15 × น้ำหนักคำ */
const INFLECTION_COST = 0.15;

function singleWordScore(heard: Normalized, { text: target, spoken }: Normalized): number {
  const heardWords = heard.words;
  if (heardWords.length === 1 && isFormOf(heard, 0, spoken[0])) return INFLECTION_SCORE;
  // คำเกินต้องเป็นคำเล็ก (ดูจากคำที่พูดจริง — "my mom" ได้ · "two mom"/"mom dad" = พูดเดาหลายคำ ไม่ได้)
  const extra = heard.spoken.filter((_, i) => heardWords[i] !== target);
  if (heardWords.length > 1 && extra.length <= MAX_EXTRA_WORDS && heardWords.includes(target) && extra.every((word) => FUNCTION_WORDS.has(word))) {
    return CONTAINS_SCORE;
  }
  // คนละคำ (แม้สะกดคล้าย เช่น tree/three, bandana/banana) — บอกความใกล้ได้ แต่ไม่ผ่าน
  return Math.min(NOT_SAME_WORD_MAX, similarity(heard.text, target) * 100);
}

/** เติม a/an/the เอง ("on the table" แทน "on table") ถูกไวยากรณ์กว่า → หักน้อยมาก */
const ARTICLES = new Set(["a", "an", "the"]);
const ARTICLE_INSERT_COST = 0.05;

/**
 * required = คำของการ์ด — ทุกคำนับเป็นคำเนื้อหา (ขาด particle ของ come in / put on / next to ไม่ผ่าน)
 * น้ำหนักคิดจากคำที่พูดจริง (target.spoken) — two/four เป็นคำเนื้อหา แม้เทียบด้วยตัวแทน to/for
 */
function wordScore(heard: Normalized, target: Normalized, required: ReadonlySet<string>): number {
  const h = heard.words;
  const t = target.words;
  const weights = t.map((word, j) =>
    FUNCTION_WORDS.has(target.spoken[j]) && !required.has(word) ? FUNCTION_WEIGHT : CONTENT_WEIGHT,
  );
  const missCost = (j: number) => weights[j] * (weights[j] === CONTENT_WEIGHT ? CONTENT_MISS_FACTOR : 1);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  const insertCost = (i: number) =>
    ARTICLES.has(h[i]) ? ARTICLE_INSERT_COST : FUNCTION_WORDS.has(heard.spoken[i]) ? FUNCTION_WEIGHT : INSERT_CONTENT_COST;
  const substituteCost = (i: number, j: number) => {
    if (h[i] === t[j]) return 0;
    if (isFormOf(heard, i, target.spoken[j])) return weights[j] * INFLECTION_COST;
    // คนละคำ = ผิดทั้งคำ (คำเนื้อหาหักหนัก)
    return missCost(j);
  };
  let previous = [0];
  for (let j = 1; j <= t.length; j++) previous[j] = previous[j - 1] + missCost(j - 1);
  for (let i = 1; i <= h.length; i++) {
    const current = [previous[0] + insertCost(i - 1)];
    for (let j = 1; j <= t.length; j++) {
      current[j] = Math.min(
        previous[j] + insertCost(i - 1),
        current[j - 1] + missCost(j - 1),
        previous[j - 1] + substituteCost(i - 1, j - 1),
      );
    }
    previous = current;
  }
  return Math.max(0, 1 - previous[t.length] / total) * 100;
}
function sentenceScore(heard: Normalized, target: Normalized, required: ReadonlySet<string>): number {
  const score = wordScore(heard, target, required);
  return missesRequired(heard, target, required) || flipsMeaning(heard, target) || changesMeaning(heard, target) ? Math.min(score, NOT_SAME_WORD_MAX) : score;
}

/**
 * คำสั้นที่กลับความหมายทั้งประโยค (13.3.3f2): on/in/up เป็นคำเล็กหักน้อย · เติม not หักแค่คำเกิน
 * → "Let's get off the bus." เคยได้ 92 ที่เทิร์น "Let's get on the bus." · ไม่ตรงกัน = ไม่ผ่าน
 */
const OPPOSITES: [string, string][] = [["on", "off"], ["in", "out"], ["up", "down"], ["open", "close"]];
/** never ปฏิเสธเหมือน not ("you will never succeed" ← "you will succeed" เคยได้ 83) */
const NEGATIONS = ["not", "never"];
/**
 * "no" ที่เติมเข้ามา = ปฏิเสธ ("I have no idea" ← "I have an idea!") (13.3.3j) · ตัด "no" ทิ้งไม่นับ ("Oh no, …" เป็นคำอุทาน)
 * · ดูคำที่ได้ยินจริง (spoken) เพราะ know → no ในคำพ้องเสียง ("I know the answer" ไม่ใช่ปฏิเสธ)
 */
const NO = "no";
function flipsMeaning(heardText: Normalized, targetText: Normalized, { allowDroppedNot = false } = {}): boolean {
  const heard = heardText.words;
  const target = targetText.words;
  const count = (words: readonly string[], word: string) => words.filter((w) => w === word).length;
  const heardNot = NEGATIONS.some((word) => heard.includes(word));
  const targetNot = NEGATIONS.some((word) => target.includes(word));
  if (heardNot !== targetNot && !(allowDroppedNot && targetNot)) return true;
  if (heardText.spoken.includes(NO) && !target.includes(NO) && !targetNot) return true;
  // นับจำนวน ("Breathe in and breathe out." ← "breathe out and breathe out" = in หาย out เกิน)
  return OPPOSITES.some(([a, b]) =>
    [[a, b], [b, a]].some(([want, other]) => count(heard, want) < count(target, want) && count(heard, other) > count(target, other)),
  );
}

/**
 * คำบอกเจ้าของเป็นคำเล็กหักน้อย → "your leg hurts" เคยได้ 87 ที่ "my leg hurts" · พูดเป็นเจ้าของคนอื่น = ไม่ผ่าน (13.6.3c2–c3)
 * · เทียบตามลำดับในประโยค ("your name is Max, what is my name" ≠ "My name is Max. What is your name?") · ตกหรือเติมคำไม่นับว่าสลับ
 * · "you are"/"they are" นับเป็น your/their (ระบบฟังสะกด you're/they're ได้ และฝั่งที่ได้ยินขยาย your/their)
 * · our = my: ของที่ใช้ร่วมกันพูดได้ทั้งสองแบบ ("near our house" / "near my house" · ผู้ใช้เลือก 13.6.3c4)
 * · แยกจาก OPPOSITES เพราะคำตอบอื่นของเทิร์นเดียวกันใช้คนละคำได้ ("I lost my card" / "Is this your card?")
 */
const OWNERS: Record<string, string> = { my: "my", our: "my", your: "your", his: "his", her: "her", their: "their" };
const OWNER_CONTRACTIONS: Record<string, string> = { you: "your", they: "their" };
function ownersOf({ spoken }: Normalized): string[] {
  return spoken.flatMap((word, i) => {
    if (Object.hasOwn(OWNERS, word)) return [OWNERS[word]];
    return OWNER_CONTRACTIONS[word] && spoken[i + 1] === "are" ? [OWNER_CONTRACTIONS[word]] : [];
  });
}
function swapsOwner(heardText: Normalized, targetText: Normalized): boolean {
  const heard = ownersOf(heardText);
  const target = ownersOf(targetText);
  // จำนวนคำที่ตรงกันตามลำดับ (longest common subsequence) น้อยกว่าฝั่งที่สั้นกว่า = มีตำแหน่งที่เป็นคนละเจ้าของ
  let previous = target.map(() => 0).concat(0);
  for (const owner of heard) {
    const current = [0];
    target.forEach((word, j) => current.push(owner === word ? previous[j] + 1 : Math.max(previous[j + 1], current[j])));
    previous = current;
  }
  return previous[target.length] < Math.min(heard.length, target.length);
}

/**
 * คำบอกตำแหน่ง/ทิศทางที่สลับแล้วคนละความหมาย ("under the cutting board" ← "on the cutting board" เคยได้ 88) (13.6.3d2)
 * · แยกจาก OPPOSITES เหมือนคำบอกเจ้าของ — เทียบทีละคำตอบ ไม่เทียบกับคำตอบหลัก · in/on/at แทนกันไม่นับ (เด็กสับสนกันง่าย และหลายวลีใช้ได้ทั้งคู่)
 */
const SWAPS: [string, string][] = [
  ["on", "under"], ["in", "under"], ["on", "behind"], ["in", "behind"], ["with", "without"], ["to", "from"], ["before", "after"],
];
function swapsPlace({ spoken: heard }: Normalized, { spoken: target }: Normalized): boolean {
  const lacks = (word: string) => heard.filter((w) => w === word).length < target.filter((w) => w === word).length;
  const adds = (word: string) => heard.filter((w) => w === word).length > target.filter((w) => w === word).length;
  return SWAPS.some(([a, b]) => (lacks(a) && adds(b)) || (lacks(b) && adds(a)));
}
/** พูดเป็นคนละเจ้าของ หรือคนละตำแหน่ง/ทิศทาง */
const changesMeaning = (heard: Normalized, target: Normalized) => swapsOwner(heard, target) || swapsPlace(heard, target);

/**
 * คำของการ์ดที่อยู่ในคำตอบ ต้องได้ยินครบ (ยอมรูปคำ s/ed/ing · คำประสมพูดติดกัน icecream) —
 * ไม่ครบ = ไม่ผ่านแม้ประโยคยาวจะได้คะแนนรวมสูง (13.2.1g) · คำการ์ดที่ไม่อยู่ในคำตอบ (ประโยคไม่ได้ใช้คำนั้น) ไม่นับ
 */
function missesRequired(heard: Normalized, target: Normalized, required: ReadonlySet<string>): boolean {
  const has = (text: Normalized, key: string) => text.words.some((word, i) => word === key || isFormOf(text, i, key));
  const inTarget = [...required].filter((key) => has(target, key));
  if (inTarget.length === 0) return false;
  if (inTarget.every((key) => has(heard, key))) return false;
  // พูดติดกัน (icecream, oneway) — เทียบด้วยคำจริง เพราะคำที่ติดกันไม่ผ่านตารางคำพ้องเสียง
  const joined = target.spoken.filter((_, i) => inTarget.some((key) => target.words[i] === key || isFormOf(target, i, key))).join("");
  return !heard.words.join("").includes(inTarget.join("")) && !(joined && heard.spoken.join("").includes(joined));
}

function pairScore(heard: Normalized, target: Normalized, required: ReadonlySet<string>): number {
  if (!heard.text || !target.text) return 0;
  if (heard.words.join("") === target.words.join("") || heard.spoken.join("") === target.spoken.join("")) return 100;
  return target.words.length > 1 ? sentenceScore(heard, target, required) : singleWordScore(heard, target);
}

/** ข้อความมีคำ/วลีนี้ครบทุกคำไหม (รูปคำ s/ed/ing และคำพ้องเสียงนับได้ · ลำดับ/คำคั่นไม่สน: "figure it out" มี figure out) — คำตอบอิสระ (13.7.0b) */
export function mentionsPhrase(text: string, phrase: string): boolean {
  const target = toNormalized(spokenWords(phrase));
  if (!target.text) return false;
  return heardVariants(text).some((heard) => !missesRequired(heard, target, new Set(target.words)));
}

export type SpeechMatch = {
  /** 0–100 (ปัดเป็นจำนวนเต็ม) */
  score: number;
  passed: boolean;
  /** ตัวเลือกที่ได้คะแนนสูงสุด (ไว้แสดง "ได้ยินว่า …") */
  heard: string;
  /** ลำดับใน accepted ที่ได้คะแนนสูงสุด (0 = คำตอบหลัก · −1 = ไม่ตรงอะไรเลย) — บทสนทนาใช้แนะนำคำตอบที่เป็นธรรมชาติกว่า (8.2) */
  matchedIndex: number;
};

/**
 * heard = ข้อความที่ระบบได้ยิน (ตัวแรก = มั่นใจสุด) · accepted = คำตอบที่ยอมรับ (ตัวแรก = คำตอบหลัก)
 * · required = คำ/วลีที่ต้องพูดครบทุกคำ (Two-Word Talk: คำของการ์ดในวลี)
 */
export function matchSpeech(
  heard: readonly string[],
  accepted: readonly string[],
  { threshold = SPEECH_PASS_THRESHOLD, required }: { threshold?: number; required?: string } = {},
): SpeechMatch {
  const targets = accepted
    .map((text, index) => ({ normalized: toNormalized(spokenWords(text)), index }))
    .filter((target) => target.normalized.text);
  const requiredWords = new Set(required ? normalizeSpeech(required).split(" ").filter(Boolean) : []);
  // คำตอบหลักเป็นประโยค → กลับความหมายกับคำตอบหลัก = ไม่ผ่าน แม้จะใกล้คำตอบสั้น ("out the toy box" ← "the toy box")
  // · คำตอบสั้นที่ตัด not ทิ้งได้ ("no salad" ← "I don't like salad") จึงไม่นับการไม่มี not
  const main = targets.find((target) => target.index === 0)?.normalized;
  // คำในคู่ตรงข้ามที่ไม่มีในคำตอบไหนเลย แต่คำคู่ของมันมี = กลับความหมาย
  // ("blow in the candles" ← "Blow candles!" / "blow out the candles") · "breathe in" อยู่ในคำตอบเอง → ไม่นับ
  const acceptedWords = new Set(targets.flatMap((target) => target.normalized.words));
  const flipsTurn = (words: readonly string[]) =>
    OPPOSITES.some(([a, b]) =>
      [[a, b], [b, a]].some(([said, other]) => words.includes(said) && !acceptedWords.has(said) && acceptedWords.has(other)),
    );
  let best: SpeechMatch = { score: 0, passed: false, heard: heard[0] ?? "", matchedIndex: -1 };
  for (const raw of heard) {
    for (const variant of heardVariants(raw)) {
      const flipsMain =
        flipsTurn(variant.words) ||
        (!!main && main.words.length > 1 && flipsMeaning(variant, main, { allowDroppedNot: true }));
      // คำตอบที่ใกล้ที่สุดเป็นคนละเจ้าของ/ตำแหน่ง = ไม่ผ่าน แม้ใกล้คำตอบสั้นที่ไม่บอกเจ้าของ ("your leg hurts" ← "my leg hurts" / "leg hurts")
      const swappedScore = Math.max(
        -1,
        ...targets.filter((target) => changesMeaning(variant, target.normalized)).map((target) => wordScore(variant, target.normalized, requiredWords)),
      );
      for (const target of targets) {
        const pair = pairScore(variant, target.normalized, requiredWords);
        const flips = flipsMain || (swappedScore >= 0 && wordScore(variant, target.normalized, requiredWords) <= swappedScore);
        // พูดตรงกับคำตอบที่ยอมรับทุกคำ = ผ่านเสมอ ("No, it's a dead end." · 13.6.1a) — เช็กกลับความหมายเฉพาะที่พูดไม่ตรง
        const score = Math.round(flips && pair < 100 ? Math.min(pair, NOT_SAME_WORD_MAX) : pair);
        if (score > best.score) best = { score, passed: score >= threshold, heard: raw, matchedIndex: target.index };
      }
    }
  }
  return best;
}
