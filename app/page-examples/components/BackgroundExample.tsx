/**
 * CONCEPTUAL REFERENCE COMPONENT
 * 
 * This is a reference implementation of how a reusable background example component
 * could be structured. For the actual implementation, we will create standalone
 * components for each example without importing this component.
 */
import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";
import type { GridOrientation } from "@/components/backgrounds";

interface BackgroundExampleProps {
  title: string;
  description: string;
  patternType: "grid" | "dot";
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
  // The code to display as an example
  codeExample: string;
}

/**
 * BackgroundExample - A reusable component for displaying background pattern examples
 * 
 * This component manages the layout for a single background pattern example,
 * including the title, description, background pattern itself, and code example.
 */
export function BackgroundExample({
  title,
  description,
  patternType,
  gridOrientation = "standard",
  gridSize,
  lineThickness,
  dotSize,
  dotSpacing,
  color = "rgba(212, 212, 212, 0.5)",
  darkColor = "rgba(100, 100, 100, 0.5)",
  withMask = true,
  codeExample
}: BackgroundExampleProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType={patternType}
          gridOrientation={gridOrientation}
          gridSize={gridSize}
          lineThickness={lineThickness}
          dotSize={dotSize}
          dotSpacing={dotSpacing}
          color={color}
          darkColor={darkColor}
          withMask={withMask}
          position="absolute"
        />
      </div>
      
      {/* Content (Title, Description, Code Example) */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        <p className="text-lg">{description}</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample code={codeExample} />
        </div>
      </div>
    </section>
  );
}
