"use client";

import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { useEffect, useState } from "react";

import { ArticleCard } from "@/components/ui/blog-post-card";

export interface BlogPostsCarouselItem {
  id: string;
  title: string;
  href: string;
  image?: string;
  publishedAt?: Date;
}

export interface BlogPostsCarouselProps {
  items?: BlogPostsCarouselItem[];
  maxItems?: number;
  employeeName?: string;
  employeeAvatar?: string;
}

interface ApiPost {
  slug: string;
  title: string;
  cover?: string;
  date?: string;
}

/**
 * Fetches the site's own blog posts. Used when no `items` prop is supplied,
 * so employee pages and other consumers show real content rather than
 * placeholders. lib/blog reads the filesystem and cannot be imported here,
 * hence the round trip through /api/posts.
 */
function useSitePosts(enabled: boolean): BlogPostsCarouselItem[] {
  const [posts, setPosts] = useState<BlogPostsCarouselItem[]>([]);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;

    fetch("/api/posts")
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || !data?.ok) return;
        setPosts(
          (data.posts as ApiPost[]).map((post) => ({
            id: post.slug,
            title: post.title,
            href: `/${post.slug}`,
            image: post.cover,
            publishedAt: post.date ? new Date(post.date) : undefined,
          }))
        );
      })
      .catch(() => {
        // Leave the carousel empty rather than showing unrelated placeholders.
      });

    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return posts;
}

const BlogPostsCarousel = ({
  items,
  maxItems = 8,
  employeeName,
  employeeAvatar,
}: BlogPostsCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Fall back to the site's own posts when the caller supplies none.
  const sitePosts = useSitePosts(items === undefined);
  const displayItems = (items ?? sitePosts).slice(0, maxItems);

  // Posts arrive asynchronously, so clamp during render rather than in an
  // effect — the list can shrink under an index that was valid a moment ago.
  const safeIndex = Math.min(currentIndex, Math.max(0, displayItems.length - 1));

  const canScrollPrev = safeIndex > 0;
  const canScrollNext = safeIndex < displayItems.length - 1;

  const scrollPrev = () => {
    if (canScrollPrev) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const scrollNext = () => {
    if (canScrollNext) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const threshold = 50;
    if (info.offset.x > threshold && canScrollPrev) {
      scrollPrev();
    } else if (info.offset.x < -threshold && canScrollNext) {
      scrollNext();
    }
  };

  const getCardStyle = (index: number) => {
    const diff = index - safeIndex;
    const absDistance = Math.abs(diff);

    // Calculate position offset - wider spacing
    const xOffset = diff * 320;

    // Scale decreases as cards get further from center
    const scale = Math.max(0.8, 1 - absDistance * 0.1);

    // Rotation for coverflow effect
    const rotateY = diff * -15;

    // Z-index and opacity based on distance
    const zIndex = 10 - absDistance;
    const opacity = Math.max(0.5, 1 - absDistance * 0.25);

    return {
      x: xOffset,
      scale,
      rotateY,
      zIndex,
      opacity,
    };
  };

  return (
    <section
      className="pt-4 pb-8 -mx-8 lg:-mx-12 xl:-mx-[calc(50vw-50%)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="w-full">
        {/* Header with animated line */}
        <div className="mb-2 flex items-center justify-end px-8 md:mb-3 lg:px-12">
          <div className="flex items-center gap-3 md:gap-4">
            <span
              className="text-sm font-medium uppercase tracking-[0.15em] text-foreground transition-all duration-700 md:text-base"
              style={{
                letterSpacing: isHovered ? "0.2em" : "0.15em",
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              Thought Leadership{employeeName ? ` by ${employeeName}` : ""}
            </span>
            <div
              className="h-px bg-foreground transition-all duration-700"
              style={{
                width: isHovered ? 48 : 32,
                transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          </div>
        </div>

        {/* Framer Motion Carousel */}
        <div
          className="relative h-[32rem] w-full overflow-hidden"
          style={{ perspective: "1000px" }}
        >
          <motion.div
            className="flex h-full w-full items-center justify-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
            style={{ cursor: "grab" }}
            whileDrag={{ cursor: "grabbing" }}
          >
            <AnimatePresence mode="sync">
              {displayItems.map((item, index) => {
                const styles = getCardStyle(index);
                const isVisible = Math.abs(index - safeIndex) <= 2;

                if (!isVisible) return null;

                return (
                  <motion.div
                    key={item.id}
                    className="absolute"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{
                      x: styles.x,
                      scale: styles.scale,
                      rotateY: styles.rotateY,
                      opacity: styles.opacity,
                      zIndex: styles.zIndex,
                    }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                    style={{
                      transformStyle: "preserve-3d",
                    }}
                    onClick={() => {
                      if (index !== safeIndex) {
                        setCurrentIndex(index);
                      }
                    }}
                  >
                    <a
                      href={item.href}
                      className="block"
                      onClick={(e) => {
                        if (index !== safeIndex) {
                          e.preventDefault();
                        }
                      }}
                    >
                      <ArticleCard
                        headline={item.title}
                        cover={item.image}
                        publishedAt={item.publishedAt}
                        authorName={employeeName}
                        authorAvatar={employeeAvatar}
                      />
                    </a>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Pagination dots */}
        <div className="mt-4 flex justify-center gap-2">
          {displayItems.map((_, index) => (
            <motion.button
              key={index}
              className="h-1.5 w-1.5 rounded-full"
              initial={false}
              animate={{
                backgroundColor:
                  safeIndex === index
                    ? "hsl(var(--primary))"
                    : "hsl(var(--primary) / 0.2)",
                scale: safeIndex === index ? 1.2 : 1,
              }}
              transition={{ duration: 0.2 }}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { BlogPostsCarousel };
