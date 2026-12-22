import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { Card, PageTitle } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { canSeeVisFrench } from "@/lib/scope";
import { fetchVisRoster, visFrenchOn, type VisBatch } from "@/lib/vis-roster";
import { VIS_FRENCH as T, VIS_FRENCH_MINIMUM } from "@/content/vis-french";

// This page sits in a route group, outside the tutor layout, because that layout sends
// learners and parents to their own home page. Here everyone not allowed gets "not found".

export const metadata: Metadata = { title: T.title, robots: { index: false } };

export default async function VisFrenchPage() {
  await connection();
  if (!visFrenchOn()) notFound();
  const user = await requireUser();
  if (!canSeeVisFrench(user)) notFound();

  return (
    <div className="space-y-6">
      <PageTitle title={T.title} back={{ href: "/tutor", label: T.back }} />
      <p className="-mt-4 text-sm text-ink-500">{T.intro}</p>
      <Suspense fallback={<Card><p className="text-sm text-ink-500">{T.loading}</p></Card>}>
        <Roster />
      </Suspense>
      <p className="text-xs text-ink-500">{T.footer}</p>
    </div>
  );
}

async function Roster() {
  const roster = await fetchVisRoster();
  if (!roster.ok) {
    return (
      <Card className="border-sun-200 bg-sun-50">
        <p role="alert" className="text-sm font-medium">{T.error}</p>
        {/* A plain link on purpose: a full page load asks the VIS portal again. */}
        <a href="/tutor/vis-french" className="mt-4 inline-block rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800">{T.retry}</a>
      </Card>
    );
  }
  if (roster.batches.every((b) => b.candidates.length === 0)) {
    return <Card><p className="text-sm text-ink-500">{T.empty}</p></Card>;
  }
  const time = `${roster.startsAt} ${T.to} ${roster.endsAt}, ${T.timeZone}`;
  return (
    <div className="space-y-6">
      {roster.batches.map((b, i) => <BatchCard key={`${b.batch}-${i}`} batch={b} time={time} />)}
    </div>
  );
}

function BatchCard({ batch, time }: { batch: VisBatch; time: string }) {
  const missing = VIS_FRENCH_MINIMUM - batch.paid;
  return (
    <Card className="p-0">
      <div className="border-b border-ink-100 px-5 py-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <h2 className="text-lg font-semibold">{day(`${batch.batch}-01`, { month: "long", year: "numeric" })}</h2>
          <span className="text-sm text-ink-500">{batch.paid} {T.paid}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${missing <= 0 ? "bg-emerald-100 text-emerald-800" : "bg-sun-100 text-sun-700"}`}>
            {missing <= 0 ? T.confirmed : T.needsMore(missing)}
          </span>
        </div>
        <ul aria-label={T.sessions} className="mt-3 flex flex-wrap gap-2">
          {batch.sessions.map((s) => (
            <li key={s} className="rounded-lg bg-ink-50 px-2.5 py-1 text-sm">{day(s, { weekday: "short", day: "numeric", month: "short" })}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-600">{time}</p>
      </div>
      {batch.candidates.length === 0 ? (
        <p className="px-5 py-4 text-sm text-ink-500">{T.empty}</p>
      ) : (
        <ul className="divide-y divide-ink-100">
          {batch.candidates.map((c, i) => {
            const wa = whatsappNumber(c.phone);
            return (
              <li key={i} className="px-5 py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="min-w-0 break-words font-semibold">{c.name}</p>
                  <p className="text-xs text-ink-500">{T.paidOn} {day(c.paid_on, { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-5 text-sm font-medium text-brand-700">
                  {c.phone && <a href={`tel:${c.phone.replace(/[^\d+]/g, "")}`} aria-label={`${T.call} ${c.name}`} className="py-2 hover:underline">{c.phone}</a>}
                  {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" aria-label={`${T.whatsapp} ${c.name}`} className="py-2 hover:underline">{T.whatsapp}</a>}
                  {c.email && <a href={`mailto:${encodeURIComponent(c.email).replace("%40", "@")}`} aria-label={`${T.email} ${c.name}`} className="min-w-0 break-all py-2 hover:underline">{c.email}</a>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}

/** Format a YYYY-MM-DD date as that calendar day, whatever zone the server runs in. */
function day(isoDate: string, options: Intl.DateTimeFormatOptions): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
}

/** The number as WhatsApp wants it: digits with the country code. Null when the country is not known. */
function whatsappNumber(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (phone.startsWith("+")) return digits || null;
  if (digits.startsWith("00")) return digits.slice(2) || null;
  return digits.length === 8 ? `230${digits}` : null; // a Mauritian mobile typed without its code
}
