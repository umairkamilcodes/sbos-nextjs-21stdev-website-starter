'use client';

import { useState, useCallback } from 'react';

interface UseCarouselTransitionOptions {
  /** Total number of items in the carousel */
  itemCount: number;
  /** Initial active index (default: 0) */
  initialIndex?: number;
  /** Transition duration in ms (default: 300) */
  transitionDuration?: number;
  /** Delay after transition before allowing next change (default: 50) */
  settleDelay?: number;
}

interface UseCarouselTransitionReturn {
  /** Currently active index */
  active: number;
  /** Whether a transition is currently in progress */
  isTransitioning: boolean;
  /** Navigate to a specific index */
  goTo: (index: number) => void;
  /** Navigate to the next item (wraps around) */
  next: () => void;
  /** Navigate to the previous item (wraps around) */
  prev: () => void;
}

export function useCarouselTransition({
  itemCount,
  initialIndex = 0,
  transitionDuration = 300,
  settleDelay = 50,
}: UseCarouselTransitionOptions): UseCarouselTransitionReturn {
  const [active, setActive] = useState(initialIndex);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback((index: number) => {
    if (index === active || isTransitioning || index < 0 || index >= itemCount) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setActive(index);
      setTimeout(() => setIsTransitioning(false), settleDelay);
    }, transitionDuration);
  }, [active, isTransitioning, itemCount, transitionDuration, settleDelay]);

  const next = useCallback(() => {
    const newIndex = active === itemCount - 1 ? 0 : active + 1;
    goTo(newIndex);
  }, [active, itemCount, goTo]);

  const prev = useCallback(() => {
    const newIndex = active === 0 ? itemCount - 1 : active - 1;
    goTo(newIndex);
  }, [active, itemCount, goTo]);

  return {
    active,
    isTransitioning,
    goTo,
    next,
    prev,
  };
}
