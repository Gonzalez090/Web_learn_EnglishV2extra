import type { ComponentType, CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** ชิ้นส่วนที่ทุกฉากของแผนที่ Stage ใช้ร่วมกัน (6.9) — ภาพตกแต่งล้วน ตัวครอบใน stage-scenery เป็น aria-hidden */

type Decor = {
  Art: ComponentType;
  /** กว้างสุด (rem) */
  width: number;
  /** ต้นไม้/ก้อนฟาง ฯลฯ — ไม่ขยับ */
  still?: boolean;
};

export type StageScene = {
  /** สีพื้นของแผนที่ (ใช้ตอนกำลังโหลดด้วย) */
  ground: string;
  /** แท่นของวงบท: เงา / ขอบ / ด้านบน / ด้านบนของบทที่ล็อก (class สีพื้น) */
  pad: { shadow: string; rim: string; top: string; topLocked: string };
  /** สีขอบของจุดทางที่ยังไม่เรียน (class stroke) */
  dotEdge: string;
  Horizon: ComponentType;
  /** ลายพื้นเล็กๆ ทุกแถว เช่น คลื่น กอหญ้า */
  Texture: ComponentType;
  /** ลายพื้นอยู่ใต้ตัวสัตว์ได้ (คลื่น) · ไม่ใส่ = ซ่อนในแถวที่มีสัตว์ฝั่งเดียวกัน (จอแคบ = แถวที่มีตัวเล็ก) */
  textureUnderAnimals?: boolean;
  /** วนตามลำดับบท · ตัวที่ 1, 5, 9, 13 อยู่ข้างวงกลางจอ (จอมือถือเห็นตัวเหล่านี้) */
  decor: Decor[];
  /** ตัวเล็กระหว่างแถวบนจอแคบ */
  small: ComponentType[];
};

/** ความสูงของขอบฟ้าที่เพิ่มเหนือบทแรก (rem) */
export const HORIZON = 10;

export const DRIFT = "animate-map-drift motion-reduce:animate-none";
export const BOB = "animate-map-bob motion-reduce:animate-none";

const INK = "#2b2a33";

/** กรอบวาดสัตว์: -70..70 × -62..62 หันซ้าย (กลับด้านด้วย CSS ใน stage-scenery) */
export function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="-70 -62 140 124" className="block h-auto w-full overflow-visible" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function Eye({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.36} fill="#fff" />
    </>
  );
}

export function Blush({ x, y, color = "#ff9d9d" }: { x: number; y: number; color?: string }) {
  return <ellipse cx={x} cy={y} rx="5" ry="3.2" fill={color} opacity=".7" />;
}

export function Place({ style, className, children }: { style: CSSProperties; className?: string; children?: ReactNode }) {
  return (
    <span className={cn("absolute block", className)} style={style}>
      {children}
    </span>
  );
}

/** ท้องฟ้า + เส้นขอบพื้นโค้ง (ground = class fill สีเดียวกับพื้นแผนที่) */
export function Sky({ className, ground, children }: { className: string; ground: string; children?: ReactNode }) {
  return (
    <Place style={{ left: 0, top: 0, width: "100%", height: `${HORIZON}rem` }} className={cn("overflow-hidden", className)}>
      {children}
      <svg viewBox="0 0 100 10" preserveAspectRatio="none" className={cn("absolute -bottom-px left-0 h-3 w-full", ground)}>
        <path d="M0 10 Q50 -8 100 10Z" />
      </svg>
    </Place>
  );
}

export function Cloud({ left, top, width }: { left: string; top: string; width: string }) {
  return (
    <Place style={{ left, top, width }} className={DRIFT}>
      <svg viewBox="-32 -26 70 42" className="block w-full fill-white dark:fill-[#6d88a6]">
        <ellipse cx="0" cy="0" rx="30" ry="14" />
        <ellipse cx="18" cy="-9" rx="19" ry="15" />
        <ellipse cx="-14" cy="-6" rx="15" ry="12" />
      </svg>
    </Place>
  );
}

export function Tree() {
  return (
    <svg viewBox="-34 -74 68 76" className="block h-auto w-full">
      <rect x="-5" y="-26" width="10" height="28" rx="3" fill="#8a5a34" />
      <ellipse cx="0" cy="-46" rx="26" ry="26" className="fill-[#3f9a59] dark:fill-[#2c7042]" />
      <path
        d="M-31 -36 a17 16 0 1 0 34 0 a17 16 0 1 0 -34 0Z M-4 -38 a18 17 0 1 0 36 0 a18 17 0 1 0 -36 0Z M-18 -54 a18 16 0 1 0 36 0 a18 16 0 1 0 -36 0Z"
        className="fill-[#4fae67] dark:fill-[#35834e]"
      />
    </svg>
  );
}

/** snowy = มีหิมะบนยอด */
export function Pine({ snowy = false }: { snowy?: boolean }) {
  return (
    <svg viewBox="-28 -74 56 76" className="block h-auto w-full">
      <rect x="-4" y="-10" width="8" height="12" fill="#7b5232" />
      <path d="M-26 -8 L0 -44 L26 -8Z" className="fill-[#267a50] dark:fill-[#1d5c3d]" />
      <path d="M-21 -26 L0 -58 L21 -26Z M-15 -44 L0 -72 L15 -44Z" className="fill-[#2f8a5c] dark:fill-[#246b48]" />
      {snowy && <path d="M-15 -44 L0 -72 L15 -44 Q8 -50 4 -45 Q0 -52 -5 -45 Q-9 -50 -15 -44Z M-13 -8 q6 -7 13 0Z M4 -26 q6 -7 13 0Z" className="fill-white dark:fill-[#c3d4e4]" />}
    </svg>
  );
}

/** ดอกไม้ (c = สีกลีบ) */
export function Flower({ c }: { c: string }) {
  return (
    <svg viewBox="-17 -46 34 48" className="block h-auto w-full">
      <path d="M0 0 V-22" stroke="#3d9a57" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M0 -6 q10 -10 14 -4 q-4 8 -14 6z" fill="#3d9a57" />
      {[
        [0, -36],
        [7.6, -30.5],
        [4.7, -21.5],
        [-4.7, -21.5],
        [-7.6, -30.5],
      ].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="6.5" fill={c} />
      ))}
      <circle cx="0" cy="-28" r="5" fill="#ffd84d" />
    </svg>
  );
}

/** กอหญ้า (className = สี stroke) */
export function Tuft({ className }: { className: string }) {
  return (
    <svg width="24" height="16" viewBox="-6 -15 20 17" className={className} fill="none" strokeWidth="3" strokeLinecap="round">
      <path d="M0 0 l-5 -10 M4 0 v-13 M8 0 l5 -10" />
    </svg>
  );
}
