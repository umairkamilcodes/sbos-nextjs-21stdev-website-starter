import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * LargerDotsExample - Component showcasing a larger dots background pattern
 */
export function LargerDotsExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="dot"
          dotSize={2.5}
          dotSpacing={30}
          color="rgba(212, 212, 212, 0.8)"
          darkColor="rgba(100, 100, 100, 0.8)"
          withMask={true}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">Larger Dots</h1>
        <p className="text-lg">Bigger dots with increased spacing</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="dot"
  dotSize={2.5}
  dotSpacing={30}
  color="rgba(212, 212, 212, 0.8)"
  darkColor="rgba(100, 100, 100, 0.8)"
  withMask={true}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
