import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Faq } from "@/components/audience";
import { SignupForm } from "@/components/auth-forms";
import { Icon } from "@/components/icons";
import { SignupPaused } from "@/components/offer";
import { FAMILY_SIGNUP, FREE_YEAR as F, freeYearOpen } from "@/content/offer";
import { currentUser, homeFor, type Role } from "@/lib/auth";
import { nowMs } from "@/lib/time";

const meta = FAMILY_SIGNUP.open ? F.meta : { title: FAMILY_SIGNUP.title, description: FAMILY_SIGNUP.text };
export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: { canonical: F.path },
  openGraph: { title: meta.title, description: meta.description, url: F.path },
};

/** The invite link for families: the offer and the sign-up form on one page. */
export default async function FreeYearPage() {
  const user = await currentUser();
  if (user) redirect(homeFor(user.role as Role));
  if (!freeYearOpen(nowMs())) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{F.closed.title}</h1>
        <p className="mt-4 text-lg text-ink-500">{F.closed.text}</p>
        <Link href="/pricing" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 font-semibold text-white hover:bg-brand-800">{F.closed.cta} <Icon name="arrow" className="h-4 w-4" /></Link>
      </div>
    );
  }
  if (!FAMILY_SIGNUP.open) return <SignupPaused {...FAMILY_SIGNUP} />;
  return (
    <div className="-my-10">
      <section className="bleed bg-sun-300 text-ink-950">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="lg:pt-8">
            <p className="font-semibold">{F.pill}</p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{F.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed">{F.text}</p>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-xl shadow-sun-700/15 sm:p-8">
            <h2 className="text-2xl font-bold tracking-tight">{F.formTitle}</h2>
            <p className="mb-6 mt-1 text-sm text-ink-500">{F.formText}</p>
            <SignupForm homeSchool submit={F.submit} />
          </div>
        </div>
      </section>
      <section className="py-16">
        <h2 className="text-3xl font-bold tracking-tight">{F.includedTitle}</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {F.included.map((i) => (
            <li key={i.title} className="flex gap-4">
              <Icon name={i.icon} className="mt-0.5 h-6 w-6 shrink-0 text-sun-600" />
              <div>
                <h3 className="font-semibold">{i.title}</h3>
                <p className="mt-1 leading-relaxed text-ink-500">{i.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="grid gap-8 border-t border-ink-100 py-16 lg:grid-cols-[1fr_2fr]">
        <h2 className="text-3xl font-bold tracking-tight">{F.faqTitle}</h2>
        <Faq items={F.faq} />
      </section>
    </div>
  );
}
