import { Art, Blush, Eye } from "./stage-scene-parts";

/** สัตว์ในฉากขั้วโลกหิมะ (Stage 6) — วาดหันซ้ายในกรอบของ Art */

export function PolarBear() {
  return (
    <Art>
      <ellipse cx="4" cy="16" rx="68" ry="46" className="fill-[#aacfe9] dark:fill-[#35556f]" />
      <circle cx="54" cy="-2" r="7" fill="#e4edf5" />
      <rect x="-18" y="22" width="16" height="28" rx="6.2" fill="#dbe7f1" />
      <rect x="34" y="22" width="16" height="28" rx="6.2" fill="#dbe7f1" />
      <rect x="-2" y="24" width="16" height="28" rx="6.2" fill="#fff" />
      <rect x="20" y="24" width="16" height="28" rx="6.2" fill="#fff" />
      <ellipse cx="18" cy="8" rx="40" ry="27" fill="#fff" />
      <circle cx="-44" cy="-32" r="8" fill="#fff" />
      <circle cx="-12" cy="-32" r="8" fill="#fff" />
      <circle cx="-44" cy="-32" r="4" fill="#b9cbdc" />
      <circle cx="-12" cy="-32" r="4" fill="#b9cbdc" />
      <circle cx="-28" cy="-12" r="26" fill="#fff" />
      <path d="M-6 0 Q-12 14 -28 14" fill="none" stroke="#d3e1ed" strokeWidth="3" />
      <ellipse cx="-30" cy="-3" rx="13" ry="10" fill="#e4edf5" />
      <ellipse cx="-30" cy="-8" rx="5" ry="3.6" fill="#2b2a33" />
      <Eye x={-39} y={-16} r={4} />
      <Eye x={-19} y={-16} r={4} />
      <path d="M-34 -1 q4 4 8 0" fill="none" stroke="#2b2a33" strokeWidth="2" />
      <Blush x={-12} y={-4} />
    </Art>
  );
}

export function Penguin() {
  return (
    <Art>
      <ellipse cx="-12" cy="48" rx="12" ry="6" fill="#f59432" />
      <ellipse cx="12" cy="48" rx="12" ry="6" fill="#f59432" />
      <ellipse cx="-31" cy="10" rx="8" ry="22" className="fill-[#26344f] dark:fill-[#546c99]" transform="rotate(18 -31 10)" />
      <ellipse cx="31" cy="10" rx="8" ry="22" className="fill-[#26344f] dark:fill-[#546c99]" transform="rotate(-18 31 10)" />
      <path d="M-30 14 Q-30 -48 0 -48 Q30 -48 30 14 Q30 48 0 48 Q-30 48 -30 14Z" className="fill-[#34466a] dark:fill-[#6a83b0]" />
      <path d="M0 -22 Q-8 -34 -18 -26 Q-24 -14 -20 2 Q-26 40 0 42 Q26 40 20 2 Q24 -14 18 -26 Q8 -34 0 -22Z" fill="#fff" />
      <Eye x={-10} y={-16} r={4.6} />
      <Eye x={10} y={-16} r={4.6} />
      <path d="M-6 -9 h12 l-6 8z" fill="#f59432" />
      <Blush x={-16} y={-5} />
      <Blush x={16} y={-5} />
    </Art>
  );
}

export function PondSeal() {
  return (
    <Art>
      <ellipse cx="0" cy="40" rx="69" ry="20" className="fill-[#7fcdec] dark:fill-[#1d4f6b]" />
      <ellipse cx="0" cy="39" rx="60" ry="15" className="fill-[#a9e0f7] dark:fill-[#26617f]" />
      <path d="M30 22 Q50 8 62 12 Q56 22 60 32 Q44 36 30 32Z" fill="#7689a3" />
      <path d="M-40 -14 Q-40 -42 -16 -42 Q4 -42 8 -16 Q14 6 44 18 Q44 38 10 38 L-30 38 Q-42 20 -40 -14Z" fill="#93a6c0" />
      <path d="M-34 0 Q-26 12 -12 10 Q0 24 -2 38 L-30 38 Q-40 20 -34 0Z" fill="#d4dfec" />
      <path d="M-8 22 Q8 24 14 42 Q-4 46 -14 36Z" fill="#7689a3" />
      <Eye x={-29} y={-21} r={5} />
      <Eye x={-7} y={-21} r={5} />
      <ellipse cx="-19" cy="-10" rx="11" ry="7" fill="#d4dfec" />
      <ellipse cx="-19" cy="-14" rx="4" ry="3" fill="#2b2a33" />
      <path d="M-27 -9 L-42 -12 M-27 -6 L-42 -4 M-11 -9 L4 -12 M-11 -6 L4 -4" fill="none" stroke="#5c6e88" strokeWidth="1.6" />
      <Blush x={-34} y={-10} />
    </Art>
  );
}
