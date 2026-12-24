import { Card, PageTitle } from "@/components/ui";
import { HoursTable, StepsTabs } from "@/components/steps/parent";
import { GUIDE as G } from "@/content/steps/parent-text";
import { pickChild } from "../child";

export const metadata = { title: G.title };

const List = ({ items }: { items: string[] }) => <ul className="list-disc space-y-2 pl-5">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export default async function StepsGuide({ searchParams }: PageProps<"/parent/prof-lakaz/guide">) {
  const { kids, child } = await pickChild((await searchParams).child);
  return (
    <div>
      <PageTitle title={G.title} />
      <StepsTabs kids={kids} child={child?.id ?? null} at="guide" />
      <div className="max-w-3xl space-y-8">
        <p className="text-lg text-ink-700">{G.lead}</p>
        <ol className="space-y-4">
          {G.day.map((d, i) => (
            <li key={d.t} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-bold text-white">{i + 1}</span>
              <div><p className="font-semibold">{d.t}</p><p className="text-ink-600">{d.d}</p></div>
            </li>
          ))}
        </ol>
        {[G.level, G.move].map((s) => <Card key={s.t}><h2 className="mb-3 text-lg font-bold">{s.t}</h2><List items={s.d} /></Card>)}
        <Card><h2 className="text-lg font-bold">{G.hours.t}</h2><p className="mb-3 text-sm text-ink-600">{G.hours.d}</p><HoursTable /></Card>
        {[G.abacus, G.ways, G.audio, G.limits].map((s) => <Card key={s.t}><h2 className="mb-3 text-lg font-bold">{s.t}</h2><List items={s.d} /></Card>)}
        <Card>
          <h2 className="mb-3 text-lg font-bold">{G.why.t}</h2>
          <ul className="space-y-3">{G.why.d.map((w) => <li key={w.href}>{w.x} <a href={w.href} target="_blank" rel="noreferrer" className="font-semibold text-brand-700 underline">{w.l}</a></li>)}</ul>
        </Card>
      </div>
    </div>
  );
}
