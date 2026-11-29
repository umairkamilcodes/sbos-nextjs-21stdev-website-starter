"use client";

import { useEffect, useState } from "react";
import { KamilCard } from "@/components/ui/kamil-card";
import { CarouselLayout } from "@/components/layouts/16-carousel-layout";
import ProfileCard from "@/components/visual_elements/visual-element-12-profile-card";
import { EmployeeModal } from "@/components/ui/employee-modal";
import { makeDemoEmployee } from "@/app/components/demo-employee";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";
import { ArticleCard } from "@/components/ui/blog-post-card";
import StackingCards, { StackingCardItem } from "@/components/ui/stacking-cards";
import StoryNarrator from "@/components/blocks/story-narrator";
import { Skeleton } from "@/components/ui/skeleton";
import SectionLabel from "@/app/components/section-label";
import { fallbackProductsData } from "@/data/products-data";
import { FaProjectDiagram, FaWhatsapp, FaStar } from "react-icons/fa";

interface Product {
  id: string;
  name: string;
  price: number | string;
  type?: string;
  funnel_id?: string;
  funnel_name?: string;
  description?: string;
}

/**
 * Live product catalog from /api/products (listUserProducts proxy), with a
 * different display component per funnel — each doubles as a demo of how to
 * feed live product data into that component:
 *
 *   AI Receptionist Funnel → Profile carousel + canonical modal
 *   WhatsApp Sales Funnel  → Expanding cards
 *   Coaching Funnel        → Article cards
 *   Chocolate (everything else) → Stacking cards
 *
 * Imagery is display-only (unsplash), mapped by funnel + position.
 */
const FUNNEL_IMAGES: Record<string, string[]> = {
  "AI Receptionist Funnel": [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=600&h=600&fit=crop",
    "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=600&fit=crop",
  ],
  "WhatsApp Sales Funnel": [
    "https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=800&h=600&fit=crop",
  ],
  "Coaching Funnel": [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&h=500&fit=crop",
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=500&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&h=500&fit=crop",
  ],
  Chocolate: [
    "https://images.unsplash.com/photo-1511381939415-e44015466834?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1548907040-4baa42d10919?w=800&h=600&fit=crop",
    "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=800&h=600&fit=crop",
  ],
};

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop";
const STACK_COLORS = ["bg-amber-800/90", "bg-amber-900/90", "bg-stone-800/90", "bg-stone-950/90"];

const funnelImage = (funnel: string, index: number) =>
  FUNNEL_IMAGES[funnel]?.[index % (FUNNEL_IMAGES[funnel]?.length || 1)] || FALLBACK_IMAGE;

const formatPrice = (price: number | string) =>
  typeof price === "number" ? `$${price}` : String(price || "");

export default function ProductsShowcaseWrapper() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.error || "Failed to load products");
        }
        setProducts(data.products || []);
      } catch {
        // No SBOS account / endpoint to talk to: render the bundled demo
        // catalogue instead of an error box, mirroring the employee fallback.
        setProducts(fallbackProductsData);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-md bg-destructive/10 text-destructive">
        <p>Error loading products: {error}</p>
      </div>
    );
  }

  const byFunnel = (name: string) => products.filter((p) => p.funnel_name === name);
  const receptionist = byFunnel("AI Receptionist Funnel");
  const whatsapp = byFunnel("WhatsApp Sales Funnel");
  const coaching = byFunnel("Coaching Funnel");
  const known = new Set([...receptionist, ...whatsapp, ...coaching].map((p) => p.id));
  const rest = products.filter((p) => !known.has(p.id));

  // 1. Profile carousel + canonical modal
  const carouselCards = receptionist.map((product, index) => (
    <div
      key={product.id}
      className="cursor-pointer"
      onClick={() => setSelectedProduct(product)}
    >
      <KamilCard
        name={`${product.name} — ${formatPrice(product.price)}`}
        description={product.description || ""}
        background={
          <ProfileCard
            image={funnelImage("AI Receptionist Funnel", index)}
            tags={[product.type === "service" ? "Service" : "Product", formatPrice(product.price)]}
            channels={[]}
            metaData={[{ entity: "Funnel", number: index + 1, icon: FaProjectDiagram }]}
            alt={product.name}
            imageShape="square"
            imageSize="lg"
            className="w-full h-full"
          />
        }
        className="w-85 md:w-90 h-[500px]"
      />
    </div>
  ));

  // 2. Expanding cards
  const expandingItems: CardItem[] = whatsapp.map((product, index) => ({
    id: product.id,
    title: `${product.name} — ${formatPrice(product.price)}`,
    description: product.description || "",
    imgSrc: funnelImage("WhatsApp Sales Funnel", index),
    icon: <FaWhatsapp className="size-6" />,
  }));

  return (
    <div>
      {receptionist.length > 0 && (
        <>
          <SectionLabel>AI Receptionist Funnel — Profile Carousel + Modal</SectionLabel>
          <CarouselLayout cards={carouselCards} gap={28} applyTilt tiltDegree={3} />
        </>
      )}

      {whatsapp.length > 0 && (
        <>
          <SectionLabel>WhatsApp Sales Funnel — Expanding Cards</SectionLabel>
          <div className="flex justify-center">
            <ExpandingCards
              items={expandingItems}
              defaultActiveIndex={0}
              onCardClick={(id) => {
                const product = whatsapp.find((p) => p.id === id);
                if (product) setSelectedProduct(product);
              }}
            />
          </div>
        </>
      )}

      {coaching.length > 0 && (
        <>
          <SectionLabel>Coaching Funnel — Article Cards</SectionLabel>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {coaching.map((product, index) => (
              <ArticleCard
                key={product.id}
                headline={`${product.name} — ${formatPrice(product.price)}`}
                cover={funnelImage("Coaching Funnel", index)}
                authorName={product.description || undefined}
              />
            ))}
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <SectionLabel>
            {rest[0].funnel_name || "More"} — Stacking Cards
          </SectionLabel>
          <StackingCards totalCards={rest.length} className="mx-auto max-w-3xl">
            {rest.map((product, index) => (
              <StackingCardItem key={product.id} index={index} className="h-[380px]">
                <div
                  className={`${STACK_COLORS[index % STACK_COLORS.length]} text-white h-[340px] flex flex-col items-center justify-center gap-4 rounded-3xl mx-auto relative p-10 text-center`}
                >
                  <FaStar className="size-5 opacity-80" />
                  <h3 className="font-bold text-2xl sm:text-3xl">
                    {product.name} — {formatPrice(product.price)}
                  </h3>
                  <p className="max-w-md text-white/85">{product.description}</p>
                </div>
              </StackingCardItem>
            ))}
          </StackingCards>
        </>
      )}

      {receptionist.length > 0 && (
        <>
          <SectionLabel>The Upgrade Path — Story Narrator</SectionLabel>
          <div className="py-12">
            <StoryNarrator
              stories={receptionist.map((product, index) => ({
                id: index + 1,
                content: `${product.name} (${formatPrice(product.price)}) — ${product.description || ""}`,
                image: funnelImage("AI Receptionist Funnel", index),
              }))}
            />
          </div>
        </>
      )}

      {/* Canonical modal — same EmployeeModal used across People */}
      <EmployeeModal
        isOpen={selectedProduct !== null}
        onClose={() => setSelectedProduct(null)}
        employee={
          selectedProduct
            ? makeDemoEmployee({
                name: selectedProduct.name,
                bio: selectedProduct.description || "",
                job_title: `${selectedProduct.type === "service" ? "Service" : "Product"} · ${formatPrice(selectedProduct.price)}`,
                image_url: funnelImage(
                  selectedProduct.funnel_name || "",
                  Math.max(0, products.filter((p) => p.funnel_name === selectedProduct.funnel_name).findIndex((p) => p.id === selectedProduct.id))
                ),
                expertise: [selectedProduct.funnel_name || ""].filter(Boolean),
              })
            : null
        }
      />
    </div>
  );
}
