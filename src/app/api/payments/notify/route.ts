import type { NextRequest } from "next/server";
import { confirmCheckout } from "@/lib/payments";

// Peach's webhook. We only take the checkout id from it and ask Peach directly
// for the outcome, so a forged notification cannot mark anything paid.

export async function POST(req: NextRequest) {
  const text = await req.text();
  let checkoutId: string | null = null;
  try {
    checkoutId = (JSON.parse(text) as { checkoutId?: string }).checkoutId ?? null;
  } catch {
    checkoutId = new URLSearchParams(text).get("checkoutId");
  }
  if (checkoutId) await confirmCheckout(checkoutId.slice(0, 64)).catch((e) => console.error("Payment check failed", e));
  return new Response("OK");
}
