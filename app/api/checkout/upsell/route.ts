import { NextResponse } from "next/server";
import { CURRENCY, getStripe, resolveProducts } from "@/lib/stripe";

export const dynamic = "force-dynamic";

/**
 * One-click upsell: charges the card saved on the original checkout, with no
 * card entry. Only works for a checkout that has already succeeded, and the
 * idempotency key stops a double click from charging twice.
 *
 * If the bank asks for authentication, the client secret is returned so the
 * browser can finish it with stripe.handleNextAction.
 */
export async function POST(request: Request) {
  let body: { paymentIntentId?: string; productId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid JSON" }, { status: 400 });
  }

  const { paymentIntentId, productId } = body;
  if (!paymentIntentId || !productId) {
    return NextResponse.json(
      { ok: false, error: "paymentIntentId and productId are required" },
      { status: 400 }
    );
  }

  try {
    const stripe = getStripe();
    const original = await stripe.paymentIntents.retrieve(paymentIntentId);
    const customer = typeof original.customer === "string" ? original.customer : original.customer?.id;
    const paymentMethod =
      typeof original.payment_method === "string"
        ? original.payment_method
        : original.payment_method?.id;

    if (original.status !== "succeeded" || !customer || !paymentMethod) {
      return NextResponse.json(
        { ok: false, error: "The original order isn't complete" },
        { status: 409 }
      );
    }

    const [item] = await resolveProducts([productId]);

    try {
      const intent = await stripe.paymentIntents.create(
        {
          amount: item.cents,
          currency: CURRENCY,
          customer,
          payment_method: paymentMethod,
          off_session: true,
          confirm: true,
          receipt_email: original.receipt_email || undefined,
          description: item.name,
          metadata: {
            funnel_step: "upsell",
            product_ids: item.id,
            parent_payment_intent: original.id,
            ...(original.metadata?.campaign_id ? { campaign_id: original.metadata.campaign_id } : {}),
            ...(original.metadata?.sbos_cid ? { sbos_cid: original.metadata.sbos_cid } : {}),
          },
        },
        { idempotencyKey: `upsell-${original.id}-${item.id}` }
      );
      return NextResponse.json({
        ok: true,
        status: intent.status,
        paymentIntentId: intent.id,
        amount: item.cents,
      });
    } catch (error) {
      // Card needs authentication (3-D Secure): hand it back to the browser.
      const intent = (error as { raw?: { payment_intent?: { id: string; client_secret: string } } })
        .raw?.payment_intent;
      if (intent?.client_secret) {
        return NextResponse.json({
          ok: true,
          status: "requires_action",
          paymentIntentId: intent.id,
          clientSecret: intent.client_secret,
          amount: item.cents,
        });
      }
      throw error;
    }
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Upsell failed" },
      { status: 502 }
    );
  }
}
