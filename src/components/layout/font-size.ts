/**
 * ขนาดตัวอักษรทั้งเว็บ (spec หลักการใช้งาน ข้อ 4: เล็ก/กลาง/ใหญ่ · เก็บใน localStorage ต่ออุปกรณ์)
 * ปรับ font-size ของ <html> → ทุกอย่างที่ใช้ rem (ตัวอักษร ปุ่ม ระยะห่าง) ขยายตาม · CSS อยู่ใน globals.css (html[data-font-size])
 * เล็ก = 16px (ขนาดเดิมของเว็บ — ต่ำกว่านี้ไม่ได้เพราะเนื้อหาต้อง ≥ 16px) · กลาง 18px · ใหญ่ 20px
 * ตั้งค่าก่อนวาดหน้าด้วย FONT_SIZE_INIT_SCRIPT ใน <head> (ไม่กระพริบจากขนาดเดิม)
 */

export const FONT_SIZES = ["small", "medium", "large"] as const;
export type FontSize = (typeof FONT_SIZES)[number];
export const DEFAULT_FONT_SIZE: FontSize = "small";

const STORAGE_KEY = "wle.fontSize.v1";
const CHANGE_EVENT = "wle:font-size-change";

function isFontSize(value: unknown): value is FontSize {
  return typeof value === "string" && (FONT_SIZES as readonly string[]).includes(value);
}

/** สคริปต์ inline ใน <head> — รันก่อน React (CSP อนุญาต 'unsafe-inline' อยู่แล้ว ดู lib/security-headers.ts) */
export const FONT_SIZE_INIT_SCRIPT = `try{var v=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});if(v==="medium"||v==="large")document.documentElement.dataset.fontSize=v}catch(e){}`;

export function readFontSize(): FontSize {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return isFontSize(value) ? value : DEFAULT_FONT_SIZE;
  } catch {
    return DEFAULT_FONT_SIZE; // โหมดส่วนตัวบางเบราว์เซอร์เข้าถึง localStorage ไม่ได้
  }
}

/** ตั้งขนาดตัวอักษรที่บันทึกไว้ให้ <html> อีกครั้ง (FontSizeSync — หน้าที่ React วาด <html> ใหม่ฝั่ง client เช่นหน้า 404 ทำให้ค่าที่สคริปต์ตั้งไว้หาย) */
export function applyStoredFontSize(): void {
  applyToDocument(readFontSize());
}

function applyToDocument(size: FontSize): void {
  const root = document.documentElement;
  if (size === DEFAULT_FONT_SIZE) delete root.dataset.fontSize;
  else root.dataset.fontSize = size;
}

export function setFontSize(size: FontSize): void {
  applyToDocument(size);
  try {
    window.localStorage.setItem(STORAGE_KEY, size);
  } catch {
    // บันทึกไม่ได้ — ยังใช้ได้ในหน้านี้
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** ใช้กับ useSyncExternalStore: เปลี่ยนในแท็บนี้ หรือแท็บอื่น (storage event) */
export function subscribeFontSize(onChange: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    applyToDocument(readFontSize());
    onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}
