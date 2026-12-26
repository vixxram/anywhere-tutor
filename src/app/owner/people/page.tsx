import { Card, PageTitle } from "@/components/ui";
import { ResetLinkButton } from "@/components/auth-forms";
import { setRole } from "@/app/owner-actions";
import { FREE_YEAR, formatOfferDay, freeYearEnd } from "@/content/offer";
import { listPeople } from "@/lib/data";
import { requireUser } from "@/lib/auth";

const ROLE: Record<string, string> = { owner: "Owner", tutor: "Tutor", student: "Learner", parent: "Parent" };

export default async function People() {
  const me = await requireUser("owner");
  const people = await listPeople();
  const freeUntil = (p: (typeof people)[number]) => {
    const end = p.role === "parent" ? freeYearEnd(p.created_at) : null;
    return end ? FREE_YEAR.people(formatOfferDay(end)) : null;
  };
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Owner" title="People" back={{ href: "/owner", label: "Business overview" }} />
      <p className="-mt-4 max-w-3xl text-sm text-slate-600">
        New tutors sign up with the tutor invite code, or sign up as a learner and you make them a tutor here. Assign them to a course on the course page.
      </p>
      {people.some((p) => p.reset_requested) && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
          {people.filter((p) => p.reset_requested).map((p) => p.name).join(", ")} asked to reset their password. Make a link below and send it to the email or number you know is theirs.
        </p>
      )}
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-5 py-2">Name</th><th className="px-3 py-2">Role</th><th className="px-3 py-2">Courses</th><th className="px-3 py-2">Joined</th><th className="px-3 py-2"></th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {people.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-2"><p className="font-medium">{p.name}</p><p className="text-xs text-slate-500">{p.email}</p></td>
                <td className="px-3 py-2">{ROLE[p.role]}</td>
                <td className="px-3 py-2 text-xs text-slate-600">{p.role === "student" ? p.enrolled_in ?? "–" : p.role === "parent" ? (p.children ? `Parent of ${p.children}` : "–") : p.teaches ? `Teaches ${p.teaches}` : "–"}</td>
                <td className="px-3 py-2 text-xs text-slate-500">{p.created_at.slice(0, 10)}{freeUntil(p) && <span className="block text-emerald-700">{freeUntil(p)}</span>}</td>
                <td className="px-3 py-2">
                  {p.role !== "owner" && p.id !== me.id && (
                    <div className="flex flex-wrap items-center gap-3">
                      {p.role !== "parent" && <form action={setRole}>
                        <input type="hidden" name="user_id" value={p.id} />
                        <input type="hidden" name="role" value={p.role === "tutor" ? "student" : "tutor"} />
                        <button className="text-xs text-indigo-700 underline">{p.role === "tutor" ? "Make learner" : "Make tutor"}</button>
                      </form>}
                      <ResetLinkButton userId={p.id} requested={Boolean(p.reset_requested)} />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
