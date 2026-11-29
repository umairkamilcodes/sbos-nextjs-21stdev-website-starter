"use client";

import { useEffect, useState } from "react";
import { fallbackProductsData, type Product } from "@/data/products-data";

/** Display-only product lookup from /api/products, with the demo catalogue as fallback. */
export function useCheckoutProducts() {
  const [products, setProducts] = useState<Product[] | null>(null);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.success && d.products?.length ? d.products : fallbackProductsData))
      .catch(() => setProducts(fallbackProductsData));
  }, []);

  const find = (id?: string) => {
    const p = products?.find((item) => item.id === id);
    return p ? { id: p.id, name: p.name, price: Number(p.price), description: p.description } : undefined;
  };

  return { loading: products === null, find };
}
