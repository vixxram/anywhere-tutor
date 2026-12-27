import type { Pic } from "@/content/steps/types";
import { STROKES } from "@/content/steps/hour/glyphs";

/** A picture from the outline emoji font: prints as a line drawing that a child can colour. */
export const Ico = ({ e, s = 10, c }: { e: string; s?: number; c?: string }) => <span className="ico" style={{ fontSize: `${s}mm`, color: c }}>{plain(e)}</span>;
/** Without the mark that asks for the coloured version of a picture. */
export const plain = (e: string) => e.replace(/\ufe0f/g, "");

/** Letters or a number to trace: strokes in dots, a start point and an arrow. `solid` shows the model. */
export function Trace({ text, h = 22, mode }: { text: string; h?: number; mode: "model" | "dots" | "faint" | "none" }) {
  let x = 4;
  const glyphs = [...text].map((c) => { const g = STROKES[c]; const at = x; x += g[0] + 8; return { g, at }; });
  const deep = /[gjpqy]/.test(text);
  const H = deep ? 156 : 112;
  return (
    <svg viewBox={`0 -6 ${x} ${H}`} style={{ height: `${(h * H) / 112}mm` }} aria-label={text}>
      {mode === "faint" && <defs><marker id="tip" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="13" markerHeight="13" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10L3 5Z" fill="#0f766e" /></marker></defs>}
      <line x1="0" x2={x} y1="100" y2="100" stroke="#9fb3c8" strokeWidth="1" />
      <line x1="0" x2={x} y1="50" y2="50" stroke="#c9d4df" strokeWidth="0.8" strokeDasharray="3 3" />
      <line x1="0" x2={x} y1="0" y2="0" stroke="#c9d4df" strokeWidth="0.8" />
      {mode !== "none" && glyphs.map(({ g, at }, i) => (
        <g key={i} transform={`translate(${at} 0)`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {g.slice(1).map((d, k) => {
            const [, sx, sy] = /^M([\d.]+) ([\d.]+)/.exec(d as string)!.map(Number);
            return (
              <g key={k}>
                {mode === "model" && <path d={d as string} stroke="#1b2a3a" strokeWidth="9" />}
                {mode === "faint" && <path d={d as string} stroke="#d5dde6" strokeWidth="13" markerEnd={(d as string).length > 14 ? "url(#tip)" : undefined} />}
                {mode !== "model" && <path d={d as string} stroke="#64788c" strokeWidth="2.4" strokeDasharray="0.1 6" />}
                {mode === "faint" && <g><circle cx={sx} cy={sy} r="6.5" fill="#0f766e" /><text x={sx} y={sy + 3.6} fontSize="10" fontWeight="700" fill="#fff" textAnchor="middle">{k + 1}</text></g>}
              </g>
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export function Clock({ h, m, size = 30, hands = true }: { h: number; m: number; size?: number; hands?: boolean }) {
  return (
    <svg viewBox="0 0 200 200" style={{ width: `${size}mm`, height: `${size}mm` }}>
      <circle cx="100" cy="100" r="94" fill="#fff" stroke="#1b2a3a" strokeWidth="4" />
      {Array.from({ length: 60 }, (_, i) => <line key={i} x1="100" y1="10" x2="100" y2={i % 5 ? 15 : 21} stroke="#4f647a" strokeWidth={i % 5 ? 1.2 : 3} transform={`rotate(${i * 6} 100 100)`} />)}
      {Array.from({ length: 12 }, (_, i) => { const a = ((i + 1) * Math.PI) / 6; return <text key={i} x={100 + 67 * Math.sin(a)} y={107 - 67 * Math.cos(a)} textAnchor="middle" fontSize="20" fontWeight="700" fill="#1b2a3a">{i + 1}</text>; })}
      {hands && <><line x1="100" y1="100" x2="100" y2="58" stroke="#1b2a3a" strokeWidth="8" strokeLinecap="round" transform={`rotate(${(h % 12) * 30 + m / 2} 100 100)`} /><line x1="100" y1="100" x2="100" y2="32" stroke="#0f766e" strokeWidth="5" strokeLinecap="round" transform={`rotate(${m * 6} 100 100)`} /></>}
      <circle cx="100" cy="100" r="6" fill="#1b2a3a" />
    </svg>
  );
}

export function Shape({ s, size = 24, dash = false }: { s: string; size?: number; dash?: boolean }) {
  const p = { fill: dash ? "none" : "#fff", stroke: "#1b2a3a", strokeWidth: dash ? 3 : 5, strokeLinejoin: "round" as const, strokeDasharray: dash ? "1 9" : undefined, strokeLinecap: "round" as const };
  const sides: Record<string, number> = { triangle: 3, pentagon: 5, hexagon: 6, octagon: 8 };
  const n = sides[s];
  const poly = (k: number, r2 = 1) => Array.from({ length: r2 === 1 ? k : k * 2 }, (_, i) => { const t = r2 === 1 ? k : k * 2, a = (2 * Math.PI * i) / t + (k % 2 || r2 !== 1 ? 0 : Math.PI / t), R = r2 !== 1 && i % 2 ? 86 * r2 : 86; return `${(100 + R * Math.sin(a)).toFixed(1)},${(100 - R * Math.cos(a)).toFixed(1)}`; }).join(" ");
  return (
    <svg viewBox="0 0 200 200" style={{ width: `${size}mm`, height: `${size}mm` }}>
      {s === "circle" ? <circle cx="100" cy="100" r="86" {...p} /> : s === "square" ? <rect x="24" y="24" width="152" height="152" {...p} /> : s === "rectangle" ? <rect x="10" y="52" width="180" height="96" {...p} /> : s === "oval" ? <ellipse cx="100" cy="100" rx="90" ry="58" {...p} /> : s === "star" ? <polygon points={poly(5, 0.42)} {...p} /> : <polygon points={poly(n)} {...p} />}
    </svg>
  );
}

/** The picture that goes with a maths question, for paper. `w` is about how wide it may be, in mm. */
export function Pict({ pic, w = 60 }: { pic: Pic; w?: number }) {
  switch (pic.k) {
    case "count": return <span className="icons" style={{ maxWidth: `${w}mm` }}>{Array.from({ length: pic.n }, (_, i) => <Ico key={i} e={pic.e} s={w < 40 ? (pic.n > 5 ? 4.4 : 6) : 7} />)}</span>;
    case "groups": return <span className="icons">{pic.n.map((n, i) => <span key={i} className="group">{i > 0 && pic.op ? <b>{pic.op}</b> : null}<span className="ring">{Array.from({ length: n }, (_, j) => <Ico key={j} e={pic.e} s={5} />)}</span></span>)}</span>;
    case "cross": return <span className="icons" style={{ maxWidth: `${w}mm` }}>{Array.from({ length: pic.n }, (_, i) => <span key={i} className={i >= pic.n - pic.off ? "off" : ""}><Ico e={pic.e} s={6} /></span>)}</span>;
    case "clock": return <Clock h={pic.h} m={pic.m} size={Math.min(w, 23)} />;
    case "shape": return <Shape s={pic.s} size={Math.min(w, 20)} />;
    case "frac": return <span className="fracbar" style={{ width: `${Math.min(w, 48)}mm` }}>{Array.from({ length: pic.d }, (_, i) => <i key={i} className={i < pic.n ? "on" : ""} />)}</span>;
    case "rect": return (
      <svg viewBox="0 0 230 126" style={{ width: `${Math.min(w, 32)}mm` }}><rect x="6" y="6" width="150" height="88" fill="#eef7f5" stroke="#1b2a3a" strokeWidth="3" /><text x="81" y="118" textAnchor="middle" fontSize="20" fontWeight="700">{pic.w}</text><text x="164" y="57" fontSize="20" fontWeight="700">{pic.h}</text></svg>
    );
    case "bars": {
      const step = Math.ceil(Math.max(...pic.values, 1) / 4), bw = 290 / pic.values.length, y = (v: number) => 130 - (v / (step * 4)) * 115;
      return (
        <svg viewBox="0 0 330 152" style={{ width: `${Math.min(w, 54)}mm` }}>
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><line x1="32" x2="325" y1={y(i * step)} y2={y(i * step)} stroke="#9fb3c8" strokeWidth="1" /><text x="27" y={y(i * step) + 5} textAnchor="end" fontSize="14">{i * step}</text></g>)}
          {pic.values.map((v, i) => <g key={i}><rect x={36 + i * bw + bw * 0.2} y={y(v)} width={bw * 0.6} height={130 - y(v)} fill="#a9c8e8" stroke="#1b2a3a" strokeWidth="1.5" /><text x={36 + i * bw + bw / 2} y={y(v) - 3} textAnchor="middle" fontSize="13" fontWeight="700">{v}</text><text x={36 + i * bw + bw / 2} y="147" textAnchor="middle" fontSize="14">{pic.labels[i]}</text></g>)}
        </svg>
      );
    }
    default: return null;
  }
}

/** Maths text on paper: real fractions and proper minus signs. */
export function Tx({ t }: { t: string }) {
  const parts = t.replace(/(^|[\s(=×÷:,])-(?=[\s\d(?a-z])/g, "$1−").split(/((?:\d+|\?)\/(?:\d+|\?))/);
  return <>{parts.map((p, i) => { if (i % 2 === 0) return p; const [a, b] = p.split("/"); return <span key={i} className="fr"><span>{a}</span><span>{b}</span></span>; })}</>;
}
