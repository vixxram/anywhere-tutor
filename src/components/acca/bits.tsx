import Link from "next/link";
import { choosePapers } from "@/app/acca-actions";
import { Icon } from "@/components/icons";
import { SubmitButton } from "@/components/submit-button";
import { GROUPS, PAPERS, type AccaLevel, type PaperId } from "@/content/acca/info";
import { ACCA } from "@/content/acca/text";

/** One colour per level of the qualification. */
export const LEVEL_LOOK: Record<AccaLevel, { chip: string; bar: string }> = {
  knowledge: { chip: "bg-sky-100 text-sky-900", bar: "bg-sky-600" },
  skills: { chip: "bg-blue-700 text-white", bar: "bg-blue-700" },
  professional: { chip: "bg-ink-900 text-white", bar: "bg-ink-900" },
  exam: { chip: "bg-sun-200 text-ink-950", bar: "bg-sun-500" },
  course: { chip: "bg-emerald-100 text-emerald-900", bar: "bg-emerald-600" },
};

export function PaperCode({ code, level, className = "h-12 w-14" }: { code: string; level: AccaLevel; className?: string }) {
  return <span className={`flex shrink-0 items-center justify-center rounded-xl font-bold tracking-tight ${LEVEL_LOOK[level].chip} ${className}`} style={code.length > 3 ? { fontSize: code.length > 4 ? "0.7rem" : "0.95rem" } : undefined}>{code}</span>;
}

/** Tick the papers being studied. */
export function PaperPicker({ chosen }: { chosen: PaperId[] }) {
  return (
    <form action={choosePapers} className="space-y-8">
      {GROUPS.map((l) => (
        <fieldset key={l.id}>
          <legend className="font-semibold">{l.name}</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PAPERS.filter((p) => p.level === l.id).map((p) => (
              <label key={p.id} className="flex min-h-18 cursor-pointer items-center gap-3 rounded-xl border-2 border-ink-100 bg-white p-3 has-checked:border-blue-700 has-checked:bg-blue-50 has-focus-visible:outline-2 has-focus-visible:outline-blue-700">
                <input type="checkbox" name="paper" value={p.id} defaultChecked={chosen.includes(p.id)} className="h-5 w-5 shrink-0 accent-blue-700" />
                <PaperCode code={p.code} level={p.level} />
                <span className="font-medium leading-snug">{p.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <SubmitButton pending="Saving..." className="w-full py-3 sm:w-auto sm:px-8">{ACCA.save}</SubmitButton>
    </form>
  );
}

export function Tile({ href, icon, title, text }: { href: string; icon: string; title: string; text: string }) {
  return (
    <Link href={href} className="flex min-h-20 items-center gap-3 rounded-xl border border-ink-100 bg-white p-4 hover:border-blue-300">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-800"><Icon name={icon} className="h-5 w-5" /></span>
      <span><span className="block font-semibold">{title}</span><span className="block text-sm text-ink-500">{text}</span></span>
    </Link>
  );
}

/** Share of questions right last time. */
export function Bar({ value, total, level }: { value: number; total: number; level: AccaLevel }) {
  const v = total ? Math.round((value / total) * 100) : 0;
  return (
    <span className="block h-2 w-full overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100} aria-label={ACCA.known(value, total)}>
      <span className={`block h-full rounded-full ${LEVEL_LOOK[level].bar}`} style={{ width: `${v}%` }} />
    </span>
  );
}
