"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { UpsellOffer } from "@/components/blocks/upsell-offer";
import { KamilCard } from "@/components/ui/kamil-card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CHECKOUT_FUNNELS,
  DEFAULT_PRODUCT_ID,
  nextUpsellStep,
  readPendingOrder,
  trackPurchaseOnce,
} from "@/app/components/checkout-funnels";
import { useCheckoutProducts } from "@/app/components/use-checkout-products";
import type { IncludesMap } from "@/lib/ownership";

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";
const CURRENCY = process.env.NEXT_PUBLIC_STRIPE_CURRENCY || "usd";

export default function UpsellWrapper({
  productId,
  paymentIntentId,
  redirectStatus,
  step = 0,
  bought = [],
  includes = {},
}: {
  productId?: string;
  paymentIntentId?: string;
  /** Set by Stripe when the buyer returns from a redirect-based payment. */
  redirectStatus?: string;
  /** Position in the funnel's upsells (0-based), from ?step=. */
  step?: number;
  /** Upsells accepted earlier in this flow (?bought=), for skipping included products. */
  bought?: string[];
  includes?: IncludesMap;
}) {
  const router = useRouter();
  const { loading, find } = useCheckoutProducts();
  const mainId = productId || DEFAULT_PRODUCT_ID;
  const funnel = CHECKOUT_FUNNELS[mainId];
  const upsell = funnel?.upsells[step];
  const offer = upsell && find(upsell.id);
  // Every step charges the card from the ORIGINAL checkout (paymentIntentId).
  const next = (accepted: boolean) => {
    const nowBought = accepted && upsell ? [...bought, upsell.id] : bought;
    const n = nextUpsellStep(funnel, step, accepted, [mainId, ...nowBought], includes);
    router.push(
      n === -1
        ? "/checkout/thank-you"
        : `/checkout/upsell?product=${encodeURIComponent(mainId)}&payment_intent=${paymentIntentId}&step=${n}` +
            (nowBought.length ? `&bought=${encodeURIComponent(nowBought.join(","))}` : "")
    );
  };

  // An upsell whose product isn't in the catalogue (missing or mistyped id) is skipped,
  // never left loading: the buyer moves on to the next step or the thank-you page.
  useEffect(() => {
    if (!loading && upsell && paymentIntentId && !offer) next(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading, upsell, offer, paymentIntentId]);

  const failedRedirect = Boolean(redirectStatus) && redirectStatus !== "succeeded";

  useEffect(() => {
    if (failedRedirect) {
      router.replace(`/checkout?product=${encodeURIComponent(productId || DEFAULT_PRODUCT_ID)}`);
      return;
    }
    if (redirectStatus === "succeeded" && paymentIntentId) {
      if (step === 0 && readPendingOrder(paymentIntentId)) void trackPurchaseOnce(paymentIntentId);
    }
    if (!upsell || !paymentIntentId) router.replace("/checkout/thank-you");
  }, [failedRedirect, redirectStatus, paymentIntentId, productId, upsell, router, step]);

  if (failedRedirect || !upsell || !paymentIntentId) return null;

  return (
    <div className="mx-auto max-w-xl space-y-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        {step === 0 ? "Your order is confirmed. One more thing" : "One more option"}
      </p>
      <h1 className="text-3xl font-bold">{upsell.headline}</h1>
      <p className="text-muted-foreground">{upsell.description}</p>
      <KamilCard
        className="p-6"
        content={
          loading || !offer ? (
            <Skeleton className="h-24 w-full" />
          ) : (
            <UpsellOffer
              key={`${step}-${upsell.id}`}
              publishableKey={PUBLISHABLE_KEY}
              paymentIntentId={paymentIntentId}
              offer={offer}
              currency={CURRENCY}
              declineLabel="No thanks, I'll pass on this"
              onAccepted={({ paymentIntentId: upsellIntentId }) => {
                void trackPurchaseOnce(upsellIntentId);
                next(true);
              }}
              onDeclined={() => next(false)}
            />
          )
        }
      />
    </div>
  );
}
