import { Art, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากทะเลทราย (Stage 7) — วาดหันซ้ายในกรอบของ Art */

export function Camel() {
  return (
    <Art>
      <path d="M54 4 Q62 12 58 24" fill="none" stroke="#b98244" strokeWidth="4" />
      <rect x="-8.5" y="18" width="9" height="38" rx="3.5" fill="#b07636" />
      <rect x="-8.5" y="49" width="9" height="7" rx="3" fill="#7a5430" />
      <rect x="39.5" y="18" width="9" height="38" rx="3.5" fill="#b07636" />
      <rect x="39.5" y="49" width="9" height="7" rx="3" fill="#7a5430" />
      <rect x="3.5" y="20" width="9" height="38" rx="3.5" fill="#cf9448" />
      <rect x="3.5" y="51" width="9" height="7" rx="3" fill="#7a5430" />
      <rect x="28.5" y="20" width="9" height="38" rx="3.5" fill="#cf9448" />
      <rect x="28.5" y="51" width="9" height="7" rx="3" fill="#7a5430" />
      <path d="M-12 14 Q-14 -6 2 -10 Q8 -36 18 -14 Q24 -8 30 -14 Q40 -36 48 -8 Q58 2 54 16 Q46 30 20 30 Q-8 30 -12 14Z" fill="#cf9448" />
      <path d="M8 -12 Q24 -4 42 -12 L40 12 Q24 20 10 12Z" fill="#e2574c" />
      <path d="M10 6 Q24 14 40 6" fill="none" stroke="#ffd36e" strokeWidth="4" />
      <path d="M-6 14 Q-26 24 -30 -20" fill="none" stroke="#cf9448" strokeWidth="15" />
      <path d="M-22 -42 L-20 -54 L-12 -44Z" fill="#b07636" />
      <path d="M-16 -34 Q-18 -46 -32 -45 Q-52 -42 -58 -30 Q-58 -20 -46 -20 Q-22 -20 -16 -34Z" fill="#cf9448" />
      <path d="M-58 -30 Q-58 -20 -46 -20 Q-40 -20 -40 -27 Q-48 -34 -58 -30Z" fill="#f1d3a2" />
      <Eye x={-33} y={-34} r={4.2} />
      <circle cx="-53" cy="-28" r="1.6" fill="#7a5430" />
    </Art>
  );
}

export function Fennec() {
  return (
    <Art>
      <path d="M22 40 Q62 40 58 4 Q44 10 36 22Z" fill="#e5a257" />
      <path d="M58 4 Q50 6 46 12 L58 20Z" fill="#7a4a2c" />
      <ellipse cx="10" cy="26" rx="24" ry="22" fill="#e5a257" />
      <ellipse cx="2" cy="30" rx="13" ry="17" fill="#fff2dc" />
      <ellipse cx="-6" cy="47" rx="10" ry="5" fill="#fff2dc" />
      <ellipse cx="14" cy="47" rx="12" ry="5" fill="#e5a257" />
      <path d="M-30 -16 Q-52 -44 -46 -58 Q-22 -50 -12 -28Z M14 -16 Q36 -44 30 -58 Q6 -50 -4 -28Z" fill="#e5a257" />
      <path d="M-28 -22 Q-42 -42 -40 -50 Q-26 -44 -18 -28Z M12 -22 Q26 -42 24 -50 Q10 -44 2 -28Z" fill="#fbd9c4" />
      <path d="M-34 -12 Q-32 -32 -8 -32 Q16 -32 18 -12 Q8 12 -8 12 Q-24 12 -34 -12Z" fill="#e5a257" />
      <path d="M-34 -10 Q-20 -12 -8 0 Q4 -12 18 -10 Q8 12 -8 12 Q-24 12 -34 -10Z" fill="#fff2dc" />
      <Eye x={-19} y={-11} r={4.6} />
      <Eye x={3} y={-11} r={4.6} />
      <ellipse cx="-8" cy="3" rx="4" ry="3" fill="#3b241a" />
    </Art>
  );
}

export function Lizard() {
  return (
    <Art>
      <path d="M26 10 Q50 22 60 4 Q62 -10 50 -8" fill="none" stroke="#4fa37a" strokeWidth="9" />
      <path d="M-12 14 L-22 32 M14 14 L22 32 M-22 32 l-8 2 M22 32 l8 2" fill="none" stroke="#3f8c67" strokeWidth="6" />
      <ellipse cx="2" cy="6" rx="34" ry="16" fill="#66bd91" />
      <path d="M-14 -8 L-8 -18 L-2 -9 L4 -19 L10 -9 L16 -17 L21 -5Z" fill="#f2a24a" />
      <ellipse cx="4" cy="13" rx="24" ry="7" fill="#dff2c4" />
      <ellipse cx="-38" cy="-6" rx="21" ry="16" fill="#66bd91" />
      <Eye x={-42} y={-12} r={5} />
      <path d="M-57 -1 Q-46 7 -34 2" fill="none" stroke="#2c5f47" strokeWidth="2.5" />
      <circle cx="6" cy="0" r="3" fill="#3f8c67" />
      <circle cx="18" cy="3" r="3" fill="#3f8c67" />
      <circle cx="-6" cy="-1" r="3" fill="#3f8c67" />
    </Art>
  );
}
