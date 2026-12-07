import Typing from "./components/Typing";
import SplitHero from "./components/SplitHero";

const steps = [
  { title: "ทำงานบน branch ของเรา", desc: <>แก้โค้ดและ commit ที่ <span className="code">student-work</span></> },
  { title: "ส่งขึ้น GitHub", desc: <>รัน <span className="code">git push</span> เพื่ออัปโหลดงาน</> },
  { title: "เปิด Pull Request", desc: "เมื่อพร้อมส่ง ให้เปิด PR จาก student-work ไป main และแท็กอาจารย์" },
  { title: "อาจารย์ตรวจและอนุมัติ", desc: "อาจารย์คอมเมนต์ทีละบรรทัดหรือกด Approve แล้วจึง Merge เข้า main" },
];

export default function Home() {
  return (
    <main className="page">
      <div className="page-head">
        <h1><Typing text="Class Project Board" /></h1>
        <p>โปรเจกต์ส่งอาจารย์ และ แยกพื้นที่กันชัดเจน โดยตรวจและแก้ไขได้ไม่ปนกัน</p>
      </div>

      <div className="section" style={{ marginTop: 32 }}>
        <SplitHero />
      </div>

      <section className="section">
        <h2>ขั้นตอนการส่งงาน</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <div><b>{s.title}</b><span>{s.desc}</span></div>
            </li>
          ))}
        </ol>
      </section>

    </main>
  );
}