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
  return <section className={`rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-200/60 ${className}`}>{children}</section>;
}

export function PageTitle({ eyebrow, title, back }: { eyebrow?: string; title: string; back?: { href: string; label: string } }) {
  return (
    <div className="mb-6">
      {back && (
        <Link href={back.href} className="text-sm text-slate-500 hover:text-slate-800">
          ← {back.label}
        </Link>
      )}
      {eyebrow && <p className="brand-text mt-2 inline-block text-xs font-bold uppercase tracking-widest">{eyebrow}</p>}
      <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-slate-900">{title}</h1>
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
  const cls = level === "exam" ? "bg-indigo-100 text-indigo-800" : level === "scenario" ? "bg-violet-100 text-violet-800" : "bg-slate-100 text-slate-700";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>{label ?? LEVEL[level] ?? level}</span>;
}

export function Button({ children, variant = "primary", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" }) {
  const cls =
    variant === "primary"
      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 hover:bg-indigo-700"
      : "border border-slate-300 bg-white text-slate-800 hover:border-indigo-300 hover:bg-indigo-50";
  return (
    <button {...props} className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:opacity-50 ${cls} ${props.className ?? ""}`}>
      {children}
    </button>
  );
}
