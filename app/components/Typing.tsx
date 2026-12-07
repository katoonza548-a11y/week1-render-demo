"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

export default function Typing({ text, speed = 70 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) { clearInterval(id); return v; }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);

    return (
    <span className="typing" aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
      <i className="caret" aria-hidden />
    </span>
  );
}