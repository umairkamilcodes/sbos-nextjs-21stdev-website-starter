import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { DefaultGridExample } from "./components/DefaultGridExample";
import { FineGridExample } from "./components/FineGridExample";
import { BoldGridExample } from "./components/BoldGridExample";
import { ColoredGridExample } from "./components/ColoredGridExample";
import { NoMaskGridExample } from "./components/NoMaskGridExample";
import { DiagonalGridExample } from "./components/DiagonalGridExample";
import { DefaultDotExample } from "./components/DefaultDotExample";
import { LargerDotsExample } from "./components/LargerDotsExample";
import { DenseDotsExample } from "./components/DenseDotsExample";
import { ColoredDotsExample } from "./components/ColoredDotsExample";
import { NoMaskDotsExample } from "./components/NoMaskDotsExample";

export default function BackgroundExamplesPage() {
  return (
    <div className="w-full">
      {/* Background Examples Overview */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold mb-4">
            Background Examples Gallery
          </h1>
          <p className="text-lg max-w-2xl mx-auto">
            These examples showcase the versatility of the grid and dot
            background patterns. Each can be fully customized with different
            sizes, colors, and effects.
          </p>
          <div className="mt-8 max-w-2xl mx-auto text-left">
            <h2 className="text-2xl font-bold mb-2">
              How to use in your layout
            </h2>
            <p className="mb-4">
              For full-page backgrounds, use the <code>BackgroundPattern</code>{" "}
              component in your layout:
            </p>
            <CodeExample
              code={`
// In your layout.tsx
import { BackgroundPattern } from "@/components/backgrounds/base/background-pattern";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen relative bg-background">
      {/* Background Pattern */}
      <BackgroundPattern 
        patternType="grid"  // or "dot"
        gridOrientation="standard"  // or "diagonal" for grid
        gridSize={40}  // for grid
        dotSize={1}  // for dot
        dotSpacing={20}  // for dot
        color="rgba(212, 212, 212, 0.5)"
        darkColor="rgba(100, 100, 100, 0.5)"
        withMask={true}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}`}
            />
          </div>
        </div>
      </section>

      {/* === GRID BACKGROUNDS === */}

      {/* Grid Example 1: Default Grid */}
      <DefaultGridExample />

      {/* Grid Example 2: Fine Grid */}
      <FineGridExample />

      {/* Grid Example 3: Bold Grid */}
      <BoldGridExample />

      {/* Grid Example 4: Colored Grid */}
      <ColoredGridExample />

      {/* Grid Example 5: No Mask Grid */}
      <NoMaskGridExample />

      {/* Grid Example 6: Diagonal Grid */}
      <DiagonalGridExample />

      {/* === DOT BACKGROUNDS === */}

      {/* Dot Example 1: Default Dots */}
      <DefaultDotExample />

      {/* Dot Example 2: Larger Dots */}
      <LargerDotsExample />

      {/* Dot Example 3: Dense Dots */}
      <DenseDotsExample />

      {/* Dot Example 4: Colored Dots */}
      <ColoredDotsExample />

      {/* Dot Example 5: No Mask Dots */}
      <NoMaskDotsExample />
    </div>
  );
}
