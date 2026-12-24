import { ABACUS_TEXT as T } from "@/content/steps/text";

/** The digits of a number, one for each rod, left to right. */
export const digitsOf = (n: number, rods: number) => [...String(Math.max(0, Math.floor(n))).padStart(rods, "0").slice(-rods)].map(Number);

const UPPER = "bg-gradient-to-b from-rose-400 to-rose-600";
const LOWER = "bg-gradient-to-b from-amber-300 to-amber-500";
const IDLE = "bg-gradient-to-b from-stone-300 to-stone-400";

/**
 * An abacus: on each rod one bead above the bar worth 5 and four below worth 1 each. A bead
 * counts when it touches the bar. With `onBead` the beads can be moved; `blank` leaves the
 * rods empty so the beads can be drawn in on paper.
 */
export function AbacusFrame({ digits, small = false, blank = false, onBead, label }: {
  digits: number[]; small?: boolean; blank?: boolean; label?: string;
  /** rod, and the bead tapped: 0 the top bead, 1 to 4 the lower beads counted from the bar. */
  onBead?: (rod: number, bead: number) => void;
}) {
  const u = small ? 13 : digits.length > 5 ? 24 : 30; // height of one bead
  const w = Math.round(u * 1.9);
  const bar = small ? 4 : 8;
  const lowerTop = u * 2 + bar;
  const Bead = onBead ? "button" : "span";
  return (
    <div role={onBead ? "group" : "img"} aria-label={label ?? (blank ? T.blank : T.shows(Number(digits.join(""))))} className="mx-auto w-fit select-none">
      <div className={`relative rounded-2xl border-amber-900 bg-amber-50 ${small ? "border-4" : "border-8"}`} style={{ width: w * digits.length + (small ? 8 : 16), height: u * 7 + bar + (small ? 8 : 16) }}>
        <div className="absolute inset-x-0 bg-amber-900" style={{ top: u * 2, height: bar }} />
        {digits.map((d, i) => {
          const five = d >= 5, ones = d % 5;
          const ofOnes = digits.length - 1 - i;
          return (
            <div key={i} className="absolute top-0 h-full" style={{ left: i * w, width: w }}>
              <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-amber-800/60" />
              {ofOnes % 3 === 0 && <span aria-hidden className="absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-white" style={{ top: u * 2 + bar / 4, width: bar / 2, height: bar / 2 }} />}
              {!blank && (
                <>
                  <Bead
                    {...(onBead ? { type: "button" as const, onClick: () => onBead(i, 0), "aria-label": T.topBead(T.rods[ofOnes] ?? "", five) } : {})}
                    className={`absolute left-1/2 -translate-x-1/2 rounded-full shadow ring-1 ring-black/10 transition-[top] duration-150 ${five ? UPPER : IDLE}`}
                    style={{ top: five ? u : 0, width: w - (small ? 3 : 8), height: u - 1 }}
                  />
                  {[1, 2, 3, 4].map((j) => (
                    <Bead
                      key={j}
                      {...(onBead ? { type: "button" as const, onClick: () => onBead(i, j), "aria-label": T.lowerBead(T.rods[ofOnes] ?? "", j, j <= ones) } : {})}
                      className={`absolute left-1/2 -translate-x-1/2 rounded-full shadow ring-1 ring-black/10 transition-[top] duration-150 ${j <= ones ? LOWER : IDLE}`}
                      style={{ top: lowerTop + (j <= ones ? j - 1 : j) * u, width: w - (small ? 3 : 8), height: u - 1 }}
                    />
                  ))}
                </>
              )}
            </div>
          );
        })}
      </div>
      {!small && (
        <div aria-hidden className="flex px-2 pt-1 text-center text-[11px] font-bold text-ink-500">
          {digits.map((_, i) => <span key={i} style={{ width: w }}>{T.rodShort[digits.length - 1 - i] ?? ""}</span>)}
        </div>
      )}
    </div>
  );
}

/** A sum written the abacus way: one number under the other. */
export function Column({ col, small = false }: { col: number[]; small?: boolean }) {
  return (
    <div role="img" aria-label={col.map((n, i) => (i === 0 ? String(n) : n < 0 ? `${T.minus} ${-n}` : `${T.plus} ${n}`)).join(", ")} className={`mx-auto w-fit rounded-2xl border-2 border-ink-200 bg-white px-5 py-2 text-right font-mono font-extrabold tabular-nums ${small ? "text-base" : "text-3xl leading-tight"}`}>
      {col.map((n, i) => <p key={i} aria-hidden><span className={n < 0 ? "text-rose-600" : "text-ink-400"}>{i === 0 ? "" : n < 0 ? "−" : "+"}</span> {Math.abs(n)}</p>)}
      <p aria-hidden className="mt-1 border-t-4 border-ink-900 pt-1 text-ink-400">?</p>
    </div>
  );
}
