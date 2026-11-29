import CheckoutWrapper from "@/app/components/checkout-wrapper";

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const { product } = await searchParams;
  return (
    <main className="px-4 py-16">
      <CheckoutWrapper productId={product} />
    </main>
  );
}
