import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import { desertScene } from "./stage-scene-desert";
import { farmScene } from "./stage-scene-farm";
import { forestScene } from "./stage-scene-forest";
import { gardenScene } from "./stage-scene-garden";
import { BOB, DRIFT, Place, type StageScene } from "./stage-scene-parts";
import { savannaScene } from "./stage-scene-savanna";
import { seaScene } from "./stage-scene-sea";
import { snowScene } from "./stage-scene-snow";

/**
 * ฉากประจำ Stage + สัตว์ (6.9 — ผู้ใช้สั่ง 2026-12-31: แต่ละ Stage ฉากไม่ซ้ำ มีสัตว์ที่อยู่ในที่แบบนั้น)
 * แต่ละฉากอยู่ใน stage-scene-<ชื่อ>.tsx + สัตว์ใน stage-animals-<ชื่อ>.tsx · ภาพตกแต่งล้วน (aria-hidden, กดไม่ได้)
 * ตำแหน่งตายตัวตามลำดับบท (SSR/ทุกครั้งเหมือนกัน) และอยู่เฉพาะที่ว่าง ไม่ทับป้ายชื่อบท:
 * - บทที่วงอยู่กลางจอ (ทุก 4 บท) → ข้างซ้ายของวง ทุกขนาดจอ
 * - บทอื่น → ฝั่งตรงข้ามป้าย เฉพาะแผนที่กว้าง ≥ 34rem · จอแคบ → ตัวเล็กในช่องระหว่างแถว (ซ่อนเมื่อแคบกว่า 17rem เพราะป้ายสูง · เว้นแถวติดบทถัดไป เพราะกล่อง "เริ่มเรียน" สูง)
 */

/** ฉากตาม stage slug — Stage ที่ไม่มีในนี้ใช้ฉากทะเลเดิมใน stage-map */
export const STAGE_SCENES: Partial<Record<string, StageScene>> = {
  "01-baby": seaScene,
  "02-toddler": farmScene,
  "03-preschool": forestScene,
  "04-kindergarten": gardenScene,
  "05-early-grade": savannaScene,
  "06-grade-school": snowScene,
  "07-middle-school": desertScene,
};

export function SceneScenery({
  scene,
  count,
  currentIndex,
  x: xOf,
  y: yOf,
}: {
  scene: StageScene;
  count: number;
  currentIndex: number;
  x: (index: number) => number;
  y: (index: number) => number;
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 @container">
      <scene.Horizon />
      {Array.from({ length: count }, (_, index) => {
        const { Art, width, still } = scene.decor[index % scene.decor.length];
        const Small = scene.small[Math.floor(index / 4) % scene.small.length];
        const x = xOf(index);
        const y = yOf(index);
        const centered = x === 50;
        const onLeft = centered || x > 50;
        const hasSmall = index % 4 === 2 && index !== currentIndex && index + 1 !== currentIndex;
        // อีกฝั่งของป้าย: วงห่างขอบไม่เกิน 32% + ป้ายกว้างสุด 17.75rem → ที่เหลือ 68% - 17.75rem (เว้นขอบ 4%)
        // กลางจอ: กว้างไม่เกินที่ว่างซ้ายของเกาะ (เกาะบทถัดไปกว้างครึ่งละ ~4.4rem)
        const style: CSSProperties = centered
          ? { left: "calc(25% - 2.25rem)", top: `${y + 0.5}rem`, width: `min(${width}rem, calc(50% - 4.75rem))` }
          : { [onLeft ? "left" : "right"]: "4%", top: `${y + 0.5}rem`, width: `min(${width}rem, calc(64% - 18rem))` };
        const delay = { animationDelay: `${-(index % 5) * 0.7}s` };
        return (
          <span key={index}>
            <Place style={{ left: x <= 50 ? "84%" : "12%", top: `${y + 2.25}rem` }} className={centered || scene.textureUnderAnimals ? undefined : hasSmall ? "@min-[17rem]:hidden" : "@min-[34rem]:hidden"}>
              <scene.Texture />
            </Place>
            <Place style={style} className={cn("-translate-y-1/2", centered ? "-translate-x-1/2" : "hidden @min-[34rem]:block")}>
              <span className={cn("block", still ? "" : index % 2 ? DRIFT : BOB)} style={delay}>
                <span className={cn("block dark:brightness-90", onLeft && "-scale-x-100")}>
                  <Art />
                </span>
              </span>
            </Place>
            {hasSmall && (
              <Place
                style={{ left: onLeft ? "12%" : "86%", top: `${y + 3.75}rem`, width: "2.5rem" }}
                className="hidden -translate-x-1/2 -translate-y-1/2 @min-[17rem]:block @min-[34rem]:hidden"
              >
                <span className={cn("block", DRIFT)} style={delay}>
                  <span className={cn("block dark:brightness-90", onLeft && "-scale-x-100")}>
                    <Small />
                  </span>
                </span>
              </Place>
            )}
          </span>
        );
      })}
    </div>
  );
}
