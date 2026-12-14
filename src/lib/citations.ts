import type { Authority, CitationFlag } from "./types";

// Finds case names ("X v Y") in free text and checks each against the topic's
// closed library. Anything not in the library is flagged for the tutor: it may
// be a real case the notes don't cover, or one that was invented.

const CASE_RE =
  /\b((?:R|State|DPP|D\.P\.P|A\.?G\.?|[A-Z][a-zA-Z'.-]+)(?:\s+\((?:[A-Z][a-z]+)\))?)\s+v\.?\s+((?:The\s+)?(?:[A-Z][a-zA-Z'.-]+)(?:\s+(?:of\s+)?[A-Z][a-zA-Z'.-]+)*)/g;

const STOP = new Set(["r", "v", "the", "state", "of", "dpp", "d.p.p", "ag", "a.g", "a.g."]);

function keyTokens(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[(),]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/[^a-z.'-]/g, ""))
    .filter((t) => t.length > 1 && !STOP.has(t));
}

export function findCaseNames(text: string): string[] {
  const out = new Set<string>();
  for (const m of text.matchAll(CASE_RE)) {
    out.add(`${m[1]} v ${m[2]}`.replace(/\s+/g, " ").replace(/\.$/, "").trim());
  }
  return [...out];
}

export function matchAuthority(caseName: string, library: Authority[]): Authority | undefined {
  const tokens = keyTokens(caseName);
  if (tokens.length === 0) return undefined;
  return library
    .filter((a) => a.kind === "case")
    .find((a) => {
      const lib = keyTokens(a.name);
      // The distinctive party name (e.g. "boyjoo", "coowar", "alderson") must appear.
      return lib.some((t) => tokens.includes(t));
    });
}

/**
 * `classTexts` are the live-class transcripts in the library: a case the tutor
 * discussed in class counts as known, so recent cases he teaches aren't flagged.
 */
export function checkCitations(text: string, library: Authority[], classTexts: string[] = []): CitationFlag[] {
  const classTokens = new Set(classTexts.flatMap((t) => keyTokens(t)));
  return findCaseNames(text).map((name) => {
    const m = matchAuthority(name, library);
    if (m) return { text: name, inLibrary: true, matched: `${m.name} ${m.citation}` };
    const tokens = keyTokens(name);
    if (tokens.length > 0 && tokens.every((t) => classTokens.has(t))) {
      return { text: name, inLibrary: true, matched: "Mentioned in a class transcript (not in the notes)" };
    }
    return { text: name, inLibrary: false };
  });
}
