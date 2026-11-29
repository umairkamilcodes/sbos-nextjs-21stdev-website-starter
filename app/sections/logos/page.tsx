import LogoCloudWrapper from "@/app/components/logo-cloud-wrapper";
import BrandScrollerWrapper from "@/app/components/brand-scroller-wrapper";
import IntegrationsSliderWrapper from "@/app/components/integrations-slider-wrapper";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Icons & Logo Scrollers",
  description: "Logo clouds, brand marquees and orbiting integration sliders.",
};

export default function LogosSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Icons &amp; Logo Scrollers
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Trust strips and integration displays — static clouds, infinite
          marquees, and animated sliders.
        </p>
      </div>

      <SectionLabel>Logo Cloud</SectionLabel>
      <LogoCloudWrapper />

      <SectionLabel>Brand Scroller (marquee)</SectionLabel>
      <BrandScrollerWrapper />

      <SectionLabel>Integrations Slider</SectionLabel>
      <IntegrationsSliderWrapper />
    </main>
  );
}
