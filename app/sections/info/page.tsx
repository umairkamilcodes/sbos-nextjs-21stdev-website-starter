import ArticleCardsWrapper from "@/app/components/article-cards-wrapper";
import IntegrationCardsWrapper from "@/app/components/integration-cards-wrapper";
import StoryNarratorWrapper from "@/app/components/story-narrator-wrapper";
import SectionLabel from "@/app/components/section-label";
import { Heading } from "@/components/ui/heading";

export const metadata = {
  title: "Info Sections",
  description: "Articles, integration cards and story narration.",
};

export default function InfoSectionsPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 pt-24 pb-32 md:px-8">
      <div className="mb-16 text-center">
        <Heading level="h1" className="mb-3">
          Info Sections
        </Heading>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Tell the visitor more — article previews, integration grids, and
          narrated stories.
        </p>
      </div>

      <SectionLabel>Article Cards</SectionLabel>
      <ArticleCardsWrapper />

      <SectionLabel>Integration Cards</SectionLabel>
      <IntegrationCardsWrapper />

      <SectionLabel>Story Narrator — Side by Side</SectionLabel>
      <StoryNarratorWrapper />

      <SectionLabel>Story Narrator — Stacked</SectionLabel>
      <StoryNarratorWrapper variant="alt" />
    </main>
  );
}
