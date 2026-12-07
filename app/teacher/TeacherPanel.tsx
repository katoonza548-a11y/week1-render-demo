"use client";
import { useEffect, useState } from "react";
import TiltCard from "../components/TiltCard";

// อาจารย์แก้หัวข้อและคะแนนตรงนี้ได้เลย (รวมกันให้ได้ 100)
const checklist = [
  { id: "structure", label: "โครงสร้างโปรเจกต์ถูกต้อง", points: 20 },
  { id: "readable", label: "โค้ดอ่านง่าย แยก component ชัดเจน", points: 25 },
  { id: "design", label: "ดีไซน์สวยงาม ใช้งานได้จริง", points: 25 },
  { id: "commit", label: "commit message ชัดเจน", points: 15 },
  { id: "works", label: "เว็บทำงานได้ ไม่มี error", points: 15 },
];

type Comment = { id: number; text: string; time: string };

const grade = (s: number) => (s >= 80 ? "A" : s >= 70 ? "B" : s >= 60 ? "C" : s >= 50 ? "D" : "F");
const R = 64;
const C = 2 * Math.PI * R;

export default function TeacherPanel() {
  const [checked, setChecked] = useState<string[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("teacher-review");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.checked) setChecked(d.checked);
        if (d.comments) setComments(d.comments);
      }
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem("teacher-review", JSON.stringify({ checked, comments })); } catch {}
  }, [checked, comments, ready]);

  const score = checklist.filter((c) => checked.includes(c.id)).reduce((s, c) => s + c.points, 0);
  const all = checked.length === checklist.length;

  const toggle = (id: string) =>
    setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const addComment = () => {
    const t = text.trim();
    if (!t) return;
    setComments((l) => [{ id: Date.now(), text: t, time: new Date().toLocaleString("th-TH") }, ...l]);
    setText("");
  };

  return (
    <div className="grid" style={{ marginTop: 32 }}>
      <TiltCard accent="teacher">
        <div className="review-top">
          <div className="ring" role="img" aria-label={`คะแนนรวม ${score} จาก 100`}>
            <svg width="150" height="150" viewBox="0 0 150 150">
              <circle className="bg" cx="75" cy="75" r={R} />
              <circle className="fg" cx="75" cy="75" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)} />
            </svg>
            <div className="num">{score}<small>เกรด {grade(score)}</small></div>
          </div>
          <div>
            <h3>เช็กลิสต์การตรวจงาน</h3>
            <span className={`chip ${all ? "done" : "todo"}`}>{all ? "ตรวจครบแล้ว" : `ตรวจแล้ว ${checked.length}/${checklist.length}`}</span>
          </div>
        </div>
        <ul className="list" style={{ marginTop: 20 }}>
          {checklist.map((c) => (
            <li key={c.id} className={checked.includes(c.id) ? "done" : ""}>
              <input type="checkbox" checked={checked.includes(c.id)} onChange={() => toggle(c.id)} aria-label={c.label} />
              <span>{c.label}</span>
              <small>{c.points} คะแนน</small>
            </li>
          ))}
        </ul>
      </TiltCard>

      <TiltCard accent="teacher">
        <h3>ความคิดเห็นของอาจารย์</h3>
        <textarea className="field" value={text} placeholder="เขียนข้อเสนอแนะถึงนักศึกษา" aria-label="ความคิดเห็น"
          onChange={(e) => setText(e.target.value)} />
        <button className="btn solid" style={{ ["--tone" as string]: "var(--teacher)", margin: "12px 0 16px" }} onClick={addComment}>
          บันทึกความคิดเห็น
        </button>
        <ul className="list">
          {comments.map((c) => (
            <li key={c.id} className="comment">
              <div className="row"><small>{c.time}</small>
                <button className="x" aria-label="ลบความคิดเห็น" onClick={() => setComments((l) => l.filter((x) => x.id !== c.id))}>✕</button>
              </div>
              <span>{c.text}</span>
            </li>
          ))}
        </ul>
        {comments.length === 0 && <p className="empty">ยังไม่มีความคิดเห็น เขียนข้อความแรกด้านบนได้เลย</p>}
      </TiltCard>
    </div>
  );
}