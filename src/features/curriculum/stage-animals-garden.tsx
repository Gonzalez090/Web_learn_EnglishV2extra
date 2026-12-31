import { Art, Blush, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากสวนดอกไม้และบึง (Stage 4) — วาดหันซ้ายในกรอบของ Art */

export function PinkButterfly() {
  return (
    <Art>
      <path d="M-2 -4 Q-18 -52 -48 -42 Q-64 -14 -2 4Z" fill="#ff7eb6" />
      <path d="M2 -4 Q18 -52 48 -42 Q64 -14 2 4Z" fill="#ff7eb6" />
      <path d="M-2 2 Q-46 6 -36 34 Q-18 46 -2 10Z M2 2 Q46 6 36 34 Q18 46 2 10Z" fill="#a56be0" />
      <circle cx="-34" cy="-26" r="9" fill="#ffd1e6" />
      <circle cx="34" cy="-26" r="9" fill="#ffd1e6" />
      <circle cx="-24" cy="22" r="6" fill="#d9bdf7" />
      <circle cx="24" cy="22" r="6" fill="#d9bdf7" />
      <path d="M-2 -20 Q-6 -36 -14 -38 M2 -20 Q6 -36 14 -38" fill="none" className="stroke-[#4b3a5e] dark:stroke-[#a994c9]" strokeWidth="2.5" />
      <rect x="-5" y="-16" width="10" height="42" rx="5" className="fill-[#4b3a5e] dark:fill-[#a994c9]" />
      <circle cx="0" cy="-17" r="8" className="fill-[#4b3a5e] dark:fill-[#a994c9]" />
      <circle cx="-3" cy="-18" r="1.8" fill="#fff" />
      <circle cx="3" cy="-18" r="1.8" fill="#fff" />
    </Art>
  );
}

export function OrangeButterfly() {
  return (
    <Art>
      <path d="M-2 -4 Q-18 -52 -48 -42 Q-64 -14 -2 4Z" fill="#ffb13d" />
      <path d="M2 -4 Q18 -52 48 -42 Q64 -14 2 4Z" fill="#ffb13d" />
      <path d="M-2 2 Q-46 6 -36 34 Q-18 46 -2 10Z M2 2 Q46 6 36 34 Q18 46 2 10Z" fill="#a56be0" />
      <circle cx="-34" cy="-26" r="9" fill="#ffe6ad" />
      <circle cx="34" cy="-26" r="9" fill="#ffe6ad" />
      <circle cx="-24" cy="22" r="6" fill="#d9bdf7" />
      <circle cx="24" cy="22" r="6" fill="#d9bdf7" />
      <path d="M-2 -20 Q-6 -36 -14 -38 M2 -20 Q6 -36 14 -38" fill="none" className="stroke-[#4b3a5e] dark:stroke-[#a994c9]" strokeWidth="2.5" />
      <rect x="-5" y="-16" width="10" height="42" rx="5" className="fill-[#4b3a5e] dark:fill-[#a994c9]" />
      <circle cx="0" cy="-17" r="8" className="fill-[#4b3a5e] dark:fill-[#a994c9]" />
      <circle cx="-3" cy="-18" r="1.8" fill="#fff" />
      <circle cx="3" cy="-18" r="1.8" fill="#fff" />
    </Art>
  );
}

export function Bee() {
  return (
    <Art>
      <ellipse cx="2" cy="-28" rx="14" ry="22" fill="#e6f5ff" transform="rotate(-20 2 -28)" opacity="0.95" />
      <ellipse cx="24" cy="-24" rx="11" ry="18" fill="#d3ecfb" transform="rotate(20 24 -24)" />
      <path d="M44 4 L58 8 L44 13Z" fill="#3f3330" />
      <ellipse cx="8" cy="8" rx="38" ry="25" fill="#ffcf3d" />
      <path d="M2 -17 Q-4 8 2 33 Q9 34 14 33 Q8 8 14 -17 Q8 -18 2 -17Z M26 -14 Q20 8 26 30 Q33 27 37 23 Q31 8 37 -7 Q33 -11 26 -14Z" fill="#3f3330" />
      <path d="M-20 -12 Q-22 -30 -34 -30 M-10 -14 Q-10 -32 -18 -38" fill="none" stroke="#3f3330" strokeWidth="3" />
      <Eye x={-17} y={3} r={5} />
      <path d="M-25 14 q5 5 10 0" fill="none" stroke="#2b2a33" strokeWidth="2" />
      <Blush x={-8} y={14} />
    </Art>
  );
}

export function Ladybug() {
  return (
    <Art>
      <path d="M-26 6 L-40 0 M-24 20 L-40 26 M26 6 L40 0 M24 20 L40 26" fill="none" className="stroke-[#33303a] dark:stroke-[#9d98b0]" strokeWidth="4" />
      <path d="M-6 -28 Q-10 -42 -20 -42 M6 -28 Q10 -42 20 -42" fill="none" className="stroke-[#33303a] dark:stroke-[#9d98b0]" strokeWidth="3" />
      <circle cx="0" cy="-18" r="16" className="fill-[#33303a] dark:fill-[#6a657d]" />
      <ellipse cx="0" cy="12" rx="32" ry="30" fill="#ec4438" />
      <path d="M0 -17 V42" fill="none" stroke="#33303a" strokeWidth="3" />
      <circle cx="-15" cy="2" r="6" fill="#33303a" />
      <circle cx="15" cy="2" r="6" fill="#33303a" />
      <circle cx="-17" cy="22" r="6" fill="#33303a" />
      <circle cx="17" cy="22" r="6" fill="#33303a" />
      <circle cx="-7" cy="-22" r="4" fill="#fff" />
      <circle cx="7" cy="-22" r="4" fill="#fff" />
      <circle cx="-7" cy="-22" r="2" fill="#33303a" />
      <circle cx="7" cy="-22" r="2" fill="#33303a" />
    </Art>
  );
}

export function PondFrog() {
  return (
    <Art>
      <ellipse cx="0" cy="38" rx="69" ry="20" className="fill-[#7fcdec] dark:fill-[#1d4f6b]" />
      <ellipse cx="0" cy="39" rx="60" ry="15" className="fill-[#a9e0f7] dark:fill-[#26617f]" />
      <path d="M-64 36 A64 18 0 1 0 64 36 A64 18 0 0 0 20 21 L4 34 L-6 19 A64 18 0 0 0 -64 36Z" fill="#3d9a57" />
      <ellipse cx="-28" cy="28" rx="16" ry="13" fill="#4fa83f" />
      <ellipse cx="28" cy="28" rx="16" ry="13" fill="#4fa83f" />
      <path d="M-34 14 Q-34 -26 0 -26 Q34 -26 34 14 Q30 36 0 36 Q-30 36 -34 14Z" fill="#74c657" />
      <ellipse cx="0" cy="20" rx="21" ry="14" fill="#d8f3b4" />
      <circle cx="-18" cy="-27" r="13" fill="#74c657" />
      <circle cx="18" cy="-27" r="13" fill="#74c657" />
      <circle cx="-18" cy="-28" r="9" fill="#fff" />
      <circle cx="18" cy="-28" r="9" fill="#fff" />
      <Eye x={-17} y={-27} r={5.5} />
      <Eye x={17} y={-27} r={5.5} />
      <path d="M-17 -4 Q0 10 17 -4" fill="none" stroke="#2f6a2a" strokeWidth="3" />
      <Blush x={-25} y={-2} />
      <Blush x={25} y={-2} />
      <ellipse cx="-12" cy="38" rx="11" ry="5" fill="#74c657" />
      <ellipse cx="12" cy="38" rx="11" ry="5" fill="#74c657" />
    </Art>
  );
}
