"use client";

import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CheckoutItem } from "@/components/blocks/checkout-form";

export interface UpsellOfferProps {
  publishableKey: string;
  paymentIntentId: string;
  offer: CheckoutItem;
  currency?: string;
  acceptLabel?: string;
  declineLabel?: string;
  onAccepted: (result: { paymentIntentId: string; amount: number }) => void;
  onDeclined: () => void;
  className?: string;
}

/**
 * One-click upsell. Accepting charges the card saved at checkout; the buyer
 * types nothing. Prop-driven: the wrapper owns copy and routing.
 */
export function UpsellOffer({
  publishableKey,
  paymentIntentId,
  offer,
  currency = "usd",
  acceptLabel,
  declineLabel = "No thanks",
  onAccepted,
  onDeclined,
  className,
}: UpsellOfferProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const price = new Intl.NumberFormat(undefined, { style: "currency", currency }).format(offer.price);

  async function accept() {
    setBusy(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout/upsell", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ paymentIntentId, productId: offer.id }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Couldn't add this to your order");

      if (data.status === "requires_action") {
        const stripe = await loadStripe(publishableKey);
        const result = await stripe?.handleNextAction({ clientSecret: data.clientSecret });
        if (!result || result.error) throw new Error(result?.error?.message || "Card authentication failed");
        if (result.paymentIntent?.status !== "succeeded") throw new Error("Payment didn't complete");
      } else if (data.status !== "succeeded") {
        throw new Error("Payment didn't complete");
      }

      onAccepted({ paymentIntentId: data.paymentIntentId, amount: data.amount / 100 });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  return (
    <div className={cn("space-y-4 text-center", className)}>
      <Button size="lg" className="w-full" onClick={accept} disabled={busy}>
        {busy ? "Adding…" : acceptLabel || `Yes, add ${offer.name} for ${price}`}
      </Button>
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button
        type="button"
        onClick={onDeclined}
        disabled={busy}
        className="text-sm text-muted-foreground underline underline-offset-4"
      >
        {declineLabel}
      </button>
    </div>
  );
}
