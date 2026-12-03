"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * แถบระดับเสียงไมค์ (spec "การพูด": ให้รู้ว่าไมค์ได้ยินอยู่) — getUserMedia stream → AnalyserNode → ค่าความดัง 0–1
 * อัปเดตทุกเฟรม (requestAnimationFrame) · ปิด AudioContext เมื่อ stream เปลี่ยน/unmount · ไม่บันทึกเสียง
 */

const BARS = 7;

export function MicLevelMeter({ stream, className }: { stream: MediaStream | null; className?: string }) {
  const t = useTranslations("speech");
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!stream) return;
    const context = new AudioContext();
    const analyser = context.createAnalyser();
    analyser.fftSize = 512;
    context.createMediaStreamSource(stream).connect(analyser);
    const samples = new Uint8Array(analyser.fftSize);
    let frame = 0;
    const tick = () => {
      analyser.getByteTimeDomainData(samples);
      let sum = 0;
      for (const sample of samples) {
        const value = (sample - 128) / 128;
        sum += value * value;
      }
      // RMS ของเสียงพูดปกติอยู่ราว 0.02–0.3 → ขยายให้เห็นชัด
      setLevel(Math.min(1, Math.sqrt(sum / samples.length) * 4));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      void context.close();
      setLevel(0);
    };
  }, [stream]);

  const active = Math.round(level * BARS);
  return (
    <div
      role="meter"
      aria-label={t("level")}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(level * 100)}
      className={cn("flex h-8 items-end gap-1", className)}
    >
      {Array.from({ length: BARS }, (_, i) => (
        <span
          key={i}
          className={cn("w-2 rounded-full", i < active ? "bg-primary" : "bg-muted-foreground/30")}
          style={{ height: `${30 + (i / (BARS - 1)) * 70}%` }}
        />
      ))}
    </div>
  );
}
