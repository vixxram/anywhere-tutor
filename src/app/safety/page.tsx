import type { Metadata } from "next";
import Link from "next/link";
import { AiSafety, audienceHref } from "@/components/audience";
import { AI_SAFETY, AUDIENCE_PAGES } from "@/content/audiences";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: AI_SAFETY.meta.title, description: AI_SAFETY.meta.description, alternates: { canonical: "/safety" } };

/** The AI safety rules, plus what they mean for each kind of user. */
export default function SafetyPage() {
  return (
    <div>
      <AiSafety link={false} />
      <section className="mb-16 grid gap-4 sm:grid-cols-2">
        {AUDIENCE_PAGES.map((p) => (
          <Link key={p.id} href={audienceHref(p)} className="group flex gap-4 rounded-2xl border border-ink-100 p-6 hover:border-emerald-300">
            <Icon name={p.icon} className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <span>
              <span className="block font-semibold">{p.card.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-ink-500">{AI_SAFETY.forAudience[p.id]}</span>
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
