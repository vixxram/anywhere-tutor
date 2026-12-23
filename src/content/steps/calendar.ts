// The school year: official Mauritian term dates, public holidays, and which part of a
// level belongs to which week. Safe to use in the browser.
//
// 2027 dates: Ministry of Education school calendar (education.govmu.org) and the Cabinet
// decision of 30 October 2026. Later years are estimates until the Ministry announces them.

export type Term = { n: 1 | 2 | 3; from: string; to: string; weeks: number };
export const OFFICIAL_YEAR = 2027;
const TERMS_2027: Term[] = [
  { n: 1, from: "2027-01-11", to: "2027-03-26", weeks: 11 },
  { n: 2, from: "2027-04-12", to: "2027-07-09", weeks: 13 },
  { n: 3, from: "2027-08-09", to: "2027-10-28", weeks: 12 },
];

export const HOLIDAYS: Record<string, string> = {
  "2027-01-01": "New Year", "2027-01-02": "New Year", "2027-01-22": "Thaipoosam Cavadee", "2027-02-01": "Abolition of Slavery",
  "2027-02-06": "Chinese Spring Festival", "2027-03-06": "Maha Shivaratree", "2027-03-10": "Eid-Ul-Fitr (depends on the moon)",
  "2027-03-12": "National Day", "2027-04-07": "Ougadi", "2027-05-01": "Labour Day", "2027-09-06": "Ganesh Chaturthi (observed)",
  "2027-10-29": "Divali", "2027-11-01": "All Saints' Day", "2027-11-02": "Arrival of Indentured Labourers", "2027-12-25": "Christmas",
};

export function addDays(iso: string, n: number): string {
  return new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
}
/** The Monday of the week a date falls in. */
export function mondayOf(iso: string): string {
  return addDays(iso, -((new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7));
}
/** 0 for Monday to 6 for Sunday. */
export const weekday = (iso: string) => (new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7;

/** The three terms of a year. Years after the official one are moved on by whole weeks. */
export function termsOf(year: number): Term[] {
  const shift = (year - OFFICIAL_YEAR) * 364;
  return TERMS_2027.map((t) => ({ ...t, from: addDays(t.from, shift), to: addDays(t.to, shift) }));
}

export type SchoolWeek = { monday: string; friday: string; year: number; term: 1 | 2 | 3; /** 1 to 36 in the year. */ week: number; holidays: { date: string; name: string }[]; estimated: boolean };

/** School weeks from the week of `from`, in order. */
export function schoolWeeks(from: string, count: number): SchoolWeek[] {
  const start = mondayOf(from);
  const out: SchoolWeek[] = [];
  for (let year = Math.max(OFFICIAL_YEAR, Number(start.slice(0, 4)) - 1); out.length < count; year++) {
    let week = 0;
    for (const t of termsOf(year)) {
      for (let i = 0; i < t.weeks; i++) {
        week++;
        const monday = addDays(t.from, i * 7);
        if (monday < start || out.length >= count) continue;
        const days = [0, 1, 2, 3, 4, 5].map((d) => addDays(monday, d));
        out.push({
          monday, friday: days[4], year, term: t.n, week, estimated: year !== OFFICIAL_YEAR,
          holidays: days.filter((d) => HOLIDAYS[d]).map((d) => ({ date: d, name: HOLIDAYS[d] })),
        });
      }
    }
  }
  return out;
}
/** Whether schools are open in the week of this date. */
export const isSchoolWeek = (iso: string) => schoolWeeks(iso, 1)[0].monday === mondayOf(iso);

// ---------- One level, week by week ----------

export type PlanWeek = { kind: "unit"; unit: number; half: 0 | 1 } | { kind: "review"; n: number } | { kind: "check"; n: number } | { kind: "catchup" };

const two = (u: number): PlanWeek[] => [{ kind: "unit", unit: u, half: 0 }, { kind: "unit", unit: u, half: 1 }];
const rev = (n: number): PlanWeek => ({ kind: "review", n });
const chk = (n: number): PlanWeek => ({ kind: "check", n });
const free: PlanWeek = { kind: "catchup" };

/** 36 weeks: 12 units of two weeks, a review after every two units, a check each term, and room to catch up. */
export const YEAR_PLAN: PlanWeek[] = [
  ...two(0), ...two(1), rev(0), ...two(2), ...two(3), rev(1), chk(0),
  ...two(4), ...two(5), rev(2), free, ...two(6), ...two(7), rev(3), chk(1), free,
  ...two(8), ...two(9), rev(4), ...two(10), ...two(11), rev(5), chk(2), free,
];
export const YEAR_WEEKS = YEAR_PLAN.length;
/** The term a plan week belongs to. */
export const termOfWeek = (w: number): 1 | 2 | 3 => (w < 11 ? 1 : w < 24 ? 2 : 3);
