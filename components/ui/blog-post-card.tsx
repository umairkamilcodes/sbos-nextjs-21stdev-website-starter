"use client";

import { useState, useMemo } from "react";
import Image from "next/image";

export interface ArticleCardProps {
  headline: string;
  cover?: string;
  publishedAt?: Date;
  authorName?: string;
  authorAvatar?: string;
  /** Small label above the image, e.g. "Part 3 of 16" */
  badge?: string;
  /** Wider layout with a taller cover, for a highlighted entry */
  featured?: boolean;
  /** Category / campaign label shown above the title */
  category?: string;
  /** One meta line under the title, e.g. "Issue #3 · Nov 11, 2026 · 5 min read" (replaces the author row) */
  meta?: string;
}

// Date -> "Aug 15, 2025" (localized but concise)
export function formatPostDate(date: Date): string {
  if (!date) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Get initials from name
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// Shared cubic bezier timing for all transitions
const cubicBezierTiming = "cubic-bezier(0.16, 1, 0.3, 1)";

export const ArticleCard: React.FC<ArticleCardProps> = ({
  cover,
  headline,
  publishedAt,
  authorName,
  authorAvatar,
  badge,
  featured = false,
  category,
  meta,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Memoize style objects to prevent recreation on every render
  const cardStyle = useMemo(() => ({
    transform: isHovered ? "translateY(-4px)" : "translateY(0)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const frameStyle = useMemo(() => ({
    borderColor: isHovered ? "hsl(var(--foreground) / 0.15)" : "transparent",
    transform: isHovered ? "scale(1.01)" : "scale(1)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const shadowStyle = useMemo(() => ({
    boxShadow: isHovered ? "0 24px 64px hsl(var(--foreground) / 0.1)" : "0 0 0 transparent",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  // Headline covers (/covers/<slug>.png: headline left, portrait right) have a headline-only
  // crop in /covers/card/ for cards, so the face never shows at any card width.
  const cardCover = cover?.startsWith("/covers/") && !cover.startsWith("/covers/card/")
    ? cover.replace("/covers/", "/covers/card/")
    : cover;
  const imageScaleStyle = useMemo(() => ({
    transform: isHovered ? "scale(1.03)" : "scale(1)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const overlayStyle = useMemo(() => ({
    opacity: isHovered ? 1 : 0,
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  const titleStyle = useMemo(() => ({
    transform: isHovered ? "translateY(-2px)" : "translateY(0)",
    transitionTimingFunction: cubicBezierTiming,
  }), [isHovered]);

  // Corner accent styles with staggered delays
  const cornerAccentStyles = useMemo(() => ({
    topLeft: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "top" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "50ms",
    },
    topLeftH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "left" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "100ms",
    },
    bottomRight: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleY(1)" : "scaleY(0)",
      transformOrigin: "bottom" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "150ms",
    },
    bottomRightH: {
      opacity: isHovered ? 1 : 0,
      transform: isHovered ? "scaleX(1)" : "scaleX(0)",
      transformOrigin: "right" as const,
      transitionTimingFunction: cubicBezierTiming,
      transitionDelay: "200ms",
    },
  }), [isHovered]);

  return (
    <div
      className={`group relative flex w-full cursor-default flex-col gap-4 rounded-md border border-border/70 bg-background p-4 transition-all duration-700 ${featured ? "max-w-none" : "max-w-sm"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={cardStyle}
    >
      {/* Frame outline */}
      <div
        className="pointer-events-none absolute -inset-2 border transition-all duration-700"
        style={frameStyle}
      />

      {/* Box shadow layer */}
      <div
        className="pointer-events-none absolute -inset-1 transition-all duration-700"
        style={shadowStyle}
      />

      {badge && (
        <div className="flex items-center gap-2">
          <div className="h-4 w-0.5 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
            {badge}
          </span>
        </div>
      )}

      {/* Image container - taller */}
      {cover && (
        <div className={`relative w-full overflow-hidden rounded-sm border border-border/70 ${featured ? "h-72 lg:h-96" : "h-72"}`}>
          <Image
            src={cardCover!}
            alt={headline}
            fill
            sizes="(max-width: 640px) 100vw, 384px"
            className="object-cover transition-all duration-1000"
            style={imageScaleStyle}
          />

          {/* Gradient overlay on hover */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent transition-opacity duration-700"
            style={overlayStyle}
          />

          {/* Corner accents */}
          <div
            className="absolute left-2 top-2 h-5 w-px bg-white/80 transition-all duration-500"
            style={cornerAccentStyles.topLeft}
          />
          <div
            className="absolute left-2 top-2 h-px w-5 bg-white/80 transition-all duration-500"
            style={cornerAccentStyles.topLeftH}
          />
          <div
            className="absolute bottom-2 right-2 h-5 w-px bg-white/80 transition-all duration-500"
            style={cornerAccentStyles.bottomRight}
          />
          <div
            className="absolute bottom-2 right-2 h-px w-5 bg-white/80 transition-all duration-500"
            style={cornerAccentStyles.bottomRightH}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex grow flex-col gap-3">
        {category && (
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">{category}</span>
        )}
        {/* Title with border accent - in place of excerpt */}
        <div className="border-l-2 border-primary bg-muted/30 p-3">
          <h2
            className="line-clamp-2 text-xl font-bold leading-tight tracking-tighter text-foreground transition-all duration-700"
            style={titleStyle}
          >
            {headline}
          </h2>
        </div>

        {meta && <p className="whitespace-pre-wrap text-xs text-muted-foreground">{meta}</p>}

        {/* Author and date footer */}
        {!meta && (authorName || publishedAt) && (
          <div className="flex items-center justify-between pt-2">
            {authorName && (
              <div className="flex items-center gap-3">
                {/* Author avatar */}
                <div className="relative h-8 w-8 overflow-hidden rounded-full">
                  {authorAvatar ? (
                    <Image
                      src={authorAvatar}
                      alt={authorName}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-primary/10">
                      <span className="text-xs font-medium text-primary">
                        {getInitials(authorName)}
                      </span>
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium text-foreground">
                  {authorName}
                </p>
              </div>
            )}

            {publishedAt && (
              <div className="flex items-center gap-2">
                <div className="h-4 w-0.5 bg-primary" />
                <p className="font-mono text-xs uppercase tracking-tight text-muted-foreground">
                  {formatPostDate(publishedAt)}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
