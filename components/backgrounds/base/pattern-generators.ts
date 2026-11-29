import React from "react";

// Types for pattern parameters
export interface GridPatternParams {
  gridSize: number;
  lineThickness: number;
  gridColor: string;
  darkGridColor: string;
}

export interface DotPatternParams {
  dotSize: number;
  dotSpacing: number;
  dotColor: string;
  darkDotColor: string;
}

/**
 * Generates styles for a standard grid pattern with horizontal and vertical lines
 */
export function generateGridPattern({
  gridSize,
  lineThickness,
  gridColor,
  darkGridColor
}: GridPatternParams): {
  lightStyles: React.CSSProperties;
  darkStyles: React.CSSProperties;
} {
  return {
    lightStyles: {
      backgroundImage: `
        linear-gradient(to right, ${gridColor} ${lineThickness}px, transparent ${lineThickness}px),
        linear-gradient(to bottom, ${gridColor} ${lineThickness}px, transparent ${lineThickness}px)
      `,
      backgroundSize: `${gridSize}px ${gridSize}px`,
      backgroundPosition: 'center center'
    },
    darkStyles: {
      backgroundImage: `
        linear-gradient(to right, ${darkGridColor} ${lineThickness}px, transparent ${lineThickness}px),
        linear-gradient(to bottom, ${darkGridColor} ${lineThickness}px, transparent ${lineThickness}px)
      `,
      backgroundSize: `${gridSize}px ${gridSize}px`,
      backgroundPosition: 'center center'
    }
  };
}

/**
 * Generates styles for a diagonal grid pattern with lines at 45 and 135 degrees
 */
export function generateDiagonalGridPattern({
  gridSize,
  lineThickness,
  gridColor,
  darkGridColor
}: GridPatternParams): {
  lightStyles: React.CSSProperties;
  darkStyles: React.CSSProperties;
} {
  return {
    lightStyles: {
      backgroundImage: `
        linear-gradient(45deg, ${gridColor} ${lineThickness}px, transparent ${lineThickness}px),
        linear-gradient(135deg, ${gridColor} ${lineThickness}px, transparent ${lineThickness}px)
      `,
      backgroundSize: `${gridSize}px ${gridSize}px`,
      backgroundPosition: 'center center'
    },
    darkStyles: {
      backgroundImage: `
        linear-gradient(45deg, ${darkGridColor} ${lineThickness}px, transparent ${lineThickness}px),
        linear-gradient(135deg, ${darkGridColor} ${lineThickness}px, transparent ${lineThickness}px)
      `,
      backgroundSize: `${gridSize}px ${gridSize}px`, 
      backgroundPosition: 'center center'
    }
  };
}

/**
 * Generates styles for a dot pattern
 */
export function generateDotPattern({
  dotSize,
  dotSpacing,
  dotColor,
  darkDotColor
}: DotPatternParams): {
  lightStyles: React.CSSProperties;
  darkStyles: React.CSSProperties;
} {
  return {
    lightStyles: {
      backgroundImage: `radial-gradient(${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
      backgroundSize: `${dotSpacing}px ${dotSpacing}px`,
      backgroundPosition: 'center center'
    },
    darkStyles: {
      backgroundImage: `radial-gradient(${darkDotColor} ${dotSize}px, transparent ${dotSize}px)`,
      backgroundSize: `${dotSpacing}px ${dotSpacing}px`,
      backgroundPosition: 'center center'
    }
  };
}
