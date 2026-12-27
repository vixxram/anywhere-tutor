import Link from "next/link";
import { chooseMarkers } from "@/app/written-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { PaperCode } from "@/components/acca/bits";
import { Card, PageTitle, SectionTitle } from "@/components/ui";
import { paperInfo } from "@/content/acca/info";
import { MARKING as T } from "@/content/acca/written-text";
import { isMarker, markingQueue, possibleMarkers, totals, type MarkingRow } from "@/lib/acca-written";
import { requireUser } from "@/lib/auth";
import { formatWhen } from "@/lib/time";

export const metadata = { title: T.title };

function List({ rows }: { rows: MarkingRow[] }) {
  return (
    <Card className="divide-y divide-ink-100 p-0">
      {rows.map((a) => {
        const p = paperInfo(a.paper), t = totals(a);
        return (
          <Link key={a.id} href={`/tutor/acca/${a.id}`} className="flex min-h-16 items-center gap-4 px-4 py-3 hover:bg-ink-50">
            <PaperCode code={p.code} level={p.level} className="h-10 w-12 text-sm" />
            <span className="min-w-0 flex-1"><span className="block font-medium">{a.name}</span><span className="text-sm text-ink-600">{a.content.title}, {formatWhen(a.released_at ?? a.sent_at!)}</span></span>
            {t.marked !== null && <span className="font-bold tabular-nums">{t.marked}/{t.of}</span>}
          </Link>
        );
      })}
    </Card>
  );
}

export default async function AccaMarkingPage({ searchParams }: PageProps<"/tutor/acca">) {
  const user = await requireUser("tutor");
  const { sent } = await searchParams;
  if (!isMarker(user)) return <div><PageTitle title={T.title} /><p className="text-ink-600">{T.notYou}</p></div>;
  const [queue, people] = await Promise.all([markingQueue(), user.role === "owner" ? possibleMarkers() : []]);
  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <PageTitle title={T.title} />
        <p className="-mt-4 text-ink-600">{T.lead}</p>
        {sent && <p role="status" className="mt-4 rounded-lg bg-emerald-50 px-4 py-3 text-emerald-800">{T.sentTo}</p>}
      </div>
      {queue.waiting.length ? <List rows={queue.waiting} /> : <Card><p className="text-ink-600">{T.none}</p></Card>}
      {queue.done.length > 0 && <section><SectionTitle title={T.done} /><List rows={queue.done} /></section>}
      {user.role === "owner" && (
        <Card>
          <h2 className="font-semibold">{T.markers}</h2>
          <p className="mt-1 text-sm text-ink-600">{T.markersText}</p>
          <ActionForm action={chooseMarkers} className="mt-4 space-y-2">
            {people.map((p) => <label key={p.id} className="flex min-h-11 items-center gap-3"><input type="checkbox" name="marker" value={p.id} defaultChecked={Boolean(p.on)} className="h-5 w-5 accent-blue-700" />{p.name}{p.id === user.id && ` (${T.you.toLowerCase()})`}</label>)}
            <ActionButton className="mt-2">{T.save}</ActionButton>
          </ActionForm>
        </Card>
      )}
    </div>
  );
}
