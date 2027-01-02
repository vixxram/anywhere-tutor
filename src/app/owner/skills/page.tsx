import { saveCertificates } from "@/app/skills-actions";
import { ActionButton, ActionForm } from "@/components/action-form";
import { FIELD } from "@/components/field";
import { Card, PageTitle } from "@/components/ui";
import { skillInfo } from "@/content/skills/info";
import { SKILLS_OWNER as T } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { certificateByCode, certSettings, courseNumbers, issuedCertificates } from "@/lib/skills";

export const metadata = { title: T.title };

export default async function OwnerSkills({ searchParams }: PageProps<"/owner/skills">) {
  await requireUser("owner");
  const q = (await searchParams).number;
  const number = typeof q === "string" ? q.trim().slice(0, 40) : "";
  const [set, issued, numbers, found] = await Promise.all([certSettings(), issuedCertificates(), courseNumbers(), number ? certificateByCode(number) : null]);
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageTitle title={T.title} />
      <p className="-mt-6 text-ink-600">{T.intro}</p>
      <p className={`rounded-xl p-4 font-semibold ${set.on ? "bg-emerald-50 text-emerald-900" : "bg-ink-50 text-ink-800"}`}>{set.on ? T.stateOn : T.stateOff}</p>
      <Card className="border-sun-300 bg-sun-50">
        <h2 className="font-semibold">{T.warnTitle}</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm">{T.warn.map((w) => <li key={w}>{w}</li>)}</ul>
      </Card>
      <Card>
        <ActionForm action={saveCertificates} className="space-y-4">
          <label className="flex items-center gap-3 font-semibold"><input type="checkbox" name="on" value="1" defaultChecked={set.on} className="h-5 w-5" />{T.on}</label>
          <label className="flex items-center gap-3 text-sm"><input type="checkbox" name="confirm" value="1" className="h-5 w-5" />{T.confirm}</label>
          <label className="block text-sm font-semibold">{T.reg}<input name="reg" defaultValue={set.reg} maxLength={80} className={FIELD} /></label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">{T.signer}<input name="signer" defaultValue={set.signer} maxLength={80} className={FIELD} /></label>
            <label className="block text-sm font-semibold">{T.role}<input name="role" defaultValue={set.role} maxLength={80} className={FIELD} /></label>
          </div>
          <ActionButton>{T.save}</ActionButton>
        </ActionForm>
      </Card>
      <Card>
        <h2 className="font-semibold">{T.find}</h2>
        <form className="mt-3 flex flex-wrap gap-3">
          <input name="number" defaultValue={number} placeholder="NL-2027-ABC234" maxLength={40} autoCapitalize="characters" className={`${FIELD} mt-0 max-w-xs font-mono`} />
          <button className="min-h-11 rounded-lg bg-ink-900 px-5 font-semibold text-white hover:bg-ink-800">{T.search}</button>
        </form>
        {number && (found ? <p className="mt-3 rounded-lg bg-emerald-50 p-3"><strong>{found.name}</strong> · {skillInfo(found.course).name} · {found.score} / {found.total} · {found.issued_on}</p> : <p className="mt-3 rounded-lg bg-red-50 p-3 text-red-900">{T.notFound}</p>)}
      </Card>
      <Card className="p-0">
        <h2 className="p-5 pb-3 font-semibold">{T.numbers}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-y border-ink-100 text-left text-ink-500"><th className="px-5 py-2 font-medium">{T.cols.course}</th><th className="px-3 py-2 text-right font-medium">{T.learners}</th><th className="px-5 py-2 text-right font-medium">{T.passed}</th></tr></thead>
            <tbody className="divide-y divide-ink-100">{numbers.map((n) => <tr key={n.course}><td className="px-5 py-2">{n.name}</td><td className="px-3 py-2 text-right tabular-nums">{n.learners}</td><td className="px-5 py-2 text-right tabular-nums">{n.passed}</td></tr>)}</tbody>
          </table>
        </div>
      </Card>
      <Card className="p-0">
        <h2 className="p-5 pb-3 font-semibold">{T.issued}</h2>
        {issued.length === 0 ? <p className="px-5 pb-5 text-ink-500">{T.none}</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-y border-ink-100 text-left text-ink-500">{[T.cols.number, T.cols.name, T.cols.course, T.cols.score, T.cols.date].map((c) => <th key={c} className="px-5 py-2 font-medium">{c}</th>)}</tr></thead>
              <tbody className="divide-y divide-ink-100">{issued.map((c) => <tr key={c.id}><td className="px-5 py-2 font-mono">{c.code}</td><td className="px-5 py-2">{c.name}<span className="block text-xs text-ink-500">{c.email}</span></td><td className="px-5 py-2">{skillInfo(c.course).name}</td><td className="px-5 py-2 tabular-nums">{c.score} / {c.total}</td><td className="px-5 py-2 tabular-nums">{c.issued_on}</td></tr>)}</tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
