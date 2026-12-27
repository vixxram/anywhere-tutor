import Link from "next/link";
import { connection } from "next/server";
import { AutoRefresh } from "@/components/school/local";
import { ProgressView } from "@/components/school/progress";
import { PageTitle } from "@/components/ui";
import { PARENT as T } from "@/content/school/text";
import { requireUser } from "@/lib/auth";
import { schoolSummary } from "@/lib/school";
import { childrenOf } from "@/lib/scope";

export const metadata = { title: T.title };

/** A child's work in the Mauritian School: scores, streak and weak chapters, kept fresh while the page is open. */
export default async function ParentExams({ searchParams }: PageProps<"/parent/exams">) {
  const user = await requireUser("parent");
  await connection();
  const children = childrenOf(user.id);
  const asked = Number((await searchParams).child);
  const child = children.find((c) => c.id === asked) ?? children[0];
  const s = child && (await schoolSummary(child.id));
  return (
    <div>
      <PageTitle title={T.title} actions={<Link href="/school" className="inline-flex min-h-11 items-center rounded-lg bg-brand-700 px-4 text-sm font-semibold text-white hover:bg-brand-800">{T.open}</Link>} />
      <p className="-mt-4 mb-5 max-w-3xl text-sm text-ink-600">{T.intro} {T.print}</p>
      {!child ? <p>{T.noChild} <Link href="/parent/family" className="font-semibold text-brand-700 underline">{T.add}</Link></p> : (
        <>
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {children.map((c) => <Link key={c.id} href={`/parent/exams?child=${c.id}`} aria-current={c.id === child.id ? "page" : undefined} className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-semibold ${c.id === child.id ? "bg-ink-900 text-white" : "bg-white ring-1 ring-ink-200 hover:bg-ink-50"}`}>{c.name}</Link>)}
            <span className="flex-1" />
            <span className="flex items-center gap-2 text-sm text-ink-600"><span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />{T.live}</span>
          </div>
          {s?.recent.length ? <ProgressView s={s} practise={false} /> : <p className="rounded-xl bg-white p-8 text-center text-ink-600 ring-1 ring-ink-100">{T.nothing(child.name)}</p>}
          <AutoRefresh seconds={30} />
        </>
      )}
    </div>
  );
}
