import React from "react";
import { PageBackground } from "./page-background";
import { 
  generateGridPattern, 
  generateDiagonalGridPattern, 
  generateDotPattern 
} from "./pattern-generators";
import { GridOrientation } from "../page-level/grid-background";

type PatternType = "grid" | "dot";

interface BackgroundPatternProps {
  patternType: PatternType;
  // Grid parameters
  gridOrientation?: GridOrientation;
  gridSize?: number;
  lineThickness?: number;
  // Dot pattern parameters
  dotSize?: number;
  dotSpacing?: number;
  // Common parameters
  color?: string;
  darkColor?: string;
  withMask?: boolean;
  className?: string;
  position?: "fixed" | "absolute";
}

/**
 * BackgroundPattern - A unified component for various page background patterns
 * Supports grid (with standard or diagonal orientation) and dot patterns in a single component
 * Default to fixed positioning for full-page backgrounds
 */
export function BackgroundPattern({
  patternType,
  // Grid parameters with defaults
  gridOrientation = "standard",
  gridSize = gridOrientation === "diagonal" ? 60 : 40,
  lineThickness = gridOrientation === "diagonal" ? 1 : 1.5,
  // Dot pattern parameters with defaults
  dotSize = 1,
  dotSpacing = 20,
  // Common parameters with defaults
  color = "rgba(212, 212, 212, 0.5)",
  darkColor = "rgba(100, 100, 100, 0.5)",
  withMask = true,
  className = "",
  position = "fixed"
}: BackgroundPatternProps) {
  
  // Generate the appropriate pattern styles based on the pattern type
  const getPatternStyles = () => {
    if (patternType === "grid") {
      return gridOrientation === "diagonal"
        ? generateDiagonalGridPattern({
            gridSize,
            lineThickness,
            gridColor: color,
            darkGridColor: darkColor
          })
        : generateGridPattern({
            gridSize,
            lineThickness,
            gridColor: color,
            darkGridColor: darkColor
          });
    } else if (patternType === "dot") {
      return generateDotPattern({
        dotSize,
        dotSpacing,
        dotColor: color,
        darkDotColor: darkColor
      });
    }
    
    // Default to standard grid pattern
    return generateGridPattern({
      gridSize,
      lineThickness,
      gridColor: color,
      darkGridColor: darkColor
    });
  };
  
  const { lightStyles, darkStyles } = getPatternStyles();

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
