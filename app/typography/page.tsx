"use client";

import { Heading } from "@/components/ui/heading";

export default function TypographyPage() {
  return (
    <div className="min-h-screen p-8 md:p-16 space-y-16">
      <section className="space-y-4">
        <Heading level="h1">Typography</Heading>
        <p className="text-xl text-foreground/60 max-w-2xl">
          A showcase of heading styles and weights available in the design system.
        </p>
      </section>

      {/* Heading Levels */}
      <section className="space-y-8">
        <Heading level="h2">Heading Levels</Heading>
        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="space-y-2">
            <Heading level="h1">Heading 1</Heading>
            <p className="text-foreground/60">
              text-5xl md:text-6xl lg:text-8xl — Use for hero sections and primary page titles.
            </p>
          </div>
          <div className="space-y-2">
            <Heading level="h2">Heading 2</Heading>
            <p className="text-foreground/60">
              text-3xl md:text-4xl lg:text-5xl — Use for major section headings.
            </p>
          </div>
          <div className="space-y-2">
            <Heading level="h3">Heading 3</Heading>
            <p className="text-foreground/60">
              text-2xl md:text-3xl — Use for subsections and card titles.
            </p>
          </div>
          <div className="space-y-2">
            <Heading level="h4">Heading 4</Heading>
            <p className="text-foreground/60">
              text-xl md:text-2xl — Use for smaller subsections and labels.
            </p>
          </div>
        </div>
      </section>

      {/* Font Weights */}
      <section className="space-y-8">
        <Heading level="h2">Font Weights</Heading>
        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="space-y-2">
            <Heading level="h2" weight="light">Light Weight</Heading>
            <p className="text-foreground/60">font-light — Elegant, minimal emphasis.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" weight="normal">Normal Weight</Heading>
            <p className="text-foreground/60">font-normal — Standard body-like weight.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" weight="medium">Medium Weight</Heading>
            <p className="text-foreground/60">font-medium — Subtle emphasis.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" weight="semibold">Semibold Weight</Heading>
            <p className="text-foreground/60">font-semibold — Moderate emphasis.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" weight="bold">Bold Weight</Heading>
            <p className="text-foreground/60">font-bold — Strong emphasis.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" weight="extrabold">Extrabold Weight (Default)</Heading>
            <p className="text-foreground/60">font-extrabold — Maximum emphasis, default for headings.</p>
          </div>
        </div>
      </section>

      {/* Color Variants */}
      <section className="space-y-8">
        <Heading level="h2">Color Variants</Heading>
        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="space-y-2">
            <Heading level="h2" variant="default">Default Variant</Heading>
            <p className="text-foreground/60">text-foreground — Standard text color.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" variant="primary">Primary Variant</Heading>
            <p className="text-foreground/60">text-primary — Brand accent color.</p>
          </div>
          <div className="space-y-2">
            <Heading level="h2" variant="muted">Muted Variant</Heading>
            <p className="text-foreground/60">text-muted-foreground — Subtle, secondary text.</p>
          </div>
        </div>
      </section>

      {/* Mixed Styles (Hero Pattern) */}
      <section className="space-y-8">
        <Heading level="h2">Mixed Styles</Heading>
        <p className="text-foreground/60 max-w-2xl">
          Combine a light base weight with bold spans for two-tone hero headings.
        </p>
        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="space-y-4">
            <Heading level="h1" weight="light">
              <span className="font-extrabold text-primary">AI employees</span>,{" "}
              <span className="font-extrabold">Zero Missed Customers</span>
            </Heading>
            <p className="text-foreground/60">
              Hero pattern: weight=&quot;light&quot; base with font-extrabold spans.
            </p>
          </div>
          <div className="space-y-4">
            <Heading level="h1" weight="light">
              <span className="font-bold text-primary">Build</span>{" "}
              <span className="font-light">something</span>{" "}
              <span className="font-bold">amazing</span>
            </Heading>
            <p className="text-foreground/60">
              Alternating weights for rhythm and emphasis.
            </p>
          </div>
        </div>
      </section>

      {/* Semantic Flexibility */}
      <section className="space-y-8">
        <Heading level="h2">Semantic Flexibility</Heading>
        <p className="text-foreground/60 max-w-2xl">
          Use the &quot;as&quot; prop to render a different HTML element while keeping the visual style.
        </p>
        <div className="space-y-6 border-l-2 border-primary/20 pl-6">
          <div className="space-y-2">
            <Heading level="h1" as="h2">Styled as H1, rendered as H2</Heading>
            <p className="text-foreground/60">
              Useful when you need H1 styling but H2 semantics for accessibility.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
