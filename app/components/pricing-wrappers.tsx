"use client";

// Both pricing components ship with hardcoded content (21st.dev blocks).
// Content edits happen in the component files; these wrappers own placement
// and spacing only. Extract props later if per-page variation is needed.
import PricingSection from "@/components/ui/boxly-pricing-1";
import { Pricing as SinglePricingCard } from "@/components/ui/single-pricing-card-1";

export function BoxlyPricingWrapper() {
  return <PricingSection />;
}

export function SinglePricingWrapper() {
  return <SinglePricingCard />;
}
