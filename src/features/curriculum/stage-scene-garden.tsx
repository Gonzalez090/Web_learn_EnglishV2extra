import { cn } from "@/lib/utils";

import { Bee, Ladybug, OrangeButterfly, PinkButterfly, PondFrog } from "./stage-animals-garden";
import { Cloud, Flower, Place, Sky, Tuft, type StageScene } from "./stage-scene-parts";

/** ฉากสวนดอกไม้และบึง (Stage 4 · 6.9.2) */

const PETALS = ["#ff7eb6", "#a56be0", "#ff9f5a"];
const BOWS = ["#ff9aa8", "#ffd36e", "#8fd6a0", "#8fc4f5"];

function GardenHorizon() {
  return (
    <Sky className="bg-[#e2f3ff] dark:bg-[#0c1f33]" ground="fill-[#c3ecab] dark:fill-[#1f4530]">
      <Cloud left="12%" top="1.5rem" width="5rem" />
      <Cloud left="70%" top="2rem" width="5.5rem" />
      <Place style={{ left: "50%", bottom: 0, width: "min(88%, 31rem)" }} className="-translate-x-1/2 dark:opacity-60">
        <svg viewBox="0 0 520 164" className="block w-full" fill="none" strokeWidth="13">
          {BOWS.map((color, index) => (
            <path key={color} d={`M${10 + index * 13} 164 A${250 - index * 13} ${150 - index * 13} 0 0 1 ${510 - index * 13} 164`} stroke={color} />
          ))}
        </svg>
      </Place>
      {[5, 12, 19, 81, 88, 95].map((left, index) => (
        <Place key={left} style={{ left: `${left}%`, bottom: "0.25rem", width: "2.25rem" }} className={cn("-translate-x-1/2", (index === 0 || index === 5) && "hidden @min-[24rem]:block")}>
          <Flower c={PETALS[index % 3]} />
        </Place>
      ))}
    </Sky>
  );
}

function FlowerPair() {
  return (
    <span className="flex items-end">
      <span className="block w-3/5">
        <Flower c="#ff9f5a" />
      </span>
      <span className="-ml-1 block w-2/5">
        <Flower c="#ff7eb6" />
      </span>
    </span>
  );
}

export const gardenScene: StageScene = {
  ground: "bg-[#c3ecab] dark:bg-[#1f4530]",
  pad: {
    shadow: "bg-[#a2d488] dark:bg-[#163323]",
    rim: "bg-white dark:bg-[#7c8b9c]",
    top: "bg-[#ffc7de] dark:bg-[#8c4a68]",
    topLocked: "bg-[#fbe4ee] dark:bg-[#5b4453]",
  },
  dotEdge: "stroke-[#83bd6a] dark:stroke-transparent",
  Horizon: GardenHorizon,
  Texture: () => <Tuft className="stroke-[#8fce78] dark:stroke-[#3a7050]" />,
  decor: [
    { Art: PinkButterfly, width: 8 },
    { Art: Bee, width: 6.5 },
    { Art: Ladybug, width: 6.5 },
    { Art: FlowerPair, width: 4.5, still: true },
    { Art: PondFrog, width: 8.5 },
    { Art: FlowerPair, width: 4.5, still: true },
    { Art: OrangeButterfly, width: 6 },
    { Art: Bee, width: 6 },
    { Art: Ladybug, width: 7.5 },
    { Art: PinkButterfly, width: 6.5 },
    { Art: PondFrog, width: 7.5 },
    { Art: FlowerPair, width: 4.5, still: true },
    { Art: Bee, width: 8 },
    { Art: OrangeButterfly, width: 6 },
    { Art: FlowerPair, width: 4.5, still: true },
    { Art: Ladybug, width: 6 },
  ],
  small: [Bee, OrangeButterfly, Ladybug],
};
