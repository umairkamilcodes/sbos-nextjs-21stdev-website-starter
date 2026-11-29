// Export page-level background components
export { GridBackground, type GridOrientation } from './page-level/grid-background';
export { DotBackground } from './page-level/dot-background';

// Export section-level background components
export { SectionGridBackground } from './section-level/section-grid-background';
export { SectionDotBackground } from './section-level/section-dot-background';

// Export the unified background pattern component
export { BackgroundPattern } from './base/background-pattern';

// Export base components and utilities for advanced usage
export { PageBackground } from './base/page-background';
export {
  generateGridPattern,
  generateDiagonalGridPattern,
  generateDotPattern
} from './base/pattern-generators';
