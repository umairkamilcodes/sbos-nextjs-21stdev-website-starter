import React from "react";
import { CodeExample } from "@/components/backgrounds/base/code-example";
import { BackgroundPattern } from "@/components/backgrounds";

/**
 * NoMaskDotsExample - Component showcasing a dot background pattern without a mask
 */
export function NoMaskDotsExample() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <BackgroundPattern
          patternType="dot"
          dotSize={1}
          dotSpacing={20}
          color="rgba(212, 212, 212, 0.8)"
          darkColor="rgba(100, 100, 100, 0.8)"
          withMask={false}
          position="absolute"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl font-bold mb-2">No Mask Dots</h1>
        <p className="text-lg">Dot pattern without the radial fade effect</p>
        <div className="mt-10 max-w-5xl mx-auto">
          <CodeExample
            code={`
<BackgroundPattern 
  patternType="dot"
  dotSize={1}
  dotSpacing={20}
  color="rgba(212, 212, 212, 0.8)"
  darkColor="rgba(100, 100, 100, 0.8)"
  withMask={false}
/>`}
          />
        </div>
      </div>
    </section>
  );
}
