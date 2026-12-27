import Link from "next/link";
import { Icon } from "@/components/icons";
import { askFor } from "@/content/acca";
import { ACCA_PAPERS } from "@/content/acca/info";
import { ACCA_PUBLIC as T } from "@/content/acca/text";
import { EXAMS } from "@/content/exams/info";
import { EXAMS_PUBLIC as E } from "@/content/exams/text";
import type { Ask } from "@/content/acca/types";
import { SampleQuiz } from "./quiz";

/** Always the same option order for visitors, so the page can be prepared in advance. */
export function sample(keys: string[]): Ask[] {
  return keys.flatMap((k, n) => {
    const a = askFor(k, 1234 + n);
    if (!a) return [];
    const wrong = a.options.filter((o) => o !== a.right).sort();
    wrong.splice((k.length + n * 3) % 4, 0, a.right);
    return [{ ...a, options: wrong }];
  });
}

/** The ACCA school on the home page, right after Prof Lakaz (the owner asked, 2026-12-26). */
export function AccaShowcase() {
  const s = T.showcase;
  return (
    <section id="acca" className="bleed scroll-mt-16 bg-blue-900 py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <p className="font-semibold text-sun-300">{s.eyebrow}</p>
          <h2 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{s.title}</h2>
          <p className="mt-4 text-lg leading-relaxed text-blue-100">{s.text}</p>
          <ul className="mt-6 space-y-3">{s.points.map((p) => <li key={p} className="flex items-center gap-3"><Icon name="check" className="h-5 w-5 shrink-0 text-sun-300" />{p}</li>)}</ul>
          <ul className="mt-7 flex flex-wrap gap-2" aria-label={T.papersTitle}>
            {ACCA_PAPERS.map((p) => <li key={p.id}><Link href={`/acca/${p.id}`} title={p.name} className="flex h-11 min-w-13 items-center justify-center rounded-lg bg-white/10 px-3 text-sm font-bold hover:bg-white/20">{p.code}</Link></li>)}
          </ul>
          <p className="mt-6 text-sm font-semibold text-blue-100">{E.showcase.text}</p>
          <ul className="mt-2 flex flex-wrap gap-2" aria-label={E.showcase.text}>
            {EXAMS.map((e) => <li key={e.id}><Link href={`/exams/${e.id}`} title={e.name} className="flex h-11 min-w-13 items-center justify-center rounded-lg bg-sun-200 px-3 text-sm font-bold text-ink-950 hover:bg-sun-300">{e.code}</Link></li>)}
          </ul>
          <Link href="/acca" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{s.more} <Icon name="arrow" className="h-4 w-4" /></Link>
          <Link href="/exams" className="ml-5 inline-block py-3 font-semibold underline underline-offset-4">{E.showcase.more}</Link>
        </div>
        <div>
          <p className="mb-3 text-center font-semibold">{T.tryTitle} <span className="font-normal text-blue-100">{T.tryText}</span></p>
          <SampleQuiz items={sample(["fa.c4.1", "pm.c1.1", "aa.a2.1"])} end={{ label: s.more, href: "/acca" }} />
        </div>
      </div>
    </section>
  );
}
