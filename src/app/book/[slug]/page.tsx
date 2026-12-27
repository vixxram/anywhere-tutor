import Link from "next/link";
import { notFound } from "next/navigation";
import { ActionButton, ActionForm } from "@/components/action-form";
import { SlotPicker } from "@/components/booking/slots";
import { FIELD } from "@/components/field";
import { Card } from "@/components/ui";
import { requestTrial } from "@/app/booking-actions";
import { TRIAL_TEXT as T } from "@/content/booking";
import { freeSlots, trialTutor } from "@/lib/bookings";

export const metadata = { title: "Book a trial lesson", robots: { index: false } };

export default async function TrialPage({ params }: PageProps<"/book/[slug]">) {
  const { slug } = await params;
  const t = await trialTutor(slug);
  if (!t) notFound();
  return (
    <main className="mx-auto max-w-2xl space-y-6 px-4 py-10">
      <div><h1 className="text-2xl font-bold">{T.title(t.name)}</h1>{t.headline && <p className="mt-1 text-ink-700">{t.headline}</p>}<p className="mt-2 text-sm text-ink-600">{T.steps} {t.minutes} min, Mauritius time.</p></div>
      <Card>
        <ActionForm action={requestTrial} className="space-y-4 text-sm">
          <input type="hidden" name="slug" value={slug} />
          <SlotPicker days={freeSlots(t.tutor_id)} />
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="font-medium sm:col-span-2">{T.yourName}<input name="name" required maxLength={100} autoComplete="name" className={`${FIELD} text-base`} /></label>
            <label className="font-medium">{T.email}<input name="email" type="email" required maxLength={200} autoComplete="email" className={`${FIELD} text-base`} /></label>
            <label className="font-medium">{T.phone}<input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={`${FIELD} text-base`} /></label>
            <label className="font-medium sm:col-span-2">{T.about}<textarea name="note" required rows={3} maxLength={500} className={`${FIELD} text-base`} /></label>
            <label className="hidden" aria-hidden>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <p className="text-xs text-ink-600">{T.privacy} <Link href="/legal/privacy" className="underline">Privacy policy</Link></p>
          <ActionButton pending="Sending..." className="w-full">{T.send}</ActionButton>
        </ActionForm>
      </Card>
    </main>
  );
}
