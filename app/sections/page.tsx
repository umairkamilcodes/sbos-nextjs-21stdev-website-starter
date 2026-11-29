import { Suspense } from "react";
import HeroChatDemoWrapper from "@/app/components/hero-chat-demo-wrapper";
import StatsIntegrationsWrapper from "@/app/components/stats-integrations-wrapper";
import StatsBandWrapper from "@/app/components/stats-band-wrapper";
import LogoCloudWrapper from "@/app/components/logo-cloud-wrapper";
import TestimonialSliderWrapper from "@/app/components/testimonial-slider-wrapper";
import StaticPillsWrapper from "@/app/components/static-pills-wrapper";
import CtaWrapper from "@/app/components/cta-wrapper";
import StoryNarratorWrapper from "@/app/components/story-narrator-wrapper";
import CarouselShowcase from "@/app/components/profile-carousel-wrapper";
import ChatkitCalendarWrapper from "@/app/components/chatkit-calendar-wrapper";
import FeatureBentoWrapper from "@/app/components/feature-bento-wrapper";
import { BoxlyPricingWrapper } from "@/app/components/pricing-wrappers";
import TimelineWrapper from "@/app/components/timeline-wrapper";
import TestimonialsColumnsWrapper from "@/app/components/testimonials-columns-wrapper";
import ArticleCardsWrapper from "@/app/components/article-cards-wrapper";
import IntegrationCardsWrapper from "@/app/components/integration-cards-wrapper";
import IntegrationConnectionsWrapper from "@/app/components/integration-connections-wrapper";
import BrandScrollerWrapper from "@/app/components/brand-scroller-wrapper";
import FeaturesMapWrapper from "@/app/components/features-map-wrapper";
import ProductBoxWrapper from "@/app/components/product-box-wrapper";
import { SinglePricingWrapper } from "@/app/components/pricing-wrappers";
import EmailCaptureShowcaseWrapper from "@/app/sections/forms/components/email-capture-showcase-wrapper";
import LogsTableWrapper from "@/app/sections/forms/components/logs-table-wrapper";
import ShadcnChartsWrapper from "@/app/sections/forms/components/shadcn-charts-wrapper";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Sections",
  description:
    "Complete page sections composed from the category wrappers — copy a block, get a section.",
};

// The /sections index is the composition layer: while each category page
// (/sections/marketing, /sections/people, ...) catalogs wrappers one by one,
// this page shows how wrappers combine into finished, drop-in page sections.
// A section is just a <section> element stacking 1–3 wrappers — no new
// components, no new wrappers.
//
// The page itself is full-bleed: most wrappers own their max-width, so the
// frame only constrains children when `constrained` is set (wrappers that
// were built for an already-contained page, e.g. pricing, charts, logs).

function SectionFrame({
  name,
  recipe,
  constrained = false,
  children,
}: {
  name: string;
  recipe: string;
  constrained?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-24 first:mt-0">
      <div className="mx-auto mb-8 w-full max-w-7xl px-4 md:px-8">
        <span className="font-mono text-xs tracking-[0.15em] uppercase text-primary">
          {name}
        </span>
        <p className="mt-1 text-sm text-muted-foreground">{recipe}</p>
        <div className="mt-3 h-px w-full bg-border" />
      </div>
      {constrained ? (
        <div className="mx-auto w-full max-w-7xl px-4 md:px-8">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}

export default function SectionsIndexPage() {
  return (
    <main className="w-full pt-24 pb-32">
      <div className="mx-auto mb-20 max-w-7xl px-4 text-center md:px-8">
        <Heading level="h1" className="mb-3">
          Sections
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Finished sections composed from the category wrappers. Each block
          below is a recipe: which wrappers it stacks and in what order —
          copy the block into a client page and it works as-is.
        </p>
      </div>

      <SectionFrame
        name="Wired Hero + Team Chat (from home)"
        recipe="HeroChatDemoWrapper alone — headline, email capture, live employees API, ChatKit proxy and team carousel in one wired section. Needs a Suspense boundary (useSearchParams)."
      >
        <Suspense fallback={null}>
          <HeroChatDemoWrapper />
        </Suspense>
      </SectionFrame>

      <SectionFrame
        name="Stats + Integrations Story (from home)"
        recipe="StatsIntegrationsWrapper — a composite wrapper: stats grid beside the integrations slider, then StoryNarrator, then the integration-connections diagram. One import, three visual sections."
      >
        <StatsIntegrationsWrapper />
      </SectionFrame>

      <SectionFrame
        name="Stats Band (from home)"
        recipe="StatsBandWrapper alone — a thin proof strip to separate any two heavier sections."
      >
        <StatsBandWrapper />
      </SectionFrame>

      <SectionFrame
        name="Trust & Social Proof"
        recipe="StatsBandWrapper + LogoCloudWrapper + TestimonialSliderWrapper — numbers first, logos second, a named human closing the argument."
      >
        <StatsBandWrapper />
        <LogoCloudWrapper />
        <TestimonialSliderWrapper />
      </SectionFrame>

      <SectionFrame
        name="Problem → Action"
        recipe="StaticPillsWrapper + CtaWrapper — name the daily pains, then offer the exit. A two-wrapper close for the bottom of any landing page."
      >
        <StaticPillsWrapper />
        <CtaWrapper />
      </SectionFrame>

      <SectionFrame
        name="Story (single wrapper as a full section)"
        recipe="StoryNarratorWrapper alone — some wrappers already carry a complete narrative arc and need no companions."
      >
        <StoryNarratorWrapper variant="alt" />
      </SectionFrame>

      <SectionFrame
        name="Team + Booking"
        recipe="CarouselShowcase (profile carousel + EmployeeModal) + ChatkitCalendarWrapper — meet the team, then book with them, one scroll apart."
        constrained
      >
        <CarouselShowcase />
        <div className="mt-16">
          <ChatkitCalendarWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Product Launch"
        recipe="FeatureBentoWrapper + BoxlyPricingWrapper + CtaWrapper — show the capabilities, price them, ask for the sale. A full offer page in three imports."
        constrained
      >
        <FeatureBentoWrapper />
        <div className="mt-16">
          <BoxlyPricingWrapper />
        </div>
        <CtaWrapper />
      </SectionFrame>

      <SectionFrame
        name="How We Work"
        recipe="TimelineWrapper + TestimonialsColumnsWrapper — walk the process step by step, then let clients vouch for how it went."
        constrained
      >
        <TimelineWrapper />
        <div className="mt-16">
          <TestimonialsColumnsWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Live Operations"
        recipe="ShadcnChartsWrapper + LogsTableWrapper — the dashboard strip: charts up top, raw service logs beneath. Proof the system is actually running."
        constrained
      >
        <ShadcnChartsWrapper />
        <div className="mt-16">
          <LogsTableWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Ecosystem"
        recipe="IntegrationConnectionsWrapper + IntegrationCardsWrapper + BrandScrollerWrapper — the architecture diagram makes the claim, the cards detail it, the scroller multiplies it. Three zoom levels of the same message: we plug into everything."
        constrained
      >
        <IntegrationConnectionsWrapper />
        <div className="mt-16">
          <IntegrationCardsWrapper />
        </div>
        <div className="mt-16">
          <BrandScrollerWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Single Offer Spotlight"
        recipe="ProductBoxWrapper + SinglePricingWrapper side by side — when you sell exactly one thing: the 3D product box makes it tangible, the single-tier card names the price. No grid, no choices, no friction."
        constrained
      >
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ProductBoxWrapper />
          <SinglePricingWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Editorial → Capture"
        recipe="ArticleCardsWrapper + EmailCaptureShowcaseWrapper — give value first (articles), then ask for the email. The classic content-marketing loop as two imports."
        constrained
      >
        <ArticleCardsWrapper />
        <div className="mt-16">
          <EmailCaptureShowcaseWrapper />
        </div>
      </SectionFrame>

      <SectionFrame
        name="Reach"
        recipe="FeaturesMapWrapper + StatsBandWrapper — the map shows where, the stat band shows how much. A geography-and-scale closer for about pages."
        constrained
      >
        <FeaturesMapWrapper />
        <StatsBandWrapper />
      </SectionFrame>
    </main>
  );
}
