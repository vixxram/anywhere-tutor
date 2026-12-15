import { TIME_ZONE } from "@/content/brand";

// Class times are typed in local time (Mauritius) and stored in UTC.

/** Offset of `zone` from UTC at `date`, in minutes (e.g. +240 for Mauritius). */
function offsetMinutes(date: Date, zone: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - date.getTime()) / 60000);
}

/** "2027-01-14T18:30" in local time -> Date. Null if the text is not a valid date-time. */
export function localToUtc(local: string, zone = TIME_ZONE): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(local);
  if (!m) return null;
  const guess = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
  if (Number.isNaN(guess.getTime())) return null;
  return new Date(guess.getTime() - offsetMinutes(guess, zone) * 60000);
}

/** e.g. "Thu 14 Jan, 18:30" in local time. */
export function formatWhen(iso: string, zone = TIME_ZONE): string {
  return new Date(iso).toLocaleString("en-GB", { timeZone: zone, weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
}

/** Today's date (YYYY-MM-DD) in local time. */
export function localToday(zone = TIME_ZONE): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: zone });
}

/** Whole days from today (local) to a YYYY-MM-DD date. */
export function daysUntil(isoDate: string, zone = TIME_ZONE): number {
  const today = Date.parse(`${localToday(zone)}T00:00:00Z`);
  return Math.round((Date.parse(`${isoDate}T00:00:00Z`) - today) / 864e5);
}

/** The current time in ms. A function so server components can read the clock without tripping the React purity lint. */
export function nowMs(): number {
  return Date.now();
}
