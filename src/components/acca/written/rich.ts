// The answer editor shows real bold and lists, and stores them as Markdown. HTML is never stored.

const escape = (s: string) => s.replace(/[\\`*_<>#[\]|~]/g, "\\$&");
const unescape = (s: string) => s.replace(/\\([\\`*_<>#[\]|~])/g, "$1");
const html = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function inline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return escape((node.textContent ?? "").replace(/[\u00a0\n]/g, " ").replace(/\u200b/g, ""));
  if (!(node instanceof HTMLElement)) return "";
  if (node.tagName === "BR") return "\n";
  const inner = [...node.childNodes].map(inline).join("");
  const bold = ["B", "STRONG"].includes(node.tagName) || Number(node.style.fontWeight) >= 600 || node.style.fontWeight === "bold";
  if (!bold || !inner.trim()) return inner;
  const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(inner)!;
  return `${m[1]}**${m[2].replaceAll("**", "").replaceAll("\n", "**\n**")}**${m[3]}`;
}

/** What is in the editor, as Markdown. */
export function toMarkdown(root: HTMLElement): string {
  const lines: string[] = [];
  let open = "";
  const flush = () => { if (open) lines.push(...open.split("\n").map((l) => line(l))); open = ""; };
  // A typed "-" or "1." at the start of a line stays as typed.
  const line = (l: string) => l.replace(/^(\s*)([-+])(?=\s)/, "$1\\$2").replace(/^(\s*\d+)([.)])(?=\s)/, "$1\\$2").trimEnd();
  const walk = (node: Node) => {
    if (node instanceof HTMLElement && ["UL", "OL"].includes(node.tagName)) {
      flush();
      if (lines.at(-1)) lines.push("");
      [...node.querySelectorAll("li")].forEach((li, i) => lines.push(`${node.tagName === "OL" ? `${i + 1}.` : "-"} ${inline(li).replace(/\s*\n\s*/g, " ").trim()}`));
      lines.push("");
    } else if (node instanceof HTMLElement && /^(H[1-6])$/.test(node.tagName)) {
      flush();
      const t = [...node.childNodes].map(inline).join("").replaceAll("**", "").trim();
      if (t) lines.push(`### ${t}`, "");
    } else if (node instanceof HTMLElement && ["DIV", "P"].includes(node.tagName)) {
      flush();
      if ([...node.childNodes].some((c) => c instanceof HTMLElement && ["DIV", "P", "UL", "OL", "H3"].includes(c.tagName))) { node.childNodes.forEach(walk); flush(); }
      else { open = [...node.childNodes].map(inline).join("").replace(/\n$/, ""); if (open) flush(); else lines.push(""); }
    } else open += inline(node);
  };
  root.childNodes.forEach(walk);
  flush();
  // One line break in the editor is a new paragraph when read.
  const out: string[] = [];
  for (const l of lines) {
    const list = /^(- |\d+\. )/.test(l), before = out.at(-1) ?? "";
    if (l && before && !(list && /^(- |\d+\. )/.test(before))) out.push("");
    if (l || before) out.push(l);
  }
  return out.join("\n").trim();
}

/** Stored Markdown back into the editor. Everything is escaped first. */
export function toHtml(md: string): string {
  const text = (s: string) => html(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\\(&lt;|&gt;)/g, "$1").replace(/\\([-+.)])/g, "$1");
  return md.split(/\n{2,}/).map((block) => {
    const rows = block.split("\n");
    if (rows.every((r) => /^- /.test(r))) return `<ul>${rows.map((r) => `<li>${unescape(text(r.slice(2)))}</li>`).join("")}</ul>`;
    if (rows.every((r) => /^\d+\. /.test(r))) return `<ol>${rows.map((r) => `<li>${unescape(text(r.replace(/^\d+\. /, "")))}</li>`).join("")}</ol>`;
    if (block.startsWith("### ")) return `<h3>${unescape(text(block.slice(4)))}</h3>`;
    return rows.map((r) => `<div>${unescape(text(r)) || "<br>"}</div>`).join("");
  }).join("");
}

export const countWords = (md: string) => md.replace(/[*#\\]/g, " ").split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
