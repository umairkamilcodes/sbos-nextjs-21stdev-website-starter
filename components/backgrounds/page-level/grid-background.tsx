import React from "react";
import { PageBackground } from "../base/page-background";
import { generateGridPattern, generateDiagonalGridPattern } from "../base/pattern-generators";

export type GridOrientation = "standard" | "diagonal";

interface GridBackgroundProps {
  orientation?: GridOrientation;
  gridSize?: number;
  lineThickness?: number;
  gridColor?: string;
  darkGridColor?: string;
  withMask?: boolean;
  className?: string;
  position?: "fixed" | "absolute";
}

/**
 * GridBackground - A server-rendered grid pattern background
 * 
 * Supports both standard (horizontal/vertical) and diagonal grid orientations.
 * Uses the reusable PageBackground component with appropriate grid pattern styles.
 * Default to fixed positioning for full-page backgrounds.
 */
export function GridBackground({
  orientation = "standard",
  gridSize = orientation === "diagonal" ? 60 : 40,
  lineThickness = orientation === "diagonal" ? 1 : 1.5,
  gridColor = "rgba(212, 212, 212, 0.5)",
  darkGridColor = "rgba(100, 100, 100, 0.5)",
  withMask = true,
  className = "",
  position = "fixed"
}: GridBackgroundProps) {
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
      position={position}
    />
  );
}
