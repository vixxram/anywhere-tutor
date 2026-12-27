import Link from "next/link";
import { ActionButton, ActionForm, ActionLink } from "@/components/action-form";
import { BookingStatus } from "@/components/booking/book";
import { FIELD } from "@/components/field";
import { Card, PageTitle } from "@/components/ui";
import { addDayOff, addFreeTime, addTutorLesson, answerTrial, cancelLesson, closeLesson, giveCredits, removeDayOff, removeFreeTime, saveBookingRules } from "@/app/booking-actions";
import { BOOK_TEXT, LESSON_LENGTHS, TUTOR_BOOK_TEXT as T, WEEKDAYS } from "@/content/booking";
import { requireUser } from "@/lib/auth";
import { availabilityOf, bookingsOf, bookingSettings, creditsOf, daysOffOf, isComing, learnersOfTutor, trialsAllowed } from "@/lib/bookings";
import { formatWhen, localToday } from "@/lib/time";
import { appUrl } from "@/lib/url";

export const metadata = { title: T.title };
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default async function TutorBookings() {
  const user = await requireUser("tutor");
  const [all, learners] = await Promise.all([bookingsOf({ tutorId: user.id }), learnersOfTutor(user.id)]);
  const s = bookingSettings(user.id), hours = availabilityOf(user.id), off = daysOffOf(user.id);
  const asked = all.filter((b) => b.status === "requested" && isComing(b));
  const coming = all.filter((b) => b.status === "confirmed" && isComing(b));
  const past = all.filter((b) => !isComing(b)).reverse().slice(0, 25);
  const credits = learners.map((l) => ({ ...l, n: creditsOf(l.id, user.id) })).filter((l) => l.n);
  const link = s.slug ? `${await appUrl()}/book/${s.slug}` : null;
  const who = (b: (typeof all)[number]) => b.learner ?? b.guest_name ?? "Guest";
  const Guest = ({ b }: { b: (typeof all)[number] }) => b.guest_phone && <p className="text-ink-600"><a className="underline" href={`https://wa.me/${b.guest_phone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">WhatsApp {b.guest_phone}</a> · <a className="underline" href={`mailto:${b.guest_email}`}>{b.guest_email}</a></p>;
  return (
    <div className="space-y-8">
      <PageTitle title={T.title} actions={<Link href="/tutor/pay" className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold">My pay</Link>} />
      <p className="-mt-4 text-sm text-ink-600">{s.enabled ? T.intro : T.off}</p>

      {asked.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.asked}</h2>
          {asked.map((b) => (
            <Card key={b.id} className="space-y-3 text-sm">
              <div><p className="font-semibold">{formatWhen(b.starts_at)} · {who(b)}</p>{Guest({ b })}<p className="mt-1">{b.note}</p></div>
              <ActionForm action={answerTrial} className="flex flex-wrap items-end gap-2">
                <input type="hidden" name="id" value={b.id} />
                <label className="min-w-52 flex-1 font-medium">{T.place}<input name="place" maxLength={300} className={FIELD} /></label>
                <ActionButton name="answer" value="yes">{T.accept}</ActionButton><ActionButton name="answer" value="no" variant="secondary">{T.decline}</ActionButton>
              </ActionForm>
            </Card>
          ))}
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">{T.coming}</h2>
        {coming.length === 0 ? <p className="text-sm text-ink-500">{BOOK_TEXT.noneYet}</p> : (
          <Card className="divide-y divide-ink-100 p-0">
            {coming.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <div className="min-w-40 flex-1"><p className="font-semibold">{formatWhen(b.starts_at)} · {who(b)}</p>{b.note && <p className="text-ink-600">{b.note}</p>}{Guest({ b })}</div>
                {b.used_credit === 1 && <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs text-emerald-800">Credit</span>}
                {b.student_id && <Link href={`/live/b${b.id}`} className="font-semibold text-brand-700 underline">Open classroom</Link>}
                <ActionForm action={cancelLesson} confirm={BOOK_TEXT.cancelAsk}><input type="hidden" name="id" value={b.id} /><ActionLink danger>{BOOK_TEXT.cancel}</ActionLink></ActionForm>
              </div>
            ))}
          </Card>
        )}
        <details className="rounded-xl border border-ink-100 bg-white p-5">
          <summary className="cursor-pointer font-semibold">{T.add}</summary>
          <ActionForm action={addTutorLesson} clear className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <p className="text-ink-600 sm:col-span-2">{T.addHelp}</p>
            <label className="font-medium">Learner<select name="student_id" required className={FIELD}><option value="">Choose</option>{learners.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
            <label className="font-medium">Start<input name="at" type="datetime-local" required className={FIELD} /></label>
            <label className="font-medium">{T.minutes}<select name="minutes" defaultValue={s.minutes} className={FIELD}>{LESSON_LENGTHS.map((n) => <option key={n} value={n}>{n} min</option>)}</select></label>
            <label className="font-medium">{T.repeat}<select name="weeks" className={FIELD}>{[1, 2, 4, 6, 8, 10, 12, 16, 20].map((n) => <option key={n} value={n}>{n === 1 ? "One lesson only" : `${n} weeks`}</option>)}</select></label>
            <label className="font-medium sm:col-span-2">Note<input name="note" maxLength={500} className={FIELD} /></label>
            <label className="flex items-center gap-2 sm:col-span-2"><input type="checkbox" name="use_credit" defaultChecked className="h-4 w-4 accent-brand-700" />Use the learner&apos;s credits when they have some</label>
            <div><ActionButton pending="Adding...">{T.add}</ActionButton></div>
          </ActionForm>
        </details>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div><h2 className="font-semibold">{T.hours}</h2><p className="text-sm text-ink-600">{T.hoursHelp}</p></div>
          <ul className="divide-y divide-ink-100 text-sm">
            {hours.map((h) => <li key={h.id} className="flex items-center py-2"><span className="w-28 font-medium">{WEEKDAYS[h.weekday - 1]}</span><span className="flex-1 tabular-nums">{clock(h.start_min)} to {clock(h.end_min)}</span><form action={removeFreeTime}><input type="hidden" name="id" value={h.id} /><button className="text-red-700 underline">Remove</button></form></li>)}
          </ul>
          <ActionForm action={addFreeTime} className="space-y-3 text-sm">
            <fieldset><legend className="font-medium">Days</legend><div className="mt-1 flex flex-wrap gap-1.5">{WEEKDAYS.map((d, i) => <label key={d} className="cursor-pointer rounded-lg border border-ink-200 px-3 py-2 has-[:checked]:border-brand-700 has-[:checked]:bg-brand-700 has-[:checked]:text-white has-[:focus-visible]:ring-2"><input type="checkbox" name="weekday" value={i + 1} aria-label={d} className="sr-only" />{d.slice(0, 3)}</label>)}</div></fieldset>
            <div className="grid grid-cols-2 gap-3"><label className="font-medium">From<input name="from" type="time" required defaultValue="16:00" className={FIELD} /></label><label className="font-medium">To<input name="to" type="time" required defaultValue="19:00" className={FIELD} /></label></div>
            <ActionButton variant="secondary">Add free time</ActionButton>
          </ActionForm>
          <div className="border-t border-ink-100 pt-4"><h3 className="font-semibold">{T.daysOff}</h3>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">{off.map((d) => <li key={d}><form action={removeDayOff}><input type="hidden" name="day" value={d} /><button aria-label={`Remove ${d}`} className="rounded-full bg-ink-100 px-3 py-1">{new Date(`${d}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" })} ×</button></form></li>)}</ul>
            <ActionForm action={addDayOff} clear className="mt-3 flex flex-wrap gap-2"><input name="day" type="date" required min={localToday()} aria-label={T.daysOff} className="rounded-lg border border-ink-200 p-2 text-sm" /><ActionButton variant="secondary">Add</ActionButton></ActionForm>
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold">{T.settings}</h2>
          <ActionForm key={JSON.stringify(s)} action={saveBookingRules} className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <label className="flex items-center gap-2 rounded-lg bg-brand-50 p-3 font-semibold sm:col-span-2"><input type="checkbox" name="enabled" defaultChecked={s.enabled === 1} className="h-5 w-5 accent-brand-700" />{T.enabled}</label>
            <label className="font-medium">{T.minutes}<select name="minutes" defaultValue={s.minutes} className={FIELD}>{LESSON_LENGTHS.map((n) => <option key={n} value={n}>{n} min</option>)}</select></label>
            {([["gap", T.gap, s.gap_minutes, 120], ["notice", T.notice, s.notice_hours, 168], ["cancel", T.cancel, s.cancel_hours, 168], ["weeks", T.weeks, s.weeks_ahead, 12]] as const).map(([k, label, v, max]) => <label key={k} className="font-medium">{label}<input name={k} type="number" min={0} max={max} defaultValue={v} className={FIELD} /></label>)}
            <label className="flex items-start gap-2 sm:col-span-2"><input type="checkbox" name="need_credit" defaultChecked={s.need_credit === 1} className="mt-0.5 h-4 w-4 accent-brand-700" /><span><span className="font-medium">{T.needCredit}</span><br /><span className="text-ink-600">{T.needCreditHelp}</span></span></label>
            <div className="space-y-2 border-t border-ink-100 pt-3 sm:col-span-2">
              <p className="font-medium">{T.publicOn}</p><p className="text-ink-600">{trialsAllowed() ? T.publicHelp : T.publicOff}</p>
              {trialsAllowed() && (
                <>
                  <label className="flex items-center gap-2"><input type="checkbox" name="public_on" defaultChecked={s.public_on === 1} className="h-4 w-4 accent-brand-700" />Show my page</label>
                  <label className="block font-medium">{T.slug}<input name="slug" maxLength={40} defaultValue={s.slug ?? user.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className={FIELD} /></label>
                  <label className="block font-medium">{T.headline}<input name="headline" maxLength={200} defaultValue={s.headline} className={FIELD} /></label>
                  {link && s.public_on === 1 && <p><a href={link} className="break-all font-semibold text-brand-700 underline">{link}</a></p>}
                </>
              )}
            </div>
            <div><ActionButton>Save</ActionButton></div>
          </ActionForm>
        </Card>
      </div>

      <Card className="space-y-4">
        <div><h2 className="font-semibold">{T.credits}</h2><p className="text-sm text-ink-600">{T.creditsHelp}</p></div>
        {credits.length > 0 && <ul className="flex flex-wrap gap-2 text-sm">{credits.map((l) => <li key={l.id} className="rounded-full bg-emerald-50 px-3 py-1">{l.name}: <strong>{l.n}</strong></li>)}</ul>}
        <ActionForm action={giveCredits} clear className="grid gap-3 text-sm sm:grid-cols-[1fr_7rem_1fr_auto] sm:items-end">
          <label className="font-medium">Learner<select name="student_id" required className={FIELD}><option value="">Choose</option>{learners.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>
          <label className="font-medium">Credits<input name="change" type="number" min={-100} max={100} defaultValue={1} required className={FIELD} /></label>
          <label className="font-medium">Reason<input name="reason" required maxLength={200} list="credit-reasons" defaultValue={T.creditReasons[0]} className={FIELD} /></label><datalist id="credit-reasons">{T.creditReasons.map((r) => <option key={r} value={r} />)}</datalist>
          <ActionButton>Give</ActionButton>
        </ActionForm>
      </Card>

      {past.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{T.past}</h2>
          <Card className="divide-y divide-ink-100 p-0">
            {past.map((b) => (
              <div key={b.id} className="flex flex-wrap items-center gap-3 px-5 py-3 text-sm">
                <p className="min-w-40 flex-1"><span className="font-medium">{formatWhen(b.starts_at)}</span> · {who(b)}</p>
                {["confirmed", "done", "missed"].includes(b.status) ? (
                  <form action={closeLesson} className="flex gap-1"><input type="hidden" name="id" value={b.id} />{(["done", "missed"] as const).map((x) => <button key={x} name="status" value={x} aria-pressed={b.status === x} className={`rounded-lg border px-3 py-1.5 ${b.status === x ? (x === "done" ? "border-emerald-600 bg-emerald-600 text-white" : "border-red-600 bg-red-600 text-white") : "border-ink-200"}`}>{T[x]}</button>)}</form>
                ) : <BookingStatus status={b.status} />}
                {b.student_id && b.status !== "cancelled" && <Link href={`/tutor/bookings/${b.id}`} className="font-semibold text-brand-700 underline">{b.recap ? "Notes" : "Write notes"}</Link>}
              </div>
            ))}
          </Card>
        </section>
      )}
    </div>
  );
}
