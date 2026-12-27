import { levelName, LEVELS } from "@/content/steps/levels";
import { BOOK_TEXT as B, HOUR_TEXT as H } from "@/content/steps/hour/text";
import { Ico } from "./draw";
import type { Overview } from "./sheet";

/** Cover, guide for the parent and list of all 120 days, at the front of a printed grade book. */
export function BookFront({ level, units }: { level: number; units: { t: string; i: string; days: Overview }[] }) {
  const name = levelName("maths", level);
  return (
    <>
      <article className="sheet cover">
        <p className="cb">{H.brand}</p>
        <h1>{H.name}</h1>
        <p className="cg">{name}</p>
        <p className="ca">{B.ages(LEVELS[level].ages)}</p>
        <div className="ci">{units.map((u) => <span key={u.t}><Ico e={u.i} s={24} /><b>{u.t}</b></span>)}</div>
        <p className="cs">{B.sub}</p>
        <p className="cw">{B.belongs} <i /></p>
      </article>
      <article className="sheet p-discover guide">
        <h2>{B.guideTitle}</h2>
        <div className="body">{B.guide.map((g) => <div key={g.t}><b>{g.t}</b><p>{g.d}</p></div>)}</div>
      </article>
      {[0, 6].map((from) => (
        <article key={from} className="sheet p-maths toc">
          <h2>{B.toc(name)}</h2>
          <div className="body">{units.slice(from, from + 6).map((u, k) => <section key={u.t}><h3><Ico e={u.i} s={7} /> {H.unit(from + k + 1, u.t)}</h3><ol>{u.days.map((d) => <li key={d.n}><b>{d.n}</b> {d.discover}</li>)}</ol></section>)}</div>
        </article>
      ))}
    </>
  );
}
