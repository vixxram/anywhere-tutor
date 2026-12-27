// Activity Hour printables: check every page, and make the ready-to-print books.
//   npx tsx scripts/hour.mts check [level]            pages that overflow, missing pictures, odd content
//   npx tsx scripts/hour.mts book <level> <out.pdf>   the whole grade: cover, plan, 120 days, answers
//   npx tsx scripts/hour.mts days <level> <n,n> <out.pdf>  a few days only (n is 1 to 120)
// Needs Chromium through Playwright (npx playwright install chromium), which the app itself does not use.
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import React, { type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AnswerSheet, DaySheets, UnitOpener } from "../src/components/steps/hour/sheet";
import { BookFront } from "../src/components/steps/hour/book";
import { buildDay, themeOf, unitDays } from "../src/content/steps/hour/build";
import { HOUR_DAYS, HOUR_LEVELS } from "../src/content/steps/hour/types";

const root = join(import.meta.dirname, "..");
const font = (family: string, file: string, weight: number) => `@font-face{font-family:"${family}";font-weight:${weight};src:url("${pathToFileURL(join(root, "node_modules/@fontsource", file))}") format("woff2")}`;
const css = [
  font("Andika", "andika/files/andika-latin-400-normal.woff2", 400), font("Andika", "andika/files/andika-latin-700-normal.woff2", 700),
  font("Andika Ext", "andika/files/andika-latin-ext-400-normal.woff2", 400), font("Fredoka", "fredoka/files/fredoka-latin-600-normal.woff2", 600), font("Noto Emoji", "noto-emoji/files/noto-emoji-emoji-400-normal.woff2", 400),
  readFileSync(join(root, "src/components/steps/hour/hour.css"), "utf8"), "body{margin:0}@page{size:A4;margin:0}",
].join("\n");
const h = React.createElement;
const page = (body: ReactNode) => `<!doctype html><meta charset="utf-8"><style>${css}</style><body><div class="hour">${renderToStaticMarkup(body as React.ReactElement)}</div>`;
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const [cmd, a, b, c] = process.argv.slice(2);
/** The few things used of a Playwright page. */
type Tab = { goto(url: string): Promise<unknown>; evaluate(code: string): Promise<unknown>; pdf(o: Record<string, unknown>): Promise<unknown> };
const require = createRequire(import.meta.url);
const { chromium } = require("playwright") as { chromium: { launch(): Promise<{ newPage(): Promise<Tab>; close(): Promise<void> }> } };
const browser = await chromium.launch();
const tab = await browser.newPage();
const dir = mkdtempSync(join(tmpdir(), "hour-"));
async function open(body: ReactNode) {
  const file = join(dir, "page.html");
  writeFileSync(file, page(body));
  await tab.goto(pathToFileURL(file).href);
  await tab.evaluate("document.fonts.ready.then(() => 1)");
}
const unit = (level: number, u: number) => {
  const days = range(HOUR_DAYS).map((d) => buildDay(level, u, d + 1)), t = themeOf(level, u);
  return h(React.Fragment, { key: u }, h(UnitOpener, { level, unit: u, theme: t.t, icon: t.i, days: unitDays(level, u) }), days.map((d) => h(DaySheets, { key: d.day, d })), h(AnswerSheet, { days, level }));
};

if (cmd === "check") {
  const covered = new Set<string>();
  let bad = 0, pages = 0;
  for (const level of a === undefined ? range(HOUR_LEVELS) : [Number(a)]) {
    for (const u of range(12)) {
      await open(unit(level, u));
      const found = (await tab.evaluate(`(() => {
        const out = [], all = [...document.querySelectorAll(".sheet")];
        for (const s of all) {
          const name = s.querySelector("footer span:last-child").textContent + " [" + s.className + "] " + s.querySelector("h2").textContent;
          const box = s.querySelector(".body"), r = box.getBoundingClientRect();
          if (box.scrollHeight > box.clientHeight + 2) out.push("too tall by " + (box.scrollHeight - box.clientHeight) + "px: " + name);
          for (const e of box.querySelectorAll("*")) {
            if (e.closest("svg") && !e.matches(".tl")) continue;
            const q = e.getBoundingClientRect();
            if (q.right > r.right + 3 || q.left < r.left - 3) { out.push("too wide: " + name + " <" + (e.className || e.tagName) + "> " + e.textContent.slice(0, 40)); break; }
            if (q.height && q.bottom > r.bottom + 4) { out.push("below the page: " + name + " <" + (e.className || e.tagName) + ">"); break; }
          }
          const art = s.querySelector(".tpl"), ar = art && art.getBoundingClientRect();
          if (art) for (const e of art.querySelectorAll("text:not(.ico), foreignObject")) { const q = e.getBoundingClientRect(); if (q.left < ar.left - 1 || q.right > ar.right + 1 || q.bottom > ar.bottom + 1 || q.top < ar.top - 1) { out.push("off the cut-out: " + name + " " + e.textContent.slice(0, 40)); break; } }
          for (const e of box.querySelectorAll(".sq, .mem > div, .trail > div, .q, .pics > div, .pbox, .cutrow > span, .strips > div, .rec td, .show > div, .pill, .tl, .warm, .life")) if (e.scrollHeight > e.clientHeight + 4 || e.scrollWidth > e.clientWidth + 4) { out.push("tight <" + e.className + ">: " + name + " " + e.textContent.slice(0, 50)); break; }
        }
        out.unshift(String(all.length));
        const ico = new Set(); for (const e of document.querySelectorAll(".ico")) ico.add(e.textContent); out.push("ICO " + [...ico].join("|"));
        return out;
      })()`)) as string[];
      pages += Number(found.shift());
      found.pop()!.slice(4).split("|").forEach((e) => covered.add(e));
      bad += found.length;
      for (const f of found) console.log(f);
    }
  }
  writeFileSync(join(dir, "icons.txt"), [...covered].join("\n"));
  console.log(`${pages} pages, ${bad} to look at. Pictures used: ${join(dir, "icons.txt")}`);
} else {
  const level = Number(a);
  const pdf = { format: "A4", printBackground: true, preferCSSPageSize: true };
  if (cmd === "days") await open(b.split(",").map((n) => { const i = Number(n) - 1; return h(DaySheets, { key: n, d: buildDay(level, Math.floor(i / HOUR_DAYS), (i % HOUR_DAYS) + 1) }); }));
  else await open(h(React.Fragment, null, h(BookFront, { level, units: range(12).map((u) => ({ t: themeOf(level, u).t, i: themeOf(level, u).i, days: unitDays(level, u) })) }), range(12).map((u) => unit(level, u))));
  await tab.pdf({ ...pdf, path: cmd === "days" ? c : b, timeout: 0 });
}
await browser.close();
