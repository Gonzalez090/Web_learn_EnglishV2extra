import { Chick, Chicken, Cow, Pig, PondDuck } from "./stage-animals-farm";
import { Cloud, Place, Sky, Tree, Tuft, type StageScene } from "./stage-scene-parts";

/** ฉากฟาร์ม (Stage 2 · 6.9.2) */

function FarmHorizon() {
  return (
    <Sky className="bg-[#d8f1ff] dark:bg-[#0c1f33]" ground="fill-[#b5e08a] dark:fill-[#24431f]">
      <Cloud left="8%" top="1.25rem" width="4.5rem" />
      <Cloud left="42%" top="1.75rem" width="5.5rem" />
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-16 w-full">
        <path d="M-10 40 Q22 -14 60 40Z" className="fill-[#9bd178] dark:fill-[#2c5326]" />
        <path d="M30 40 Q76 -18 116 40Z" className="fill-[#8cc76b] dark:fill-[#1e3c1b]" />
      </svg>
      <Place style={{ left: "12%", bottom: "1rem", width: "3.75rem" }} className="-translate-x-1/2">
        <Tree />
      </Place>
      <Place style={{ left: "58%", bottom: "1.25rem", width: "3.5rem" }} className="-translate-x-1/2">
        <Tree />
      </Place>
      <Place style={{ left: "80%", bottom: "0.75rem", width: "6rem" }} className="-translate-x-1/2">
        <Barn />
      </Place>
      <Place style={{ left: "33%", bottom: "0.5rem", width: "8rem" }} className="-translate-x-1/2">
        <svg viewBox="-8 -28 156 32" className="block w-full fill-white dark:fill-[#b9c6d6]">
          <path d="M-6 -20 H146 V-15 H-6Z M-6 -9 H146 V-4 H-6Z" />
          {[0, 22, 44, 66, 88, 110, 132].map((x) => (
            <rect key={x} x={x} y="-26" width="8" height="29" rx="3" />
          ))}
        </svg>
      </Place>
    </Sky>
  );
}

function Barn() {
  return (
    <svg viewBox="-54 -98 108 100" className="block w-full">
      <rect x="-44" y="-50" width="88" height="52" className="fill-[#d9503f] dark:fill-[#a83c30]" />
      <path d="M-52 -48 L-32 -80 L0 -96 L32 -80 L52 -48Z" className="fill-[#8f3328] dark:fill-[#6b261e]" />
      <rect x="-17" y="-34" width="34" height="36" fill="#fff" />
      <rect x="-13" y="-30" width="26" height="32" fill="#b83e30" />
      <path d="M-13 -30 L13 2 M13 -30 L-13 2" stroke="#fff" strokeWidth="3" />
      <rect x="-9" y="-72" width="18" height="15" className="fill-white dark:fill-[#ffd98a]" />
    </svg>
  );
}

function Hay() {
  return (
    <svg viewBox="-28 -28 56 30" className="block w-full" fill="none" strokeLinecap="round">
      <rect x="-26" y="-26" width="52" height="26" rx="6" fill="#efc14f" />
      <path d="M-20 -18 H20 M-20 -9 H20" stroke="#d8a532" strokeWidth="2.5" />
      <path d="M-11 -26 V0 M11 -26 V0" stroke="#c4552e" strokeWidth="3" />
    </svg>
  );
}

export const farmScene: StageScene = {
  ground: "bg-[#b5e08a] dark:bg-[#24431f]",
  pad: {
    shadow: "bg-[#93c768] dark:bg-[#1a3216]",
    rim: "bg-[#d9a866] dark:bg-[#6e4f2b]",
    top: "bg-[#f3dc8b] dark:bg-[#8a7434]",
    topLocked: "bg-[#efe6bd] dark:bg-[#5e5430]",
  },
  dotEdge: "stroke-[#7fae52] dark:stroke-transparent",
  Horizon: FarmHorizon,
  Texture: () => <Tuft className="stroke-[#86bd5a] dark:stroke-[#3d6b33]" />,
  decor: [
    { Art: Cow, width: 8.5 },
    { Art: Chicken, width: 6.5 },
    { Art: Pig, width: 7.5 },
    { Art: Hay, width: 4.5, still: true },
    { Art: PondDuck, width: 8.5 },
    { Art: Chick, width: 4.5 },
    { Art: Cow, width: 7 },
    { Art: Tree, width: 4.75, still: true },
    { Art: Pig, width: 8 },
    { Art: PondDuck, width: 7 },
    { Art: Chick, width: 4.5 },
    { Art: Cow, width: 7.5 },
    { Art: Chicken, width: 7.5 },
    { Art: Hay, width: 4.5, still: true },
    { Art: Pig, width: 6.5 },
    { Art: Tree, width: 4.75, still: true },
  ],
  small: [Chick, Pig, Chicken],
};
