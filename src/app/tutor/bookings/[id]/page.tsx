import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ActionButton, ActionForm } from "@/components/action-form";
import { BookingStatus } from "@/components/booking/book";
import { FIELD } from "@/components/field";
import { Card, PageTitle } from "@/components/ui";
import { saveLessonNotes } from "@/app/room-actions";
import { ROOM_TEXT } from "@/content/room";
import { BOOK_TEXT } from "@/content/booking";
import { requireUser } from "@/lib/auth";
import { bookingById, isComing } from "@/lib/bookings";
import { liveRow } from "@/lib/rooms";
import { formatWhen } from "@/lib/time";

export const metadata = { title: BOOK_TEXT.notes };

export default async function LessonPage({ params }: PageProps<"/tutor/bookings/[id]">) {
  const user = await requireUser("tutor");
  await connection();
  const id = Number((await params).id);
  const b = Number.isInteger(id) && id > 0 ? bookingById(id) : null;
  if (!b || (b.tutor_id !== user.id && user.role !== "owner")) notFound();
  const draft = liveRow(`b${id}`)?.notes ?? "";
  return (
    <div className="max-w-3xl space-y-6">
      <PageTitle eyebrow={formatWhen(b.starts_at)} title={b.learner ?? b.guest_name ?? "Trial lesson"} back={{ href: "/tutor/bookings", label: "Bookings" }}
        actions={b.student_id && isComing(b) ? <Link href={`/live/b${id}`} className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white">{ROOM_TEXT.open}</Link> : <BookingStatus status={b.status} />} />
      {b.note && <p className="text-sm">{b.note}</p>}
      {b.student_id && (
        <Card>
          <ActionForm action={saveLessonNotes} className="space-y-3 text-sm">
            <input type="hidden" name="booking_id" value={id} />
            <h2 className="font-semibold">{BOOK_TEXT.notes}</h2>
            {!b.recap && draft && <p className="rounded-lg bg-sun-50 px-3 py-2 text-sun-700">{ROOM_TEXT.recapDraft}</p>}
            <textarea name="recap" aria-label={BOOK_TEXT.notes} rows={12} maxLength={20000} defaultValue={b.recap || draft} className={FIELD} />
            <ActionButton>Save and share</ActionButton>
          </ActionForm>
        </Card>
      )}
    </div>
  );
}
