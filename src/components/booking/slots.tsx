"use client";
import { useState } from "react";
import { BOOK_TEXT as T } from "@/content/booking";
import type { SlotDay } from "@/lib/bookings";

const day = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...o });

/** Pick a day, then a time. The choice goes into the form as `at`. */
export function SlotPicker({ days }: { days: SlotDay[] }) {
  const [on, setOn] = useState(days[0]?.day);
  const [at, setAt] = useState("");
  const open = days.find((d) => d.day === on) ?? days[0];
  if (!open) return <p className="rounded-lg bg-ink-50 p-4 text-sm text-ink-600">{T.noSlots}</p>;
  return (
    <div>
      <input type="hidden" name="at" value={at} />
      <div role="group" aria-label="Day" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
        {days.map((d) => (
          <button key={d.day} type="button" aria-pressed={d.day === open.day} onClick={() => { setOn(d.day); setAt(""); }}
            className={`flex min-w-16 shrink-0 flex-col items-center rounded-xl border px-3 py-2 text-sm ${d.day === open.day ? "border-brand-700 bg-brand-700 text-white" : "border-ink-200 bg-white hover:bg-ink-50"}`}>
            <span className="text-xs">{day(d.day, { weekday: "short" })}</span><span className="text-lg font-bold leading-tight">{day(d.day, { day: "numeric" })}</span><span className="text-xs">{day(d.day, { month: "short" })}</span>
          </button>
        ))}
      </div>
      <p className="mb-2 mt-2 text-sm font-medium">{day(open.day, { weekday: "long", day: "numeric", month: "long" })}</p>
      <div role="group" aria-label="Time" className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {open.times.map((t) => (
          <button key={t.at} type="button" aria-pressed={at === t.at} onClick={() => setAt(t.at)} className={`min-h-11 rounded-lg border text-sm font-semibold ${at === t.at ? "border-brand-700 bg-brand-700 text-white" : "border-ink-200 bg-white hover:bg-brand-50"}`}>{t.label}</button>
        ))}
      </div>
    </div>
  );
}
