"use client";

import { TeamCarousel } from "@/components/blocks/team-carousel";
import TeamSection from "@/components/ui/team";

export default function DisplayPage() {
  return (
    <main className="min-h-screen">
      <TeamCarousel />
      <TeamSection />
    </main>
  );
}
