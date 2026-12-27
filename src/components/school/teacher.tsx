import { LESSON } from "@/content/school/text";

/** The teacher at the board, drawn here. Her mouth and arm move while the voice reads. */
export function Teacher({ speaking, className = "" }: { speaking: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 150 190" role="img" aria-label={LESSON.teacher} className={className}>
      {/* pointing arm and stick */}
      <g className={speaking ? "teacher-arm" : ""} style={{ transformOrigin: "98px 112px" }}>
        <line x1="128" y1="72" x2="146" y2="18" stroke="#b7791f" strokeWidth="4" strokeLinecap="round" />
        <path d="M96 116 L114 100 L128 74" fill="none" stroke="#0f766e" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="129" cy="71" r="8.5" fill="#9a5b34" />
      </g>
      {/* body */}
      <path d="M36 190 C34 142 40 106 72 104 C104 106 110 142 108 190 Z" fill="#0f766e" />
      <path d="M61 104 L72 126 L83 104 Z" fill="#fef3c7" />
      <path d="M44 122 C30 138 28 160 34 178" fill="none" stroke="#0d6660" strokeWidth="16" strokeLinecap="round" />
      <rect x="25" y="150" width="30" height="38" rx="3" fill="#f59e0b" transform="rotate(-6 40 170)" />
      <rect x="30" y="155" width="20" height="4" rx="2" fill="#fff7ed" transform="rotate(-6 40 170)" />
      {/* head */}
      <rect x="64" y="88" width="16" height="22" rx="7" fill="#8a4f2c" />
      <path d="M40 62 C36 22 60 10 74 11 C96 11 109 30 104 64 C103 80 99 92 95 94 L49 94 C44 90 41 78 40 62 Z" fill="#241a16" />
      <circle cx="94" cy="20" r="13" fill="#241a16" />
      <ellipse cx="72" cy="62" rx="26" ry="31" fill="#a3633a" />
      <path d="M46 54 C50 34 66 32 78 36 C88 38 97 44 98 56 C88 52 82 46 76 42 C68 50 56 54 46 54 Z" fill="#241a16" />
      <circle cx="62" cy="62" r="3.4" fill="#1b1310" />
      <circle cx="83" cy="62" r="3.4" fill="#1b1310" />
      <path d="M56 54 q6 -4 11 -1 M78 53 q6 -3 11 1" fill="none" stroke="#1b1310" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="62" cy="62" r="9" fill="none" stroke="#475569" strokeWidth="2" />
      <circle cx="83" cy="62" r="9" fill="none" stroke="#475569" strokeWidth="2" />
      <path d="M71 62 h3" stroke="#475569" strokeWidth="2" />
      {speaking ? <ellipse cx="72" cy="80" rx="6.5" ry="4.5" fill="#6b1d1d" className="teacher-mouth" style={{ transformOrigin: "72px 80px" }} /> : <path d="M63 78 q9 8 18 0" fill="none" stroke="#6b1d1d" strokeWidth="2.8" strokeLinecap="round" />}
    </svg>
  );
}
