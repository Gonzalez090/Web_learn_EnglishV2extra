import "server-only";

import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";

import { z } from "zod";

import { writeFileAtomic } from "@/lib/atomic-write.server";

import { TTS_PROVIDERS, type TtsProviderId } from "./tts-provider";

/**
 * ยอดตัวอักษรที่ส่งให้ TTS สะสมต่อเดือน (รวมทุกครั้งที่รัน scripts/generate-audio.ts) — เทียบกับ TTS_MONTHLY_CHAR_LIMIT
 * เก็บใน .cache/tts-usage.json (ไม่ขึ้น Git) → นับเฉพาะเครื่องนี้ · ยอดจริงดูที่ Google Cloud Billing
 * เดือนนับตามเวลาแปซิฟิก (Google คิดโควตารายเดือนตามเวลา US Pacific)
 */

const usageFileSchema = z.record(
  z.string().regex(/^\d{4}-\d{2}$/),
  z.partialRecord(z.enum(TTS_PROVIDERS), z.number().int().nonnegative()),
);
export type UsageFile = z.infer<typeof usageFileSchema>;

/** 2026-12 (เดือนตามเวลาแปซิฟิก) */
export function usageMonthKey(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Los_Angeles", year: "numeric", month: "2-digit" }).formatToParts(date);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}`;
}

export function createTtsUsageStore(file: string) {
  async function read(): Promise<UsageFile> {
    try {
      return usageFileSchema.parse(JSON.parse(await readFile(file, "utf-8")));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return {};
      throw error;
    }
  }

  return {
    read,
    async usedThisMonth(provider: TtsProviderId, date: Date = new Date()): Promise<number> {
      return (await read())[usageMonthKey(date)]?.[provider] ?? 0;
    },
    /** บวกยอด (เรียกหลังสร้างแต่ละไฟล์สำเร็จ — หยุดกลางคันยอดก็ยังถูก) · ทำทีละคำขอต่อไฟล์ (เรียกพร้อมกันไม่ทับกัน) */
    add(provider: TtsProviderId, chars: number, date: Date = new Date()): Promise<number> {
      const key = path.resolve(file);
      const run = (queues.get(key) ?? Promise.resolve()).then(async () => {
        const usage = await read();
        const month = usageMonthKey(date);
        const total = (usage[month]?.[provider] ?? 0) + chars;
        usage[month] = { ...usage[month], [provider]: total };
        await mkdir(path.dirname(file), { recursive: true });
        await writeFileAtomic(file, `${JSON.stringify(usage, null, 2)}\n`);
        return total;
      });
      queues.set(
        key,
        run.catch(() => undefined),
      );
      return run;
    },
  };
}

/** คิวต่อ 1 ไฟล์ — store ทุกตัวที่ชี้ไฟล์เดียวกันรอคิวเดียวกัน */
const queues = new Map<string, Promise<unknown>>();

export const ttsUsageStore = createTtsUsageStore(path.join(process.cwd(), ".cache", "tts-usage.json"));
