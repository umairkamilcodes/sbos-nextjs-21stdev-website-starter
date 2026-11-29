"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Heading } from "@/components/ui/heading";

// Define the type for a single review
type Review = {
  id: string | number;
  name: string;
  affiliation: string;
  quote: string;
  imageSrc: string;
  thumbnailSrc: string;
};

// Define the props for the slider component
interface CaseStudyTestimonialSliderProps {
  reviews: Review[];
  /** Optional class name for the container */
  className?: string;
}

/**
 * A reusable, animated testimonial slider component.
 * It uses framer-motion for animations and is styled with
 * shadcn/ui theme variables and architectural design patterns.
 */
export const CaseStudyTestimonialSlider = ({
  reviews,
  className,
}: CaseStudyTestimonialSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const activeReview = reviews[currentIndex];

  const handleThumbnailClick = (index: number) => {
    setDirection(index > currentIndex ? "right" : "left");
    setCurrentIndex(index);
  };

  // Get the next review for the navigation thumbnail
  const getNextReviews = () => {
    const next1 = (currentIndex + 1) % reviews.length;
    return [{ review: reviews[next1], index: next1 }];
  };

  const nextReviews = getNextReviews();

  // Animation variants for the main image
  const imageVariants = {
    enter: (direction: "left" | "right") => ({
      y: direction === "right" ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { y: 0, opacity: 1 },
    exit: (direction: "left" | "right") => ({
      y: direction === "right" ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  // Animation variants for the text content
  const textVariants = {
    enter: (direction: "left" | "right") => ({
      x: direction === "right" ? 50 : -50,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (direction: "left" | "right") => ({
      x: direction === "right" ? -50 : 50,
      opacity: 0,
    }),
  };

  return (
    <div className={cn("group relative", className)}>
      {/* Main content container */}
      <div className="relative w-full overflow-hidden p-6 md:p-10 lg:p-12">
        {/* Corner accents */}
        <div className="pointer-events-none absolute left-4 top-4 z-10 h-8 w-px bg-primary/80" />
        <div className="pointer-events-none absolute left-4 top-4 z-10 h-px w-8 bg-primary/80" />
        <div className="pointer-events-none absolute bottom-4 right-4 z-10 h-8 w-px bg-primary/80" />
        <div className="pointer-events-none absolute bottom-4 right-4 z-10 h-px w-8 bg-primary/80" />

        <div className="grid h-full grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* === Left Column: Main Image === */}
          <div className="order-1 flex flex-col">
            {/* Main Image */}
            <div className="relative h-[400px] md:h-[480px] lg:h-[520px]">
              <AnimatePresence initial={false} custom={direction}>
                <motion.img
                  key={currentIndex}
                  src={activeReview.imageSrc}
                  alt={activeReview.name}
                  custom={direction}
                  variants={imageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* === Right Column: Text and Next Image Navigation === */}
          <div className="order-2 flex flex-col justify-between">
            {/* Text Content */}
            <div className="relative overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={textVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6 md:space-y-8"
                >
                  <div className="space-y-2 md:space-y-3">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground md:text-base">
                      {activeReview.affiliation}
                    </p>
                    <Heading level="h3">
                      {activeReview.name}
                    </Heading>
                  </div>

                  <blockquote className="text-2xl font-medium leading-snug tracking-tight md:text-3xl lg:text-4xl">
                    "{activeReview.quote}"
                  </blockquote>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom row: Pagination on left, Next Images on right */}
            <div className="mt-8 flex items-end justify-between md:mt-12">
              {/* Pagination */}
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg tracking-wider text-muted-foreground md:text-xl lg:text-2xl">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(reviews.length).padStart(2, "0")}
                </span>
                <div className="h-px w-8 bg-muted-foreground/50" />
              </div>

              {/* Next Image Navigation */}
              <div className="flex items-end gap-4">
                {nextReviews.map(({ review, index }) => (
                  <button
                    key={review.id}
                    onClick={() => handleThumbnailClick(index)}
                    className="relative h-28 w-20 overflow-hidden focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background md:h-32 md:w-24 lg:h-36 lg:w-28"
                    aria-label={`View review from ${review.name}`}
                  >
                    <img
                      src={review.thumbnailSrc}
                      alt={review.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
