import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Card } from "@/components/ui";
import { withdrawTrial } from "@/app/booking-actions";
import { TRIAL_TEXT as T } from "@/content/booking";
import { bookingByToken, isComing } from "@/lib/bookings";
import { formatWhen } from "@/lib/time";

export const metadata = { title: "Your trial lesson", robots: { index: false }, referrer: "no-referrer" as const };

export default async function TrialStatus({ params }: PageProps<"/book/status/[token]">) {
  await connection();
  const { token } = await params;
  const b = token.length > 20 ? bookingByToken(token) : null;
  if (!b) notFound();
  const title = b.status === "requested" ? T.sent : b.status === "declined" ? T.declined : b.status === "cancelled" ? T.cancelled : T.confirmed;
  return (
    <main className="mx-auto max-w-xl space-y-6 px-4 py-10">
      <Card className="space-y-3">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-lg">{formatWhen(b.starts_at)} · {b.minutes} min · {b.tutor}</p>
        {b.status === "confirmed" && b.place && <p className="whitespace-pre-wrap break-words rounded-lg bg-brand-50 p-3">{b.place}</p>}
        <p className="text-sm text-ink-600">{b.status === "requested" ? T.keep : b.status === "declined" ? T.declinedHelp : ""}</p>
        {isComing(b) && <form action={withdrawTrial}><input type="hidden" name="token" value={token} /><button className="text-sm text-red-700 underline">{T.withdraw}</button></form>}
      </Card>
    </main>
  );
}
