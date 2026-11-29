import ChatKitCalendarWrapper from "@/app/components/chatkit-calendar-wrapper";
import FeaturesMapWrapper from "@/app/components/features-map-wrapper";
import MatrixDemoWrapper from "./components/matrix-demo-wrapper";
import BorderTrailDemoWrapper from "./components/border-trail-demo-wrapper";
import FeatureBentoWrapper from "@/app/components/feature-bento-wrapper";
import VerticalVideoWrapper from "@/app/components/vertical-video-wrapper";
import ProductBoxWrapper from "@/app/components/product-box-wrapper";
import TweetCard from "@/components/ui/tweet-card";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Interactive & Media Sections",
  description: "Live chat + calendar, maps, media players and animated primitives.",
};

export default function InteractiveSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Interactive &amp; Media Sections
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Sections the visitor plays with or watches — live AI chat beside a
          booking calendar, world maps, media players and animated primitives.
        </p>
      </div>

      <SectionLabel>ChatKit + Live Calendar</SectionLabel>
      <p className="mb-6 -mt-2 text-sm text-muted-foreground">
        Chat runs through the /api/chatkit proxy; the calendar embed needs your
        public Google Calendar ID.
      </p>
      <ChatKitCalendarWrapper />

      <SectionLabel>Dotted Map + Feature Cards</SectionLabel>
      <FeaturesMapWrapper />

      <SectionLabel>Matrix (dot-matrix animations)</SectionLabel>
      <MatrixDemoWrapper />

      <SectionLabel>Border Trail</SectionLabel>
      <BorderTrailDemoWrapper />

      <SectionLabel>Feature Bento — Globe, Audio Player, Live Chat List</SectionLabel>
      <FeatureBentoWrapper />

      <SectionLabel>Vertical Video (9:16 embed)</SectionLabel>
      <VerticalVideoWrapper />

      <SectionLabel>3D Product Box</SectionLabel>
      <ProductBoxWrapper />

      <SectionLabel>Tweet Card</SectionLabel>
      <div className="flex justify-center py-6">
        <TweetCard id="1668408059125702661" className="max-w-md" />
      </div>
    </main>
  );
}
