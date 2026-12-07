import StudentBoard from "./StudentBoard";
import StudentProfile from "./StudentProfile";

export default function StudentPage() {
  return (
    <main className="page">
      <div className="page-head student">
        <h1>ผลงานของเรา</h1>
        <p>ผลงาน ITR1 AND IT2</p>
      </div>
      <StudentProfile />
      <StudentBoard />
    </main>
  );
}