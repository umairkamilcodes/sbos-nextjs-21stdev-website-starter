import LogoCloudWrapper from "@/app/components/logo-cloud-wrapper";
import BrandScrollerWrapper from "@/app/components/brand-scroller-wrapper";
import StaticPillsWrapper from "@/app/components/static-pills-wrapper";
import UpgradeBannerWrapper from "@/app/components/upgrade-banner-wrapper";
import TestimonialsColumnsWrapper from "@/app/components/testimonials-columns-wrapper";
import TestimonialSliderWrapper from "@/app/components/testimonial-slider-wrapper";
import { BoxlyPricingWrapper, SinglePricingWrapper } from "@/app/components/pricing-wrappers";
import CtaWrapper from "@/app/components/cta-wrapper";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Marketing Sections",
  description: "Logo clouds, social proof, pricing and calls to action.",
};

// Marketing category: sections for selling — logos, social proof, pricing,
// CTAs. Thin page; every section is a wrapper from app/components.
export default function MarketingSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Marketing Sections
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Logos, social proof, pricing and calls to action — drop any of these
          into a client page via its wrapper.
        </p>
      </div>

      <SectionLabel>Logo Cloud</SectionLabel>
      <LogoCloudWrapper />

      <SectionLabel>Brand Scroller</SectionLabel>
      <BrandScrollerWrapper />

      <SectionLabel>Static Pills</SectionLabel>
      <StaticPillsWrapper />

      <SectionLabel>Upgrade Banner</SectionLabel>
      <UpgradeBannerWrapper />

      <SectionLabel>Testimonials — Scrolling Columns</SectionLabel>
      <TestimonialsColumnsWrapper />

      <SectionLabel>Testimonials — Case Study Slider</SectionLabel>
      <TestimonialSliderWrapper />

      <SectionLabel>Pricing — Tiered</SectionLabel>
      <BoxlyPricingWrapper />

      <SectionLabel>Pricing — Single Card</SectionLabel>
      <SinglePricingWrapper />

      <SectionLabel>Call to Action</SectionLabel>
      <CtaWrapper />
    </main>
  );
}
