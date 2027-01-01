import { Elephant, Giraffe, Lion, Zebra } from "./stage-animals-savanna";
import { Place, Sky, Tuft, type StageScene } from "./stage-scene-parts";

/** ฉากทุ่งซาฟารี (Stage 5 · 6.9.3) */

function SavannaHorizon() {
  return (
    <Sky className="bg-[#ffe3b8] dark:bg-[#2a1c2e]" ground="fill-[#f2d285] dark:fill-[#4a3b1d]">
      <Place style={{ left: "50%", bottom: "-1.25rem", width: "8.5rem", height: "8.5rem" }} className="-translate-x-1/2 rounded-full bg-[#ff9d4d] dark:bg-[#c96a35]" />
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-16 w-full fill-[#d9a877] dark:fill-[#5b3f34]">
        <path d="M-4 40 L12 10 Q17 5 24 10 L40 40Z M62 40 L82 4 L102 26 V40Z" />
      </svg>
      <Place style={{ left: "max(13%, 3.25rem)", bottom: "0.25rem", width: "6.5rem" }} className="-translate-x-1/2">
        <Acacia />
      </Place>
      <Place style={{ left: "min(88%, calc(100% - 3.75rem))", bottom: "0.25rem", width: "7.5rem" }} className="-translate-x-1/2">
        <Acacia />
      </Place>
    </Sky>
  );
}

function Acacia() {
  return (
    <svg viewBox="-42 -63 84 65" className="block w-full">
      <path d="M0 0 V-24 M0 -20 L-16 -38 M0 -22 L16 -40" stroke="#7a5230" strokeWidth="5" strokeLinecap="round" fill="none" />
      <ellipse cx="0" cy="-46" rx="40" ry="12" className="fill-[#7f9d3a] dark:fill-[#5f7a2c]" />
      <ellipse cx="-12" cy="-53" rx="22" ry="8" className="fill-[#94b346] dark:fill-[#728f36]" />
    </svg>
  );
}

function Rock() {
  return (
    <svg viewBox="-28 -24 54 26" className="block w-full">
      <path d="M-26 0 Q-26 -18 -8 -20 Q14 -24 24 0Z" fill="#b7a58e" />
      <path d="M-4 0 Q2 -12 24 0Z" fill="#9c8a74" />
    </svg>
  );
}

export const savannaScene: StageScene = {
  ground: "bg-[#f2d285] dark:bg-[#4a3b1d]",
  pad: {
    shadow: "bg-[#dcb863] dark:bg-[#352a14]",
    rim: "bg-[#c08a4b] dark:bg-[#7a5730]",
    top: "bg-[#d3d978] dark:bg-[#6d7335]",
    topLocked: "bg-[#ebe8bd] dark:bg-[#5a5a38]",
  },
  dotEdge: "stroke-[#b98a35] dark:stroke-transparent",
  Horizon: SavannaHorizon,
  Texture: () => <Tuft className="stroke-[#c99f45] dark:stroke-[#7d6430]" />,
  decor: [
    { Art: Elephant, width: 8.5 },
    { Art: Giraffe, width: 7 },
    { Art: Lion, width: 7.5 },
    { Art: Rock, width: 4, still: true },
    { Art: Zebra, width: 8.5 },
    { Art: Acacia, width: 6, still: true },
    { Art: Lion, width: 6.5 },
    { Art: Elephant, width: 7 },
    { Art: Giraffe, width: 8.5 },
    { Art: Zebra, width: 7 },
    { Art: Elephant, width: 7.5 },
    { Art: Acacia, width: 6, still: true },
    { Art: Lion, width: 8.5 },
    { Art: Giraffe, width: 7 },
    { Art: Rock, width: 4, still: true },
    { Art: Zebra, width: 7 },
  ],
  small: [Lion, Elephant, Zebra],
};
