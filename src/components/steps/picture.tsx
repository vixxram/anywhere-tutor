import type { Pic } from "@/content/steps/types";
import { AbacusFrame, digitsOf } from "./abacus-frame";

/** The picture that goes with a question, drawn here. Works on screen and on paper. */
export function Picture({ pic, small = false }: { pic: Pic; small?: boolean }) {
  const e = small ? "text-2xl" : "text-4xl sm:text-5xl";
  switch (pic.k) {
    case "abacus":
      return <AbacusFrame digits={digitsOf(pic.n, pic.rods)} small={small} />;
    case "count":
      return (
        <div role="img" aria-label="Things to count" className={`mx-auto flex max-w-md flex-wrap justify-center gap-2 ${e}`}>
          {Array.from({ length: pic.n }, (_, i) => <span key={i} aria-hidden>{pic.e}</span>)}
        </div>
      );
    case "groups":
      return (
        <div role="img" aria-label="Groups of things" className={`flex flex-wrap items-center justify-center gap-3 ${small ? "text-xl" : "text-3xl"}`}>
          {pic.n.map((n, i) => (
            <span key={i} className="flex items-center gap-3">
              {i > 0 && pic.op && <span className="font-extrabold text-ink-500">{pic.op}</span>}
              <span className="flex max-w-40 flex-wrap justify-center gap-1 rounded-2xl border-2 border-dashed border-ink-200 p-2">
                {Array.from({ length: n }, (_, j) => <span key={j} aria-hidden>{pic.e}</span>)}
              </span>
            </span>
          ))}
        </div>
      );
    case "cross":
      return (
        <div role="img" aria-label="Some things are crossed out" className={`mx-auto flex max-w-md flex-wrap justify-center gap-2 ${e}`}>
          {Array.from({ length: pic.n }, (_, i) => (
            <span key={i} aria-hidden className={i >= pic.n - pic.off ? "relative opacity-45 after:absolute after:inset-x-0 after:top-1/2 after:h-1 after:-rotate-45 after:rounded after:bg-red-600" : ""}>{pic.e}</span>
          ))}
        </div>
      );
    case "clock": {
      const m = pic.m * 6;
      const h = (pic.h % 12) * 30 + pic.m / 2;
      return (
        <svg viewBox="0 0 200 200" role="img" aria-label="A clock" className={`mx-auto ${small ? "h-24 w-24" : "h-48 w-48"}`}>
          <circle cx="100" cy="100" r="94" fill="#fff" stroke="#1b2a3a" strokeWidth="6" />
          {Array.from({ length: 60 }, (_, i) => <line key={i} x1="100" y1="12" x2="100" y2={i % 5 ? 17 : 23} stroke="#4f647a" strokeWidth={i % 5 ? 1.5 : 4} transform={`rotate(${i * 6} 100 100)`} />)}
          {Array.from({ length: 12 }, (_, i) => {
            const a = ((i + 1) * Math.PI) / 6;
            return <text key={i} x={(100 + 66 * Math.sin(a)).toFixed(1)} y={(107 - 66 * Math.cos(a)).toFixed(1)} textAnchor="middle" fontSize="20" fontWeight="700" fill="#1b2a3a">{i + 1}</text>;
          })}
          <line x1="100" y1="100" x2="100" y2="60" stroke="#e11d48" strokeWidth="8" strokeLinecap="round" transform={`rotate(${h} 100 100)`} />
          <line x1="100" y1="100" x2="100" y2="32" stroke="#0284c7" strokeWidth="5" strokeLinecap="round" transform={`rotate(${m} 100 100)`} />
          <circle cx="100" cy="100" r="7" fill="#1b2a3a" />
        </svg>
      );
    }
    case "frac":
      return (
        <div role="img" aria-label="A bar cut into equal parts, some coloured" className="mx-auto flex h-16 w-full max-w-sm overflow-hidden rounded-xl border-4 border-ink-800">
          {Array.from({ length: pic.d }, (_, i) => <span key={i} className={`flex-1 border-ink-800 ${i ? "border-l-2" : ""} ${i < pic.n ? "bg-sky-500 print:bg-ink-400" : "bg-white"}`} />)}
        </div>
      );
    case "shape": {
      const sides: Record<string, number> = { triangle: 3, pentagon: 5, hexagon: 6, octagon: 8 };
      const n = sides[pic.s];
      const pts = n
        ? Array.from({ length: n }, (_, i) => {
            const a = (2 * Math.PI * i) / n + (n % 2 ? 0 : Math.PI / n);
            return `${(100 + 86 * Math.sin(a)).toFixed(1)},${(100 - 86 * Math.cos(a)).toFixed(1)}`;
          }).join(" ")
        : "";
      const s = { fill: "#fde68a", stroke: "#b45309", strokeWidth: 6, strokeLinejoin: "round" as const };
      return (
        <svg viewBox="0 0 200 200" role="img" aria-label="A shape" className={`mx-auto ${small ? "h-20 w-20" : "h-40 w-40"}`}>
          {pic.s === "circle" ? <circle cx="100" cy="100" r="86" {...s} /> : pic.s === "square" ? <rect x="24" y="24" width="152" height="152" {...s} /> : pic.s === "rectangle" ? <rect x="10" y="52" width="180" height="96" {...s} /> : <polygon points={pts} {...s} />}
        </svg>
      );
    }
    case "bars": {
      const max = Math.max(...pic.values, 1);
      const w = 300 / pic.values.length;
      return (
        <svg viewBox="0 0 340 210" role="img" aria-label={`Bar chart: ${pic.labels.map((l, i) => `${l} ${pic.values[i]}`).join(", ")}`} className={`mx-auto w-full ${small ? "max-w-60" : "max-w-md"}`}>
          {Array.from({ length: 5 }, (_, i) => {
            const v = Math.ceil(max / 4) * i;
            const y = 170 - (v / (Math.ceil(max / 4) * 4)) * 150;
            return (
              <g key={i}>
                <line x1="32" x2="335" y1={y} y2={y} stroke="#c9d4df" />
                <text x="26" y={y + 5} textAnchor="end" fontSize="13" fill="#4f647a">{v}</text>
              </g>
            );
          })}
          {pic.values.map((v, i) => {
            const h = (v / (Math.ceil(max / 4) * 4)) * 150;
            return (
              <g key={i}>
                <rect x={36 + i * w + w * 0.18} y={170 - h} width={w * 0.64} height={h} fill="#0284c7" rx="3" />
                <text x={36 + i * w + w / 2} y={164 - h} textAnchor="middle" fontSize="13" fontWeight="700" fill="#1b2a3a">{v}</text>
                <text x={36 + i * w + w / 2} y="190" textAnchor="middle" fontSize="13" fill="#1b2a3a">{pic.labels[i]}</text>
              </g>
            );
          })}
        </svg>
      );
    }
    case "rect":
      return (
        <svg viewBox="0 0 260 160" role="img" aria-label={`A rectangle, ${pic.w} by ${pic.h}`} className={`mx-auto w-full ${small ? "max-w-44" : "max-w-xs"}`}>
          <rect x="20" y="12" width="170" height="110" fill="#d4f4ec" stroke="#11655c" strokeWidth="4" />
          <text x="105" y="146" textAnchor="middle" fontSize="18" fontWeight="700" fill="#1b2a3a">{pic.w}</text>
          <text x="200" y="73" fontSize="18" fontWeight="700" fill="#1b2a3a">{pic.h}</text>
        </svg>
      );
  }
}
