import Link from "next/link";

const works = [
  { title: "Render Demo", desc: "ทดลอง Server / Client Rendering ใน Next.js", status: "✅ เสร็จแล้ว" },
  { title: "Landing Page", desc: "หน้าแรกของโปรเจกต์พร้อมดีไซน์ Glass UI", status: "🛠 กำลังทำ" },
  { title: "Deploy", desc: "นำเว็บขึ้น Vercel", status: "⏳ ยังไม่เริ่ม" },
];

export default function StudentPage() {
  return (
    <main className="container">
      <nav className="nav">
        <Link href="/">🏠 หน้าแรก</Link>
        <Link href="/teacher">👩‍🏫 ของอาจารย์</Link>
      </nav>

      <span className="badge student">STUDENT ZONE</span>
      <h1 className="section-title">ผลงานของเรา</h1>

      <section className="grid">
        {works.map((w) => (
          <article key={w.title} className="card student">
            <h2>{w.title}</h2>
            <p>{w.desc}</p>
            <p style={{ marginTop: 12 }}>{w.status}</p>
          </article>
        ))}
      </section>
    </main>
  );
}