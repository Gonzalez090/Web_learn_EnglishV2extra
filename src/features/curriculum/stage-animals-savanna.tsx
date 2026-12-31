import { Art, Blush, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากทุ่งซาฟารี (Stage 5) — วาดหันซ้ายในกรอบของ Art */

export function Elephant() {
  return (
    <Art>
      <path d="M54 -6 Q64 8 58 22" fill="none" stroke="#7f8ea6" strokeWidth="4" />
      <rect x="-8.5" y="20" width="17" height="34" rx="6.5" fill="#7f8ea6" />
      <rect x="-8.5" y="47" width="17" height="7" rx="3" fill="#d5dce8" />
      <rect x="35.5" y="20" width="17" height="34" rx="6.5" fill="#7f8ea6" />
      <rect x="35.5" y="47" width="17" height="7" rx="3" fill="#d5dce8" />
      <rect x="5.5" y="22" width="17" height="34" rx="6.5" fill="#98a7bf" />
      <rect x="5.5" y="49" width="17" height="7" rx="3" fill="#d5dce8" />
      <rect x="23.5" y="22" width="17" height="34" rx="6.5" fill="#98a7bf" />
      <rect x="23.5" y="49" width="17" height="7" rx="3" fill="#d5dce8" />
      <ellipse cx="22" cy="2" rx="36" ry="32" fill="#98a7bf" />
      <path d="M-36 0 Q-46 34 -56 34 Q-64 32 -61 22" fill="none" stroke="#a7b5cb" strokeWidth="13" />
      <ellipse cx="-4" cy="-16" rx="20" ry="25" fill="#7f8ea6" />
      <ellipse cx="-4" cy="-15" rx="13" ry="18" fill="#e6b6c4" />
      <circle cx="-28" cy="-16" r="25" fill="#a7b5cb" />
      <path d="M-28 4 Q-32 20 -42 20 Q-34 12 -36 2Z" fill="#fff" />
      <Eye x={-37} y={-19} r={4.6} />
      <Blush x={-24} y={-6} color="#f0a3b6" />
    </Art>
  );
}

export function Giraffe() {
  return (
    <Art>
      <rect x="0" y="18" width="8" height="40" rx="3.1" fill="#e0a53a" />
      <rect x="0" y="51" width="8" height="7" rx="3" fill="#7a4a22" />
      <rect x="38" y="18" width="8" height="40" rx="3.1" fill="#e0a53a" />
      <rect x="38" y="51" width="8" height="7" rx="3" fill="#7a4a22" />
      <rect x="10" y="20" width="8" height="40" rx="3.1" fill="#f6c655" />
      <rect x="10" y="53" width="8" height="7" rx="3" fill="#7a4a22" />
      <rect x="29" y="20" width="8" height="40" rx="3.1" fill="#f6c655" />
      <rect x="29" y="53" width="8" height="7" rx="3" fill="#7a4a22" />
      <path d="M48 6 Q58 14 54 26" fill="none" stroke="#c9822f" strokeWidth="4" />
      <ellipse cx="23" cy="12" rx="28" ry="16" fill="#f6c655" />
      <path d="M-4 14 L-30 -34 L-14 -40 L14 0Z" fill="#f6c655" />
      <path d="M-18 -26 l7 -2 l3 9 l-7 1z M-10 -10 l8 -3 l4 9 l-8 2z M2 4 l8 -4 l5 9 l-8 4z M18 2 l10 -1 l1 9 l-10 1z M33 6 l9 1 l-1 9 l-9 -1z M22 16 l9 1 l-2 7 l-8 -1z" fill="#c9822f" />
      <path d="M-28 -44 V-55 M-19 -45 V-56" fill="none" stroke="#c9822f" strokeWidth="3.5" />
      <circle cx="-28" cy="-56" r="3.5" fill="#7a4a22" />
      <circle cx="-19" cy="-57" r="3.5" fill="#7a4a22" />
      <ellipse cx="-8" cy="-42" rx="9" ry="4.5" fill="#e0a53a" transform="rotate(-14 -8 -42)" />
      <path d="M-12 -42 Q-16 -50 -28 -48 Q-46 -40 -52 -32 Q-52 -22 -42 -23 Q-22 -24 -12 -34Z" fill="#f6c655" />
      <path d="M-52 -32 Q-52 -22 -42 -23 Q-36 -23 -34 -30 Q-42 -38 -52 -32Z" fill="#fbe6b0" />
      <Eye x={-27} y={-39} r={4} />
      <circle cx="-46" cy="-31" r="1.6" fill="#7a4a22" />
    </Art>
  );
}

export function Lion() {
  return (
    <Art>
      <path d="M46 8 Q64 -4 58 -22" fill="none" stroke="#e0a04a" strokeWidth="5" />
      <ellipse cx="58" cy="-27" rx="7" ry="9" fill="#9c5524" />
      <rect x="-14.5" y="22" width="13" height="28" rx="5" fill="#e0a04a" />
      <rect x="31.5" y="22" width="13" height="28" rx="5" fill="#e0a04a" />
      <rect x="-0.5" y="24" width="13" height="28" rx="5" fill="#f3b95f" />
      <rect x="19.5" y="24" width="13" height="28" rx="5" fill="#f3b95f" />
      <ellipse cx="18" cy="12" rx="34" ry="20" fill="#f3b95f" />
      <circle cx="3" cy="-12" r="11" fill="#b4642a" />
      <circle cx="-0.3" cy="0.5" r="11" fill="#b4642a" />
      <circle cx="-9.5" cy="9.7" r="11" fill="#b4642a" />
      <circle cx="-22" cy="13" r="11" fill="#b4642a" />
      <circle cx="-34.5" cy="9.7" r="11" fill="#b4642a" />
      <circle cx="-43.7" cy="0.5" r="11" fill="#b4642a" />
      <circle cx="-47" cy="-12" r="11" fill="#b4642a" />
      <circle cx="-43.7" cy="-24.5" r="11" fill="#b4642a" />
      <circle cx="-34.5" cy="-33.7" r="11" fill="#b4642a" />
      <circle cx="-22" cy="-37" r="11" fill="#b4642a" />
      <circle cx="-9.5" cy="-33.7" r="11" fill="#b4642a" />
      <circle cx="-0.3" cy="-24.5" r="11" fill="#b4642a" />
      <circle cx="-22" cy="-12" r="24" fill="#f3b95f" />
      <circle cx="-38" cy="-31" r="6" fill="#f3b95f" />
      <circle cx="-6" cy="-31" r="6" fill="#f3b95f" />
      <ellipse cx="-22" cy="-3" rx="12" ry="9" fill="#fdebc8" />
      <path d="M-27 -9 h10 l-5 6z" fill="#6d3417" />
      <Eye x={-32} y={-15} r={4.2} />
      <Eye x={-12} y={-15} r={4.2} />
      <path d="M-26 0 q4 4 8 0" fill="none" stroke="#2b2a33" strokeWidth="2" />
    </Art>
  );
}

export function Zebra() {
  return (
    <Art>
      <path d="M48 0 Q58 10 54 24" fill="none" stroke="#3b3a44" strokeWidth="4" />
      <rect x="-10.5" y="18" width="9" height="36" rx="3.5" fill="#dfe1e8" />
      <rect x="-10.5" y="47" width="9" height="7" rx="3" fill="#3b3a44" />
      <rect x="35.5" y="18" width="9" height="36" rx="3.5" fill="#dfe1e8" />
      <rect x="35.5" y="47" width="9" height="7" rx="3" fill="#3b3a44" />
      <rect x="0.5" y="20" width="9" height="36" rx="3.5" fill="#fff" />
      <rect x="0.5" y="49" width="9" height="7" rx="3" fill="#3b3a44" />
      <rect x="24.5" y="20" width="9" height="36" rx="3.5" fill="#fff" />
      <rect x="24.5" y="49" width="9" height="7" rx="3" fill="#3b3a44" />
      <ellipse cx="18" cy="8" rx="34" ry="20" fill="#fff" />
      <path d="M-16 12 Q-32 -10 -30 -30 L-10 -32 Q-6 -12 8 -8Z" fill="#fff" />
      <path d="M-8 -34 Q0 -14 14 -10" fill="none" stroke="#3b3a44" strokeWidth="7" />
      <path d="M8 -8 Q4 8 8 24 M20 -10 Q16 8 20 26 M32 -8 Q29 6 32 23 M43 0 Q41 8 43 15 M-26 -14 L-10 -18 M-20 -2 L-4 -8 M4 34 h3 M4 42 h3 M28 34 h3 M28 42 h3" fill="none" stroke="#3b3a44" strokeWidth="4" />
      <path d="M-22 -44 L-20 -58 L-11 -46Z M-34 -44 L-34 -57 L-24 -48Z" fill="#fff" />
      <path d="M-10 -34 Q-12 -48 -26 -48 Q-40 -46 -52 -28 Q-54 -16 -42 -16 Q-22 -18 -10 -34Z" fill="#fff" />
      <path d="M-52 -28 Q-54 -16 -42 -16 Q-35 -17 -34 -24 Q-42 -33 -52 -28Z" fill="#3b3a44" />
      <path d="M-24 -47 L-22 -40 M-17 -44 L-17 -37" fill="none" stroke="#3b3a44" strokeWidth="3" />
      <Eye x={-30} y={-35} r={4.2} />
    </Art>
  );
}
