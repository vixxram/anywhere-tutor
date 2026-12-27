import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { saveRegister, saveSessionRecap } from "@/app/actions";
import { getSession, sessionRegister } from "@/lib/data";
import Link from "next/link";
import { ActionForm, ActionLink } from "@/components/action-form";
import { giveMakeUp } from "@/app/booking-actions";
import { TUTOR_BOOK_TEXT } from "@/content/booking";
import { liveRow } from "@/lib/rooms";
import { ROOM_TEXT } from "@/content/room";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { formatWhen, localToday } from "@/lib/time";
import { courseType } from "@/content/course-types";
import { BRAND } from "@/content/brand";

export const metadata = { title: "Register" };

const OPTIONS = [
  { value: "present", label: "Present", cls: "has-[:checked]:bg-emerald-600" },
  { value: "late", label: "Late", cls: "has-[:checked]:bg-amber-500" },
  { value: "absent", label: "Absent", cls: "has-[:checked]:bg-red-600" },
  { value: "excused", label: "Excused", cls: "has-[:checked]:bg-slate-500" },
];

export default async function Register({ params, searchParams }: PageProps<"/tutor/sessions/[id]">) {
  const id = Number((await params).id);
  const user = await requireUser("tutor");
  if (!Number.isInteger(id) || id <= 0 || !canAccess(user, { sessionId: id })) notFound();
  const s = await getSession(id);
  if (!s) notFound();
  const rows = await sessionRegister(id);
  const ct = courseType(s.course_type);
  const savedParam = (await searchParams).saved;
  const draft = liveRow(`s${id}`)?.notes ?? "";
  const saved = savedParam === "1";

  return (
    <div className="space-y-6">
      <PageTitle eyebrow={`${s.course_title} · ${s.classroom_name}`} title={`Register: ${formatWhen(s.starts_at)}`} back={{ href: `/tutor/classrooms/${s.classroom_id}`, label: s.classroom_name }}
        actions={!s.cancelled && <Link href={`/live/s${id}`} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">{ROOM_TEXT.open}</Link>} />
      {s.title && <p className="-mt-4 text-sm text-slate-600">{s.title}</p>}
      {saved && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Register saved.</p>}
      {savedParam === "recap" && <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Class notes saved and shared with the class.</p>}
      <p className="text-sm text-slate-600">
        Fees stay due whether or not a {ct.terms.learner} attends. “Joined from app” means they opened the live class link from {BRAND.name} during the class.
      </p>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-500">Nobody is in this classroom yet.</p>
      ) : (
        <form action={saveRegister} className="space-y-4">
          <input type="hidden" name="session_id" value={id} />
          <Card className="divide-y divide-slate-100 p-0">
            {rows.map((r) => (
              <div key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                <div className="min-w-40 flex-1">
                  <p className="font-medium">{r.name}</p>
                  {r.source === "joined" && <p className="text-xs text-emerald-700">Joined from app</p>}
                </div>
                <div className="flex flex-wrap gap-1">
                  {OPTIONS.map((o) => (
                    <label key={o.value} className={`cursor-pointer rounded-lg border border-slate-300 px-3 py-1.5 text-sm has-[:checked]:border-transparent has-[:checked]:text-white ${o.cls}`}>
                      <input type="radio" name={`status_${r.id}`} value={o.value} defaultChecked={r.status === o.value} className="sr-only" />
                      {o.label}
                    </label>
                  ))}
                  <label className="cursor-pointer rounded-lg px-2 py-1.5 text-xs text-slate-500 has-[:checked]:font-semibold">
                    <input type="radio" name={`status_${r.id}`} value="" defaultChecked={!r.status} className="sr-only" />
                    Not marked
                  </label>
                </div>
              </div>
            ))}
          </Card>
          <SubmitButton pending="Saving...">Save register</SubmitButton>
        </form>
      )}
      {rows.some((r) => r.status === "absent" || r.status === "excused") && (
        <Card className="space-y-2 text-sm">
          <h2 className="font-semibold">{TUTOR_BOOK_TEXT.credits}</h2>
          {rows.filter((r) => r.status === "absent" || r.status === "excused").map((r) => (
            <ActionForm key={r.id} action={giveMakeUp} className="flex flex-wrap items-center gap-3"><input type="hidden" name="session_id" value={id} /><input type="hidden" name="student_id" value={r.id} /><span className="w-40">{r.name}</span><ActionLink>{TUTOR_BOOK_TEXT.giveCredit}</ActionLink></ActionForm>
          ))}
        </Card>
      )}
      <Card>
        <h2 className="font-semibold">Class notes</h2>
        <p className="mt-1 text-sm text-ink-600">
          What you covered and what to revise. {ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} in this classroom see it under their past classes, and get a reminder the first time you save it.
        </p>
        <form action={saveSessionRecap} className="mt-3 space-y-3">
          <input type="hidden" name="session_id" value={id} />
          {!s.recap && draft && <p className="rounded-lg bg-sun-50 px-3 py-2 text-sm text-sun-700">{ROOM_TEXT.recapDraft}</p>}
          <textarea name="recap" rows={draft ? 14 : 6} maxLength={20000} defaultValue={s.recap || draft} placeholder={"Covered today:\n- ...\nRevise before next class:\n- ..."} className="w-full rounded-lg border border-ink-200 p-2 text-sm" />
          <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
            <label className="block text-sm font-medium">Also set homework (optional)
              <input name="homework" maxLength={200} placeholder="e.g. Answer questions 1 to 3 on page 42" className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal" />
            </label>
            <label className="block text-sm font-medium">Due
              <input name="due_on" type="date" min={localToday()} className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal" />
            </label>
          </div>
          <SubmitButton pending="Saving...">Save class notes</SubmitButton>
        </form>
      </Card>
    </div>
  );
}
