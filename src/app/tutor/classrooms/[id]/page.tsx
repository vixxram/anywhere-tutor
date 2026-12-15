import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { newClassroomCode, saveClassroom, setClassroomMembers } from "@/app/actions";
import { classroomRoster, getClassroom, listMaterialsForTutor } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { BRAND } from "@/content/brand";

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorClassroom({ params }: PageProps<"/tutor/classrooms/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("tutor");
  if (!Number.isInteger(id) || !canAccess(user, { classroomId: id })) notFound();
  const room = await getClassroom(id);
  if (!room) notFound();
  const ct = courseType(room.course_type);
  const [roster, materials] = await Promise.all([classroomRoster(id), listMaterialsForTutor([room.course_id])]);
  const members = roster.filter((s) => s.classroom_id === id);
  const others = roster.filter((s) => s.classroom_id !== id);
  const roomMaterials = materials.filter((m) => m.classroom_id === id);

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${ct.name} · ${room.course_title}`} title={room.name} back={{ href: `/tutor/classrooms?course=${room.course_id}`, label: "Classrooms" }} />

      <div className="stat-grid grid gap-4 sm:grid-cols-4">
        <Stat label={ct.terms.learners} value={String(room.members)} />
        <Stat label="Answers (30 days)" value={String(room.answers_30d)} />
        <Stat label="Average mark" value={room.avg_mark != null ? `${Math.round(room.avg_mark)}/100` : "–"} />
        <Stat label="Waiting for you" value={String(room.waiting)} />
      </div>

      <Card>
        <div className="flex flex-wrap items-center gap-3">
          <p className="flex-1 text-sm">
            Join code: <span className="rounded bg-slate-100 px-2 py-0.5 font-mono">{room.signup_code}</span>
            <span className="ml-2 text-slate-500">New {ct.terms.learners} sign up with it at {BRAND.domain}/signup and land in this classroom.</span>
          </p>
          <form action={newClassroomCode}>
            <input type="hidden" name="classroom_id" value={id} />
            <SubmitButton pending="..." variant="secondary">New code</SubmitButton>
          </form>
        </div>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold capitalize">{ct.terms.learners} in this classroom ({members.length})</h2>
        {members.length === 0 ? (
          <p className="text-sm text-slate-500">Nobody yet. Add {ct.terms.learners} from the course below, or share the join code.</p>
        ) : (
          <Card className="overflow-x-auto p-0">
            <form action={setClassroomMembers}>
              <input type="hidden" name="classroom_id" value={id} />
              <input type="hidden" name="action" value="remove" />
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                  <tr><th className="px-5 py-2"></th><th className="px-3 py-2">Name</th><th className="px-3 py-2">Answers</th><th className="px-3 py-2">Average</th><th className="px-3 py-2">Last answer</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {members.map((s) => (
                    <tr key={s.id}>
                      <td className="px-5 py-2"><input type="checkbox" name="user_id" value={s.id} aria-label={`Select ${s.name}`} /></td>
                      <td className="px-3 py-2"><span className="font-medium">{s.name}</span><span className="block text-xs text-slate-500">{s.email}</span></td>
                      <td className="px-3 py-2">{s.answered}</td>
                      <td className="px-3 py-2">{s.avg_mark != null ? `${Math.round(s.avg_mark)}/100` : "–"}</td>
                      <td className="px-3 py-2 text-slate-500">{s.last_answer?.slice(0, 10) ?? "Never"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="border-t border-slate-100 px-5 py-3"><SubmitButton pending="Saving..." variant="secondary">Remove selected from classroom</SubmitButton></div>
            </form>
          </Card>
        )}

        {others.length > 0 && (
          <details className="rounded-xl border border-dashed border-slate-300 bg-white">
            <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add {ct.terms.learners} from the course ({others.length} not in this classroom)</summary>
            <form action={setClassroomMembers} className="space-y-2 border-t border-slate-100 px-5 py-4">
              <input type="hidden" name="classroom_id" value={id} />
              <input type="hidden" name="action" value="add" />
              {others.map((s) => (
                <label key={s.id} className="flex items-center gap-2 text-sm">
                  <input type="checkbox" name="user_id" value={s.id} />
                  {s.name} <span className="text-slate-500">{s.classroom_name ? `(now in ${s.classroom_name}, will move)` : "(no classroom)"}</span>
                </label>
              ))}
              <SubmitButton pending="Adding...">Add to {room.name}</SubmitButton>
            </form>
          </details>
        )}
      </section>

      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Materials for this classroom only ({roomMaterials.length})</h2>
          <Link href={`/tutor/materials?course=${room.course_id}`} className="text-sm text-indigo-700 underline">Manage materials</Link>
        </div>
        {roomMaterials.length === 0 ? (
          <p className="text-sm text-slate-500">None. Materials for the whole course are shared with every classroom.</p>
        ) : (
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {roomMaterials.map((m) => <li key={m.id}>{m.title} <span className="text-slate-500">· {m.access === "view" ? "view only" : "downloadable"} · {m.status}</span></li>)}
          </ul>
        )}
      </section>

      <Card>
        <h2 className="font-semibold">Classroom details</h2>
        <form action={saveClassroom} className="mt-3 grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="classroom_id" value={id} />
          <label className="block text-sm font-medium">Name<input name="name" required defaultValue={room.name} className={field} /></label>
          <label className="block text-sm font-medium">When it meets<input name="schedule" defaultValue={room.schedule} className={field} /></label>
          <label className="block text-sm font-medium sm:col-span-2">Live class link<input name="meeting_url" type="url" defaultValue={room.meeting_url ?? ""} placeholder="https://" className={field} /></label>
          <label className="block text-sm font-medium">Status
            <select name="status" defaultValue={room.status} className={field}>
              <option value="active">Active</option>
              <option value="archived">Archived (join code stops working)</option>
            </select>
          </label>
          <div className="flex items-end"><SubmitButton pending="Saving..." variant="secondary">Save</SubmitButton></div>
        </form>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <p className="text-2xl font-semibold">{value}</p>
      <p className="text-sm capitalize text-slate-500">{label}</p>
    </Card>
  );
}
