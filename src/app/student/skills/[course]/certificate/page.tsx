import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PrintButton } from "@/components/print-button";
import { BRAND } from "@/content/brand";
import { isSkill, skillInfo } from "@/content/skills/info";
import { SKILLS_TEXT as T } from "@/content/skills/text";
import { requireUser } from "@/lib/auth";
import { certificateOf, certSettings } from "@/lib/skills";

export const metadata = { title: T.cert.title };

const longDate = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function CertificatePage({ params }: PageProps<"/student/skills/[course]/certificate">) {
  const user = await requireUser("student");
  const { course } = await params;
  if (!isSkill(course)) notFound();
  const c = certificateOf(user.id, course);
  // A certificate issued earlier stays readable if the switch is later turned off; none is made here.
  if (!c) redirect(`/student/skills/${course}`);
  const info = skillInfo(course);
  const set = certSettings();
  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link href={`/student/skills/${course}`} className="text-sm font-medium text-ink-500 hover:text-ink-900">← {info.name}</Link>
        <PrintButton />
      </div>
      <style>{`@media print { @page { size: A4 landscape; margin: 10mm; } body { background: white !important; } }`}</style>
      <article className="relative mx-auto flex aspect-[297/210] w-full flex-col items-center justify-between overflow-hidden rounded-sm border-[6px] border-double border-emerald-800 bg-white px-[6%] py-[5%] text-center text-ink-900 print:aspect-auto print:h-[186mm] print:w-[273mm]">
        <header>
          <p className="text-[clamp(1rem,2.4vw,1.6rem)] font-bold tracking-tight text-emerald-900 print:text-2xl">{BRAND.name} Skills</p>
          <h1 className="mt-[2%] font-serif text-[clamp(1.4rem,4.4vw,3rem)] font-bold leading-tight print:text-5xl">{T.cert.heading}</h1>
        </header>
        <div>
          <p className="text-[clamp(0.75rem,1.6vw,1.1rem)] text-ink-600 print:text-lg">{T.cert.to}</p>
          <p className="mt-[1%] border-b border-ink-300 px-8 pb-2 font-serif text-[clamp(1.3rem,3.8vw,2.6rem)] font-bold print:text-4xl">{c.name}</p>
          <p className="mx-auto mt-[3%] max-w-[46rem] text-[clamp(0.75rem,1.7vw,1.15rem)] leading-relaxed print:text-lg">{T.cert.body(info.name, info.hours, Math.round((c.score / c.total) * 100))}</p>
        </div>
        <footer className="w-full">
          <div className="flex items-end justify-between gap-6 text-left text-[clamp(0.6rem,1.3vw,0.95rem)] print:text-sm">
            <p><span className="block text-ink-500">{T.cert.date}</span><strong>{longDate(c.issued_on)}</strong></p>
            {set.signer && <p className="text-center"><span className="mb-1 block h-8 w-48 border-b border-ink-400" /><strong className="block">{set.signer}</strong><span className="text-ink-600">{set.role}</span></p>}
            <p className="text-right"><span className="block text-ink-500">{T.cert.number}</span><strong className="font-mono">{c.code}</strong></p>
          </div>
          <p className="mt-[2%] text-[clamp(0.5rem,1vw,0.75rem)] text-ink-500 print:text-xs">{T.cert.note}{set.reg ? ` ${T.cert.reg(set.reg)}` : ""}</p>
        </footer>
      </article>
    </div>
  );
}
