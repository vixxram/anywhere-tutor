import type { NextRequest } from "next/server";
import { currentUser, missingConsents } from "@/lib/auth";
import { courseGradebook, getCourse, listTopics, masteryRows } from "@/lib/data";
import { canAccess } from "@/lib/scope";
import { MASTERY } from "@/content/learning";

// A course's gradebook as a CSV file (opens in Excel or Google Sheets). Tutors and the owner only.

/** One CSV cell. Cells that a spreadsheet would run as a formula are prefixed with '. */
function cell(v: unknown): string {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(req: NextRequest) {
  const user = await currentUser();
  const courseId = Number(req.nextUrl.searchParams.get("course"));
  if (!user || user.role === "student" || !Number.isInteger(courseId) || courseId <= 0) return new Response("Not found", { status: 404 });
  if (missingConsents(user.id).length > 0) return new Response("Accept the updated policies first", { status: 403 });
  if (!canAccess(user, { courseId })) return new Response("Not found", { status: 404 });
  const course = await getCourse(courseId);
  if (!course) return new Response("Not found", { status: 404 });

  const [rows, topics, mastery] = await Promise.all([courseGradebook(courseId), listTopics({ forTutor: false, courseIds: [courseId] }), masteryRows([courseId])]);
  const level = new Map(mastery.map((m) => [`${m.user_id}:${m.topic_id}`, MASTERY.find((x) => x.id === m.level)!.label]));
  const pct = (n: number | null) => (n == null ? "" : Math.round(n));
  const header = [
    "Name", "Email", "Classroom", "Answers written", "Average mark /100", "Mock papers sat", "Quiz average %",
    "Classes attended", "Classes marked", "Attendance %", "Homework done", "Homework set", "Study days (last 30)",
    ...topics.map((t) => `Mastery: ${t.title}`),
  ];
  const lines = rows.map((r) => [
    r.name, r.email, r.classrooms ?? "", r.answers, pct(r.avg_mark), r.mocks, pct(r.quiz_pct),
    r.classes_attended, r.classes_marked, r.classes_marked ? Math.round((r.classes_attended / r.classes_marked) * 100) : "",
    r.homework_done, r.homework_set, r.study_days_30,
    ...topics.map((t) => level.get(`${r.id}:${t.id}`) ?? ""),
  ]);
  const csv = "\uFEFF" + [header, ...lines].map((l) => l.map(cell).join(",")).join("\r\n") + "\r\n";
  const name = `${course.slug || "course"}-marks-${new Date().toISOString().slice(0, 10)}.csv`.replace(/[^\w.-]/g, "_");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
