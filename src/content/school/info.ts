// The Mauritian school programme: stages, subjects and the grades each one covers.
// Safe to import anywhere: the lessons and questions are in ./index.ts (server only).
// Exam facts were checked in December 2026 on the MES site and in its published timetables.

export type StageId = "psac" | "nce" | "sc" | "hsc";
export type SchoolSubject =
  | "maths" | "addmaths" | "english" | "french" | "science" | "history_geo" | "physics" | "chemistry" | "biology"
  | "bee" | "ict" | "accounting" | "economics" | "business" | "computer";

export type Stage = {
  id: StageId;
  code: string;
  name: string;
  grades: number[];
  ages: string;
  line: string;
  exam: string;
  syllabus: string;
  gradient: string;
  emoji: string;
};

export const STAGES: Stage[] = [
  { id: "psac", code: "PSAC", name: "Primary School Achievement Certificate", grades: [1, 2, 3, 4, 5, 6], ages: "5 to 11", emoji: "🎒", gradient: "from-orange-500 to-rose-500",
    line: "Strong basics from Grade 1, then the PSAC assessment.", exam: "Grade 5: modular papers in Science and in History and Geography. Grade 6: English, French, Mathematics, Science, History and Geography.", syllabus: "National primary curriculum (MIE)" },
  { id: "nce", code: "NCE", name: "National Certificate of Education", grades: [7, 8, 9], ages: "12 to 14", emoji: "🔬", gradient: "from-sky-500 to-indigo-600",
    line: "Three years of lower secondary, up to the Grade 9 assessment.", exam: "End of Grade 9: English, French, Mathematics, Sciences, ICT, Business and Entrepreneurship, Social and Modern Studies and more.", syllabus: "National lower secondary curriculum (MIE)" },
  { id: "sc", code: "SC", name: "School Certificate", grades: [10, 11], ages: "15 to 16", emoji: "📐", gradient: "from-emerald-500 to-teal-700",
    line: "Two years to the School Certificate.", exam: "End of Grade 11: Cambridge O Level papers.", syllabus: "Cambridge O Level topics" },
  { id: "hsc", code: "HSC", name: "Higher School Certificate", grades: [12, 13], ages: "17 to 18", emoji: "🎓", gradient: "from-violet-500 to-fuchsia-700",
    line: "The last two years, up to A Level.", exam: "End of Grade 13: Cambridge International AS and A Level papers.", syllabus: "Cambridge AS and A Level topics" },
];

export type SubjectInfo = { id: SchoolSubject; name: string; short: string; emoji: string; gradient: string; tint: string; lang: "en" | "fr"; grades: number[] };
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const SUBJECTS: SubjectInfo[] = [
  { id: "maths", name: "Mathematics", short: "Maths", emoji: "🧮", gradient: "from-sky-600 to-blue-800", tint: "bg-sky-50 ring-sky-200", lang: "en", grades: range(1, 13) },
  { id: "english", name: "English", short: "English", emoji: "📖", gradient: "from-rose-600 to-pink-800", tint: "bg-rose-50 ring-rose-200", lang: "en", grades: range(1, 13) },
  { id: "french", name: "French", short: "French", emoji: "🥐", gradient: "from-violet-600 to-purple-800", tint: "bg-violet-50 ring-violet-200", lang: "fr", grades: range(1, 13) },
  { id: "science", name: "Science", short: "Science", emoji: "🔬", gradient: "from-emerald-600 to-green-800", tint: "bg-emerald-50 ring-emerald-200", lang: "en", grades: range(4, 9) },
  { id: "history_geo", name: "History and Geography", short: "History & Geo", emoji: "🗺️", gradient: "from-amber-700 to-orange-800", tint: "bg-amber-50 ring-amber-200", lang: "en", grades: range(4, 9) },
  { id: "bee", name: "Business and Entrepreneurship", short: "Business", emoji: "💡", gradient: "from-orange-700 to-red-800", tint: "bg-orange-50 ring-orange-200", lang: "en", grades: range(7, 9) },
  { id: "ict", name: "ICT", short: "ICT", emoji: "💻", gradient: "from-slate-600 to-slate-800", tint: "bg-slate-50 ring-slate-200", lang: "en", grades: range(7, 9) },
  { id: "physics", name: "Physics", short: "Physics", emoji: "🧲", gradient: "from-blue-700 to-indigo-900", tint: "bg-blue-50 ring-blue-200", lang: "en", grades: range(10, 13) },
  { id: "chemistry", name: "Chemistry", short: "Chemistry", emoji: "🧪", gradient: "from-teal-600 to-cyan-800", tint: "bg-teal-50 ring-teal-200", lang: "en", grades: range(10, 13) },
  { id: "biology", name: "Biology", short: "Biology", emoji: "🌿", gradient: "from-green-700 to-emerald-900", tint: "bg-green-50 ring-green-200", lang: "en", grades: range(10, 13) },
  { id: "accounting", name: "Accounting", short: "Accounting", emoji: "📒", gradient: "from-amber-700 to-yellow-900", tint: "bg-yellow-50 ring-yellow-200", lang: "en", grades: range(10, 13) },
  { id: "economics", name: "Economics", short: "Economics", emoji: "📈", gradient: "from-fuchsia-700 to-purple-900", tint: "bg-fuchsia-50 ring-fuchsia-200", lang: "en", grades: range(10, 13) },
  { id: "business", name: "Business Studies", short: "Business", emoji: "🏢", gradient: "from-orange-700 to-red-800", tint: "bg-orange-50 ring-orange-200", lang: "en", grades: range(10, 13) },
  { id: "computer", name: "Computer Science", short: "Computer Sc.", emoji: "🖥️", gradient: "from-slate-600 to-slate-800", tint: "bg-slate-50 ring-slate-200", lang: "en", grades: range(10, 13) },
  { id: "addmaths", name: "Additional Mathematics", short: "Add. Maths", emoji: "∫", gradient: "from-cyan-700 to-blue-900", tint: "bg-cyan-50 ring-cyan-200", lang: "en", grades: [11] },
];

export const GRADES = range(1, 13);
export const isGrade = (n: unknown): n is number => typeof n === "number" && GRADES.includes(n);
export const isSubject = (s: unknown): s is SchoolSubject => SUBJECTS.some((x) => x.id === s);
export const subjectInfo = (id: SchoolSubject): SubjectInfo => SUBJECTS.find((s) => s.id === id)!;
export const subjectsOf = (grade: number): SubjectInfo[] => SUBJECTS.filter((s) => s.grades.includes(grade));
export const stageOf = (grade: number): Stage => STAGES.find((s) => s.grades.includes(grade))!;

/** The grades an exam paper covers: the exam year looks back over the years it examines. */
export function covers(grade: number, subject: SchoolSubject): number[] {
  const from = grade === 6 ? 5 : grade === 9 ? 7 : grade === 11 ? 10 : grade === 13 ? 12 : grade;
  return range(from, grade).filter((g) => subjectInfo(subject).grades.includes(g));
}

/** Questions in a full practice paper, and the minutes for it on the screen. */
export const PAPER_SIZE = 40;
export const paperMinutes = (grade: number) => (grade <= 3 ? 40 : grade <= 6 ? 50 : 60);

export const XP = { right: 10, lesson: 50, game: 20 } as const;
/** Each level needs a little more than the last: 200, 500, 900, 1 400... */
export function levelFor(xp: number): { level: number; from: number; to: number } {
  let level = 1, from = 0, step = 200;
  while (xp >= from + step) {
    from += step;
    step += 100;
    level++;
  }
  return { level, from, to: from + step };
}
