import { Art, Blush, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากฟาร์ม (Stage 2) — วาดหันซ้ายในกรอบของ Art */

export function Cow() {
  return (
    <Art>
      <path d="M50 -14 Q62 0 56 20" fill="none" stroke="#cbbfae" strokeWidth="4" />
      <path d="M52 18 l9 -1 l-3 12 z" fill="#4a3a34" />
      <rect x="-22" y="20" width="12" height="32" rx="4.6" fill="#e8e0d4" />
      <rect x="-22" y="45" width="12" height="7" rx="3" fill="#4a3a34" />
      <rect x="36" y="20" width="12" height="32" rx="4.6" fill="#e8e0d4" />
      <rect x="36" y="45" width="12" height="7" rx="3" fill="#4a3a34" />
      <rect x="-8" y="22" width="12" height="32" rx="4.6" fill="#fff" />
      <rect x="-8" y="47" width="12" height="7" rx="3" fill="#4a3a34" />
      <rect x="22" y="22" width="12" height="32" rx="4.6" fill="#fff" />
      <rect x="22" y="47" width="12" height="7" rx="3" fill="#4a3a34" />
      <ellipse cx="24" cy="27" rx="10" ry="8" fill="#f7a8bd" />
      <rect x="-26" y="-22" width="78" height="50" rx="22" fill="#fff" />
      <path d="M2 -22 Q24 -26 26 -10 Q18 6 4 -2 Q-6 -12 2 -22Z M52 -4 Q32 -6 34 12 Q42 24 52 10Z M-10 28 Q-4 10 10 18 Q16 28 -10 28Z" fill="#4a3a34" />
      <path d="M-46 -42 q-6 -8 0 -14 M-22 -42 q6 -8 0 -14" fill="none" stroke="#e0b872" strokeWidth="5" />
      <ellipse cx="-58" cy="-32" rx="11" ry="6" fill="#4a3a34" transform="rotate(20 -58 -32)" />
      <ellipse cx="-10" cy="-32" rx="11" ry="6" fill="#fff" transform="rotate(-20 -10 -32)" />
      <rect x="-54" y="-46" width="40" height="46" rx="18" fill="#fff" />
      <path d="M-54 -28 Q-54 -46 -36 -46 Q-34 -28 -44 -20 Q-54 -18 -54 -28Z" fill="#4a3a34" />
      <ellipse cx="-34" cy="-4" rx="21" ry="13" fill="#f9bccb" />
      <ellipse cx="-41" cy="-5" rx="2.6" ry="3.6" fill="#b85a76" />
      <ellipse cx="-27" cy="-5" rx="2.6" ry="3.6" fill="#b85a76" />
      <Eye x={-25} y={-25} r={4.2} />
      <circle cx="-43" cy="-25" r="5.4" fill="#fff" />
      <Eye x={-43} y={-25} r={4.2} />
    </Art>
  );
}

export function Chicken() {
  return (
    <Art>
      <path d="M-6 32 V48 M10 32 V48 M-13 50 L-6 47 L0 50 M3 50 L10 47 L16 50" fill="none" stroke="#ef9a2d" strokeWidth="4" />
      <path d="M20 0 Q54 -40 56 -10 Q58 26 26 30Z" fill="#e9e2d3" />
      <path d="M-40 -20 Q-30 -20 -20 0 Q10 2 40 -4 Q42 36 4 38 Q-34 38 -38 6Z" fill="#fffaf0" />
      <circle cx="-24" cy="-22" r="18" fill="#fffaf0" />
      <path d="M-36 -36 Q-38 -52 -28 -46 Q-24 -58 -17 -47 Q-6 -52 -11 -36Z" fill="#e8453c" />
      <path d="M-41 -22 L-56 -16 L-40 -12Z" fill="#f5a62f" />
      <ellipse cx="-38" cy="-6" rx="5" ry="7" fill="#e8453c" />
      <path d="M0 4 Q30 2 28 16 Q14 30 0 20Z" fill="#e9e2d3" />
      <Eye x={-29} y={-24} r={4} />
    </Art>
  );
}

export function Chick() {
  return (
    <Art>
      <path d="M-6 26 V38 M8 26 V38" fill="none" stroke="#ef9a2d" strokeWidth="4" />
      <ellipse cx="2" cy="8" rx="28" ry="24" fill="#ffd84d" />
      <circle cx="-10" cy="-16" r="20" fill="#ffd84d" />
      <path d="M-29 -15 L-42 -10 L-28 -6Z" fill="#f59432" />
      <path d="M6 4 Q26 2 22 14 Q12 22 6 4Z" fill="#f3bf2c" />
      <Eye x={-16} y={-19} r={4.2} />
      <Blush x={-12} y={-8} />
    </Art>
  );
}

export function Pig() {
  return (
    <Art>
      <path d="M44 0 q14 -4 10 -13 q-9 -5 -8 5" fill="none" stroke="#ee8aa6" strokeWidth="4" />
      <rect x="-30" y="22" width="12" height="24" rx="4.6" fill="#ee8aa6" />
      <rect x="-30" y="39" width="12" height="7" rx="3" fill="#b85a76" />
      <rect x="24" y="22" width="12" height="24" rx="4.6" fill="#ee8aa6" />
      <rect x="24" y="39" width="12" height="7" rx="3" fill="#b85a76" />
      <rect x="-14" y="24" width="12" height="24" rx="4.6" fill="#f7a8bd" />
      <rect x="-14" y="41" width="12" height="7" rx="3" fill="#b85a76" />
      <rect x="10" y="24" width="12" height="24" rx="4.6" fill="#f7a8bd" />
      <rect x="10" y="41" width="12" height="7" rx="3" fill="#b85a76" />
      <ellipse cx="6" cy="6" rx="42" ry="28" fill="#f9b4c7" />
      <path d="M-50 -24 L-54 -42 L-36 -34Z M-14 -24 L-10 -42 L-28 -34Z" fill="#ee8aa6" />
      <circle cx="-32" cy="-10" r="25" fill="#f9b4c7" />
      <ellipse cx="-34" cy="-2" rx="12" ry="9" fill="#ee8aa6" />
      <ellipse cx="-38" cy="-2" rx="2.4" ry="3.6" fill="#b85a76" />
      <ellipse cx="-30" cy="-2" rx="2.4" ry="3.6" fill="#b85a76" />
      <Eye x={-44} y={-15} r={4} />
      <Eye x={-22} y={-15} r={4} />
      <Blush x={-15} y={-4} color="#ff7f9f" />
    </Art>
  );
}

export function PondDuck() {
  return (
    <Art>
      <ellipse cx="0" cy="40" rx="69" ry="20" className="fill-[#7fcdec] dark:fill-[#1d4f6b]" />
      <ellipse cx="0" cy="39" rx="60" ry="15" className="fill-[#a9e0f7] dark:fill-[#26617f]" />
      <path d="M-20 -6 Q0 6 34 -2 Q50 -8 58 -20 Q62 32 14 36 Q-38 36 -36 6Z" fill="#ffffff" />
      <circle cx="-26" cy="-22" r="20" fill="#ffffff" />
      <path d="M-42 -24 Q-64 -22 -62 -12 Q-50 -6 -40 -13Z" fill="#f59432" />
      <path d="M2 6 Q34 -2 36 10 Q22 28 4 20Z" fill="#dfe9f2" />
      <Eye x={-32} y={-26} r={4.2} />
      <Blush x={-24} y={-14} />
      <path d="M-52 40 q12 -6 24 0 t24 0 t24 0 t24 0" fill="none" stroke="#ffffff" strokeWidth="3" />
    </Art>
  );
}
