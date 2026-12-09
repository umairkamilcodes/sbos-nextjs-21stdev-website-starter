import { NextResponse } from "next/server";
import { CURRENCY, getStripe, isEmail, resolveProducts } from "@/lib/stripe";

export const dynamic = "force-dynamic";

const ATTRIBUTION_KEYS = ["campaign_id", "sbos_cid", "sbos_post", "first_referrer", "last_referrer", "utm_source", "utm_medium", "utm_campaign", "fbclid", "fbclid_ts", "gclid", "gclid_ts", "gbraid", "gbraid_ts", "wbraid", "wbraid_ts", "ttclid", "ttclid_ts"];

/** Only known keys, as short strings: Stripe metadata values cap at 500 chars. */
function attributionMetadata(input: unknown): Record<string, string> {
  if (!input || typeof input !== "object") return {};
  const out: Record<string, string> = {};
  for (const k of ATTRIBUTION_KEYS) {
    const v = (input as Record<string, unknown>)[k];
    if (typeof v === "string" && v.trim()) out[k] = v.trim().slice(0, 450);
  }
  return out;
}

/**
 * Creates the PaymentIntent for the main product plus any ticked order bumps.
 *
 * The card is saved for off-session use so the upsell page can charge it in
 * one click (see /api/checkout/upsell). The browser confirms the payment with
 * Stripe directly; card details never touch this server.
 */
export async function POST(request: Request) {
  let body: {
    productId?: string;
    bumpIds?: string[];
    email?: string;
    name?: string;
    attribution?: Record<string, unknown>;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  const { productId, name } = body;
  const bumpIds = Array.isArray(body.bumpIds) ? [...new Set(body.bumpIds)] : [];
  if (!productId || !isEmail(body.email)) {
    return NextResponse.json(
      { ok: false, error: "A product and a valid email are required" },
      { status: 400 }
    );
  }
  const email = body.email.trim().toLowerCase();

  try {
    const items = await resolveProducts([productId, ...bumpIds.filter((id) => id !== productId)]);
    const amount = items.reduce((sum, item) => sum + item.cents, 0);
    const stripe = getStripe();

    const existing = await stripe.customers.list({ email, limit: 1 });
    const customer =
      existing.data[0] ?? (await stripe.customers.create({ email, name: name?.trim() || undefined }));

    const intent = await stripe.paymentIntents.create({
      amount,
      currency: CURRENCY,
      customer: customer.id,
      setup_future_usage: "off_session",
      automatic_payment_methods: { enabled: true },
      receipt_email: email,
      description: items.map((item) => item.name).join(" + "),
      metadata: {
        funnel_step: "checkout",
        product_ids: items.map((item) => item.id).join(","),
        ...attributionMetadata(body.attribution),
      },
    });

    return NextResponse.json({
      ok: true,
      clientSecret: intent.client_secret,
      paymentIntentId: intent.id,
      amount,
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Checkout failed" },
      { status: 502 }
    );
  }
}
