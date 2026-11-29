import { Suspense } from "react";
import HeroChatDemoWrapper from "./components/hero-chat-demo-wrapper";
import FunnelStageLabel from "./components/funnel-stage-label";
import StoryNarratorWrapper from "./components/story-narrator-wrapper";
import CarouselShowcase from "./components/profile-carousel-wrapper";
import HumaniserVoiceWrapper from "./components/humaniser-voice-wrapper";
import FeatureBentoWrapper, { BookingCardWrapper } from "./components/feature-bento-wrapper";
import CalendlyLifecycleWrapper from "./components/calendly-lifecycle-wrapper";
import IntegrationConnectionsWrapper from "./components/integration-connections-wrapper";
import WebhookDemoWrapper from "./components/webhook-demo-wrapper";
import UpgradeBannerWrapper from "./components/upgrade-banner-wrapper";
import CtaWrapper from "./components/cta-wrapper";
import TestimonialsColumnsWrapper from "./components/testimonials-columns-wrapper";
import ShadcnChartsWrapper from "./sections/forms/components/shadcn-charts-wrapper";
import { FaqsSection } from "@/components/blocks/faqs";
import { BoxlyPricingWrapper } from "./components/pricing-wrappers";
import LiveChatWidget from "./components/live-chat-widget";
import TestimonialSliderWrapper from "./components/testimonial-slider-wrapper";
import LocalBusinessesCardsWrapper from "./components/local-businesses-cards-wrapper";

// Home = the full SBOS product lifecycle, told top to bottom:
// 1 receptionist on every channel → 2 outcome feature cards → 3 Claude Code
// operations → 4 humanising → 5 Calendly lifecycle → 6 webhooks/data →
// 7 premium website → 8 analytics. Rebuilt section by section.
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      {/* Section 1: hero — copy left, live chat right, channel scroller below */}
      <Suspense fallback={null}>
        <HeroChatDemoWrapper />
      </Suspense>

      {/* Section 2: outcomes — story slider explains the flow, then the diagram + bento */}
      <IntegrationConnectionsWrapper />
      <div className="mt-8">
        <TestimonialSliderWrapper slides="flow" wide />
      </div>
      <FeatureBentoWrapper showBooking={false} wide />
      <LocalBusinessesCardsWrapper />

      {/* Section 3: operations — Claude Code trains the agent; the catalogue */}
      <FunnelStageLabel
        step={2}
        tag="Operations"
        title="Let Claude Code Train Your AI Receptionist & Update Your Website"
        pitch="An operator agent that writes your system prompt, wires up tools, adds knowledge and tests your live receptionist — you supply the business judgement, it does the configuring."
      />
      <StoryNarratorWrapper stories="operations" />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <CarouselShowcase showHeading={false} profiles="agents" />
      </div>

      {/* Section 4: the humanising masterclass — voice first */}
      <FunnelStageLabel
        step={3}
        tag="Humanise"
        title="Get a masterclass in making your AI sound human"
        pitch="Especially on the phone. Voice choice, expressive delivery, a natural opener and the Humaniser prompt — the difference between a bot customers tolerate and one they talk to."
      />
      <HumaniserVoiceWrapper />

      {/* Section 5: the full Calendly appointment lifecycle */}
      <FunnelStageLabel
        step={4}
        tag="Appointments"
        title="Add the full appointment lifecycle, to let leads book during chats"
        pitch="Five Calendly tools give your agent hands: it checks real availability, books, finds existing appointments, reschedules and cancels — end to end, on every channel."
      />
      <CalendlyLifecycleWrapper />
      <div className="mt-8">
        <BookingCardWrapper />
      </div>

      {/* Section 6: extending tools with webhooks — live data into a table */}
      <FunnelStageLabel
        step={5}
        tag="Webhooks"
        title="Send data during chats and from your website to Google Sheets (or wherever you like)"
        pitch="When the agent captures a lead it calls Post to My Data Webhook — and the data lands wherever you point it: a Google Sheet, your own system, or the live table below."
      />
      <WebhookDemoWrapper />

      {/* Section 7: the premium website — this very template */}
      <FunnelStageLabel
        step={6}
        tag="Full system"
        title="Purchase this exact website, own the code & pay $0 for hosting until ~100k monthly visits"
        pitch="Everything above is running on this very site: the hero chat, the voice player, the booking tools, the webhook table. Deploy it as your own website, on your own domain, wired to your own agent."
      />
      <UpgradeBannerWrapper variant="popup" />
      <TestimonialsColumnsWrapper showHeading={false} />

      {/* Section 8: analytics — the numbers behind every conversation */}
      <FunnelStageLabel
        step={7}
        tag="Analytics"
        title="See how leads go from conversation to customer in a single place"
        pitch="Website analytics, lead scoring, cost per lead, response times and token usage — you always know what a customer costs to win and which channel is winning them."
      />
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <ShadcnChartsWrapper charts="bars" />
      </div>

      {/* Section 9: pricing — #pricing is the navbar CTA's anchor */}
      <div id="pricing" className="scroll-mt-20" />
      <FunnelStageLabel
        step={8}
        tag="Pricing"
        title="Start from $36 one time"
        pitch="No monthly fee. Pay-as-you-go credits that never expire. Bring your own AI key."
      />
      <BoxlyPricingWrapper />

      {/* Closing: FAQs, then the final call to action */}
      <FaqsSection />
      <CtaWrapper />

      {/* Live chat — loads after the visitor scrolls past the hero */}
      <LiveChatWidget />
    </div>
  );
}
