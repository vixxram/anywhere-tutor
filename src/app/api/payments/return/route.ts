import { NextResponse, type NextRequest } from "next/server";
import { confirmCheckout } from "@/lib/payments";

// Peach sends the learner back here (by POST, sometimes GET) after the payment page.
// We ask Peach for the real outcome before showing anything.

async function handle(req: NextRequest, checkoutId: string | null) {
  const back = new URL("/student/fees", process.env.APP_URL || req.nextUrl.origin);
  if (checkoutId) {
    const r = await confirmCheckout(checkoutId.slice(0, 64)).catch((e) => (console.error("Payment check failed", e), { status: "started" }));
    back.searchParams.set("payment", r.status === "paid" ? "paid" : r.status === "failed" ? "failed" : "pending");
  }
  return NextResponse.redirect(back, 303);
}

export async function POST(req: NextRequest) {
  const form = await req.formData().catch(() => null);
  return handle(req, (form?.get("checkoutId") as string | null) ?? req.nextUrl.searchParams.get("checkoutId"));
}

export async function GET(req: NextRequest) {
  return handle(req, req.nextUrl.searchParams.get("checkoutId"));
}
