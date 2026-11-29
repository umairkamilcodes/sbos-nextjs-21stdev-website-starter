"use client";

import { BackgroundPattern } from "@/components/backgrounds";

/**
 * Site-wide page background. Change PATTERN to shift the whole site's
 * backdrop — every value below is a preset; see /page-examples for a live
 * gallery of variations and the full prop reference.
 */
const PATTERN: "grid" | "diagonal-grid" | "dot" | "none" = "dot";

export default function PageBackgroundWrapper() {
  switch (PATTERN) {
    case "grid":
      return (
        <BackgroundPattern
          patternType="grid"
          gridOrientation="standard"
          gridSize={40}
          lineThickness={1.5}
          color="rgba(212, 212, 212, 0.5)"
          darkColor="rgba(100, 100, 100, 0.5)"
          withMask={true}
        />
      );
    case "diagonal-grid":
      return (
        <BackgroundPattern
          patternType="grid"
          gridOrientation="diagonal"
          gridSize={60}
          lineThickness={1}
          color="rgba(212, 212, 212, 0.5)"
          darkColor="rgba(100, 100, 100, 0.5)"
          withMask={true}
        />
      );
    case "dot":
      return (
        <BackgroundPattern
          patternType="dot"
          dotSize={0.8}
          dotSpacing={10}
          color="rgba(212, 212, 212, 0.7)"
          darkColor="rgba(100, 100, 100, 0.7)"
          withMask={true}
        />
      );
    default:
      return null;
  }
}
