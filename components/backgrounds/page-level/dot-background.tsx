import React from "react";
import { PageBackground } from "../base/page-background";
import { generateDotPattern } from "../base/pattern-generators";

interface DotBackgroundProps {
  dotSize?: number;
  dotSpacing?: number;
  dotColor?: string;
  darkDotColor?: string;
  withMask?: boolean;
  className?: string;
  position?: "fixed" | "absolute";
}

/**
 * DotBackground - A server-rendered dot pattern background
 * 
 * Uses the reusable PageBackground component with dot pattern styles.
 * Default to fixed positioning for full-page backgrounds.
 */
export function DotBackground({
  dotSize = 1,
  dotSpacing = 20,
  dotColor = "rgba(212, 212, 212, 0.8)",
  darkDotColor = "rgba(100, 100, 100, 0.8)",
  withMask = true,
  className = "",
  position = "fixed"
}: DotBackgroundProps) {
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
      position={position}
    />
  );
}
