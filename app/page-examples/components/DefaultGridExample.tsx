import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * DefaultGridExample - Component showcasing the default grid background pattern
 */
export function DefaultGridExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="grid"
          gridOrientation="standard"
          gridSize={40}
          lineThickness={1.5}
          color="rgba(212, 212, 212, 0.5)"
          darkColor="rgba(100, 100, 100, 0.5)"
          withMask={true}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">Default Grid</h1>
        <p className="text-lg">Standard grid with default settings</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="grid"
  gridOrientation="standard"
  gridSize={40}
  lineThickness={1.5}
  color="rgba(212, 212, 212, 0.5)"
  darkColor="rgba(100, 100, 100, 0.5)"
  withMask={true}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
