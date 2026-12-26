import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Revision notes: roomy on a phone, and tables scroll inside their own box. */
export function UnitNotes({ children }: { children: string }) {
  return (
    <div className="leading-relaxed text-ink-800 [&_li]:mt-3 [&_li_li]:mt-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:mt-3 [&_strong]:font-semibold [&_strong]:text-ink-950 [&_td]:border [&_td]:border-ink-200 [&_td]:p-2.5 [&_th]:border [&_th]:border-ink-200 [&_th]:bg-ink-50 [&_th]:p-2.5 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: (p) => <div className="my-4 overflow-x-auto"><table className="w-full border-collapse text-sm">{p.children}</table></div> }}>{children}</ReactMarkdown>
    </div>
  );
}
