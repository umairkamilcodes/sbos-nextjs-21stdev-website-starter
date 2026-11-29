import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * BoldGridExample - Component showcasing a bold grid background pattern
 */
export function BoldGridExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="grid"
          gridOrientation="standard"
          gridSize={60}
          lineThickness={3}
          color="rgba(212, 212, 212, 0.7)"
          darkColor="rgba(100, 100, 100, 0.7)"
          withMask={true}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">Bold Grid</h1>
        <p className="text-lg">Larger grid with thicker, more prominent lines</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="grid"
  gridOrientation="standard"
  gridSize={60}
  lineThickness={3}
  color="rgba(212, 212, 212, 0.7)"
  darkColor="rgba(100, 100, 100, 0.7)"
  withMask={true}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
