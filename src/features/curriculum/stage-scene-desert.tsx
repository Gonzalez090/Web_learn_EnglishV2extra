import { Camel, Fennec, Lizard } from "./stage-animals-desert";
import { Place, Sky, type StageScene } from "./stage-scene-parts";

/** ฉากทะเลทราย (Stage 7 · 6.9.4) */

/** พีระมิด: ตำแหน่ง % + ความกว้าง rem */
const PYRAMIDS = [
  [84, 7],
  [64, 11],
];

function DesertHorizon() {
  return (
    <Sky className="bg-[#ffd9c2] dark:bg-[#2b1a33]" ground="fill-[#f7d6a3] dark:fill-[#4b3026]">
      <Place style={{ left: "24%", top: "1.5rem", width: "4rem", height: "4rem" }} className="-translate-x-1/2 rounded-full bg-[#fff1c2] dark:bg-[#f0dca6]" />
      {PYRAMIDS.map(([left, width]) => (
        <Place key={left} style={{ left: `min(${left}%, calc(100% - ${width / 2 + 0.5}rem))`, bottom: "0.25rem", width: `${width}rem` }} className="-translate-x-1/2">
          <svg viewBox="-110 -108 220 108" className="block w-full">
            <path d="M-110 0 L0 -108 L110 0Z" className="fill-[#e0a260] dark:fill-[#8a5a3a]" />
            <path d="M0 -108 L110 0 H26Z" className="fill-[#c98848] dark:fill-[#6b432b]" />
          </svg>
        </Place>
      ))}
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-8 w-full fill-[#eebf7b] dark:fill-[#5f3d2d]">
        <path d="M0 20 V12 Q16 -2 42 12 T100 8 V20Z" />
      </svg>
    </Sky>
  );
}

function Cactus() {
  return (
    <svg viewBox="-22 -60 44 62" className="block h-auto w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M0 -4 V-46 M0 -16 H-15 V-30 M0 -22 H15 V-38" stroke="#3f9464" strokeWidth="11" />
      <path d="M0 -6 V-42" stroke="#5cb383" strokeWidth="2.5" />
      <ellipse cx="0" cy="-53" rx="5" ry="4" fill="#ff7fa8" />
    </svg>
  );
}

/** ต้นปาล์มริมแอ่งน้ำ */
function Oasis() {
  return (
    <svg viewBox="-50 -72 100 84" className="block h-auto w-full">
      <ellipse cx="0" cy="2" rx="49" ry="10" className="fill-[#7fcde0] dark:fill-[#2f6f86]" />
      <path d="M-8 0 Q-5 -22 0 -44" fill="none" stroke="#9a6b3f" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M0 -44 Q-20 -58 -34 -38 Q-16 -46 0 -44Z M0 -44 Q20 -58 34 -38 Q16 -46 0 -44Z M0 -44 Q-16 -70 -28 -62 Q-12 -58 0 -44Z M0 -44 Q16 -70 28 -62 Q12 -58 0 -44Z"
        fill="#3fa968"
      />
    </svg>
  );
}

function SandRock() {
  return (
    <svg viewBox="-28 -24 54 26" className="block w-full">
      <path d="M-26 0 Q-26 -18 -8 -20 Q14 -24 24 0Z" fill="#c98d5a" />
      <path d="M-4 0 Q2 -12 24 0Z" fill="#a87044" />
    </svg>
  );
}

function SandRipple() {
  return (
    <svg width="44" height="10" viewBox="-2 -6 44 10" className="stroke-[#d9a45f] dark:stroke-[#80573f]" fill="none" strokeWidth="3" strokeLinecap="round">
      <path d="M0 0 q10 -6 20 0 t20 0" />
    </svg>
  );
}

export const desertScene: StageScene = {
  ground: "bg-[#f7d6a3] dark:bg-[#4b3026]",
  pad: {
    shadow: "bg-[#dfae6c] dark:bg-[#331f18]",
    rim: "bg-[#a86833] dark:bg-[#8d5b3c]",
    top: "bg-[#ffe9bf] dark:bg-[#a67a50]",
    topLocked: "bg-[#f8ead0] dark:bg-[#6b4d3c]",
  },
  dotEdge: "stroke-[#b9793a] dark:stroke-transparent",
  Horizon: DesertHorizon,
  Texture: SandRipple,
  decor: [
    { Art: Camel, width: 8.5 },
    { Art: Lizard, width: 7 },
    { Art: Fennec, width: 7.5 },
    { Art: Cactus, width: 4, still: true },
    { Art: Fennec, width: 8 },
    { Art: Oasis, width: 7, still: true },
    { Art: Camel, width: 7.5 },
    { Art: SandRock, width: 4, still: true },
    { Art: Lizard, width: 8 },
    { Art: Camel, width: 8 },
    { Art: Cactus, width: 4, still: true },
    { Art: Fennec, width: 7 },
    { Art: Camel, width: 8 },
    { Art: Lizard, width: 7.5 },
    { Art: Oasis, width: 7, still: true },
    { Art: Fennec, width: 7 },
  ],
  small: [Lizard, Fennec, Camel],
};
