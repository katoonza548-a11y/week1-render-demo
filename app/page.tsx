import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <nav className="nav">
        <Link href="/">🏠 หน้าแรก</Link>
        <Link href="/student">🧑‍💻 ของเรา</Link>
        <Link href="/teacher">👩‍🏫 ของอาจารย์</Link>
      </nav>

      <section className="hero">
        <h1>Class Project Board</h1>
        <p>พื้นที่ส่งงานและตรวจงาน แยกส่วนของนักศึกษาและอาจารย์อย่างชัดเจน</p>
      </section>

      <section className="grid">
        <Link href="/student" className="card student">
          <span className="badge student">STUDENT</span>
          <h2>พื้นที่ของเรา</h2>
          <p>รวมผลงาน แผนการทำงาน และสิ่งที่ทำเสร็จแล้วในสัปดาห์นี้</p>
        </Link>

        <Link href="/teacher" className="card teacher">
          <span className="badge teacher">TEACHER</span>
          <h2>พื้นที่ของอาจารย์</h2>
          <p>เช็กลิสต์การตรวจงานและช่องความคิดเห็นสำหรับอาจารย์</p>
        </Link>
      </section>

      <p className="footer">Made with Next.js • week1-render-demo</p>
    </main>
  );
}