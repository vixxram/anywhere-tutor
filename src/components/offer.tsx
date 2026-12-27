import Link from "next/link";
import { Icon } from "@/components/icons";
import { FAMILY_SIGNUP, FREE_YEAR as F, formatOfferDay, freeYearEnd, freeYearOpen } from "@/content/offer";
import { nowMs } from "@/lib/time";

/** The free-year offer on public pages. Disappears by itself when the offer closes. */
export function FreeYearBand({ className = "", slim = false }: { className?: string; /** One thin line, for the home page. */ slim?: boolean }) {
  if (!FAMILY_SIGNUP.open || !freeYearOpen(nowMs())) return null;
  if (slim) {
    return (
      <Link href={F.path} className={`group flex items-center gap-4 rounded-xl bg-sun-300 px-5 py-3.5 text-sm text-ink-950 hover:bg-sun-200 ${className}`}>
        <span className="flex-1"><strong className="font-bold">{F.band.title}.</strong> {F.band.text}</span>
        <span className="hidden font-semibold sm:inline">{F.band.cta}</span>
        <Icon name="arrow" className="h-4 w-4 shrink-0 transition group-hover:translate-x-0.5" />
      </Link>
    );
  }
  return (
    <div className={`flex flex-col gap-4 rounded-2xl bg-sun-300 p-6 text-left text-ink-950 sm:flex-row sm:items-center sm:px-8 ${className}`}>
      <div className="flex-1">
        <p className="text-xl font-bold tracking-tight">{F.band.title}</p>
        <p className="mt-1">{F.band.text}</p>
      </div>
      <Link href={F.path} className="inline-flex w-fit items-center gap-2 rounded-lg bg-ink-950 px-5 py-3 font-semibold text-white hover:bg-ink-800">
        {F.band.cta} <Icon name="arrow" className="h-4 w-4" />
      </Link>
    </div>
  );
}

/** Shown in place of a sign-up form while new accounts of that kind are paused. */
export function SignupPaused({ title, text, cta, href }: { title: string; text: string; cta: string; href: string }) {
  return (
    <div className="mx-auto max-w-xl py-20 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-4 text-lg text-ink-500">{text}</p>
      <Link href={href} className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3.5 font-semibold text-white hover:bg-brand-800">{cta} <Icon name="arrow" className="h-4 w-4" /></Link>
    </div>
  );
}

/** For a signed-in parent: until when their free year runs. */
export function FreeYearNote({ joinedAt }: { joinedAt: string }) {
  const end = freeYearEnd(joinedAt);
  if (!end || end.getTime() < nowMs()) return null;
  return (
    <p className="flex items-center gap-3 rounded-xl border border-sun-200 bg-sun-50 px-5 py-3 text-sm font-medium text-ink-800">
      <Icon name="star" className="h-5 w-5 shrink-0 text-sun-600" />
      {F.account(formatOfferDay(end))}
    </p>
  );
}
