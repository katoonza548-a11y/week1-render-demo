import TiltCard from "../components/TiltCard";
import Avatar, { type Gender } from "../components/Avatar";
import { profile as p } from "./profile";

type Person = {
  name: string;
  nickname: string;
  gender: Gender;
  photo?: string;
  photoPosition?: string;
  role: string;
  studentId: string;
  major: string;
  year: string;
  bio: string;
};

function PersonCard({ person }: { person: Person }) {
  const info = [
    ["รหัสนักศึกษา", person.studentId],
    ["สาขา", person.major],
    ["ชั้นปี", person.year],
  ];

  return (
    <TiltCard accent="student">
      <div className="profile-top">
        <Avatar gender={person.gender} size={72} photo={person.photo} photoPosition={person.photoPosition} />
        <div>
          <h3>{person.name}</h3>
          <p>ชื่อเล่น {person.nickname}</p>
        </div>
      </div>
      <p>{person.bio}</p>
      <dl className="info">
        {info.map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
        ))}
      </dl>
    </TiltCard>
  );
}

export default function StudentProfile() {
  const team: Person[] = [p, p.friend];

  return (
    <section className="section">
      <h2>ข้อมูลนักศึกษา</h2>
      <div className="grid">
        <PersonCard person={p} />
        <PersonCard person={p.friend} />

        <TiltCard accent="student">
          <h3 style={{ marginBottom: 8 }}>สมาชิกในทีม</h3>
          {team.map((m) => (
            <div key={m.studentId} className="member">
              <Avatar gender={m.gender} size={44} photo={m.photo} photoPosition={m.photoPosition} />
              <div><strong>{m.name}</strong><p>{m.role}</p></div>
            </div>
          ))}
        </TiltCard>
      </div>
    </section>
  );
}