import { NextResponse } from "next/server";
import { getProducts } from "@/lib/content";

/**
 * Proxy for the SBOS listUserProducts service. Credentials stay server-side
 * (same SECONDBRAINOS_API_KEY the ChatKit proxy uses). The service takes no
 * body and returns { success, count, products: [...] }.
 */
const LIST_PRODUCTS_URL = process.env.listproducts_endpoint_url || "";

export async function GET() {
  const apiKey = process.env.SECONDBRAINOS_API_KEY || "";
  // No SBOS endpoint configured (set listproducts_endpoint_url): the content files alone.
  if (!LIST_PRODUCTS_URL) return NextResponse.json({ success: true, count: contentProducts().length, products: contentProducts() });

  try {
    const response = await fetch(LIST_PRODUCTS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
      // See README → Data freshness.
      next: { revalidate: 60 },
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      if (contentProducts().length) return NextResponse.json({ success: true, products: contentProducts() });
      return NextResponse.json(
        { success: false, error: data.error || `Upstream ${response.status}` },
        { status: response.status === 402 ? 402 : 502 }
      );
    }

    // content/products/*.md first (same source the checkout prices from), then SBOS.
    const products = [...contentProducts(), ...(data.products ?? [])];
    return NextResponse.json({ success: true, count: products.length, products });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : "Fetch failed" },
      { status: 502 }
    );
  }
}

function contentProducts() {
  return getProducts().map((p) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    description: "", // the md body is the post-purchase email, not display copy
  }));
}
