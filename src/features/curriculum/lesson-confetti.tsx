"use client";

import { useEffect, useState } from "react";

/**
 * confetti ตอนจบบท (spec "UI/UX": confetti เมื่อจบบท · หลักการใช้งาน ข้อ 7: prefers-reduced-motion ปิด)
 * CSS ล้วน (animate-confetti-fall ใน globals.css @theme) ตกครั้งเดียว · ถอดออกจากหน้าเมื่อจบ (~3.5 วิ) · ไม่บังการกด · screen reader ข้าม
 */

const PIECES = 40;
/** delay สูงสุด 0.6 + duration สูงสุด 3.0 วิ + เผื่อ */
const REMOVE_AFTER_MS = 3800;
const COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--success)"];

type Piece = { left: number; delay: number; duration: number; drift: number; size: number; color: string; round: boolean };

function makePieces(): Piece[] {
  return Array.from({ length: PIECES }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 1.8 + Math.random() * 1.2,
    drift: (Math.random() - 0.5) * 30,
    size: 6 + Math.random() * 6,
    color: COLORS[i % COLORS.length],
    round: i % 3 === 0,
  }));
}

export function LessonConfetti() {
  // สุ่มครั้งเดียวตอน mount (เกิดหลังกด "จบบท" เท่านั้น — ไม่มีปัญหา hydration)
  const [pieces] = useState(makePieces);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const id = window.setTimeout(() => setVisible(false), REMOVE_AFTER_MS);
    return () => window.clearTimeout(id);
  }, []);
  if (!visible) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
      {pieces.map((piece, i) => (
        <span
          key={i}
          className={piece.round ? "absolute top-0 animate-confetti-fall rounded-full" : "absolute top-0 animate-confetti-fall rounded-[2px]"}
          style={
            {
              left: `${piece.left}%`,
              width: piece.size,
              height: piece.round ? piece.size : piece.size * 1.6,
              backgroundColor: piece.color,
              animationDuration: `${piece.duration}s`,
              animationDelay: `${piece.delay}s`,
              "--confetti-drift": `${piece.drift}vw`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
