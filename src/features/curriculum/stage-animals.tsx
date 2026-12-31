import type { ReactNode } from "react";

/**
 * ตัวละครสัตว์ในฉากของแผนที่ Stage (6.9 — แบบที่ผู้ใช้เลือกจากภาพตัวอย่าง 2026-12-31: ภาพวาดแบนเรียบ)
 * ทุกตัววาดหันซ้ายในกรอบ -70..70 × -62..62 · เป็นภาพตกแต่ง (ตัวครอบเป็น aria-hidden) · กลับด้านด้วย CSS ใน stage-scenery
 */

const INK = "#2b2a33";

function Art({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="-70 -62 140 124" className="block h-auto w-full overflow-visible" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function Eye({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill={INK} />
      <circle cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.36} fill="#fff" />
    </>
  );
}

const FISH_COLORS = {
  orange: { body: "#ff8a3d", stripe: "#fff3e0", fin: "#e56a1c" },
  blue: { body: "#5b8def", stripe: "#e6efff", fin: "#3b6bd0" },
  yellow: { body: "#ffd23f", stripe: "#fff7d6", fin: "#e0a816" },
};

function Fish({ color }: { color: keyof typeof FISH_COLORS }) {
  const { body, stripe, fin } = FISH_COLORS[color];
  return (
    <Art>
      <path d="M28 0 L62 -26 Q54 0 62 26Z M-12 -24 Q6 -48 26 -20Z M-4 24 Q8 42 20 20Z" fill={fin} />
      <ellipse cx="-4" cy="0" rx="44" ry="29" fill={body} />
      <path d="M-14 -28 Q-4 0 -14 28 Q-2 31 4 28 Q14 0 4 -28 Q-4 -31 -14 -28Z M22 -23 Q30 0 22 23 Q30 18 33 13 Q38 0 33 -13 Q30 -18 22 -23Z" fill={stripe} />
      <path d="M4 4 Q20 0 18 14 Q8 18 4 4Z" fill={fin} />
      <Eye x={-29} y={-6} r={5} />
      <path d="M-44 8 q6 5 11 1" fill="none" stroke={INK} strokeWidth="2" />
    </Art>
  );
}

export const OrangeFish = () => <Fish color="orange" />;
export const BlueFish = () => <Fish color="blue" />;
export const YellowFish = () => <Fish color="yellow" />;

export function SeaTurtle() {
  return (
    <Art>
      <path d="M-24 14 Q-44 44 -58 44 Q-54 22 -36 4Z M22 14 Q38 40 50 38 Q48 20 34 6Z M38 4 L60 10 L42 14Z" fill="#5fb67a" />
      <ellipse cx="-50" cy="-4" rx="17" ry="14" fill="#79cc90" />
      <ellipse cx="0" cy="0" rx="43" ry="29" fill="#2f8a5b" />
      <path d="M-43 4 Q0 44 43 4 Q36 30 0 30 Q-36 30 -43 4Z" fill="#f2dfa0" />
      <path d="M-10 -20 L10 -20 L17 -4 L8 9 L-8 9 L-17 -4Z" fill="#58b27c" />
      <path d="M-17 -4 L-38 -2 M17 -4 L38 -2 M-10 -20 L-16 -26 M10 -20 L16 -26 M-8 9 L-14 19 M8 9 L14 19" fill="none" stroke="#58b27c" strokeWidth="3" />
      <Eye x={-55} y={-7} r={4} />
      <path d="M-62 2 q4 4 8 0" fill="none" stroke={INK} strokeWidth="2" />
    </Art>
  );
}

export function Octopus() {
  return (
    <Art>
      <g fill="none" strokeWidth="11">
        <path d="M-24 14 Q-37 34 -42 40 q-8 8 -12 -3 M-5 14 Q-8 34 -9 40 q-8 8 -12 -3 M14 14 Q22 34 25 40 q8 8 12 -3" stroke="#a24fc9" />
        <path d="M-14 14 Q-22 34 -25 40 q-8 8 -12 -3 M5 14 Q8 34 9 40 q8 8 12 -3 M24 14 Q37 34 42 40 q8 8 12 -3" stroke="#b565d8" />
      </g>
      <path d="M-36 8 Q-42 -54 0 -54 Q42 -54 36 8 Q30 26 0 26 Q-30 26 -36 8Z" fill="#c57ce6" />
      <ellipse cx="-18" cy="-36" rx="7" ry="5" fill="#dfaef5" />
      <ellipse cx="-6" cy="-43" rx="3.5" ry="2.6" fill="#dfaef5" />
      <Eye x={-13} y={-8} r={6} />
      <Eye x={13} y={-8} r={6} />
      <path d="M-6 3 q6 6 12 0" fill="none" stroke={INK} strokeWidth="2" />
      <ellipse cx="-24" cy="3" rx="5" ry="3.2" fill="#ff8fc0" opacity=".7" />
      <ellipse cx="24" cy="3" rx="5" ry="3.2" fill="#ff8fc0" opacity=".7" />
    </Art>
  );
}

export function Crab() {
  return (
    <Art>
      <g fill="none" stroke="#d9442f">
        <path d="M-26 16 L-46 26 L-50 38 M-22 22 L-36 36 L-38 46 M26 16 L46 26 L50 38 M22 22 L36 36 L38 46" strokeWidth="5" />
        <path d="M-30 0 Q-50 -6 -46 -22 M30 0 Q50 -6 46 -22" strokeWidth="7" />
        <path d="M-11 -12 V-28 M11 -12 V-28" strokeWidth="4" />
      </g>
      <path d="M-46 -18 Q-66 -26 -58 -48 L-48 -36 L-42 -50 Q-28 -30 -46 -18Z M46 -18 Q66 -26 58 -48 L48 -36 L42 -50 Q28 -30 46 -18Z" fill="#f2604a" />
      <ellipse cx="0" cy="6" rx="36" ry="23" fill="#f2604a" />
      <ellipse cx="0" cy="15" rx="24" ry="10" fill="#ff8d75" />
      <circle cx="-11" cy="-30" r="8" fill="#fff" />
      <circle cx="11" cy="-30" r="8" fill="#fff" />
      <Eye x={-10} y={-29} r={4.2} />
      <Eye x={10} y={-29} r={4.2} />
      <path d="M-6 4 q6 6 12 0" fill="none" stroke={INK} strokeWidth="2" />
    </Art>
  );
}
