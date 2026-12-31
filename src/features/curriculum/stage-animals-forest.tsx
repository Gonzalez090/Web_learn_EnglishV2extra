import { Art, Blush, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากป่า (Stage 3) — วาดหันซ้ายในกรอบของ Art */

export function Deer() {
  return (
    <Art>
      <rect x="-14.5" y="16" width="9" height="38" rx="3.5" fill="#b9743c" />
      <rect x="-14.5" y="47" width="9" height="7" rx="3" fill="#5b3a22" />
      <rect x="31.5" y="16" width="9" height="38" rx="3.5" fill="#b9743c" />
      <rect x="31.5" y="47" width="9" height="7" rx="3" fill="#5b3a22" />
      <rect x="-3.5" y="18" width="9" height="38" rx="3.5" fill="#cf8a4c" />
      <rect x="-3.5" y="49" width="9" height="7" rx="3" fill="#5b3a22" />
      <rect x="20.5" y="18" width="9" height="38" rx="3.5" fill="#cf8a4c" />
      <rect x="20.5" y="49" width="9" height="7" rx="3" fill="#5b3a22" />
      <path d="M42 -4 l14 -9 l-3 16z" fill="#fff" />
      <ellipse cx="14" cy="6" rx="35" ry="20" fill="#cf8a4c" />
      <path d="M-20 8 Q-34 -10 -34 -24 L-14 -26 Q-10 -8 4 -8Z" fill="#cf8a4c" />
      <circle cx="6" cy="-3" r="3" fill="#fbe3c4" />
      <circle cx="18" cy="-5" r="3" fill="#fbe3c4" />
      <circle cx="29" cy="0" r="3" fill="#fbe3c4" />
      <circle cx="12" cy="6" r="3" fill="#fbe3c4" />
      <circle cx="24" cy="7" r="3" fill="#fbe3c4" />
      <path d="M-34 -42 Q-42 -50 -40 -59 M-38 -50 L-48 -54 M-18 -42 Q-10 -50 -12 -59 M-14 -50 L-4 -54" fill="none" stroke="#7b5232" strokeWidth="4" />
      <ellipse cx="-46" cy="-34" rx="10" ry="5" fill="#b9743c" transform="rotate(18 -46 -34)" />
      <ellipse cx="-6" cy="-34" rx="10" ry="5" fill="#b9743c" transform="rotate(-18 -6 -34)" />
      <path d="M-42 -34 Q-40 -46 -26 -46 Q-12 -46 -10 -34 Q-12 -10 -26 -10 Q-40 -10 -42 -34Z" fill="#dd9a5c" />
      <ellipse cx="-26" cy="-16" rx="10" ry="7" fill="#fbe3c4" />
      <ellipse cx="-26" cy="-20" rx="4" ry="3" fill="#3b241a" />
      <Eye x={-35} y={-30} r={4} />
      <Eye x={-17} y={-30} r={4} />
    </Art>
  );
}

export function Owl() {
  return (
    <Art>
      <path d="M-56 44 Q0 38 58 46" fill="none" stroke="#8a5a34" strokeWidth="9" />
      <path d="M42 44 q10 -18 22 -12 q-4 14 -22 12z" fill="#58ab62" />
      <path d="M-32 0 Q-34 -46 -28 -52 L-12 -42 Q0 -46 12 -42 L28 -52 Q34 -46 32 0 Q32 42 0 42 Q-32 42 -32 0Z" fill="#94694a" />
      <ellipse cx="0" cy="18" rx="20" ry="21" fill="#ecd2ac" />
      <path d="M-10 12 q5 5 10 0 q5 5 10 0 M-10 22 q5 5 10 0 q5 5 10 0" fill="none" stroke="#b98a5c" strokeWidth="2.5" />
      <path d="M-32 -4 Q-42 22 -22 34 Q-18 12 -32 -4Z M32 -4 Q42 22 22 34 Q18 12 32 -4Z" fill="#77503a" />
      <circle cx="-13" cy="-20" r="14" fill="#fff6e4" />
      <circle cx="13" cy="-20" r="14" fill="#fff6e4" />
      <Eye x={-12} y={-20} r={7} />
      <Eye x={12} y={-20} r={7} />
      <path d="M-5 -12 L5 -12 L0 -2Z" fill="#f5a62f" />
      <path d="M-10 40 v5 M-5 40 v5 M5 40 v5 M10 40 v5" fill="none" stroke="#f5a62f" strokeWidth="4" />
    </Art>
  );
}

export function Squirrel() {
  return (
    <Art>
      <path d="M16 42 Q66 34 56 -14 Q48 -50 20 -40 Q6 -30 20 -18 Q34 -8 22 10 Q10 24 16 42Z" fill="#c9692f" />
      <path d="M24 32 Q52 20 45 -12 Q38 -34 24 -30 Q20 -26 30 -18 Q42 -4 32 14Z" fill="#e89455" />
      <ellipse cx="0" cy="22" rx="23" ry="27" fill="#d97b3c" />
      <ellipse cx="-7" cy="26" rx="13" ry="19" fill="#fbe3c4" />
      <ellipse cx="-6" cy="47" rx="18" ry="6" fill="#c9692f" />
      <path d="M-28 -30 L-27 -48 L-14 -38Z M2 -38 L10 -50 L14 -32Z" fill="#c9692f" />
      <circle cx="-8" cy="-20" r="22" fill="#d97b3c" />
      <ellipse cx="-15" cy="-11" rx="13" ry="10" fill="#fbe3c4" />
      <ellipse cx="-22" cy="-15" rx="3.4" ry="2.6" fill="#4a2a1a" />
      <Eye x={-16} y={-24} r={4.4} />
      <Eye x={2} y={-24} r={4.4} />
      <ellipse cx="-20" cy="14" rx="9" ry="11" fill="#a8672f" />
      <path d="M-31 9 Q-20 -5 -9 9Z" fill="#6d4320" />
      <path d="M-4 12 Q-10 18 -14 16" fill="none" stroke="#c9692f" strokeWidth="7" />
    </Art>
  );
}

export function Rabbit() {
  return (
    <Art>
      <ellipse cx="-14" cy="-42" rx="8" ry="21" fill="#f4efe9" transform="rotate(-10 -14 -42)" />
      <ellipse cx="6" cy="-42" rx="8" ry="21" fill="#f4efe9" transform="rotate(12 6 -42)" />
      <ellipse cx="-14" cy="-42" rx="4" ry="15" fill="#ffb9c6" transform="rotate(-10 -14 -42)" />
      <ellipse cx="6" cy="-42" rx="4" ry="15" fill="#ffb9c6" transform="rotate(12 6 -42)" />
      <circle cx="34" cy="32" r="10" fill="#fff" />
      <ellipse cx="8" cy="26" rx="28" ry="24" fill="#f4efe9" />
      <ellipse cx="-14" cy="46" rx="14" ry="6" fill="#fff" />
      <ellipse cx="18" cy="46" rx="17" ry="7" fill="#fff" />
      <circle cx="-5" cy="-6" r="24" fill="#f4efe9" />
      <Eye x={-15} y={-8} r={4.4} />
      <Eye x={5} y={-8} r={4.4} />
      <path d="M-8 0 h6 l-3 4z" fill="#ff8fa6" />
      <path d="M-9 5 q4 4 8 0" fill="none" stroke="#2b2a33" strokeWidth="2" />
      <Blush x={-21} y={1} />
      <Blush x={12} y={1} />
    </Art>
  );
}
