"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Interface for the Carousel props
interface CarouselLayoutProps {
  cards: React.ReactNode[]; // Array of KamilCard components
  initialScroll?: number;
  gap?: number; // Gap between cards
  showControls?: boolean; // Option to show/hide arrow controls
  className?: string; // Additional classes for styling
  tiltDegree?: number; // The maximum tilt angle (new)
  applyTilt?: boolean; // Option to turn the tilt effect on/off (new)
  useMotion?: boolean; // Whether to use framer-motion for animations (new)
}

const CarouselLayout = ({
  cards,
  initialScroll = 0,
  gap = 16,
  showControls = true,
  className,
  tiltDegree = 3, // Default tilt of 3 degrees
  applyTilt = false, // Tilt is off by default
  useMotion = true, // Use framer-motion by default
}: CarouselLayoutProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check if we can scroll left or right
  const checkScrollability = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10); // Small buffer
    }
  };

  // Handle scroll left
  const handleScrollLeft = () => {
    if (carouselRef.current) {
      const scrollDistance = carouselRef.current.clientWidth / 2;
      carouselRef.current.scrollBy({ left: -scrollDistance, behavior: "smooth" });
    }
  };

  // Handle scroll right
  const handleScrollRight = () => {
    if (carouselRef.current) {
      const scrollDistance = carouselRef.current.clientWidth / 2;
      carouselRef.current.scrollBy({ left: scrollDistance, behavior: "smooth" });
    }
  };

  // Initialize scroll position and check scrollability
  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
    
    // Add window resize listener to recheck scrollability
    window.addEventListener("resize", checkScrollability);
    return () => window.removeEventListener("resize", checkScrollability);
  }, [initialScroll]);

  return (
    <div className={cn("relative w-full", className)}>
      <div
        className={cn(
          "flex w-full overflow-x-auto scroll-smooth py-5",
          "[&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
        )}
        ref={carouselRef}
        onScroll={checkScrollability}
      >
        {/* Gradient effect on the right edge */}
        <div
          className={cn(
            "absolute right-0 z-10 h-full w-[10%] pointer-events-none",
            "bg-gradient-to-l from-background to-transparent"
          )}
        />
        
        {/* Carousel cards */}
        <div
          className={cn(
            "flex flex-row justify-start",
            "pl-3 pr-[15%]" // Add padding to right to ensure last card is visible
          )}
          style={{ gap: `${gap}px` }}
        >
          {cards.map((card, index) => {
            if (applyTilt) {
              // For tilted cards using motion instead of CSS
              return (
                <motion.div
                  key={`carousel-card-tilted-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotate: index % 2 === 0 ? tiltDegree : -tiltDegree,
                    transition: {
                      duration: 0.5,
                      delay: 0.1 * index,
                      ease: "easeOut",
                    },
                  }}
                  whileHover={{ scale: 1.02 }}
                  className="flex-shrink-0"
                >
                  {card}
                </motion.div>
              );
            } else if (useMotion) {
              // Using framer-motion animation without tilt
              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: 0.1 * index,
                      ease: "easeOut",
                    },
                  }}
                  key={`carousel-card-${index}`}
                  className="flex-shrink-0"
                >
                  {card}
                </motion.div>
              );
            } else {
              // Using CSS animation without tilt
              return (
                <div
                  key={`carousel-card-${index}`}
                  className="flex-shrink-0 animate-fadeIn"
                  style={{
                    animationDelay: `${0.1 * index}s`,
                    animationFillMode: 'forwards',
                    opacity: 0,
                  }}
                >
                  {card}
                </div>
              );
            }
          })}
        </div>
      </div>
      
      {/* Navigation buttons */}
      {showControls && cards.length > 0 && (
        <div className="flex justify-end gap-2 mt-4">
          <button
            className="relative z-40 h-10 w-10 rounded-full bg-primary/80 flex items-center justify-center disabled:opacity-50 hover:bg-primary transition-colors duration-200"
            onClick={handleScrollLeft}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
          >
            <ArrowLeft className="h-6 w-6 text-primary-foreground" />
          </button>
          <button
            className="relative z-40 h-10 w-10 rounded-full bg-primary/80 flex items-center justify-center disabled:opacity-50 hover:bg-primary transition-colors duration-200"
            onClick={handleScrollRight}
            disabled={!canScrollRight}
            aria-label="Scroll right"
          >
            <ArrowRight className="h-6 w-6 text-primary-foreground" />
          </button>
        </div>
      )}

      {/* Add the fadeIn animation if it's not already defined in your global CSS */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export { CarouselLayout };
