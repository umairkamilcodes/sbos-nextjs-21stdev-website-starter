"use client";

import { Stat } from "@/components/ui/stat";
import { useWindowSize } from "@/hooks/guarahooks/use-window-size";

export default function StatsBandWrapper() {
  const { width } = useWindowSize();
  const isMobile = width < 768;
  const size = isMobile ? "sm" : "lg";

  return (
    <section className="pb-6 md:pb-8 flex flex-row items-center justify-center gap-6 sm:gap-24 md:gap-32 lg:gap-40">
      <Stat value="$36" label="One-time to start" size={size} className="items-center" />
      <Stat value="$0" label="Monthly fee" size={size} className="items-center" />
      <Stat value="24/7" label="WhatsApp, IG & web" size={size} className="items-center" />
    </section>
  );
}
