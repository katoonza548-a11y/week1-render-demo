import TeacherPanel from "./TeacherPanel";

export default function TeacherPage() {
  return (
    <main className="page">
      <div className="page-head teacher">
        <h1>พื้นที่สำหรับอาจารย์</h1>
        <p>ติ๊กเช็กลิสต์เพื่อดูคะแนนรวม และเขียนความคิดเห็นถึงนักศึกษา</p>
      </div>
      <TeacherPanel />
    </main>
  );
}