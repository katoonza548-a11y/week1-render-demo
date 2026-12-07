"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";


const links = [
  { href: "/", label: "หน้าแรก", tone: "" },
  { href: "/student", label: "ของเรา", tone: "student" },
  { href: "/teacher", label: "ของอาจารย์", tone: "teacher" },
];

export default function Navbar() {
  const path = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      }
    } catch {}
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  };

  return (
    <header className="nav">
      <div className="nav-in">
        <Link href="/" className="brand"><i /> Class Board</Link>
        {links.map((l) => (
          <Link key={l.href} href={l.href} data-tone={l.tone}
            className={`link ${path === l.href ? "active" : ""}`}>
            {l.label}
          </Link>
        ))}
        <button className="icon-btn" onClick={toggle} aria-label="สลับโหมดสว่าง/มืด">
          {theme === "dark" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}