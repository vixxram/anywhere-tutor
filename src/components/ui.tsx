import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { SubmissionStatus } from "@/lib/types";

export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-sm space-y-3 leading-relaxed [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-amber-300 [&_blockquote]:bg-amber-50 [&_blockquote]:px-3 [&_blockquote]:py-2 [&_li]:ml-5 [&_ol]:list-decimal [&_ul]:list-disc [&_strong]:font-semibold">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  // A padding class passed in replaces the default, so `p-0` lists run edge to edge.
  const pad = /(^|\s)p-\d/.test(className) ? "" : "p-5";
  return <section className={`rounded-xl border border-ink-100 bg-white shadow-[0_1px_2px_rgba(15,29,43,0.04)] ${pad} ${className}`}>{children}</section>;
}

export function PageTitle({ eyebrow, title, back, actions }: { eyebrow?: string; title: string; back?: { href: string; label: string }; actions?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {back && (
          <Link href={back.href} className="text-sm font-medium text-ink-500 hover:text-ink-900">
            ← {back.label}
          </Link>
        )}
        {eyebrow && <p className="mt-2 text-sm font-medium text-ink-500">{eyebrow}</p>}
        <h1 className="mt-1 text-[28px] font-bold leading-tight tracking-tight text-ink-900">{title}</h1>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/** A section heading inside a page, with an optional link on the right. */
export function SectionTitle({ title, href, linkLabel = "See all" }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-base font-semibold text-ink-900">{title}</h2>
      {href && <Link href={href} className="text-sm font-semibold text-brand-700 hover:text-brand-800">{linkLabel} →</Link>}
    </div>
  );
}

/** A thin progress bar, 0 to 100. */
export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full bg-ink-100 ${className}`} role="progressbar" aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-brand-500" style={{ width: `${v}%` }} />
    </div>
  );
}

const STATUS: Record<SubmissionStatus, { label: string; cls: string }> = {
  submitted: { label: "Being marked", cls: "bg-slate-100 text-slate-700" },
  ai_marked: { label: "Ready for tutor review", cls: "bg-amber-100 text-amber-800" },
  feedback_drafted: { label: "Feedback drafted", cls: "bg-sky-100 text-sky-800" },
  released: { label: "Feedback released", cls: "bg-emerald-100 text-emerald-800" },
};

export function StatusBadge({ status, studentView = false }: { status: SubmissionStatus; studentView?: boolean }) {
  const s = studentView && status !== "released" ? { label: "With your tutor", cls: "bg-slate-100 text-slate-700" } : STATUS[status];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${s.cls}`}>{s.label}</span>;
}

const LEVEL: Record<string, string> = { recall: "Recall", scenario: "Scenario", exam: "Exam-style" };
export function LevelBadge({ level, label }: { level: string; label?: string }) {
  const cls = level === "exam" ? "bg-indigo-100 text-indigo-800" : level === "scenario" ? "bg-sun-100 text-sun-700" : "bg-slate-100 text-slate-700";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>{label ?? LEVEL[level] ?? level}</span>;
}

export function Button({ children, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  const cls =
    variant === "primary"
      ? "bg-brand-700 text-white hover:bg-brand-800"
      : "border border-ink-200 bg-white text-ink-800 hover:bg-ink-50";
  return (
    <button {...props} className={`rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${cls} ${props.className ?? ""}`}>
      {children}
    </button>
  );
}
