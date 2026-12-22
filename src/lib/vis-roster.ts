import "server-only";
import { connection } from "next/server";
import { z } from "zod";

// The paid participants of the VIS French calls, read live from the VIS client portal.
// NuLekol does not own this data: never store it, cache it, log it or send it to the AI.
// The shared key stays in this file; only a reason code is ever logged.

const TIMEOUT_MS = 8000;

const IsoDate = z.iso.date();
const Candidate = z.object({
  name: z.string().trim().min(1),
  phone: z.string().trim(),
  email: z.string().trim(),
  // Required: an entry without a payment date is not a paid candidate, so the whole answer is refused.
  paid_on: IsoDate,
});
const Batch = z.object({
  batch: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  first_session: IsoDate,
  sessions: z.array(IsoDate).min(1),
  paid: z.number().int().min(0),
  confirmed: z.boolean(),
  candidates: z.array(Candidate),
});
const Roster = z.object({
  generated_at: z.iso.datetime({ offset: true }),
  timezone: z.literal("Indian/Mauritius"),
  time: z.string().regex(/^\d{2}:\d{2}-\d{2}:\d{2}$/),
  batches: z.array(Batch),
});

export type VisBatch = z.infer<typeof Batch>;
export type VisRoster = { ok: true; startsAt: string; endsAt: string; batches: VisBatch[] } | { ok: false };

function config() {
  const url = process.env.VIS_FRENCH_ROSTER_URL?.trim();
  const key = process.env.VIS_FRENCH_ROSTER_KEY?.trim();
  const coaches = (process.env.VIS_FRENCH_COACH_EMAIL ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  return url && key && coaches.length > 0 ? { url, key, coaches } : null;
}

/** Whether all three settings are present. Without them the feature does not exist. */
export function visFrenchOn(): boolean {
  return config() !== null;
}

/** Whether this email is one of the coaches named in VIS_FRENCH_COACH_EMAIL. */
export function isVisFrenchCoach(email: string): boolean {
  return config()?.coaches.includes(email.trim().toLowerCase()) ?? false;
}

/** The current roster, soonest batch first. Check canSeeVisFrench before calling. */
export async function fetchVisRoster(): Promise<VisRoster> {
  await connection();
  const c = config();
  if (!c) return { ok: false };
  const failed = (reason: string): VisRoster => {
    console.error(`VIS French roster could not be loaded: ${reason}`);
    return { ok: false };
  };

  let body: unknown;
  try {
    const res = await fetch(c.url, {
      method: "POST",
      headers: { "x-roster-key": c.key, "Content-Type": "application/json" },
      body: "{}",
      cache: "no-store",
      redirect: "error", // a redirect would carry the key to another address
      signal: AbortSignal.timeout(TIMEOUT_MS), // covers reading the body too
    });
    if (res.status !== 200) return failed(`status ${res.status}`);
    body = await res.json();
  } catch (e) {
    // Never log the error itself: it can quote the request or the answer.
    const name = e instanceof Error ? e.name : "";
    return failed(name === "TimeoutError" ? "timeout" : name === "SyntaxError" ? "not JSON" : "no connection");
  }

  const parsed = Roster.safeParse(body);
  if (!parsed.success) return failed("unexpected format");
  const [startsAt, endsAt] = parsed.data.time.split("-");
  const batches = parsed.data.batches.sort((a, b) => a.first_session.localeCompare(b.first_session));
  return { ok: true, startsAt, endsAt, batches };
}
