import { BlueFish, Crab, Octopus, OrangeFish, SeaTurtle, YellowFish } from "./stage-animals-sea";
import { Cloud, DRIFT, Place, Sky, type StageScene } from "./stage-scene-parts";

/** ฉากทะเล (Stage 1 · 6.9.1) */

function SeaHorizon() {
  return (
    <>
      <Sky className="bg-[#dff4ff] dark:bg-[#0c1f33]" ground="fill-[#a9def5] dark:fill-[#12304a]">
        <Place style={{ left: "84%", top: "1.75rem", width: "4.25rem", height: "4.25rem" }} className="-translate-x-1/2 rounded-full bg-[#ffd65c] dark:bg-[#f3e3b0]" />
        <Cloud left="10%" top="2rem" width="5.5rem" />
        <Cloud left="50%" top="1.5rem" width="3.75rem" />
      </Sky>
      <Place style={{ left: "29%", top: "5.25rem", width: "7.25rem" }} className="-translate-x-1/2">
        <svg viewBox="-58 -72 116 86" className="block w-full">
          <ellipse cx="0" cy="2" rx="58" ry="12" className="fill-[#f4e1ae] dark:fill-[#6b5a35]" />
          <path d="M-6 -2 Q-3 -24 3 -48" stroke="#9a6b3f" strokeWidth="6" fill="none" strokeLinecap="round" />
          <path
            d="M3 -48 Q-19 -64 -34 -42 Q-14 -50 3 -48Z M3 -48 Q25 -64 40 -42 Q20 -50 3 -48Z M3 -48 Q-15 -76 -28 -68 Q-10 -62 3 -48Z M3 -48 Q21 -76 34 -68 Q16 -62 3 -48Z"
            className="fill-[#3fa968] dark:fill-[#2f7d4e]"
          />
        </svg>
      </Place>
      <Place style={{ left: "64%", top: "6.25rem", width: "3.25rem" }} className={DRIFT}>
        <svg viewBox="-26 -48 52 62" className="block w-full">
          <path d="M-26 0 h52 l-9 13 h-34Z" fill="#c9844e" />
          <path d="M0 -3 V-48 L26 -10Z" className="fill-white dark:fill-[#d5deea]" />
          <path d="M-3 -3 V-38 L-21 -9Z" fill="#ffd36e" />
        </svg>
      </Place>
    </>
  );
}

function Coral() {
  return (
    <svg viewBox="-28 -40 56 44" className="block w-full" fill="none" stroke="#ff8d8d" strokeWidth="7" strokeLinecap="round">
      <path d="M0 0 V-30 M0 -8 Q-16 -10 -15 -26 M0 -14 Q14 -16 14 -34 M-15 -18 L-22 -24" />
    </svg>
  );
}

function Seaweed() {
  return (
    <svg viewBox="-20 -46 40 50" className="block w-full" fill="none" stroke="#3aa389" strokeWidth="6" strokeLinecap="round">
      <path d="M-8 0 q-8 -12 0 -22 t0 -20 M6 0 q8 -10 0 -18 t0 -16" />
    </svg>
  );
}

function Wave() {
  return (
    <svg className="stroke-[#7fc6e6] dark:stroke-[#2b5a80]" width="38" height="8" viewBox="0 0 38 8" fill="none">
      <path d="M1 6 q6 -5 12 0 t12 0 t12 0" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export const seaScene: StageScene = {
  ground: "bg-[#a9def5] dark:bg-[#12304a]",
  pad: {
    shadow: "bg-[#7fc3e4]/45 dark:bg-[#0d2539]",
    rim: "bg-[#f4e1ae] dark:bg-[#6b5a35]",
    top: "bg-[#9bdba8] dark:bg-[#2f6b45]",
    topLocked: "bg-[#c9e6cf] dark:bg-[#2b4a37]",
  },
  dotEdge: "stroke-[#5fb0d6] dark:stroke-transparent",
  Horizon: SeaHorizon,
  Texture: Wave,
  textureUnderAnimals: true,
  decor: [
    { Art: SeaTurtle, width: 8.5 },
    { Art: OrangeFish, width: 7 },
    { Art: Octopus, width: 7.5 },
    { Art: Crab, width: 6.5 },
    { Art: BlueFish, width: 8 },
    { Art: Coral, width: 3.25, still: true },
    { Art: YellowFish, width: 5 },
    { Art: Seaweed, width: 2.5, still: true },
    { Art: Octopus, width: 7.5 },
    { Art: BlueFish, width: 6.5 },
    { Art: SeaTurtle, width: 7.5 },
    { Art: Coral, width: 3.25, still: true },
    { Art: Crab, width: 7.5 },
    { Art: YellowFish, width: 5.5 },
    { Art: Seaweed, width: 2.75, still: true },
    { Art: OrangeFish, width: 6 },
  ],
  small: [YellowFish, OrangeFish, BlueFish],
};
