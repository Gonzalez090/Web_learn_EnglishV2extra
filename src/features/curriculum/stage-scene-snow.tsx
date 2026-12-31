import { Penguin, PolarBear, PondSeal } from "./stage-animals-snow";
import { Cloud, Pine, Place, Sky, type StageScene } from "./stage-scene-parts";

/** ฉากขั้วโลกหิมะ (Stage 6 · 6.9.3) */

/** ภูเขา: ตำแหน่ง % + ความกว้าง rem */
const MOUNTAINS = [
  [50, 11],
  [14, 14],
  [84, 16],
];

function SnowHorizon() {
  return (
    <Sky className="bg-[#bfe0f7] dark:bg-[#0c1f33]" ground="fill-[#d3e7f6] dark:fill-[#24394e]">
      <Cloud left="38%" top="1rem" width="4.5rem" />
      {MOUNTAINS.map(([left, width]) => (
        <Place key={left} style={{ left: `${left}%`, bottom: 0, width: `${width}rem` }} className="-translate-x-1/2">
          <svg viewBox="-120 -110 240 110" className="block w-full">
            <path d="M-120 0 L0 -108 L120 0Z" className="fill-[#8fb4d6] dark:fill-[#3b5874]" />
            <path d="M0 -108 L-40 -72 L-20 -76 L0 -58 L20 -76 L40 -72Z" className="fill-white dark:fill-[#c3d4e4]" />
          </svg>
        </Place>
      ))}
    </Sky>
  );
}

const SnowyPine = () => <Pine snowy />;

function IceRock() {
  return (
    <svg viewBox="-28 -24 54 26" className="block w-full">
      <path d="M-26 0 Q-26 -18 -8 -20 Q14 -24 24 0Z" className="fill-[#a9cbe4] dark:fill-[#6f93b0]" />
      <path d="M-4 0 Q2 -12 24 0Z" className="fill-[#8bb3d1] dark:fill-[#557893]" />
    </svg>
  );
}

function Snowflakes() {
  return (
    <svg width="40" height="20" viewBox="0 0 40 20" className="fill-white dark:fill-[#8fabc4]">
      <circle cx="5" cy="14" r="4" />
      <circle cx="22" cy="6" r="3" />
      <circle cx="35" cy="15" r="3.5" />
    </svg>
  );
}

export const snowScene: StageScene = {
  ground: "bg-[#d3e7f6] dark:bg-[#24394e]",
  pad: {
    shadow: "bg-[#a9cbe6] dark:bg-[#182838]",
    rim: "bg-[#8fc4e6] dark:bg-[#466b88]",
    top: "bg-white dark:bg-[#7c98ae]",
    topLocked: "bg-[#f1f6fb] dark:bg-[#4d6478]",
  },
  dotEdge: "stroke-[#6f9cc4] dark:stroke-transparent",
  Horizon: SnowHorizon,
  Texture: Snowflakes,
  decor: [
    { Art: PolarBear, width: 8.5 },
    { Art: Penguin, width: 7 },
    { Art: PondSeal, width: 7.5 },
    { Art: SnowyPine, width: 4.5, still: true },
    { Art: Penguin, width: 8 },
    { Art: IceRock, width: 4, still: true },
    { Art: PolarBear, width: 7 },
    { Art: SnowyPine, width: 4.5, still: true },
    { Art: PondSeal, width: 8.5 },
    { Art: Penguin, width: 6.5 },
    { Art: PolarBear, width: 7.5 },
    { Art: IceRock, width: 4, still: true },
    { Art: Penguin, width: 8 },
    { Art: PondSeal, width: 7 },
    { Art: SnowyPine, width: 4.5, still: true },
    { Art: Penguin, width: 6.5 },
  ],
  small: [Penguin, PondSeal, PolarBear],
};
