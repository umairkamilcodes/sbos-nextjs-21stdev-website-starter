import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * ColoredGridExample - Component showcasing a colored grid background pattern
 */
export function ColoredGridExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="grid"
          gridOrientation="standard"
          gridSize={40}
          lineThickness={1.5}
          color="rgba(59, 130, 246, 0.3)"
          darkColor="rgba(59, 130, 246, 0.5)"
          withMask={true}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">Colored Grid</h1>
        <p className="text-lg">Blue-tinted grid for a colorful effect</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="grid"
  gridOrientation="standard"
  gridSize={40}
  lineThickness={1.5}
  color="rgba(59, 130, 246, 0.3)"
  darkColor="rgba(59, 130, 246, 0.5)"
  withMask={true}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
