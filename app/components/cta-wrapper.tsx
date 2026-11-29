"use client";

import { CallToAction } from "@/components/ui/cta-3";

export default function CtaWrapper() {
  return (
    <div className="py-16">
      <CallToAction
        title="Your website, agents, analytics and CRM — one Second Brain Operating system."
        description="Start today for just $36!"
        primaryLabel="Get Started"
        primaryHref="/sections"
        secondaryLabel="See Components"
        secondaryHref="/sections"
      />
    </div>
  );
}
