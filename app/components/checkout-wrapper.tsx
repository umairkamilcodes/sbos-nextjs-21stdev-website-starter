"use client";

import { useRouter } from "next/navigation";
import { CheckoutForm } from "@/components/blocks/checkout-form";
import { KamilCard } from "@/components/ui/kamil-card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CHECKOUT_FUNNELS,
  DEFAULT_PRODUCT_ID,
  savePendingOrder,
  trackPurchaseOnce,
} from "@/app/components/checkout-funnels";
import { useCheckoutProducts } from "@/app/components/use-checkout-products";

const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "";
const CURRENCY = process.env.NEXT_PUBLIC_STRIPE_CURRENCY || "usd";

export default function CheckoutWrapper({ productId }: { productId?: string }) {
  const router = useRouter();
  const { loading, find } = useCheckoutProducts();
  const mainId = productId || DEFAULT_PRODUCT_ID;
  // Products without a funnel entry have no bumps and no upsells.
  const funnel = CHECKOUT_FUNNELS[mainId] ?? { bumps: [], upsells: [] };
  const product = find(mainId);
  const bumps = funnel.bumps
    .map((bump) => {
      const p = find(bump.id);
      return p && { ...p, headline: bump.headline, description: bump.description ?? p.description };
    })
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  if (!PUBLISHABLE_KEY) {
    return <p className="text-center text-muted-foreground">Checkout isn&apos;t configured yet.</p>;
  }

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">{product?.name ?? "Checkout"}</h1>
        {product?.description && <p className="text-muted-foreground">{product.description}</p>}
      </div>
      <KamilCard
        className="p-6"
        content={
          loading || !product ? (
            <Skeleton className="h-96 w-full" />
          ) : (
            <CheckoutForm
              publishableKey={PUBLISHABLE_KEY}
              product={product}
              bumps={bumps}
              currency={CURRENCY}
              returnUrl={`/checkout/upsell?product=${encodeURIComponent(mainId)}`}
              onConfirming={savePendingOrder}
              onPaid={({ paymentIntentId }) => {
                void trackPurchaseOnce(paymentIntentId);
                router.push(
                  funnel.upsells?.length
                    ? `/checkout/upsell?product=${encodeURIComponent(mainId)}&payment_intent=${paymentIntentId}`
                    : "/checkout/thank-you"
                );
              }}
            />
          )
        }
      />
    </div>
  );
}
