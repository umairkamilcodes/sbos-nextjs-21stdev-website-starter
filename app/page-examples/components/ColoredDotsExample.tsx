import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * ColoredDotsExample - Component showcasing a colored dot background pattern
 */
export function ColoredDotsExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="dot"
          dotSize={1.2}
          dotSpacing={20}
          color="rgba(220, 38, 38, 0.5)"
          darkColor="rgba(220, 38, 38, 0.7)"
          withMask={true}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">Colored Dots</h1>
        <p className="text-lg">Red-tinted dots for a colorful effect</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="dot"
  dotSize={1.2}
  dotSpacing={20}
  color="rgba(220, 38, 38, 0.5)"
  darkColor="rgba(220, 38, 38, 0.7)"
  withMask={true}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
