import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icons";
import { chaptersOf } from "@/content/school";
import { isGrade, isSubject, stageOf, subjectInfo, type SchoolSubject } from "@/content/school/info";
import { NAV, SCHOOL } from "@/content/school/text";
import { currentUser } from "@/lib/auth";
import { schoolSummary } from "@/lib/school";
import { Badge, LocalBadge } from "./local";
import type { Place } from "./store";

/** The student whose account keeps the work, or null for a visitor (and for parents and tutors looking around). */
export async function schoolStudent(): Promise<{ id: number; name: string } | null> {
  const user = await currentUser();
  return user?.role === "student" ? { id: user.id, name: user.name } : null;
}

/** Grade and subject from the address, or a 404. */
export function placeFrom(grade: string, subject: string): Place {
  const g = Number(grade);
  if (!/^\d{1,2}$/.test(grade) || !isGrade(g) || !isSubject(subject) || !chaptersOf(g, subject).length) notFound();
  return { grade: g, subject };
}
export const placeName = (p: Place) => `${SCHOOL.grade(p.grade)} ${subjectInfo(p.subject).name}`;

/** The thin bar over every page of the school. */
export async function SchoolBar({ here }: { here?: "progress" | "past" }) {
  const student = await schoolStudent();
  const s = student && (await schoolSummary(student.id));
  const link = (href: string, label: React.ReactNode, on: boolean) => <Link href={href} aria-current={on ? "page" : undefined} className={`flex min-h-11 items-center rounded-lg px-1.5 sm:px-3 ${on ? "bg-ink-100 text-ink-900" : "text-ink-700 hover:bg-ink-100"}`}>{label}</Link>;
  return (
    <nav aria-label={NAV.home} className="-mx-1.5 -mt-5 mb-4 flex flex-wrap items-center text-[13px] font-semibold sm:mx-0 sm:-mt-3 sm:mb-6 sm:gap-1 sm:text-sm print:hidden">
      {link("/school", NAV.home, false)}
      {link("/school/past-papers", NAV.past, here === "past")}
      <span className="flex-1" />
      {link("/school/progress", <span className="flex items-center gap-2 sm:gap-3">{s ? s.recent.length > 0 && <Badge streak={s.streak} xp={s.xp} /> : <LocalBadge />}<span>{NAV.progress}</span></span>, here === "progress")}
    </nav>
  );
}

/** Title block of a page inside a subject. */
export function SubjectHead({ place, title, text, back }: { place: Place; title: string; text?: string; back: { href: string; label: string } }) {
  const s = subjectInfo(place.subject);
  return (
    <header className={`mb-5 rounded-2xl bg-gradient-to-br ${s.gradient} px-4 py-3 sm:mb-6 sm:py-6 text-white sm:px-8 print:hidden`}>
      <Link href={back.href} className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-white"><Icon name="arrow" className="h-4 w-4 rotate-180" /> {back.label}</Link>
      <div className="mt-1 flex items-center gap-4">
        <span className="text-4xl sm:text-5xl" aria-hidden="true">{s.emoji}</span>
        <div className="min-w-0"><h1 className="text-2xl font-bold leading-tight sm:text-3xl" lang={s.lang === "fr" && !title.startsWith(SCHOOL.grade(place.grade)) ? "fr" : undefined}>{title}</h1>{text && <p className="mt-1 text-white/90">{text}</p>}</div>
      </div>
    </header>
  );
}
export const backToSubject = (p: Place) => ({ href: `/school/${p.grade}/${p.subject}`, label: placeName(p) });

/** Links to the same subject in the other grades of the stage. */
export function OtherGrades({ grade, subject }: { grade: number; subject?: SchoolSubject }) {
  const grades = subject ? subjectInfo(subject).grades.filter((g) => stageOf(grade).grades.includes(g)) : stageOf(grade).grades;
  return (
    <div className="flex flex-wrap gap-2">
      {grades.map((g) => <Link key={g} href={`/school/${g}${subject ? `/${subject}` : ""}`} aria-current={g === grade ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold ${g === grade ? "bg-ink-900 text-white" : "bg-white ring-1 ring-ink-200 hover:bg-ink-50"}`}>{SCHOOL.grade(g)}</Link>)}
    </div>
  );
}
