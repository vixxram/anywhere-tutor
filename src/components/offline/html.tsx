import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Lesson text as safe HTML (react-markdown leaves out any raw HTML), for the page without internet. */
export function toHtml(md: string): string {
  const box = document.createElement("div");
  const root = createRoot(box);
  flushSync(() => root.render(<ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>));
  const html = box.innerHTML;
  root.unmount();
  return html;
}
