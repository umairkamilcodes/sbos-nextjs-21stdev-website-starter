import TeamShowcaseWrapper from "@/app/components/team-showcase-wrapper";
import ProfileCarouselWrapper from "@/app/components/profile-carousel-wrapper";
import TestimonialsColumnsWrapper from "@/app/components/testimonials-columns-wrapper";
import TestimonialSliderWrapper from "@/app/components/testimonial-slider-wrapper";
import ExpandingCardsWrapper from "@/app/components/expanding-cards-wrapper";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "People, Team & Testimonials",
  description: "Team displays, profile carousels and social proof.",
};

export default function PeopleSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          People, Team &amp; Testimonials
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Ways to show the humans — team displays, profile carousels, and the
          words of happy customers.
        </p>
      </div>

      <SectionLabel>
        Team — Avatars + Carousel (live /api/employees, sortDirection=&quot;asc&quot;,
        full profile in card modal)
      </SectionLabel>
      <TeamShowcaseWrapper sortDirection="asc" calendarOnlyModal={false} />

      <SectionLabel>Profile Carousel + Modal</SectionLabel>
      <ProfileCarouselWrapper />

      <SectionLabel>Expanding Cards</SectionLabel>
      <ExpandingCardsWrapper />

      <SectionLabel>Testimonials — Scrolling Columns</SectionLabel>
      <TestimonialsColumnsWrapper />

      <SectionLabel>Testimonials — Case Study Slider</SectionLabel>
      <TestimonialSliderWrapper />
    </main>
  );
}
