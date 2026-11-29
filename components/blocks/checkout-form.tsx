"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { getUserDataFromCookie } from "@/lib/user-data-cookie";
import { loadStripe, type Stripe } from "@stripe/stripe-js";
import { readAttribution } from "@/lib/attribution";
import { trackBeginCheckout } from "@/lib/events_dispatch";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

export interface CheckoutItem {
  id: string;
  name: string;
  /** Price in currency units, e.g. 98. Display only; the server sets the charge. */
  price: number;
  headline?: string;
  description?: string;
}

export interface CheckoutOrder {
  paymentIntentId: string;
  email: string;
  productIds: string[];
  /** Charged amount in currency units, as set by the server. */
  amount: number;
}

export interface CheckoutFormProps {
  publishableKey: string;
  product: CheckoutItem;
  bumps?: CheckoutItem[];
  currency?: string;
  /** Where the browser returns after a redirect-based payment method. */
  returnUrl: string;
  submitLabel?: string;
  totalLabel?: string;
  /** Called just before confirming, in case the payment method redirects away. */
  onConfirming?: (order: CheckoutOrder) => void;
  onPaid: (order: CheckoutOrder) => void;
  className?: string;
}

const stripeCache = new Map<string, Promise<Stripe | null>>();
function getStripePromise(key: string) {
  if (!stripeCache.has(key)) stripeCache.set(key, loadStripe(key));
  return stripeCache.get(key)!;
}

const toCents = (price: number) => Math.round(price * 100);

/**
 * Embedded Stripe checkout with order bumps. Prop-driven: copy, products and
 * what happens after payment all come from the wrapper.
 */
export function CheckoutForm(props: CheckoutFormProps) {
  const { publishableKey, product, currency = "usd" } = props;
  const stripePromise = useMemo(() => getStripePromise(publishableKey), [publishableKey]);

  return (
    <Elements
      stripe={stripePromise}
      options={{
        mode: "payment",
        amount: toCents(product.price),
        currency,
        setupFutureUsage: "off_session",
        appearance: { theme: "stripe" },
      }}
    >
      <CheckoutFormInner {...props} currency={currency} />
    </Elements>
  );
}

function CheckoutFormInner({
  product,
  bumps = [],
  currency = "usd",
  returnUrl,
  submitLabel = "Complete purchase",
  totalLabel = "Total today",
  onConfirming,
  onPaid,
  className,
}: CheckoutFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // begin_checkout once per distinct email (prefill and blur would both fire it).
  const checkoutSentFor = useRef("");
  const beginCheckout = (value: string) => {
    const e = value.trim().toLowerCase();
    if (!e || e === checkoutSentFor.current) return;
    checkoutSentFor.current = e;
    trackBeginCheckout(value.trim(), product.id, total, currency, name);
  };

  const chosen = bumps.filter((bump) => selected.includes(bump.id));
  const total = product.price + chosen.reduce((sum, bump) => sum + bump.price, 0);
  const format = (value: number) =>
    new Intl.NumberFormat(undefined, { style: "currency", currency }).format(value);

  useEffect(() => {
    elements?.update({ amount: toCents(total) });
  }, [elements, total]);

  // Prefill from what the visitor already gave us: the user_data cookie (set
  // on a form submit) or the consented sbos_identity. A prefilled email counts
  // as begin_checkout straight away, since there may be no blur to fire it.
  useEffect(() => {
    const known = knownVisitor();
    if (known.name) setName((v) => v || known.name!);
    if (known.email) {
      setEmail((v) => v || known.email!);
      beginCheckout(known.email);
    }
    // once per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!stripe || !elements) return;
    setBusy(true);
    setError(null);

    try {
      const { error: submitError } = await elements.submit();
      if (submitError) throw new Error(submitError.message);

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, bumpIds: selected, email, name, attribution: readAttribution() }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) throw new Error(data.error || "Checkout failed");

      const order: CheckoutOrder = {
        paymentIntentId: data.paymentIntentId,
        email,
        productIds: [product.id, ...selected],
        amount: data.amount / 100,
      };
      onConfirming?.(order);

      const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
        elements,
        clientSecret: data.clientSecret,
        confirmParams: {
          return_url: new URL(returnUrl, window.location.origin).toString(),
          payment_method_data: { billing_details: { name, email } },
        },
        redirect: "if_required",
      });
      if (confirmError) throw new Error(confirmError.message);
      if (paymentIntent?.status !== "succeeded") throw new Error("Payment didn't complete. Please try again.");

      onPaid(order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="checkout-name">Full name</Label>
          <Input id="checkout-name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="checkout-email">Email</Label>
          <Input id="checkout-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => beginCheckout(email)} required autoComplete="email" />
        </div>
      </div>

      <PaymentElement />

      {bumps.map((bump) => (
        <label
          key={bump.id}
          className="flex cursor-pointer gap-3 rounded-lg border-2 border-dashed border-primary/60 bg-primary/5 p-4"
        >
          <Checkbox
            checked={selected.includes(bump.id)}
            onCheckedChange={(checked) =>
              setSelected((prev) => (checked ? [...prev, bump.id] : prev.filter((id) => id !== bump.id)))
            }
            className="mt-1"
          />
          <span className="space-y-1">
            <span className="block font-semibold">
              {bump.headline || `Yes, add ${bump.name}`} (+{format(bump.price)})
            </span>
            {bump.description && <span className="block text-sm text-muted-foreground">{bump.description}</span>}
          </span>
        </label>
      ))}

      <div className="flex items-center justify-between border-t pt-4 text-lg font-semibold">
        <span>{totalLabel}</span>
        <span>{format(total)}</span>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <Button type="submit" size="lg" className="w-full" disabled={!stripe || busy}>
        {busy ? "Processing…" : submitLabel}
      </Button>
    </form>
  );
}

function knownVisitor(): { name?: string; email?: string } {
  const cookie = getUserDataFromCookie();
  let identity: { email?: string } = {};
  try {
    identity = JSON.parse(localStorage.getItem("sbos_identity") || "{}");
  } catch {}
  const email = cookie?.email || identity.email;
  return { name: cookie?.name || undefined, email: email && /@/.test(email) ? email : undefined };
}
