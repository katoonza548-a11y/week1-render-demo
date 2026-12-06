import Link from "next/link";

const checklist = [
  "โครงสร้างโปรเจกต์ถูกต้อง",
  "โค้ดอ่านง่าย มีการแยก component",
  "ดีไซน์สวยงาม ใช้งานได้จริง",
  "มี commit message ที่ชัดเจน",
];

export default function TeacherPage() {
  return (
    <main className="container">
      <nav className="nav">
        <Link href="/">🏠 หน้าแรก</Link>
        <Link href="/student">🧑‍💻 ของเรา</Link>
      </nav>

      <span className="badge teacher">TEACHER ZONE</span>
      <h1 className="section-title">พื้นที่สำหรับอาจารย์</h1>

      <section className="grid">
        <article className="card teacher">
          <h2>เช็กลิสต์การตรวจงาน</h2>
          <ul>
            {checklist.map((c) => (
              <li key={c}>☐ {c}</li>
            ))}
          </ul>
        </article>

        <article className="card teacher">
          <h2>ความคิดเห็นของอาจารย์</h2>
          <p>
            {/* อาจารย์แก้ข้อความตรงนี้ได้เลย */}
            (ยังไม่มีความคิดเห็น)
          </p>
        </article>
      </section>
    </main>
  );
}