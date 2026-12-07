"use client";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import TiltCard from "../components/TiltCard";
import CountUp from "../components/CountUp";
import { fireConfetti } from "../components/confetti";
type Project = { id: string; title: string; desc: string; tags: string[]; progress: number };
type Todo = { id: number; text: string; done: boolean };

const initialProjects: Project[] = [
  { id: "render", title: "Render Demo", desc: "ทดลอง Server / Client Rendering ใน Next.js", tags: ["Next.js", "SSR"], progress: 100 },
  { id: "landing", title: "Landing Page", desc: "หน้าแรกพร้อมดีไซน์และลูกเล่น", tags: ["CSS", "UI"], progress: 70 },
  { id: "board", title: "Class Project Board", desc: "เว็บแยกพื้นที่นักศึกษากับอาจารย์", tags: ["React", "TypeScript"], progress: 55 },
  { id: "deploy", title: "Deploy ขึ้น Vercel", desc: "นำเว็บขึ้นออนไลน์ให้อาจารย์เปิดดูได้", tags: ["Vercel"], progress: 0 },
];

const filters = [
  { key: "all", label: "ทั้งหมด" },
  { key: "done", label: "เสร็จแล้ว" },
  { key: "doing", label: "กำลังทำ" },
  { key: "todo", label: "ยังไม่เริ่ม" },
] as const;

const statusOf = (p: number) => (p >= 100 ? "done" : p <= 0 ? "todo" : "doing");
const statusLabel = { done: "เสร็จแล้ว", doing: "กำลังทำ", todo: "ยังไม่เริ่ม" };

export default function StudentBoard() {
  const [projects, setProjects] = useState(initialProjects);
  const [todos, setTodos] = useState<Todo[]>([{ id: 1, text: "เพิ่มอาจารย์และเพื่อนใน Collaborators", done: false }]);
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("student-board");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.projects) setProjects(d.projects);
        if (d.todos) setTodos(d.todos);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("student-board", JSON.stringify({ projects, todos })); } catch {}
  }, [projects, todos, ready]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(t);
  }, [toast]);

    const setProgress = (id: string, value: number) => {
    const prev = projects.find((p) => p.id === id);
    if (prev && value >= 100 && prev.progress < 100) {
      setToast(`🎉 "${prev.title}" เสร็จแล้ว`);
      fireConfetti();
    }
    setProjects((ps) => ps.map((p) => (p.id === id ? { ...p, progress: value } : p)));
  };

  const addTodo = () => {
    const t = text.trim();
    if (!t) return;
    setTodos((l) => [...l, { id: Date.now(), text: t, done: false }]);
    setText("");
  };

  const done = projects.filter((p) => p.progress >= 100).length;
  const avg = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);
  const shown = projects.filter((p) => filter === "all" || statusOf(p.progress) === filter);

  return (
    <>
      <div className="stats">
        <div className="card student stat"><strong><CountUp to={projects.length} /></strong><span>งานทั้งหมด</span></div>
        <div className="card student stat"><strong><CountUp to={done} /></strong><span>งานที่เสร็จแล้ว</span></div>
        <div className="card student stat"><strong><CountUp to={avg} suffix="%" /></strong><span>ความคืบหน้าเฉลี่ย</span></div>
      </div>

      <div className="filters" role="group" aria-label="กรองงานตามสถานะ">
        {filters.map((f) => (
          <button key={f.key} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>
        ))}
      </div>

      <div className="grid">
        {shown.map((p) => {
          const s = statusOf(p.progress);
          return (
            <TiltCard key={p.id} accent="student">
              <div className="row">
                <h3>{p.title}</h3>
                <span className={`chip ${s}`}>{statusLabel[s]}</span>
              </div>
              <p>{p.desc}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <div className="bar"><b style={{ ["--w" as string]: `${ready ? p.progress : 0}%` }} /></div>
              <div className="row"><small>ความคืบหน้า</small><strong>{p.progress}%</strong></div>
              <input type="range" min={0} max={100} step={5} value={p.progress}
                aria-label={`ความคืบหน้าของ ${p.title}`}
                onChange={(e) => setProgress(p.id, Number(e.target.value))} />
            </TiltCard>
          );
        })}
        {shown.length === 0 && <p className="empty">ไม่มีงานในสถานะนี้ ลองเลือกสถานะอื่น</p>}
      </div>

      <section className="section">
        <h2>สิ่งที่ต้องทำ</h2>
        <div className="add">
          <input value={text} placeholder="พิมพ์งานที่ต้องทำ แล้วกด Enter" aria-label="เพิ่มสิ่งที่ต้องทำ"
            onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addTodo()} />
          <button className="btn solid" onClick={addTodo}>เพิ่มงาน</button>
        </div>
        <ul className="list">
          {todos.map((t) => (
            <li key={t.id} className={t.done ? "done" : ""}>
              <input type="checkbox" checked={t.done} aria-label={t.text}
                onChange={() => setTodos((l) => l.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
              <span>{t.text}</span>
              <button className="x" aria-label={`ลบ ${t.text}`} onClick={() => setTodos((l) => l.filter((x) => x.id !== t.id))}>✕</button>
            </li>
          ))}
        </ul>
        {todos.length === 0 && <p className="empty">ยังไม่มีงานที่ต้องทำ พิมพ์งานแรกด้านบนได้เลย</p>}
      </section>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}