import ProductsShowcaseWrapper from "@/app/components/products-showcase-wrapper";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Products",
  description: "Live product catalog from the SBOS listUserProducts service.",
};

export default function ProductsSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Products
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          The live catalog — fetched from SBOS via the server-side
          listUserProducts proxy and grouped by funnel.
        </p>
      </div>

      <ProductsShowcaseWrapper />
    </main>
  );
}
