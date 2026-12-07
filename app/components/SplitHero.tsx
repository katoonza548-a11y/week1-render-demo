"use client";
import Link from "next/link";
import { useRef } from "react";

const GAP = 20; // ระยะห่างระหว่างเส้นแบ่งกับปุ่ม (px)

export default function SplitHero() {
  const box = useRef<HTMLDivElement>(null);
  const studentPane = useRef<HTMLElement>(null);
  const teacherPane = useRef<HTMLElement>(null);
  const pos = useRef(50);

  // เช็กเฉพาะปุ่ม "เข้าพื้นที่" ของแต่ละฝั่ง เส้นเลื่อนทับข้อความได้ แต่ไม่ทับปุ่ม
  const limits = () => {
    const b = box.current!.getBoundingClientRect();
    const pct = (px: number) => ((px - b.left) / b.width) * 100;
    const gap = (GAP / b.width) * 100;

    const sBtn = studentPane.current!.querySelector(".btn")!.getBoundingClientRect();
    const tBtn = teacherPane.current!.querySelector(".btn")!.getBoundingClientRect();

    const min = pct(sBtn.right) + gap; // ซ้ายสุด: พ้นขอบขวาของปุ่มฝั่งนักศึกษา
    const max = pct(tBtn.left) - gap;  // ขวาสุด: ก่อนถึงขอบซ้ายของปุ่มฝั่งอาจารย์

    if (min >= max) return { min: 8, max: 92 };
    return { min, max };
  };

  const set = (pct: number) => {
    const { min, max } = limits();
    pos.current = Math.max(min, Math.min(max, pct));
    box.current?.style.setProperty("--p", `${pos.current}%`);
  };

  const onMove = (e: React.PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") set(pos.current - 8);
    if (e.key === "ArrowRight") set(pos.current + 8);
  };

  return (
    <>
      <div ref={box} className="split" onPointerMove={onMove} onKeyDown={onKey} tabIndex={0}
        role="group" aria-label="เลื่อนเพื่อดูฝั่งนักศึกษาและฝั่งอาจารย์ (ใช้ลูกศรซ้าย-ขวาได้)">
        <section ref={teacherPane} className="pane t">
          <span className="ghost">อาจารย์</span>
          <h2>ตรวจ แนะนำ และให้คะแนน</h2>
          <p>เช็กลิสต์การตรวจงานและช่องเขียนความคิดเห็น อยู่ในที่เดียว</p>
          <Link href="/teacher" className="btn">เข้าพื้นที่อาจารย์</Link>
        </section>
        <section ref={studentPane} className="pane s">
          <span className="ghost">นักศึกษา</span>
          <h2>ลงมือทำ และดูความคืบหน้า</h2>
          <p>รวมผลงาน ปรับเปอร์เซ็นต์ที่ทำเสร็จ และจดสิ่งที่ต้องทำ</p>
          <Link href="/student" className="btn">เข้าพื้นที่ของเรา</Link>
        </section>
        <div className="handle" aria-hidden />
      </div>
      <p className="hint">เลื่อนเมาส์หรือนิ้วไปมา เพื่อสลับดูทั้งสองฝั่ง</p>
    </>
  );
} 