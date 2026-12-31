import { Deer, Owl, Rabbit, Squirrel } from "./stage-animals-forest";
import { Pine, Place, Sky, Tree, Tuft, type StageScene } from "./stage-scene-parts";

/** ฉากป่า (Stage 3 · 6.9.2) */

/** แนวต้นไม้ที่ขอบฟ้า: ตำแหน่ง % + ความกว้าง rem (ซ้อนกันเป็นป่าทุกขนาดจอ) */
const TREES = [
  [2, 6],
  [13, 5],
  [25, 7],
  [37, 5.25],
  [50, 6.5],
  [62, 5.5],
  [74, 7],
  [86, 5],
  [98, 6.5],
];

function ForestHorizon() {
  return (
    <Sky className="bg-[#d5f2e3] dark:bg-[#0c1f2b]" ground="fill-[#9ad6a0] dark:fill-[#17382a]">
      {TREES.map(([left, width], index) => (
        <Place key={left} style={{ left: `${left}%`, bottom: "0.25rem", width: `${width}rem` }} className="-translate-x-1/2 opacity-80">
          {index % 2 ? <Pine /> : <Tree />}
        </Place>
      ))}
    </Sky>
  );
}

function Mushrooms() {
  return (
    <svg viewBox="-20 -34 64 36" className="block w-full">
      {[
        [0, 1],
        [28, 0.7],
      ].map(([x, scale]) => (
        <g key={x} transform={`translate(${x} 0) scale(${scale})`}>
          <rect x="-5" y="-14" width="10" height="14" rx="4" fill="#fdf0dc" />
          <path d="M-16 -12 Q-14 -32 0 -32 Q14 -32 16 -12Z" fill="#e8534a" />
          <circle cx="-6" cy="-20" r="3" fill="#fff" />
          <circle cx="5" cy="-24" r="3" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}

export const forestScene: StageScene = {
  ground: "bg-[#9ad6a0] dark:bg-[#17382a]",
  pad: {
    shadow: "bg-[#76ba80] dark:bg-[#0f281d]",
    rim: "bg-[#b98a58] dark:bg-[#5f4526]",
    top: "bg-[#c4e59a] dark:bg-[#4a6b34]",
    topLocked: "bg-[#dcebc8] dark:bg-[#3b5238]",
  },
  dotEdge: "stroke-[#5da26b] dark:stroke-transparent",
  Horizon: ForestHorizon,
  Texture: () => <Tuft className="stroke-[#6bb377] dark:stroke-[#2f6048]" />,
  decor: [
    { Art: Deer, width: 8.5 },
    { Art: Owl, width: 7 },
    { Art: Squirrel, width: 7.5 },
    { Art: Mushrooms, width: 4, still: true },
    { Art: Rabbit, width: 8 },
    { Art: Pine, width: 4.5, still: true },
    { Art: Squirrel, width: 6.5 },
    { Art: Tree, width: 4.75, still: true },
    { Art: Owl, width: 8 },
    { Art: Rabbit, width: 6.5 },
    { Art: Deer, width: 7.5 },
    { Art: Pine, width: 4.5, still: true },
    { Art: Squirrel, width: 8 },
    { Art: Mushrooms, width: 4, still: true },
    { Art: Deer, width: 7 },
    { Art: Rabbit, width: 6.5 },
  ],
  small: [Rabbit, Squirrel, Owl],
};
