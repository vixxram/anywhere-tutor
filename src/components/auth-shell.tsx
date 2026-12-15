import { HIGHLIGHTS } from "@/content/brand";
import { Icon, LogoMark } from "./icons";

/**
 * Sign-in and sign-up pages: one focused, centred card on a soft background,
 * nothing else competing for attention.
 */
export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bleed -my-10 bg-ink-50 px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-[440px]">
        <div className="rounded-2xl border border-ink-100 bg-white p-8 shadow-[0_8px_30px_rgba(15,29,43,0.06)] sm:p-10">
          <LogoMark className="h-10 w-10" />
          <h1 className="mt-6 text-2xl font-bold tracking-tight text-ink-900">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-ink-500">{subtitle}</p>}
          <div className="mt-7">{children}</div>
        </div>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink-500">
          {HIGHLIGHTS.map((h) => (
            <li key={h} className="flex items-center gap-1.5"><Icon name="check" className="h-3.5 w-3.5 text-brand-600" />{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
