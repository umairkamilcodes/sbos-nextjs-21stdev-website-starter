import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

/**
 * Server-side truth for the Purchase event: the browser only says which
 * PaymentIntent it paid; amount, products, email and campaign come from
 * Stripe, so a URL or a tampered call can't fake a purchase.
 */
export async function GET(request: Request) {
  const id = new URL(request.url).searchParams.get("payment_intent");
  if (!id || !/^pi_[A-Za-z0-9]+$/.test(id)) {
    return NextResponse.json({ ok: false, error: "payment_intent required" }, { status: 400 });
  }
  try {
    const pi = await getStripe().paymentIntents.retrieve(id, { expand: ["latest_charge"] });
    const charge = typeof pi.latest_charge === "object" ? pi.latest_charge : null;
    if (pi.status !== "succeeded") return NextResponse.json({ ok: false, status: pi.status }, { status: 409 });
    return NextResponse.json({
      ok: true,
      paymentIntentId: pi.id,
      email: pi.receipt_email || "",
      // The name typed at checkout (the card's billing name), for ad matching.
      name: charge?.billing_details?.name || undefined,
      productIds: (pi.metadata?.product_ids || "").split(",").filter(Boolean),
      amount: pi.amount_received / 100,
      currency: pi.currency,
      step: pi.metadata?.funnel_step === "upsell" ? "upsell" : "checkout",
      campaignId: pi.metadata?.campaign_id || undefined,
    });
  } catch {
    return NextResponse.json({ ok: false, error: "not found" }, { status: 404 });
  }
}
