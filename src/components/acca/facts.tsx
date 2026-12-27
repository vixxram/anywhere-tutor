import { ACCA_LINKS, type PaperInfo } from "@/content/acca/info";
import { ACCA, ACCA_PUBLIC } from "@/content/acca/text";

/** The exam format, the version taught, and what the paper becomes in 2027. */
export function PaperFacts({ info }: { info: PaperInfo }) {
  const rows = [[ACCA.examFormat, info.exam], ...(info.variant ? [[ACCA.variant, info.variant]] : []), ...(info.next ? [[ACCA.nextExam, info.next]] : []), ...(info.passNote ? [[ACCA.passMark, info.passNote]] : [])];
  return (
    <dl className="space-y-3">
      {rows.map(([t, d]) => <div key={t}><dt className="text-sm text-ink-500">{t}</dt><dd className="font-medium">{d}</dd></div>)}
      {info.next && <a href={ACCA_LINKS.transition} target="_blank" rel="noreferrer" className="inline-block text-sm font-semibold text-blue-700 underline">{ACCA_PUBLIC.changeLink}</a>}
    </dl>
  );
}
