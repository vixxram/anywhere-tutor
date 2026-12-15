import { BRAND, HIGHLIGHTS } from "@/content/brand";
import { Icon, LogoMark } from "./icons";

/** Sign-in and sign-up pages: the form beside a colourful brand panel. */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200 ring-1 ring-slate-200 lg:grid-cols-2">
      <div className="brand-gradient relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-xl" />
        <div className="relative flex items-center gap-2 text-xl font-bold"><LogoMark className="h-9 w-9" />{BRAND.name}</div>
        <div className="relative">
          <p className="text-3xl font-extrabold leading-tight">{BRAND.headline}</p>
          <ul className="mt-6 space-y-2 text-indigo-50">
            {HIGHLIGHTS.map((h) => (
              <li key={h} className="flex items-center gap-2"><Icon name="check" className="h-4 w-4 text-amber-200" />{h}</li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm italic text-indigo-100">{BRAND.meaning}</p>
      </div>
      <div className="p-8 sm:p-10">
        <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
