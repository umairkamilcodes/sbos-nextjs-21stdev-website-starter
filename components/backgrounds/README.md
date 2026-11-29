# Page Backgrounds

A flexible, reusable system for adding professional background patterns to your Next.js application. This package provides a variety of background patterns that can be customized to match your design needs.

## Features

- 🎨 Multiple pattern types (grid with multiple orientations, dots)
- 🌗 Dark mode support built-in
- 🎯 Radial fade mask option
- 📱 Responsive and performant
- 🧩 Composable architecture
- 🔄 Easy pattern switching

## Installation

The page backgrounds system is pre-installed in this repository. No additional installation steps are required.

## Quick Start

```jsx
import { BackgroundPattern } from "@/components/page-backgrounds";

// In your component
return (
  <div className="relative min-h-screen">
    <BackgroundPattern 
      patternType="grid"
      gridOrientation="standard"
      gridSize={40}
      lineThickness={1.5}
      color="rgba(212, 212, 212, 0.5)"
      darkColor="rgba(100, 100, 100, 0.5)"
      withMask={true}
    />
    <div className="relative z-10">
      {/* Your content here */}
    </div>
  </div>
);
```

## Component Architecture

The page backgrounds system follows a modular architecture:

```
page-backgrounds/
├── base/
│   ├── page-background.tsx    # Base component for page backgrounds
│   └── pattern-generators.ts  # Pattern generation utilities
├── grid-background.tsx        # Grid pattern component (standard & diagonal)
├── dot-background.tsx         # Dot pattern component
├── background-pattern.tsx     # Unified component for all patterns
├── index.ts                   # Exports all components
└── README.md                  # Documentation
```

- **Base Components**: Handle the rendering of backgrounds with light/dark mode support
- **Pattern Generators**: Pure functions that generate CSS styles for different patterns
- **Pattern Components**: Pre-configured components for specific patterns
- **Unified Component**: A single component that can render any pattern type

## Available Patterns

### Grid Background

A grid pattern with support for both standard (horizontal/vertical) and diagonal orientations.

```jsx
import { GridBackground } from "@/components/page-backgrounds";

<GridBackground 
  orientation="standard"      // "standard" or "diagonal"
  gridSize={40}               // Size of grid cells in pixels
  lineThickness={1.5}         // Thickness of grid lines in pixels
  gridColor="rgba(212, 212, 212, 0.5)"     // Color in light mode
  darkGridColor="rgba(100, 100, 100, 0.5)" // Color in dark mode
  withMask={true}             // Enable/disable radial fade mask
  position="fixed"            // "fixed" for full page, "absolute" for contained
/>

// For diagonal grid:
<GridBackground 
  orientation="diagonal"      // Use diagonal orientation
  gridSize={60}               // Typically larger for diagonal grids
  lineThickness={1}           // Typically thinner for diagonal grids
  gridColor="rgba(212, 212, 212, 0.5)"     
  darkGridColor="rgba(100, 100, 100, 0.5)"
  withMask={true}
  position="fixed"
/>
```

### Dot Background

A pattern of evenly spaced dots.

```jsx
import { DotBackground } from "@/components/page-backgrounds";

<DotBackground 
  dotSize={1}              // Size of dots in pixels
  dotSpacing={20}          // Space between dots in pixels
  dotColor="rgba(212, 212, 212, 0.8)"      // Color in light mode
  darkDotColor="rgba(100, 100, 100, 0.8)"  // Color in dark mode
  withMask={true}          // Enable/disable radial fade mask
  position="fixed"         // "fixed" for full page, "absolute" for contained
/>
```

## Unified Component

For easy pattern switching, use the unified `BackgroundPattern` component:

```jsx
import { BackgroundPattern } from "@/components/page-backgrounds";

<BackgroundPattern 
  patternType="grid"           // "grid" or "dot"
  
  // Grid params
  gridOrientation="standard"   // "standard" or "diagonal" (for grid pattern)
  gridSize={40}
  lineThickness={1.5}
  
  // Dot pattern params
  dotSize={1}
  dotSpacing={20}
  
  // Common params
  color="rgba(212, 212, 212, 0.5)"     // Color in light mode
  darkColor="rgba(100, 100, 100, 0.5)" // Color in dark mode
  withMask={true}
  position="fixed"             // "fixed" for full page, "absolute" for contained
/>
```

## Usage in Layout

For full-page backgrounds, add the component to your layout:

```jsx
// In layout.tsx
import { BackgroundPattern } from "@/components/page-backgrounds";

export default function RootLayout({ children }) {
  // You can easily switch between patterns by changing these values
  const backgroundPattern = "grid";
  const gridOrientation = "standard"; // or "diagonal"

  return (
    <div className="min-h-screen relative bg-background">
      {/* Background */}
      <BackgroundPattern 
        patternType={backgroundPattern}
        gridOrientation={gridOrientation}
        gridSize={40}
        lineThickness={1.5}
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
}
```

## Section Backgrounds

For backgrounds contained within sections, use the `position="absolute"` prop and ensure the parent has `position: relative`:

```jsx
<section className="min-h-screen relative">
  <BackgroundPattern 
    patternType="grid"
    gridOrientation="diagonal"
    gridSize={40}
    lineThickness={2}
    color="rgba(212, 212, 212, 0.8)"
    darkColor="rgba(100, 100, 100, 0.8)"
    withMask={true}
    position="absolute"
  />
  <div className="relative z-10 p-8">
    {/* Section content */}
  </div>
</section>
```

## Advanced Usage

### Creating Custom Patterns

You can use the base components directly for more customized patterns:

```jsx
import { PageBackground } from "@/components/page-backgrounds";

// Custom styles
const customLightStyles = {
  backgroundImage: `/* your custom CSS */`,
  backgroundSize: '40px 40px',
  backgroundPosition: 'center center'
};

const customDarkStyles = {
  backgroundImage: `/* your custom CSS */`,
  backgroundSize: '40px 40px',
  backgroundPosition: 'center center'
};

// Custom background component
<PageBackground
  lightModeStyles={customLightStyles}
  darkModeStyles={customDarkStyles}
  withMask={true}
  position="fixed"
/>
```

### Pattern Generators

You can use the pattern generator functions directly:

```jsx
import { generateGridPattern, generateDiagonalGridPattern } from "@/components/page-backgrounds";

// For standard grid
const { lightStyles, darkStyles } = generateGridPattern({
  gridSize: 40,
  lineThickness: 1.5,
  gridColor: "rgba(212, 212, 212, 0.5)",
  darkGridColor: "rgba(100, 100, 100, 0.5)"
});

// For diagonal grid
const { lightStyles, darkStyles } = generateDiagonalGridPattern({
  gridSize: 60,
  lineThickness: 1,
  gridColor: "rgba(212, 212, 212, 0.5)",
  darkGridColor: "rgba(100, 100, 100, 0.5)"
});

// Use these styles in your custom component
```

## Examples

For a gallery of examples, check out the [Background Examples Page](/app/page-background-examples/page.tsx) in this repository.

## License

This package is part of the internal project and follows the project's licensing.
