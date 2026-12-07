"use client";
import { useRef } from "react";

export default function TiltCard({
  children,
  accent = "student",
  className = "",
}: {
  children: React.ReactNode;
  accent?: "student" | "teacher";
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.transform = `perspective(900px) rotateX(${(y / r.height - 0.5) * -7}deg) rotateY(${(x / r.width - 0.5) * 7}deg) translateY(-4px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <div ref={ref} className={`card ${accent} ${className}`} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </div>
  );
}