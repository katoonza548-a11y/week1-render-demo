export type Gender = "male" | "female";

function Male() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <rect width="100" height="100" fill="#bae6fd" />
      <path d="M12 100c2-21 17-29 38-29s36 8 38 29z" fill="#2563eb" />
      <rect x="42" y="60" width="16" height="16" rx="6" fill="#e8b98a" />
      <circle cx="27" cy="47" r="5" fill="#f2c79b" />
      <circle cx="73" cy="47" r="5" fill="#f2c79b" />
      <ellipse cx="50" cy="45" rx="23" ry="26" fill="#f6d1a7" />
      <path d="M25 46C22 22 38 13 50 13C64 13 79 22 75 46C72 36 66 30 60 28C52 33 38 33 34 28C30 32 27 38 25 46Z" fill="#2a1f1a" />
      <path d="M35 40q5-3 10 0M55 40q5-3 10 0" stroke="#2a1f1a" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <circle cx="41" cy="48" r="2.8" fill="#1f2937" />
      <circle cx="59" cy="48" r="2.8" fill="#1f2937" />
      <circle cx="42" cy="47" r="0.9" fill="#fff" />
      <circle cx="60" cy="47" r="0.9" fill="#fff" />
      <path d="M42 58q8 7 16 0" stroke="#7c2d12" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function Female() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden>
      <rect width="100" height="100" fill="#fbcfe8" />
      <path d="M23 50C19 20 36 11 50 11C66 11 81 20 77 50L81 86C70 94 30 94 19 86Z" fill="#4a2c1a" />
      <path d="M14 100c2-21 17-29 36-29s34 8 36 29z" fill="#ec4899" />
      <rect x="42" y="60" width="16" height="16" rx="6" fill="#e8b98a" />
      <ellipse cx="50" cy="45" rx="23" ry="26" fill="#f6d1a7" />
      <path d="M26 46C24 26 37 18 50 18C63 18 76 26 74 46C67 36 59 29 50 29C41 29 33 36 26 46Z" fill="#4a2c1a" />
      <path d="M36 42q5-3 9 0M55 42q4-3 9 0" stroke="#4a2c1a" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="41" cy="49" r="3" fill="#1f2937" />
      <circle cx="59" cy="49" r="3" fill="#1f2937" />
      <circle cx="42" cy="48" r="1" fill="#fff" />
      <circle cx="60" cy="48" r="1" fill="#fff" />
      <path d="M37 46l-3-1.5M63 46l3-1.5" stroke="#1f2937" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="34" cy="56" r="4.5" fill="#f87171" opacity=".4" />
      <circle cx="66" cy="56" r="4.5" fill="#f87171" opacity=".4" />
      <path d="M43 58q7 6 14 0" stroke="#be123c" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M64 22l10-7v14z" fill="#f43f5e" />
      <path d="M64 22l-10-7v14z" fill="#f43f5e" />
      <circle cx="64" cy="22" r="3.2" fill="#fb7185" />
    </svg>
  );
}

export default function Avatar({
  gender,
  size = 64,
  photo,
  photoPosition = "center",
}: {
  gender: Gender;
  size?: number;
  photo?: string;
  photoPosition?: string;
}) {
  return (
    <div className="avatar-img" style={{ width: size, height: size }} role="img"
      aria-label={gender === "male" ? "รูปผู้ชาย" : "รูปผู้หญิง"}>
      {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt="" style={{ objectPosition: photoPosition }} />
      ) : gender === "male" ? <Male /> : <Female />}
    </div>
  );
}