import Link from "next/link";
import { ActionButton, ActionForm, ActionLink } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { Card, Markdown } from "@/components/ui";
import { bookLesson, cancelLesson } from "@/app/booking-actions";
import { bookingsOf, bookingSettings, canKeepCredit, creditsOf, freeSlots, isComing, tutorsFor } from "@/lib/bookings";
import { formatWhen, nowMs } from "@/lib/time";
import { BOOK_TEXT as T, BOOKING_STATUS } from "@/content/booking";
import { SlotPicker } from "./slots";

export function BookingStatus({ status }: { status: string }) {
  const s = BOOKING_STATUS[status];
  return <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>;
}

/** Booking for one learner: used by the learner and by a parent for a child. */
export async function BookPage({ studentId, tutorId, asParent }: { studentId: number; tutorId?: number; asParent: boolean }) {
  const [tutors, all] = await Promise.all([tutorsFor(studentId), bookingsOf({ studentId })]);
  const tutor = tutors.find((t) => t.tutor_id === tutorId) ?? tutors[0];
  const coming = all.filter(isComing), past = all.filter((b) => !isComing(b)).reverse().slice(0, 20);
  const credits = tutor ? creditsOf(studentId, tutor.tutor_id) : 0;
  const base = asParent ? `/parent/book?child=${studentId}&` : "/student/book?";
  return (
    <div className="space-y-8">
      {coming.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.coming}</h2>
          <Card className="divide-y divide-ink-100 p-0">
            {coming.map((b) => {
              const keep = canKeepCredit(b, bookingSettings(b.tutor_id).cancel_hours);
              const near = Date.parse(b.starts_at) - nowMs() < 15 * 60_000;
              return (
                <div key={b.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                  <div className="min-w-40 flex-1 text-sm"><p className="font-semibold">{formatWhen(b.starts_at)}</p><p className="text-ink-600">{b.tutor} · {b.minutes} min</p></div>
                  {!asParent && near && <Link href={`/live/b${b.id}`} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">{T.join}</Link>}
                  <ActionForm action={cancelLesson} confirm={b.used_credit && !keep ? T.lateAsk : T.cancelAsk}><input type="hidden" name="id" value={b.id} /><ActionLink danger>{T.cancel}</ActionLink></ActionForm>
                </div>
              );
            })}
          </Card>
        </section>
      )}
      {!tutor ? <p className="text-sm text-ink-600">{T.none}</p> : (
        <Card className="space-y-4">
          {tutors.length > 1 && <nav aria-label="Tutor" className="flex flex-wrap gap-2">{tutors.map((t) => <Link key={t.tutor_id} href={`${base}tutor=${t.tutor_id}`} aria-current={t.tutor_id === tutor.tutor_id ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ${t.tutor_id === tutor.tutor_id ? "bg-brand-700 text-white" : "bg-ink-100"}`}>{t.name}</Link>)}</nav>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-semibold">{tutor.name} <span className="text-sm font-normal text-ink-500">· {tutor.minutes} min</span></h2>
            {credits > 0 && <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800">{T.credits(credits)}</span>}
          </div>
          {tutor.need_credit && credits < 1 ? <p className="rounded-lg bg-sun-50 p-4 text-sm">{T.needCredit}</p> : (
            <ActionForm key={`${tutor.tutor_id}-${coming.length}`} action={bookLesson} className="space-y-4">
              <input type="hidden" name="tutor_id" value={tutor.tutor_id} /><input type="hidden" name="student_id" value={studentId} />
              <p className="text-sm text-ink-600">{T.intro}</p>
              <SlotPicker days={freeSlots(tutor.tutor_id)} />
              <label className="block text-sm font-medium">{T.note}<textarea name="note" rows={2} maxLength={500} className={FIELD} /></label>
              <p className="text-xs text-ink-600">{credits > 0 ? `${T.creditUsed} ${T.cancelRule(tutor.cancel_hours)}` : ""}</p>
              <ActionButton pending="Booking..." className="w-full sm:w-auto">{T.confirm}</ActionButton>
            </ActionForm>
          )}
        </Card>
      )}
      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.past}</h2>
          <Card className="divide-y divide-ink-100 p-0">
            {past.map((b) => (
              <div key={b.id} className="px-5 py-3 text-sm">
                <div className="flex flex-wrap items-center gap-3"><p className="flex-1"><span className="font-medium">{formatWhen(b.starts_at)}</span> <span className="text-ink-600">{b.tutor}</span></p><BookingStatus status={b.status === "confirmed" ? "done" : b.status} /></div>
                {b.recap && <details className="mt-2"><summary className="cursor-pointer font-medium text-brand-700">{T.notes}</summary><div className="mt-2"><Markdown>{b.recap}</Markdown></div></details>}
              </div>
            ))}
          </Card>
        </section>
      )}
    </div>
  );
}
