import UpsellWrapper from "@/app/components/upsell-wrapper";
import { getIncludesMap } from "@/lib/content";

export default async function UpsellPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string; payment_intent?: string; redirect_status?: string; step?: string; bought?: string }>;
}) {
  const { product, payment_intent, redirect_status, step, bought } = await searchParams;
  return (
    <main className="px-4 py-16">
      <UpsellWrapper productId={product} paymentIntentId={payment_intent} redirectStatus={redirect_status} step={Number(step) || 0}
        bought={(bought || "").split(",").filter(Boolean)}
        includes={getIncludesMap()}
      />
    </main>
  );
}
