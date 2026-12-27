import { NextResponse, type NextRequest } from "next/server";
import { confirmCheckout } from "@/lib/payments";
import { confirmPlanCheckout } from "@/lib/plans";

// Peach sends the learner back here (by POST, sometimes GET) after the payment page.
// We ask Peach for the real outcome before showing anything.

async function handle(req: NextRequest, checkoutId: string | null) {
  let home = "/student/fees", status = "";
  if (checkoutId) {
    const id = checkoutId.slice(0, 64);
    try {
      const plan = await confirmPlanCheckout(id);
      if (plan) ({ home, status } = plan);
      else ({ status } = await confirmCheckout(id));
    } catch (e) {
      console.error("Payment check failed", e);
      status = "started";
    }
  }
  const back = new URL(home, process.env.APP_URL || req.nextUrl.origin);
  if (status) {
    back.searchParams.set("payment", status === "paid" ? "paid" : status === "failed" ? "failed" : "pending");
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
