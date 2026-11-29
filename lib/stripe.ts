import Stripe from "stripe";
import { fallbackProductsData, type Product } from "@/data/products-data";
import { getProduct } from "@/lib/content";

/**
 * Server-side Stripe client plus the price lookup every checkout route uses.
 *
 * Prices never come from the browser. The browser sends product ids; the
 * amount is resolved here from the same SBOS product catalogue the AI agent
 * reads (listUserProducts), so the checkout can never charge a price the
 * site and the receptionist don't show.
 */
let client: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");
  if (!client) client = new Stripe(key);
  return client;
}

export const CURRENCY = (process.env.STRIPE_CURRENCY || "usd").toLowerCase();

const LIST_PRODUCTS_URL = process.env.listproducts_endpoint_url || "";

async function fetchCatalog(): Promise<Product[]> {
  // No SBOS endpoint configured (set listproducts_endpoint_url): only content/products.
  if (!LIST_PRODUCTS_URL) return [];
  const response = await fetch(LIST_PRODUCTS_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.SECONDBRAINOS_API_KEY || ""}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({}),
    cache: "no-store",
  });
  const data = await response.json();
  if (!response.ok || !data.success) {
    throw new Error(data.error || `Upstream ${response.status}`);
  }
  return data.products as Product[];
}

/**
 * Resolves product ids to products with prices in cents. The bundled demo
 * catalogue is used only with a test-mode key, so a live site can never
 * charge demo prices when SBOS is unreachable.
 */
export async function resolveProducts(ids: string[]) {
  // content/products/*.md is the source of truth when it has the product.
  const fromContent = ids.map((id) => getProduct(id));
  if (fromContent.every(Boolean)) {
    return fromContent.map((p) => ({ id: p!.id, name: p!.name, cents: Math.round(p!.price * 100) }));
  }

  let catalog: Product[];
  try {
    catalog = await fetchCatalog();
  } catch (error) {
    if (!process.env.STRIPE_SECRET_KEY?.startsWith("sk_test_")) throw error;
    catalog = fallbackProductsData;
  }

  return ids.map((id) => {
    const product = catalog.find((p) => p.id === id);
    if (!product) throw new Error(`Unknown product: ${id}`);
    const cents = Math.round(Number(product.price) * 100);
    if (!Number.isFinite(cents) || cents <= 0) {
      throw new Error(`Product ${id} has no valid price`);
    }
    return { id: product.id, name: product.name, cents };
  });
}

export function isEmail(value: unknown): value is string {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
