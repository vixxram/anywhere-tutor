import type { CSSProperties, ReactNode } from "react";
import { levelName } from "@/content/steps/levels";
import { isPicture } from "@/content/steps/mark";
import { HOUR_TEXT as H, OPENER_TEXT as O, DISCOVER_TEXT as D } from "@/content/steps/hour/text";
import type { Body, HourDay, HourPage, Item, Part, Table } from "@/content/steps/hour/types";
import { Ico, plain, Pict, Shape, Trace, Tx } from "./draw";
import { Template } from "./templates";

// Every page is one A4 sheet. Sizes are in millimetres (hour.css), so what you see is what prints.

const PART_ICON: Record<Part, string> = { today: "☀️", maths: "🔢", english: "📖", french: "🥐", discover: "🔍" };
const mm = (n: number) => `${n}mm`;
const Lines = ({ n, grow = false }: { n: number; grow?: boolean }) => <span className={`lines${grow ? " grow" : ""}`}>{Array.from({ length: n }, (_, i) => <i key={i} />)}</span>;
const step = (s: string) => (s.startsWith("!") ? <><b className="adult">Adult</b> {s.slice(1).trim()}</> : s);
const wordOrPic = (s: string, size = 9) => (isPicture(s) ? <Ico e={s} s={size} /> : s);
/** Text with pictures in it: the pictures come from the outline font, a little bigger than the words. */
function Mix({ t, s = 6 }: { t: string; s?: number }) {
  return <>{t.split(/(\p{Extended_Pictographic}[\u{fe0f}\u{200d}\p{Extended_Pictographic}]*)/u).map((x, i) => (i % 2 ? <Ico key={i} e={x} s={s} /> : x))}</>;
}

function Q({ q, n, work = false }: { q: Item; n?: number; work?: boolean }) {
  return (
    <div className="q">
      {n !== undefined && <span className="qn">{n}</span>}
      <div className="qb">
        {q.p && <p className="qp"><Tx t={q.p} /></p>}
        {q.pic && <Pict pic={q.pic} />}
        {q.text && <p className={`qt${q.p ? " sum" : ""}`}><Tx t={q.text} /></p>}
        {q.tiles && <p className="tiles">{q.tiles.map((t, i) => <span key={i}>{t}</span>)}</p>}
        {q.options ? <p className="opts">{q.options.map((o) => <span key={o}><i /> <Tx t={o} /></span>)}</p> : work ? null : <span className="ans" />}
      </div>
      {work && !q.options && <span className="work"><em>{H.answer}</em></span>}
    </div>
  );
}
/** A question in a small square: the words only when the sum does not say it all. */
const Small = ({ q, w = 34 }: { q: Item; w?: number }) => (
  <span className="small">
    {q.p && (q.pic || !/[=?]/.test(q.text)) && <em><Tx t={q.p} /></em>}
    {q.pic && !(/=/.test(q.text) && q.pic.k !== "rect") && <Pict pic={q.pic} w={w} />}
    {q.text && <b className={q.text.length > 26 ? "long" : ""}><Tx t={q.text} /></b>}
    {q.options && <em><Tx t={q.options.join("  or  ")} /></em>}
  </span>
);

function Grid({ table }: { table: Table }) {
  const rows = table.rows.length ? table.rows : Array.from({ length: 4 }, () => [""]);
  return (
    <table className="rec"><thead><tr>{table.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={i}>{table.cols.map((_, k) => <td key={k}><Mix t={r[k] ?? ""} /></td>)}</tr>)}</tbody></table>
  );
}

const Steps = ({ steps }: { steps: string[] }) => <ol className="steps">{steps.map((s, i) => <li key={i}><span className="num">{i + 1}</span><span>{step(s)}</span></li>)}</ol>;
const Needs = ({ needs }: { needs: string[] }) => <div className="needs"><b>{H.need}</b>{needs.map((n) => <span key={n}><i className="box" /> {n}</span>)}</div>;

function Bod({ b }: { b: Body }): ReactNode {
  switch (b.k) {
    case "today": return null;
    // ---------- Maths ----------
    case "learn": return (
      <>
        <div className="rule"><b>{H.rule}</b><p><Tx t={b.rule} /></p></div>
        {b.example && <div className="eg"><b>{H.example}</b><Small q={{ ...b.example, options: undefined }} w={50} /><span className="arrow">→</span><strong>{b.example.tiles ? b.example.a : <Tx t={b.example.a} />}</strong></div>}
        <div className={`qs two${b.big ? " roomy" : ""}`}>{b.items.map((q, i) => <Q key={i} q={q} n={i + 1} work={b.big} />)}</div>
      </>
    );
    case "items": return <div className={`qs two${b.items.length <= 10 ? " roomy" : ""}`}>{b.items.map((q, i) => <Q key={i} q={q} n={i + 1} work={b.items.length <= 10} />)}</div>;
    case "code": return (
      <>
        <div className="rule"><b>{b.riddle}</b></div>
        <div className="qs two code">{b.items.map((q) => <div key={q.letter} className="q"><span className="qn letter">{q.letter}</span><div className="qb">{q.p && !/[=?]/.test(q.text) && <p className="qp"><Tx t={q.p} /></p>}{q.pic && <Pict pic={q.pic} w={34} />}<p className="qt sum"><Tx t={q.text} /></p><span className="ans" /></div></div>)}</div>
        <div className="slots"><p>{H.key}</p><div>{b.slots.map((s, i) => (s ? <span key={i}><i /><em><Tx t={s.n} /></em></span> : <span key={i} className="gap" />))}</div></div>
      </>
    );
    case "board": {
      const cells: (Item | "start" | "finish")[] = ["start", ...b.squares, "finish"];
      const rows = Array.from({ length: Math.ceil(cells.length / b.cols) }, (_, i) => cells.slice(i * b.cols, (i + 1) * b.cols));
      return (
        <div className="board">{rows.map((row, y) => (
          <div key={y} className={`${y % 2 ? "rev" : ""}${y ? " joined" : ""}`}>{row.map((c, x) => (
            <div key={x} className={`sq${typeof c === "string" ? " end" : ""} c${(y * b.cols + x) % 4}`}>{typeof c === "string" ? <><Ico e={c === "start" ? "🚩" : "🏆"} s={13} /><b>{c === "start" ? H.start : H.finish}</b></> : <><i>{y * b.cols + x}</i><Small q={c} w={36} /></>}</div>
          ))}</div>
        ))}</div>
      );
    }
    case "detective": return (
      <>
        <table className="det"><thead><tr><th /><th>{H.trueFalse[0]}</th><th>{H.trueFalse[1]}</th><th>{H.fix}</th></tr></thead>
          <tbody>{b.items.map((it, i) => <tr key={i}><td><span className="qn">{i + 1}</span> <Tx t={it.text} /></td><td><i className="box" /></td><td><i className="box" /></td><td /></tr>)}</tbody></table>
      </>
    );
    case "lines": return (
      <div className="join">{b.left.map((l, i) => (
        <div key={i}><span className="l"><Small q={l} w={56} /></span><i /><span /><i /><span className="r">{wordOrPic(b.right[i])}</span></div>
      ))}</div>
    );
    case "memory": return (
      <div className="mem">{b.pairs.flatMap(([q, a], i) => [<div key={`q${i}`}><Small q={q} w={36} /></div>, <div key={`a${i}`} className="a"><b><Tx t={a} /></b></div>])}</div>
    );
    case "trail": return (
      <>
        <div className="trail">{b.boxes.map((x, i) => <div key={i} className={i ? "" : "first"}><p className="have">{i === 0 && <Ico e="⭐" s={7} />}<b><Tx t={x.answer} /></b><span>{x.letter}</span></p><Small q={x.q} w={50} /><i className="calc" /></div>)}</div>
        <div className="slots"><p>{H.secret}</p><div>{Array.from({ length: b.len }, (_, i) => <span key={i}><i /></span>)}</div></div>
      </>
    );
    case "life": return b.steps.length ? <><Steps steps={b.steps} /><div className="drawbox"><em>{H.draw}</em></div></> : (
      <>
        <div className="life"><p>{b.story}</p>{b.facts.length > 0 && <table><tbody>{b.facts.map(([k, v]) => <tr key={k}><td>{k}</td><td>{v}</td></tr>)}</tbody></table>}</div>
        <div className="qs roomy one">{b.qs.map((q, i) => <div key={i} className="q"><span className="qn">{i + 1}</span><div className="qb"><p className="qt">{q}</p></div><span className="work"><em>{H.answer}</em></span></div>)}</div>
      </>
    );
    // ---------- English and French ----------
    case "words": return b.draw ? (
      <div className="pics" lang={b.lang}>{b.words.map((w) => <div key={w.w}>{isPicture(w.m) ? <Ico e={w.m} s={Array.from(plain(w.m)).length > 2 ? 20 : b.words.length > 6 ? 27 : 30} /> : <span className="say">{w.m}</span>}<b>{w.w}</b></div>)}</div>
    ) : (
      <>
        <div className="join words" lang={b.lang}>{b.words.map((w, i) => <div key={w.w}><span className="l"><b>{w.w}</b></span><i /><span /><i /><span className="r">{wordOrPic(b.mixed[i], 10)}</span></div>)}</div>
        <div className="own"><p>{H.useIt}</p><Lines n={7} grow /></div>
      </>
    );
    case "gaps": return (
      <>
        {b.rule && <div className="rule"><b>{H.rule}</b><p>{b.rule}</p></div>}
        <ol className={`gaps${b.own ? "" : " pre"}`} lang={b.lang}>{b.items.map((g, i) => <li key={i}><span className="qn">{i + 1}</span><div><p>{g.s.replace(/_{3,}/g, "________")}</p><p className="opts">{g.options.map((o) => <span key={o} className="pill"><Mix t={o} s={b.own ? 7 : 11} /></span>)}</p></div></li>)}</ol>
        {b.own && <div className="own" lang={b.lang}><p>{b.own}</p><Lines n={7} grow /></div>}
      </>
    );
    case "story": {
      const long = b.text.length > 420 ? " long" : b.text.length > 260 ? " mid" : b.text.length < 140 ? " pre" : "";
      return (
        <>
          <div className={`story${long}`} lang={b.lang}><h3>{b.title}</h3>{b.text.split(/\s\/{1,2}\s/).map((l, i) => <p key={i}>{l}</p>)}</div>
          <ol className="gaps" lang={b.lang}>{b.qs.map((g, i) => <li key={i}><span className="qn">{i + 1}</span><div><p>{g.q.replace(/_{3,}/g, "________")}</p><p className={`opts${g.options.join("").length > 80 ? " stack" : ""}`}>{g.options.map((o) => <span key={o}><i /> <Mix t={o} s={b.draw ? 16 : 7} /></span>)}</p></div></li>)}</ol>
          {b.draw ? <div className="drawbox"><em>{b.think}</em></div> : <div className="own" lang={b.lang}><p>{b.think}</p><Lines n={8} grow /></div>}
        </>
      );
    }
    case "wordplay": return (
      <>
        <div className="play" lang={b.lang}>{b.grid && <table className="grid">{<tbody>{b.grid.map((r, y) => <tr key={y}>{r.map((c, x) => <td key={x}>{c}</td>)}</tr>)}</tbody>}</table>}{b.grid && <ul>{b.words.map((w) => <li key={w}><i className="box" /> {w}</li>)}</ul>}</div>
        <p className="sub">{H.jumbles}</p>
        <ol className="jum" lang={b.lang}>{b.jumbles.map((j, i) => <li key={i}><p className="tiles"><span className="qn">{i + 1}</span>{j.map((w, k) => <span key={k}>{w}</span>)}</p><Lines n={1} /></li>)}</ol>
      </>
    );
    case "letters": return (
      <div className="letters" lang={b.lang}>{b.rows.map((r) => <div key={r.c}><div className="tr"><Trace text={r.c} mode="faint" h={34} />{[0, 1, 2].map((i) => <Trace key={i} text={r.c} mode="dots" h={34} />)}<Trace text={r.c} mode="none" h={34} /></div><div className="tw">{r.words.map((w) => <span key={w.w}><Ico e={w.e} s={17} /> {w.w}</span>)}</div></div>)}</div>
    );
    case "write": return (
      <div className="write" lang={b.lang}>
        <div className="rule"><p>{b.task}</p></div>
        <div className="wside"><div><b>{H.starters}</b>{b.starters.map((s) => <span key={s}>{s}</span>)}</div><div><b>{H.bank}</b><p>{b.bank.join(" · ")}</p></div></div>
        {b.draw && <div className="drawbox"><em>{H.draw}</em></div>}
        <Lines n={b.lines} grow={!b.draw} />
        {b.check.length > 0 && <p className="check"><b>{H.check}</b>{b.check.map((c) => <span key={c}><i className="box" /> {c}</span>)}</p>}
      </div>
    );
    // ---------- Discover ----------
    case "fact": return (
      <>
        <div className={`fact${b.text.length > 620 ? " long" : b.text.length < 230 ? " pre" : ""}`}><Ico e={b.icon} s={b.text.length > 620 ? 30 : 40} /><p>{b.text}</p></div>
        <p className="sub">{b.draw ? H.see : H.think}</p>
        <ol className={`ask${b.draw ? "" : " wr"}`}>{b.qs.map((q, i) => <li key={i}><span className="qn">{i + 1}</span><div><p>{q}</p>{b.text.length >= 230 && <Lines n={b.draw ? 1 : 2} />}</div></li>)}</ol>
        <div className="drawbox"><em>{H.draw}</em></div>
      </>
    );
    case "lab": return (
      <>
        <Needs needs={b.needs} />
        <Steps steps={b.steps} />
        <Grid table={b.table} />
        <div className="own two"><div><p>{D.guess}</p><Lines n={2} /></div><div><p>{D.learnt}</p><Lines n={2} /></div></div>
        <div className="drawbox"><em>{D.drawSaw}</em></div>
        <div className="why"><b>{H.why}</b> {b.think}</div>
      </>
    );
    case "sort": return (
      <>
        <p className="sub">{b.cut ? H.goesHere : H.writeHere}</p>
        <div className="piles" style={{ gridTemplateColumns: `repeat(${b.piles.length}, 1fr)` }}>{b.piles.map((p) => <div key={p}><b><Mix t={p} /></b>{!b.cut && <Lines n={8} grow />}</div>)}</div>
        <div className={b.cut ? "cutrow" : "bankrow"}>{b.cards.map((c) => <span key={c}><Mix t={c} s={b.cut ? 13 : 7} /></span>)}</div>
      </>
    );
    case "make": return (
      <div className="make">
        <Needs needs={[...b.needs, "the next page"]} />
        <Steps steps={b.steps} />
        <div className="drawbox"><em>Plan your colours, or draw what you made</em><span className="ghost"><Ico e={b.icon} s={52} /></span></div>
      </div>
    );
    case "template": return <Template name={b.name} args={b.args} />;
    case "order": return (
      <>
        <p className="sub">{(b.steps.length > 5 ? H.numberOnly : H.numberThem).replace("{n}", String(b.steps.length))}</p>
        <div className="strips">{b.steps.map((s) => <div key={s}><i /><span><Mix t={s} s={13} /></span></div>)}</div>
        <div className="drawbox"><em>Draw the step you like best</em></div>
      </>
    );
    case "out": return <><div className="rule"><p>{b.task}</p></div><div className="big"><Grid table={b.table} /></div><div className="own"><p>{D.learnt}</p><Lines n={3} /></div></>;
    case "show": return (
      <>
        <div className="rule"><p>{b.task}</p></div>
        <div className={`show n${b.boxes.length}`}>{b.boxes.map((x) => <div key={x}><b>{x}</b></div>)}</div>
      </>
    );
    // ---------- Puzzles ----------
    case "maze": {
      const s = 100 / Math.max(b.w, b.h * 0.8), W = b.w * s, HH = b.h * s;
      const seg: string[] = [];
      for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const c = y * b.w + x; if (x < b.w - 1 && !b.right[c]) seg.push(`M${(x + 1) * s} ${y * s}v${s}`); if (y < b.h - 1 && !b.down[c]) seg.push(`M${x * s} ${(y + 1) * s}h${s}`); }
      return <div className="center"><Ico e={b.from} s={15} /><svg className="fit" viewBox={`-1 -1 ${W + 2} ${HH + 2}`}><path d={`M${s} 0H${W}V${HH}M${W - s} ${HH}H0V0${seg.join("")}`} fill="none" stroke="#1b2a3a" strokeWidth={b.w > 14 ? 0.6 : 1} strokeLinecap="round" /></svg><Ico e={b.to} s={15} /></div>;
    }
    case "sudoku": return <div className={`suds n${b.items.length}`}>{b.items.map((q, i) => <div key={i}><span className="qn">{i + 1}</span><table className={`sud s${b.size}`}><tbody>{Array.from({ length: b.size }, (_, y) => <tr key={y}>{Array.from({ length: b.size }, (_, x) => <td key={x} className={`${x % b.bw === 0 ? "L" : ""} ${y % b.bh === 0 ? "T" : ""}`}>{q.given[y * b.size + x] || ""}</td>)}</tr>)}</tbody></table></div>)}</div>;
    case "pixels": return (
      <div className="center"><p className="key">{b.key.map((k) => <span key={k}><i className="box" /> {k}</span>)}</p><Cells w={b.w} n={b.cells.length} cell={(i) => <small className={b.labels[i].length > 3 ? "s" : ""}>{b.labels[i]}</small>} /></div>
    );
    case "mirror": return <div className="center"><Cells w={b.w} n={b.cells.length} cls={(i) => `${i % b.w < b.w / 2 && b.cells[i] ? `on${b.cells[i]}` : ""} ${i % b.w === b.w / 2 ? "mid" : ""}`} cell={() => null} /></div>;
    case "nonogram": return (
      <div className="center"><table className="nono"><tbody><tr><td />{b.cols.map((c, i) => <th key={i}>{c.split(" ").map((n, k) => <span key={k}>{n}</span>)}</th>)}</tr>{b.rows.map((r, y) => <tr key={y}><th className="r">{r}</th>{b.cols.map((_, x) => <td key={x} className={`c${x % 5 === 0 ? " L" : ""}${y % 5 === 0 ? " T" : ""}`} />)}</tr>)}</tbody></table></div>
    );
    case "spy": return (
      <><div className="spy">{b.icons.map((c, i) => <span key={i} className="ico" style={{ left: `${Math.min(89, Math.max(11, c.x * 100))}%`, top: `${c.y * 100}%`, transform: `translate(-50%, -50%) rotate(${c.r}deg)`, fontSize: mm(16 * c.s) }}>{plain(c.e)}</span>)}</div><div className="found">{b.find.map((f) => <span key={f.e}><Ico e={f.e} s={11} /><i /></span>)}</div></>
    );
    case "dots": return (
      <div className="center"><svg className="fit" viewBox="-1.5 -1.5 27 27">{b.pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="0.26" fill="#1b2a3a" /><text x={x + 0.45} y={y - 0.35} fontSize="1.05" fontWeight="700" fill="#1b2a3a">{b.labels[i]}</text></g>)}</svg><p className="line1">It is <span className="ans wide" /></p></div>
    );
    case "robot": return (
      <div className="center"><Cells w={b.w} n={b.w * b.h} cls={(i) => (b.blocks.some(([x, y]) => y * b.w + x === i) ? "block" : "")} cell={(i) => (i === b.start[1] * b.w + b.start[0] ? <Ico e="🤖" s={12} /> : i === b.goal[1] * b.w + b.goal[0] ? <Ico e={b.to} s={12} /> : null)} /><div className="prog">{Array.from({ length: Math.ceil((b.way.length + 4) / 10) * 10 }, (_, i) => <i key={i}>{i + 1}</i>)}</div></div>
    );
    case "coords": {
      const neg = b.size < 0, n = Math.abs(b.size), a = neg ? -n : 0, span = n - a, s = 100 / span, X = (v: number) => (v - a) * s, Y = (v: number) => (n - v) * s;
      return (
        <div className="center coords"><p className="pts">{b.pts[0].map(([x, y], i) => <span key={i}><b>{i + 1}</b> ({x}, {y})</span>)}</p>
          <svg className="fit" viewBox="-6 -4 111 111">{Array.from({ length: span + 1 }, (_, i) => a + i).map((v) => <g key={v}><path d={`M${X(v)} 0V100M0 ${Y(v)}H100`} stroke="#9fb3c8" strokeWidth="0.25" /><text x={X(v)} y={Y(0) + 4.4} fontSize="3.4" textAnchor="middle">{v}</text>{v !== 0 && <text x={X(0) - 1.4} y={Y(v) + 1.2} fontSize="3.4" textAnchor="end">{v}</text>}</g>)}<path d={`M${X(0)} 0V100M0 ${Y(0)}H100`} stroke="#1b2a3a" strokeWidth="0.7" /></svg></div>
      );
    }
    case "cipher": return (
      <>
        <table className="strip"><tbody><tr><th>{H.shiftKey}</th>{[..."ABCDEFGHIJKLM"].map((c) => <td key={c}>{c}</td>)}</tr><tr><th>{H.plainKey}</th>{[..."ABCDEFGHIJKLM"].map((c) => <td key={c} />)}</tr></tbody></table>
        <table className="strip"><tbody><tr><th>{H.shiftKey}</th>{[..."NOPQRSTUVWXYZ"].map((c) => <td key={c}>{c}</td>)}</tr><tr><th>{H.plainKey}</th>{[..."NOPQRSTUVWXYZ"].map((c) => <td key={c} />)}</tr></tbody></table>
        <div className="secret">{b.coded.split(" ").map((w, i) => <span key={i}>{[...w].map((c, k) => <span key={k}><i />{c}</span>)}</span>)}</div>
        <div className="own"><p>My secret message. Give it to somebody with the code number.</p><Lines n={5} grow /></div>
      </>
    );
    case "pyramids": return <div className="pyrs">{b.items.map((p, i) => <div key={i}><span className="qn">{i + 1}</span>{[0, 1, 2, 3].map((y) => <div key={y}>{Array.from({ length: y + 1 }, (_, x) => { const v = p.given[(y * (y + 1)) / 2 + x]; return <span key={x}>{v ?? ""}</span>; })}</div>)}</div>)}</div>;
    case "magic": return <div className="magics">{b.items.map((p, i) => <div key={i}><p><span className="qn">{i + 1}</span> Each line adds up to <b>{p.sum}</b></p><table className="sud s3"><tbody>{[0, 1, 2].map((y) => <tr key={y}>{[0, 1, 2].map((x) => <td key={x} className="L T">{p.given[y * 3 + x] ?? ""}</td>)}</tr>)}</tbody></table></div>)}</div>;
    // ---------- Pre-primary ----------
    case "numbers": {
      // Two numbers on a page get two lines each.
      const few = b.rows.length < 3, h = few ? 46 : 36;
      return <div className="letters nums">{b.rows.map((r) => <div key={r.n}><div className="tr"><Trace text={String(r.n)} mode="faint" h={h} />{(few ? [0, 1] : [0, 1, 2]).map((i) => <Trace key={i} text={String(r.n)} mode="dots" h={h} />)}{!few && <Trace text={String(r.n)} mode="none" h={h} />}</div>{few && <div className="tr"><Trace text={String(r.n)} mode="dots" h={h} /><Trace text={String(r.n)} mode="none" h={h} /><Trace text={String(r.n)} mode="none" h={h} /></div>}<div className="tw icons">{Array.from({ length: r.n }, (_, i) => <Ico key={i} e={r.e} s={r.n > 6 ? 12 : 17} />)}{r.n === 0 && <span className="nul">nothing</span>}</div></div>)}</div>;
    }
    case "howmany": return <div className="rows">{b.rows.map((r, i) => <div key={i}><span className="icons pbox">{Array.from({ length: r.n }, (_, k) => <Ico key={k} e={r.e} s={r.n > 12 ? 9 : r.n > 6 ? 11 : r.n > 3 ? 15 : 22} />)}</span><span className="choose">{r.options.map((o) => <b key={o}>{o}</b>)}</span></div>)}</div>;
    case "colourn": return <div className="rows">{b.rows.map((r, i) => <div key={i}><strong className="bign">{r.n}</strong><span className="icons pbox">{Array.from({ length: r.of }, (_, k) => <Ico key={k} e={r.e} s={r.of > 6 ? 13 : 18} />)}</span></div>)}</div>;
    case "frames": return <div className="frames">{b.nums.map((n, i) => <div key={i}><strong className="bign">{n}</strong><div>{Array.from({ length: n > 5 || b.nums.some((x) => x > 5) ? 10 : 5 }, (_, k) => <i key={k} />)}</div></div>)}</div>;
    case "groupline": return <div className="join pre">{b.left.map((l, i) => <div key={i}><span className="l"><span className="icons ring">{Array.from({ length: l.n }, (_, k) => <Ico key={k} e={l.e} s={l.n > 9 ? 7 : l.n > 5 ? 9 : l.n > 3 ? 13 : 19} />)}</span></span><i /><span /><i /><span className="r"><strong className="bign">{b.right[i]}</strong></span></div>)}</div>;
    case "odd": return <div className="rows tight">{b.rows.map((r, i) => <div key={i}><span className="icons pbox even">{r.map((e, k) => <Ico key={k} e={e} s={18} />)}</span></div>)}</div>;
    case "pattern": return <div className="rows tight">{b.rows.map((r, i) => <div key={i}><span className="pat">{r.seen.map((e, k) => <span key={k}>{e}</span>)}{r.next.map((_, k) => <i key={`n${k}`} />)}</span></div>)}</div>;
    case "sizes": return <div className="boxes3">{b.rows.map((r, i) => <div key={i}>{(r.big ? [30, 13] : [13, 30]).map((s, k) => <Ico key={k} e={r.e} s={s} />)}</div>)}</div>;
    case "more": return <div className="rows">{b.rows.map((r, i) => <div key={i} className="vs">{[r.a, r.b].map((n, k) => <span key={k} className="icons pbox">{Array.from({ length: n }, (_, j) => <Ico key={j} e={r.e} s={n > 8 ? 9 : 12} />)}</span>)}</div>)}</div>;
    case "shapes": return <div className="shp">{b.shapes.map((s) => <div key={s}><Shape s={s} size={62} /><div><b>{s}</b><div><Shape s={s} size={34} dash /><Shape s={s} size={34} dash /></div><em>Draw it. I found one: ____________</em></div></div>)}</div>;
    case "steps": return <div className="center"><Cells w={b.w} n={b.cells.length} cls={() => "stone"} cell={(i) => <span className={i === b.start ? "first" : undefined}>{b.cells[i] || "〰"}</span>} /><p className="line1"><Ico e="🐸" s={14} /> {b.again ? `Help the frog count 1 to ${b.last}, then 1 to ${b.last} again, until the river is crossed.` : `Help the frog count from 1 to ${b.last}.`} Start on the thick stone.</p></div>;
    case "gapsn": return <div className="rows tight">{b.rows.map((r, i) => <div key={i} className="train"><Ico e="🚂" s={17} />{r.map((n, k) => <span key={k}>{n ?? ""}</span>)}</div>)}</div>;
    case "sum": return <div className="rows">{b.rows.map((r, i) => <div key={i} className="psum"><span className="icons pbox">{Array.from({ length: r.a }, (_, k) => <Ico key={k} e={r.e} s={r.a > 6 ? 9 : 12} />)}</span>{b.op === "+" && <><b>+</b><span className="icons pbox">{Array.from({ length: r.b }, (_, k) => <Ico key={k} e={r.e} s={r.b > 6 ? 9 : 12} />)}</span></>}<span className="eq">{r.a} {b.op === "+" ? "+" : "−"} {r.b} = <i /></span></div>)}</div>;
    case "numcards": return <div className="mem pre">{b.nums.flatMap((n) => [<div key={n} className="a"><strong className="bign">{n}</strong></div>, <div key={`p${n}`}><span className="icons">{Array.from({ length: n }, (_, k) => <Ico key={k} e={b.e} s={n > 9 ? 6 : n > 4 ? 8 : 12} />)}</span></div>])}</div>;
    case "long": return <div className="rows">{b.rows.map((r, i) => <div key={i}><span className="pbox bars">{r.len.map((l, k) => <i key={k} style={{ width: `${l}%` }} />)}</span></div>)}</div>;
    case "coins": return <div className="rows">{b.rows.map((r, i) => <div key={i}><span className="pbox coins"><Ico e="👛" s={18} />{r.map((c, k) => <i key={k}>{c}</i>)}</span><span className="eq">Rs <i /></span></div>)}</div>;
  }
}

function Cells({ w, n, cell, cls }: { w: number; n: number; cell: (i: number) => ReactNode; cls?: (i: number) => string }) {
  const h = Math.ceil(n / w), s = Math.min(176 / w, 176 / h);
  return <div className="cells" style={{ gridTemplateColumns: `repeat(${w}, ${mm(s)})`, gridAutoRows: mm(s), "--s": mm(s) } as CSSProperties}>{Array.from({ length: n }, (_, i) => <div key={i} className={cls?.(i)}>{cell(i)}</div>)}</div>;
}

/** One sheet of paper with its coloured top band and the line at the foot. */
function Sheet({ part, title, right, foot, children, icon, cls = "" }: { part: Part; title: string; right?: ReactNode; foot: string; children: ReactNode; icon?: string; cls?: string }) {
  return (
    <article className={`sheet p-${part} ${cls}`}>
      <header><span className="badge"><Ico e={icon ?? PART_ICON[part]} s={9} /></span><div><em>{H.parts[part]}</em><h2>{title}</h2></div>{right && <span className="right">{right}</span>}</header>
      <div className="body">{children}</div>
      <footer><span>{H.brand} · {H.name}</span><span>{foot}</span></footer>
    </article>
  );
}

const footOf = (d: HourDay, i: number) => `${levelName("maths", d.level)} · ${H.day(d.n)} · ${i}/${d.pages.length + 1}`;
const planIcon: Record<string, string> = { warm: "🤸", end: "⭐", ...PART_ICON };

/** The first page of a day: the plan for the parent and the warm-up for the child. */
function TodaySheet({ d, name }: { d: HourDay; name: string }) {
  return (
    <Sheet part="today" icon={d.icon} title={`${H.day(d.n)} · ${d.title}`} right={levelName("maths", d.level)} foot={footOf(d, 1)}>
      <p className="who"><span>{H.nameLine} <b>{name || <i />}</b></span><span>{H.dateLine} <i /></span></p>
      <p className="unit">{H.unit(d.unit + 1, d.theme)}</p>
      <div className="plan">
        <p className="planh"><b>{H.planTitle}</b> {H.planHow}</p>
        {d.plan.map((p, i) => <div key={i} className={`pl-${p.part}`}><span className="badge"><Ico e={planIcon[p.part]} s={7} /></span><span className="min">{H.minutes(p.mins)}</span><div><b>{p.title}</b><p>{p.how}</p></div><Ico e="⭐" s={9} c="#b9c6d3" /></div>)}
      </div>
      <div className="pair">
        <div className="card"><b>{H.need}</b><p className="nl">{[...d.needs, "pencil", "coloured pencils", ...(d.pages.some((p) => p.cut) ? ["scissors", "glue"] : [])].map((n) => <span key={n}><i className="box" /> {n}</span>)}</p>{d.adult && <p className="note">{H.needAdult}.</p>}</div>
        <div className="card"><b>{H.say[d.say.lang]}</b><p className="sayw" lang={d.say.lang}>{d.say.words.map((w) => <span key={w}><Mix t={w} s={7} /></span>)}</p><p className="note">{H.sayHow}</p></div>
      </div>
      {d.warm.items.length > 0 ? (
        <div className="warm"><b>{H.warmTitle}</b><div>{d.warm.items.map((q, i) => <span key={i}><span className="qn">{i + 1}</span><span className="wq"><Tx t={q.text} /></span><i /></span>)}</div></div>
      ) : (
        <div className="warm pre"><Ico e={["🦀", "🐘", "🐸", "🐒"][d.n % 4]} s={30} /><p>{d.warm.text}</p></div>
      )}
      <p className="tip"><b>{H.tip}</b> {d.tip}</p>
      <div className="back"><b>{H.endTitle}</b>{(d.level < 2 ? H.endAsk.slice(0, 1) : H.endAsk).map((a) => <span key={a}>{a} <i /></span>)}</div>
    </Sheet>
  );
}

const PageSheet = ({ d, p, i }: { d: HourDay; p: HourPage; i: number }) => (
  <Sheet part={p.part} title={p.title} right={p.body.k === "template" ? "✂" : H.minutes(p.mins)} foot={footOf(d, i)} cls={`k-${p.body.k}`}>
    <p className="how">{p.how}{p.cut && <span className="cutnote"><Ico e="✂️" s={4.5} /> {H.cut}</span>}</p>
    <Bod b={p.body} />
  </Sheet>
);

/** All the pages of one day. */
export function DaySheets({ d, name = "" }: { d: HourDay; name?: string }) {
  return <><TodaySheet d={d} name={name} />{d.pages.map((p, i) => <PageSheet key={i} d={d} p={p} i={i + 2} />)}</>;
}

/** Answers for one or more days, in as many pages as they need. */
export function AnswerSheet({ days, level }: { days: HourDay[]; level: number }) {
  return (
    <section className="answers">
      <h2>{H.answers} · {levelName("maths", level)} · {days.length > 1 ? H.unit(days[0].unit + 1, days[0].theme) : H.day(days[0].n)}</h2>
      <div className="acols">{days.map((d) => {
        const list = [...(d.warm.answers.length ? [{ t: H.warmTitle, a: d.warm.answers }] : []), ...d.pages.filter((p) => p.answers.length).map((p) => ({ t: `${H.parts[p.part]}, ${p.title}`, a: p.answers }))];
        return list.length ? <div key={d.day}><h3>{H.day(d.n)}</h3>{list.map((x, i) => { const near = x.a.every((l) => l.length < 22); return <p key={i} className={near ? "near" : ""}><b>{x.t}.</b> {x.a.map((l, k) => <span key={k}>{!near && <br />}<Mix t={l} s={4} /></span>)}</p>; })}</div> : null;
      })}</div>
    </section>
  );
}

export type Overview = { day: number; n: number; maths: string; language: string; discover: string; needs: string[] }[];
/** The page before the ten days of a unit: what is coming, what to collect, and a chart to fill. */
export function UnitOpener({ level, unit, theme, icon, days }: { level: number; unit: number; theme: string; icon: string; days: Overview }) {
  const shop = [...new Set(days.flatMap((d) => d.needs))].filter((n) => n !== "a dice" && n !== "2 buttons");
  return (
    <Sheet part="today" icon={icon} title={theme} right={levelName("maths", level)} foot={`${levelName("maths", level)} · ${H.day(days[0].n)} to ${days[9].n}`} cls="opener">
      <p className="unit">{H.unit(unit + 1, O.title)}</p>
      <table className="ov"><thead><tr>{O.col.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{days.map((d) => <tr key={d.n}><td>{d.n}</td><td><Tx t={d.maths} /></td><td>{d.language}</td><td>{d.discover}</td></tr>)}</tbody></table>
      <div className="card"><b>{O.shop}</b><p className="nl">{shop.map((n) => <span key={n}><i className="box" /> {n}</span>)}</p><p className="note">{O.always}</p></div>
      <div className="chart"><b>{O.chart}</b> <em>{O.chartHow}</em><div>{days.map((d) => <span key={d.n}><Ico e={icon} s={11} /><b>{d.n}</b></span>)}</div></div>
      <div className="certi"><Ico e="🏅" s={17} /><p><b>{O.well}</b><i /> {O.cert(theme)}</p><span>{O.signed} <i /></span></div>
    </Sheet>
  );
}
