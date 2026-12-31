import type { ComponentType, CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { BlueFish, Crab, Octopus, OrangeFish, SeaTurtle, YellowFish } from "./stage-animals";

/**
 * ฉากประจำ Stage + สัตว์ (6.9 — ผู้ใช้สั่ง 2026-12-31: แต่ละ Stage ฉากไม่ซ้ำ มีสัตว์ที่อยู่ในที่แบบนั้น)
 * Stage ที่ยังไม่มีฉากของตัวเอง → ใช้ฉากทะเลเดิมใน stage-map · เป็นภาพตกแต่งล้วน (aria-hidden, กดไม่ได้)
 * ตำแหน่งตายตัวตามลำดับบท (SSR/ทุกครั้งเหมือนกัน) และอยู่เฉพาะที่ว่าง ไม่ทับป้ายชื่อบท:
 * - บทที่วงอยู่กลางจอ (ทุก 4 บท) → ข้างซ้ายของวง ทุกขนาดจอ
 * - บทอื่น → ฝั่งตรงข้ามป้าย เฉพาะแผนที่กว้าง ≥ 34rem · จอแคบ → ตัวเล็กในช่องระหว่างแถว (ซ่อนเมื่อแคบกว่า 17rem เพราะป้ายสูง · เว้นแถวติดบทถัดไป เพราะกล่อง "เริ่มเรียน" สูง)
 */

type Decor = { Art: ComponentType; /** rem */ width: number };

export type StageScene = {
  /** สีพื้นของแผนที่ (ใช้ตอนกำลังโหลดด้วย) */
  ground: string;
  Horizon: ComponentType;
  /** วนตามลำดับบท · ตัวที่ 1, 5, 9, 13 อยู่ข้างวงกลางจอ (จอมือถือเห็นตัวเหล่านี้) */
  decor: Decor[];
  /** ตัวเล็กระหว่างแถวบนจอแคบ */
  small: ComponentType[];
};

/** ความสูงของขอบฟ้าที่เพิ่มเหนือบทแรก (rem) */
export const HORIZON = 10;

const DRIFT = "animate-map-drift motion-reduce:animate-none";
const BOB = "animate-map-bob motion-reduce:animate-none";

function Place({ style, className, children }: { style: CSSProperties; className?: string; children: ReactNode }) {
  return (
    <span className={cn("absolute block", className)} style={style}>
      {children}
    </span>
  );
}

export function SceneScenery({
  scene,
  count,
  currentIndex,
  x: xOf,
  y: yOf,
}: {
  scene: StageScene;
  count: number;
  currentIndex: number;
  x: (index: number) => number;
  y: (index: number) => number;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 @container">
      <scene.Horizon />
      {Array.from({ length: count }, (_, index) => {
        const { Art, width } = scene.decor[index % scene.decor.length];
        const Small = scene.small[Math.floor(index / 4) % scene.small.length];
        const x = xOf(index);
        const y = yOf(index);
        const centered = x === 50;
        const onLeft = centered || x > 50;
        // อีกฝั่งของป้าย: วงห่างขอบไม่เกิน 32% + ป้ายกว้างสุด 17.75rem → ที่เหลือ 68% - 17.75rem (เว้นขอบ 4%)
        // กลางจอ: กว้างไม่เกินที่ว่างซ้ายของเกาะ (เกาะบทถัดไปกว้างครึ่งละ ~4.4rem)
        const style: CSSProperties = centered
          ? { left: "calc(25% - 2.25rem)", top: `${y + 0.5}rem`, width: `min(${width}rem, calc(50% - 4.75rem))` }
          : { [onLeft ? "left" : "right"]: "4%", top: `${y + 0.5}rem`, width: `min(${width}rem, calc(64% - 18rem))` };
        const delay = { animationDelay: `${-(index % 5) * 0.7}s` };
        return (
          <span key={index}>
            <Place style={style} className={cn("-translate-y-1/2", centered ? "-translate-x-1/2" : "hidden @min-[34rem]:block")}>
              <span className={cn("block", index % 2 ? DRIFT : BOB)} style={delay}>
                <span className={cn("block dark:brightness-90", onLeft && "-scale-x-100")}>
                  <Art />
                </span>
              </span>
            </Place>
            {index % 4 === 2 && index !== currentIndex && index + 1 !== currentIndex && (
              <Place
                style={{ left: onLeft ? "12%" : "86%", top: `${y + 3.75}rem`, width: "2.5rem" }}
                className="hidden -translate-x-1/2 -translate-y-1/2 @min-[17rem]:block @min-[34rem]:hidden"
              >
                <span className={cn("block", DRIFT)} style={delay}>
                  <span className={cn("block dark:brightness-90", onLeft && "-scale-x-100")}>
                    <Small />
                  </span>
                </span>
              </Place>
            )}
          </span>
        );
      })}
    </div>
  );
}

// ---------- ทะเล (Stage 1) ----------

function Cloud() {
  return (
    <svg viewBox="-32 -26 70 42" className="block w-full fill-white dark:fill-[#6d88a6]">
      <ellipse cx="0" cy="0" rx="30" ry="14" />
      <ellipse cx="18" cy="-9" rx="19" ry="15" />
      <ellipse cx="-14" cy="-6" rx="15" ry="12" />
    </svg>
  );
}

function SeaHorizon() {
  return (
    <>
      <Place style={{ left: 0, top: 0, width: "100%", height: `${HORIZON}rem` }} className="bg-[#dff4ff] dark:bg-[#0c1f33]">
        <Place style={{ left: "84%", top: "1.75rem", width: "4.25rem", height: "4.25rem" }} className="-translate-x-1/2 rounded-full bg-[#ffd65c] dark:bg-[#f3e3b0]">
          {null}
        </Place>
        <Place style={{ left: "10%", top: "2rem", width: "5.5rem" }} className={DRIFT}>
          <Cloud />
        </Place>
        <Place style={{ left: "50%", top: "1.5rem", width: "3.75rem" }} className={DRIFT}>
          <Cloud />
        </Place>
        {/* ผิวน้ำโค้ง */}
        <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="absolute -bottom-px left-0 h-3 w-full fill-[#a9def5] dark:fill-[#12304a]">
          <path d="M0 10 Q50 -8 100 10Z" />
        </svg>
      </Place>
      <Place style={{ left: "29%", top: "5.25rem", width: "7.25rem" }} className="-translate-x-1/2">
        <svg viewBox="-58 -72 116 86" className="block w-full">
          <ellipse cx="0" cy="2" rx="58" ry="12" className="fill-[#f4e1ae] dark:fill-[#6b5a35]" />
          <path d="M-6 -2 Q-3 -24 3 -48" stroke="#9a6b3f" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path
            d="M3 -48 Q-19 -64 -34 -42 Q-14 -50 3 -48Z M3 -48 Q25 -64 40 -42 Q20 -50 3 -48Z M3 -48 Q-15 -76 -28 -68 Q-10 -62 3 -48Z M3 -48 Q21 -76 34 -68 Q16 -62 3 -48Z"
            className="fill-[#3fa968] dark:fill-[#2f7d4e]"
          />
        </svg>
      </Place>
      <Place style={{ left: "64%", top: "6.25rem", width: "3.25rem" }} className={DRIFT}>
        <svg viewBox="-26 -48 52 62" className="block w-full">
          <path d="M-26 0 h52 l-9 13 h-34Z" fill="#c9844e" />
          <path d="M0 -3 V-48 L26 -10Z" className="fill-white dark:fill-[#d5deea]" />
          <path d="M-3 -3 V-38 L-21 -9Z" fill="#ffd36e" />
        </svg>
      </Place>
    </>
  );
}

function Coral() {
  return (
    <svg viewBox="-28 -40 56 44" className="block w-full" fill="none" stroke="#ff8d8d" strokeWidth="7" strokeLinecap="round">
      <path d="M0 0 V-30 M0 -8 Q-16 -10 -15 -26 M0 -14 Q14 -16 14 -34 M-15 -18 L-22 -24" />
    </svg>
  );
}

function Seaweed() {
  return (
    <svg viewBox="-20 -46 40 50" className="block w-full" fill="none" stroke="#3aa389" strokeWidth="6" strokeLinecap="round">
      <path d="M-8 0 q-8 -12 0 -22 t0 -20 M6 0 q8 -10 0 -18 t0 -16" />
    </svg>
  );
}

const sea: StageScene = {
  ground: "bg-[#a9def5] dark:bg-[#12304a]",
  Horizon: SeaHorizon,
  decor: [
    { Art: SeaTurtle, width: 8.5 },
    { Art: OrangeFish, width: 7 },
    { Art: Octopus, width: 7.5 },
    { Art: Crab, width: 6.5 },
    { Art: BlueFish, width: 8 },
    { Art: Coral, width: 3.25 },
    { Art: YellowFish, width: 5 },
    { Art: Seaweed, width: 2.5 },
    { Art: Octopus, width: 7.5 },
    { Art: BlueFish, width: 6.5 },
    { Art: SeaTurtle, width: 7.5 },
    { Art: Coral, width: 3.25 },
    { Art: Crab, width: 7.5 },
    { Art: YellowFish, width: 5.5 },
    { Art: Seaweed, width: 2.75 },
    { Art: OrangeFish, width: 6 },
  ],
  small: [YellowFish, OrangeFish, BlueFish],
};

/** ฉากตาม stage slug — Stage ที่ไม่มีในนี้ใช้ฉากทะเลเดิม */
export const STAGE_SCENES: Partial<Record<string, StageScene>> = {
  "01-baby": sea,
};
