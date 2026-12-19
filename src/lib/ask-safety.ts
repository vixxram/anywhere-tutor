import { ASK_BLOCKLIST, PERSONAL_INFO_PATTERNS } from "@/content/homeschool";

// Plain checks that run on every child's question before it reaches the model, and on
// every answer before the child sees it. The model has its own child-safety rules too.

export type SafetyStop = "worried" | "unsafe" | "personal";

const escape = (w: string) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const LISTS = ASK_BLOCKLIST.map((l) => ({
  reason: l.reason,
  re: new RegExp(`\\b(${l.words.map(escape).join("|")})(s|es|ed|ing)?\\b`, "i"),
}));

/** Why this text must be stopped, or null if it may go ahead. "worried" wins over "unsafe". */
export function safetyStop(text: string, { personal = true } = {}): SafetyStop | null {
  const t = text.normalize("NFKC").replace(/[_*]+/g, " ");
  for (const l of LISTS) if (l.re.test(t)) return l.reason;
  if (personal && PERSONAL_INFO_PATTERNS.some((p) => p.test(t))) return "personal";
  return null;
}
