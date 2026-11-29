import React, { ReactNode } from "react";

export interface PageBackgroundProps {
  lightModeStyles: React.CSSProperties;
  darkModeStyles: React.CSSProperties;
  withMask?: boolean;
  className?: string;
  children?: ReactNode;
  position?: "fixed" | "absolute";
}

/**
 * PageBackground - A reusable base component for page-level backgrounds
 * Handles light/dark mode switching and optional masking effect
 * Uses fixed positioning by default for full-page backgrounds
 */
export function PageBackground({
  lightModeStyles,
  darkModeStyles,
  withMask = true,
  className = "",
  children,
  position = "fixed"
}: PageBackgroundProps) {
  const positionClass = position === "fixed" ? "fixed" : "absolute";
  
  return (
    <>
      {/* Light mode background */}
      <div
        className={`${positionClass} inset-0 z-0 block dark:hidden ${className}`}
        style={lightModeStyles}
      />
      
      {/* Dark mode background */}
      <div
        className={`${positionClass} inset-0 z-0 hidden dark:block ${className}`}
        style={darkModeStyles}
      />
      
      {/* Optional radial gradient mask for fading effect */}
      {withMask && (
        <div className={`pointer-events-none ${positionClass} inset-0 flex items-center justify-center bg-background [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]`} />
      )}

      {/* Optional children for more complex patterns or overlays */}
      {children}
    </>
  );
}
