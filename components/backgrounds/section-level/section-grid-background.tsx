import React from "react";
import { PageBackground } from "@/components/backgrounds/base/page-background";
import { generateGridPattern, generateDiagonalGridPattern } from "@/components/backgrounds/base/pattern-generators";

export type GridOrientation = "standard" | "diagonal";

interface SectionGridBackgroundProps {
  orientation?: GridOrientation;
  gridSize?: number;
  lineThickness?: number;
  gridColor?: string;
  darkGridColor?: string;
  withMask?: boolean;
  className?: string;
}

/**
 * SectionGridBackground - A version of GridBackground that uses absolute positioning
 * rather than fixed positioning, allowing it to be Section within a parent element.
 * Supports both standard (horizontal/vertical) and diagonal grid orientations.
 */
export function SectionGridBackground({
  orientation = "standard",
  gridSize = orientation === "diagonal" ? 60 : 40,
  lineThickness = orientation === "diagonal" ? 1 : 1.5,
  gridColor = "rgba(212, 212, 212, 0.5)",
  darkGridColor = "rgba(100, 100, 100, 0.5)",
  withMask = true,
  className = ""
}: SectionGridBackgroundProps) {
  // Generate the appropriate pattern styles based on orientation
  const { lightStyles, darkStyles } = orientation === "diagonal" 
    ? generateDiagonalGridPattern({
        gridSize,
        lineThickness,
        gridColor,
        darkGridColor
      })
    : generateGridPattern({
        gridSize,
        lineThickness,
        gridColor,
        darkGridColor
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
