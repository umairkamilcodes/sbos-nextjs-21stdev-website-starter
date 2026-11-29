import React from "react";
import { PageBackground } from "@/components/backgrounds/base/page-background";
import { generateDotPattern } from "@/components/backgrounds/base/pattern-generators";

interface SectionDotBackgroundProps {
  dotSize?: number;
  dotSpacing?: number;
  dotColor?: string;
  darkDotColor?: string;
  withMask?: boolean;
  className?: string;
}

/**
 * SectionDotBackground - A version of DotBackground that uses absolute positioning
 * rather than fixed positioning, allowing it to be Section within a parent element.
 */
export function SectionDotBackground({
  dotSize = 1,
  dotSpacing = 20,
  dotColor = "rgba(212, 212, 212, 0.8)",
  darkDotColor = "rgba(100, 100, 100, 0.8)",
  withMask = true,
  className = ""
}: SectionDotBackgroundProps) {
  const { lightStyles, darkStyles } = generateDotPattern({
    dotSize,
    dotSpacing,
    dotColor,
    darkDotColor
  });

  return (
    <PageBackground
      lightModeStyles={lightStyles}
      darkModeStyles={darkStyles}
      withMask={withMask}
      className={className}
      position="absolute"
    />
  );
}
