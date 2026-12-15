import { Card, PageTitle } from "@/components/ui";
import { tutorStudentOverview } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { courseIdsFor } from "@/lib/scope";
import { ResetLinkButton } from "@/components/auth-forms";

export default async function TutorStudents() {
  const user = await requireUser("tutor");
  const rows = await tutorStudentOverview(courseIdsFor(user));
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Tutor" title="Learners" />
      {rows.some((r) => r.reset_requested) && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
          {rows.filter((r) => r.reset_requested).map((r) => r.name).join(", ")} asked to reset their password. Make a link below and send it to them directly.
        </p>
      )}
      {rows.length === 0 ? (
        <p className="text-sm text-slate-500">No one has joined your courses yet.</p>
      ) : (
        <Card className="overflow-x-auto p-0">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-2">Student</th>
                <th className="px-3 py-2">Answers</th>
                <th className="px-3 py-2">Released</th>
                <th className="px-3 py-2">Average mark</th>
                <th className="px-3 py-2">Mocks sat</th>
                <th className="px-3 py-2">Last active</th>
                <th className="px-3 py-2">Account</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="px-5 py-2">
                    <p className="font-medium">{r.name}</p>
                    <p className="text-xs text-slate-500">{r.email}</p>
                    {r.courses && <p className="text-xs text-slate-500">{r.courses}</p>}
                  </td>
                  <td className="px-3 py-2">{r.answered}</td>
                  <td className="px-3 py-2">{r.released}</td>
                  <td className={`px-3 py-2 ${r.avg_mark != null && r.avg_mark < 50 ? "font-medium text-amber-800" : ""}`}>{r.avg_mark == null ? "–" : Math.round(r.avg_mark)}</td>
                  <td className="px-3 py-2">{r.mocks_done}</td>
                  <td className="px-3 py-2 text-slate-500">{r.last_answer ? r.last_answer.slice(0, 10) : "–"}</td>
                  <td className="px-3 py-2"><ResetLinkButton userId={r.id} requested={Boolean(r.reset_requested)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
