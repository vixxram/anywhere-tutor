// Turns a lesson's notes (Markdown) into short slides that a device can read aloud.
// Pure text work: used in the browser.

export type SlideBlock = { md: string; say: string; lang: "en" | "fr" };
export type Slide = { title: string; blocks: SlideBlock[] };

const FRENCH = /(^|[^a-zà-ÿ])(le|la|les|un|une|des|du|est|sont|dans|pour|avec|que|qui|vous|nous|je|tu|elle|et|ou|au|aux|ce|cette|ses|plus|sur)(?=$|[^a-zà-ÿ])/gi;
const ENGLISH = /\b(the|a|an|of|is|are|in|to|and|for|with|that|you|we|it|this|on|or|as|by|from|be)\b/gi;
/** French or English, by the small words. When there are too few to tell, `other` decides. */
export const langOf = (t: string, other: "en" | "fr" = "en"): "en" | "fr" => {
  const fr = t.match(FRENCH)?.length ?? 0, en = t.match(ENGLISH)?.length ?? 0;
  return fr === en ? other : fr > en ? "fr" : "en";
};

/** The words to say: no Markdown signs, and maths signs as words. */
export function spoken(md: string, lang: "en" | "fr"): string {
  const w = lang === "fr"
    ? { eq: " égale ", is: " suit ", about: " vaut environ ", x: " fois ", div: " divisé par ", minus: " moins ", sq: " au carré", cu: " au cube", pct: " pour cent", so: ", donc " }
    : { eq: " equals ", is: " follows ", about: " is about ", x: " times ", div: " divided by ", minus: " minus ", sq: " squared", cu: " cubed", pct: " percent", so: ", then " };
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^\s*(#+|>|[-*+]|\d+[.)])\s+/gm, "")
    .replace(/\s~\s/g, w.is).replace(/\s*≈\s*/g, w.about).replace(/[*_`~]/g, "").replace(/\s*[→⇒]\s*/g, w.so).replace(/\s*−\s*(?=[\da-z(])|(?<=[\d)])\s+[-–]\s+(?=[\d(])/gi, w.minus)
    .replace(/\s*=\s*/g, w.eq).replace(/\s*×\s*/g, w.x).replace(/\s*÷\s*/g, w.div).replace(/²/g, w.sq).replace(/³/g, w.cu).replace(/\s*%/g, w.pct)
    .replace(/\|/g, ", ").replace(/\s+/g, " ").trim();
}

/** Paragraphs, single list items and whole tables, in order. */
function blocksOf(body: string): string[] {
  const out: string[] = [];
  for (const part of body.replace(/\r/g, "").split(/\n{2,}/)) {
    const lines = part.split("\n").filter((l) => l.trim());
    if (!lines.length) continue;
    if (lines[0].trim().startsWith("|")) out.push(lines.join("\n"));
    else {
      let cur = "";
      for (const l of lines) {
        const item = /^\s*([-*+]|\d+[.)])\s/.test(l);
        if (item && cur) { out.push(cur); cur = ""; }
        cur += (cur ? "\n" : "") + l;
      }
      if (cur) out.push(cur);
    }
  }
  return out;
}

const MAX_BLOCKS = 5, MAX_CHARS = 420;

export function slidesFrom(title: string, summary: string, sections: { title: string; body: string }[]): Slide[] {
  const whole = langOf(`${summary} ${sections.map((x) => x.body).join(" ")}`);
  const block = (md: string): SlideBlock => {
    // One stray word does not change the voice: a short line follows the lesson's language.
    const lang = md.length < 40 ? langOf(md, langOf(md) === "en" ? whole : "fr") : langOf(md, whole);
    if (md.trim().startsWith("|")) {
      const rows = md.split("\n").filter((r) => !/^\s*\|?[\s:|-]+\|?\s*$/.test(r)).map((r) => r.split("|").map((c) => c.trim()).filter(Boolean).join(", "));
      return { md, lang, say: spoken(rows.join(". "), lang) };
    }
    return { md, lang, say: spoken(md, lang) };
  };
  const slides: Slide[] = [{ title, blocks: summary ? [block(summary)] : [] }];
  for (const s of sections) {
    let cur: Slide = { title: s.title, blocks: [] }, size = 0;
    for (const md of blocksOf(s.body)) {
      const heading = /^\s*#+\s/.test(md);
      if (cur.blocks.length && (cur.blocks.length >= MAX_BLOCKS || size + md.length > MAX_CHARS || heading)) { slides.push(cur); cur = { title: s.title, blocks: [] }; size = 0; }
      cur.blocks.push(block(md));
      size += md.length;
    }
    if (cur.blocks.length) slides.push(cur);
  }
  return slides;
}

/** Minutes to listen: about 140 words a minute, plus the pauses. */
export function slideMinutes(slides: Slide[]): number {
  const words = slides.reduce((n, s) => n + s.title.split(" ").length + s.blocks.reduce((m, b) => m + b.say.split(" ").length, 0), 0);
  return Math.max(1, Math.round(words / 140 + (slides.length * 1.2) / 60));
}

/** Splits one long text into sections at its headings. */
export function sectionsOf(md: string, title: string): { title: string; body: string }[] {
  const out: { title: string; body: string }[] = [{ title, body: "" }];
  for (const line of md.split("\n")) {
    const h = /^#{1,4}\s+(.+)$/.exec(line);
    if (h) out.push({ title: h[1].replace(/[*_`]/g, ""), body: "" });
    else out[out.length - 1].body += `${line}\n`;
  }
  return out.filter((s) => s.body.trim());
}
