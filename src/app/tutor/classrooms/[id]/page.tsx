import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { addClassSessions, newClassroomCode, saveClassroom, setClassroomMembers, updateClassSession } from "@/app/actions";
import { attendanceSummary, classroomRoster, getClassroom, listMaterialsForTutor, listSessions } from "@/lib/data";
import { formatWhen } from "@/lib/time";
import { startClassNow } from "@/app/room-actions";
import { ROOM_TEXT } from "@/content/room";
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
  const [roster, materials, sessions, attendance] = await Promise.all([
    classroomRoster(id), listMaterialsForTutor([room.course_id]), listSessions(id), attendanceSummary(id),
  ]);
  const now = new Date().toISOString();
  const upcoming = sessions.filter((s) => s.starts_at >= now);
  const past = sessions.filter((s) => s.starts_at < now).reverse();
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
                  <tr><th className="px-5 py-2"></th><th className="px-3 py-2">Name</th><th className="px-3 py-2">Answers</th><th className="px-3 py-2">Average</th><th className="px-3 py-2">Last answer</th><th className="px-3 py-2">Attendance</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {members.map((s) => (
                    <tr key={s.id}>
                      <td className="px-5 py-2"><input type="checkbox" name="user_id" value={s.id} aria-label={`Select ${s.name}`} /></td>
                      <td className="px-3 py-2"><span className="font-medium">{s.name}</span><span className="block text-xs text-slate-500">{s.email}</span></td>
                      <td className="px-3 py-2">{s.answered}</td>
                      <td className="px-3 py-2">{s.avg_mark != null ? `${Math.round(s.avg_mark)}/100` : "–"}</td>
                      <td className="px-3 py-2 text-slate-500">{s.last_answer?.slice(0, 10) ?? "Never"}</td>
                      <td className="px-3 py-2">{(() => {
                        const a = attendance.get(s.id);
                        return a?.marked ? `${Math.round((a.attended / a.marked) * 100)}% (${a.attended}/${a.marked})` : "–";
                      })()}</td>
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
        <h2 className="text-lg font-semibold">Live classes and register</h2>
        <p className="text-sm text-slate-600">
          {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} get a reminder the day before each class. When they join from the app during the class, they are marked present; you can correct the register afterwards.
        </p>
        <form action={startClassNow} className="flex flex-wrap items-center gap-3 rounded-xl bg-brand-50 p-4">
          <input type="hidden" name="classroom_id" value={id} />
          <SubmitButton pending="Opening...">{ROOM_TEXT.startNow}</SubmitButton>
          <p className="text-sm text-ink-600">{ROOM_TEXT.startNowHelp}</p>
        </form>
        <Card>
          <form action={addClassSessions} className="grid gap-3 sm:grid-cols-4">
            <input type="hidden" name="classroom_id" value={id} />
            <label className="block text-sm font-medium sm:col-span-2">Date and time (Mauritius)<input name="starts_at" type="datetime-local" required className={field} /></label>
            <label className="block text-sm font-medium">Length (minutes)<input name="duration_minutes" type="number" min={10} max={600} defaultValue={90} className={field} /></label>
            <label className="block text-sm font-medium">Every week for<select name="repeat_weeks" defaultValue="1" className={field}>
              {[1, 4, 8, 12, 16, 20, 26, 40, 52].map((n) => <option key={n} value={n}>{n === 1 ? "Just once" : `${n} weeks`}</option>)}
            </select></label>
            <label className="block text-sm font-medium sm:col-span-3">Topic (optional)<input name="title" maxLength={200} placeholder="e.g. Criminal procedure: bail" className={field} /></label>
            <div className="flex items-end"><SubmitButton pending="Adding...">Add class</SubmitButton></div>
          </form>
        </Card>
        {upcoming.length > 0 && (
          <Card className="divide-y divide-slate-100 p-0">
            <p className="px-5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Coming up</p>
            {upcoming.slice(0, 10).map((s) => (
              <div key={s.id} className="flex flex-wrap items-center gap-3 px-5 py-2 text-sm">
                <span className={`flex-1 ${s.cancelled ? "text-slate-400 line-through" : ""}`}>{formatWhen(s.starts_at)} · {s.duration_minutes} min{s.title && ` · ${s.title}`}</span>
                {!s.cancelled && <Link href={`/live/s${s.id}`} className="font-semibold text-brand-700 underline">{ROOM_TEXT.open}</Link>}
                <form action={updateClassSession} className="flex gap-3">
                  <input type="hidden" name="session_id" value={s.id} />
                  <button name="action" value={s.cancelled ? "restore" : "cancel"} className="text-xs text-slate-600 underline">{s.cancelled ? "Restore" : "Cancel class"}</button>
                  <button name="action" value="delete" className="text-xs text-red-700 underline">Delete</button>
                </form>
              </div>
            ))}
            {upcoming.length > 10 && <p className="px-5 py-2 text-xs text-slate-500">and {upcoming.length - 10} more</p>}
          </Card>
        )}
        {past.length > 0 && (
          <Card className="divide-y divide-slate-100 p-0">
            <p className="px-5 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">Past classes</p>
            {past.slice(0, 15).map((s) => (
              <Link key={s.id} href={`/tutor/sessions/${s.id}`} className="flex items-center gap-3 px-5 py-2 text-sm hover:bg-slate-50">
                <span className={`flex-1 ${s.cancelled ? "text-slate-400 line-through" : ""}`}>{formatWhen(s.starts_at)}{s.title && ` · ${s.title}`}</span>
                {!s.cancelled && (s.marked ? <span className="text-slate-600">{s.present} of {members.length} present</span> : <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Take register</span>)}
              </Link>
            ))}
          </Card>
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
