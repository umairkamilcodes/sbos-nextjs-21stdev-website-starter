import TimelineWrapper from "@/app/components/timeline-wrapper";
import StackingCardsWrapper from "@/app/components/stacking-cards-wrapper";
import IntegrationConnectionsWrapper from "@/app/components/integration-connections-wrapper";
import TestimonialSliderWrapper from "@/app/components/testimonial-slider-wrapper";
import StoryNarratorWrapper from "@/app/components/story-narrator-wrapper";
import SectionLabel from "@/app/components/section-label";
import { FaqsSection } from "@/components/blocks/faqs";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Process Sections",
  description: "Timelines, stacking steps, flow diagrams, case studies and FAQs.",
};

export default function ProcessSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Process Sections
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explain how it works — timelines, step-by-step stacking cards, flow
          diagrams, case studies and FAQs.
        </p>
      </div>

      <SectionLabel>Timeline</SectionLabel>
      <TimelineWrapper />

      <SectionLabel>Stacking Cards (scroll)</SectionLabel>
      <StackingCardsWrapper />

      <SectionLabel>Flow Diagram</SectionLabel>
      <IntegrationConnectionsWrapper />

      <SectionLabel>Story Narrator — Side by Side</SectionLabel>
      <StoryNarratorWrapper />

      <SectionLabel>Story Narrator — Stacked</SectionLabel>
      <StoryNarratorWrapper variant="alt" />

      <SectionLabel>Case Studies</SectionLabel>
      <TestimonialSliderWrapper />

      <SectionLabel>FAQs</SectionLabel>
      <FaqsSection />
    </main>
  );
}
