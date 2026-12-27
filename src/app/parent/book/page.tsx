import Link from "next/link";
import { BookPage } from "@/components/booking/book";
import { PageTitle } from "@/components/ui";
import { BOOK_TEXT } from "@/content/booking";
import { requireUser } from "@/lib/auth";
import { parentChildren } from "@/lib/data";

export const metadata = { title: BOOK_TEXT.title };

export default async function ParentBook({ searchParams }: PageProps<"/parent/book">) {
  const user = await requireUser("parent");
  const [children, q] = await Promise.all([parentChildren(user.id), searchParams]);
  const child = children.find((c) => c.id === Number(q.child)) ?? children[0];
  return (
    <div>
      <PageTitle title={BOOK_TEXT.title} back={{ href: "/parent", label: "Home" }} />
      {children.length > 1 && <nav aria-label="Child" className="mb-6 flex flex-wrap gap-2">{children.map((c) => <Link key={c.id} href={`/parent/book?child=${c.id}`} aria-current={c.id === child.id ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm font-semibold ${c.id === child.id ? "bg-brand-700 text-white" : "bg-ink-100"}`}>{c.name}</Link>)}</nav>}
      {child ? <BookPage studentId={child.id} tutorId={Number(q.tutor)} asParent /> : <p className="text-sm text-ink-600">{BOOK_TEXT.none}</p>}
    </div>
  );
}
