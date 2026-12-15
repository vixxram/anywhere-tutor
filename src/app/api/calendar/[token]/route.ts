import type { NextRequest } from "next/server";
import { calendarFeed } from "@/lib/calendar";

// The calendar feed that learners' and tutors' calendar apps subscribe to.
// The address ends in ".ics"; the secret before it identifies the user.

export async function GET(req: NextRequest, ctx: RouteContext<"/api/calendar/[token]">) {
  const token = (await ctx.params).token.replace(/\.ics$/, "");
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return new Response("Not found", { status: 404 });
  const appUrl = (process.env.APP_URL || req.nextUrl.origin).replace(/\/$/, "");
  const body = calendarFeed(token, appUrl);
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, {
    headers: { "Content-Type": "text/calendar; charset=utf-8", "Cache-Control": "private, max-age=900", "Content-Disposition": 'inline; filename="classes.ics"' },
  });
}
