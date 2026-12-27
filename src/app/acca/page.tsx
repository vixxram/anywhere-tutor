import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/audience";
import { PaperCode } from "@/components/acca/bits";
import { EpisodeList, PlayerProvider } from "@/components/acca/player";
import { SampleQuiz } from "@/components/acca/quiz";
import { sample } from "@/components/acca/showcase";
import { Icon } from "@/components/icons";
import { accaTotals, episodesOf } from "@/content/acca";
import { ACCA_LINKS, LEVELS, ACCA_PAPERS } from "@/content/acca/info";
import { ACCA, ACCA_PUBLIC as T, ACCA_SIGNUP, LISTEN, PAST } from "@/content/acca/text";
import { currentUser } from "@/lib/auth";

export const metadata: Metadata = { title: T.metaTitle, description: T.meta, alternates: { canonical: "/acca" } };

export default async function AccaLanding() {
  const user = await currentUser();
  const start = user?.role === "student" ? { href: "/student/exams", label: T.open } : ACCA_SIGNUP.open ? { href: "/signup?as=acca", label: T.cta } : ACCA_SIGNUP.paused;
  const label = "label" in start ? start.label : start.cta;
  const n = accaTotals();
  const cta = <Link href={start.href} className="inline-flex min-h-13 items-center gap-2 rounded-lg bg-sun-400 px-6 py-3.5 font-semibold text-ink-950 hover:bg-sun-300">{label} <Icon name="arrow" className="h-4 w-4" /></Link>;
  return (
    <PlayerProvider save={false}>
      <div className="-my-10">
        <section className="bleed bg-blue-900 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,31rem)] lg:items-center lg:py-20">
            <div>
              <p className="font-semibold text-sun-300">{T.tag}</p>
              <h1 className="mt-3 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{T.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">{T.lead}</p>
              <div className="mt-7 flex flex-wrap gap-3">{cta}{(ACCA_SIGNUP.open || user) && <a href="#papers" className="inline-flex min-h-13 items-center rounded-lg border border-white/30 px-6 font-semibold hover:bg-white/10">{T.see}</a>}</div>
              {!ACCA_SIGNUP.open && !user && <p className="mt-4 max-w-xl text-sm text-blue-100">{ACCA_SIGNUP.paused.text}</p>}
              <dl className="mt-10 grid grid-cols-2 gap-5 sm:flex sm:gap-10">
                {([["papers", n.papers], ["lessons", n.lessons], ["questions", n.questions], ["episodes", n.episodes]] as const).map(([k, v]) => (
                  <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm text-blue-100">{T.facts[k]}</dt><dd className="text-3xl font-bold tabular-nums">{v.toLocaleString("en-GB")}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <p className="mb-3 text-center font-semibold">{T.tryTitle} <span className="font-normal text-blue-100">{T.tryText}</span></p>
              <SampleQuiz items={sample(["bt.a1.2", "fm.d1~npv", "lw.d2.1", "tx.b1~income", "aa.e1.1"])} end={{ href: start.href, label }} />
            </div>
          </div>
        </section>

        <section className="py-14">
          <h2 className="text-3xl font-bold tracking-tight">{T.waysTitle}</h2>
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {T.ways.map((w) => (
              <li key={w.t}>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-800"><Icon name={w.icon} className="h-5 w-5" /></span>
                <h3 className="mt-3 text-lg font-bold">{w.t}</h3>
                <p className="mt-1 text-ink-600">{w.d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="papers" className="bleed scroll-mt-16 bg-ink-50 py-14">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-bold tracking-tight">{T.papersTitle}</h2>
            <p className="mt-2 text-ink-600">{T.papersText}</p>
            {LEVELS.map((l) => (
              <div key={l.id} className="mt-8">
                <h3 className="font-bold">{l.name}</h3>
                <p className="text-sm text-ink-600">{l.note}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ACCA_PAPERS.filter((p) => p.level === l.id).map((p) => (
                    <Link key={p.id} href={`/acca/${p.id}`} className="flex items-center gap-4 rounded-xl border border-ink-100 bg-white p-4 hover:border-blue-400">
                      <PaperCode code={p.code} level={p.level} />
                      <span><span className="block font-semibold leading-snug">{p.name}</span><span className="text-sm text-ink-500">{p.line}</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 py-14 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">{T.podcastTitle}</h2>
            <p className="mt-1 text-ink-600">{T.podcastText} {LISTEN.voices}</p>
            <div className="mt-4"><EpisodeList episodes={episodesOf("bt").slice(0, 1)} /></div>
          </div>
          <div>
            <h2 className="text-2xl font-bold">{T.pastTitle}</h2>
            <p className="mt-1 text-ink-600">{T.pastText} <a href={ACCA_LINKS.copyright} target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline">{PAST.copyright}</a></p>
            <h2 className="mt-8 text-2xl font-bold">{T.changeTitle}</h2>
            <p className="mt-1 text-ink-600">{T.changeText} <a href={ACCA_LINKS.transition} target="_blank" rel="noreferrer" className="font-semibold text-blue-700 underline">{T.changeLink}</a></p>
          </div>
        </section>

        <section className="border-t border-ink-100 py-14">
          <h2 className="mb-5 text-2xl font-bold">{T.faqTitle}</h2>
          <div className="max-w-3xl"><Faq items={T.faq} /></div>
          <div className="mt-8">{cta}</div>
          <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink-500">{ACCA.disclaimer}</p>
        </section>
      </div>
    </PlayerProvider>
  );
}
