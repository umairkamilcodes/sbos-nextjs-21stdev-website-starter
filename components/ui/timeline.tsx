"use client";
import {
  useScroll,
  useTransform,
  motion,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardAction,
} from "@/components/ui/card";
import { FeatureCard } from "@/components/ui/feature-card";
import { ArticleCard } from "@/components/ui/blog-post-card";
import { IntegrationDetailCard } from "@/components/ui/integration-detail-card";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

// Card type definitions
export interface BaseCardData {
  type: "base";
  title: string;
  description?: string;
  content?: React.ReactNode;
  footer?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export interface FeatureCardData {
  type: "feature";
  icon: React.ReactNode;
  label: string;
  title: string;
  titleMuted?: string;
  children?: React.ReactNode;
  className?: string;
}

export interface ArticleCardData {
  type: "article";
  headline: string;
  cover?: string;
  publishedAt?: Date;
  authorName?: string;
  authorAvatar?: string;
}

export interface IntegrationCardData {
  type: "integration";
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
  linkText?: string;
  className?: string;
}

export interface ExpandingCardData {
  type: "expanding";
  items: CardItem[];
  defaultActiveIndex?: number;
  onCardClick?: (id: string | number) => void;
  className?: string;
}

export type TimelineCardData =
  | BaseCardData
  | FeatureCardData
  | ArticleCardData
  | IntegrationCardData
  | ExpandingCardData;

export interface TimelineEntry {
  title: string;
  card: TimelineCardData;
}

export interface TimelineProps {
  data: TimelineEntry[];
  header?: {
    title: string;
    description?: string;
  };
  className?: string;
}

// Render the appropriate card based on type
function renderCard(card: TimelineCardData): React.ReactNode {
  switch (card.type) {
    case "base":
      return (
        <Card className={card.className}>
          <CardHeader>
            <CardTitle>{card.title}</CardTitle>
            {card.description && (
              <CardDescription>{card.description}</CardDescription>
            )}
            {card.action && <CardAction>{card.action}</CardAction>}
          </CardHeader>
          {card.content && <CardContent>{card.content}</CardContent>}
          {card.footer && <CardFooter>{card.footer}</CardFooter>}
        </Card>
      );

    case "feature":
      return (
        <div className={cn("rounded-xl border bg-card", card.className)}>
          <FeatureCard
            icon={card.icon}
            label={card.label}
            title={card.title}
            titleMuted={card.titleMuted}
          >
            {card.children}
          </FeatureCard>
        </div>
      );

    case "article":
      return (
        <ArticleCard
          headline={card.headline}
          cover={card.cover}
          publishedAt={card.publishedAt}
          authorName={card.authorName}
          authorAvatar={card.authorAvatar}
        />
      );

    case "integration":
      return (
        <IntegrationDetailCard
          icon={card.icon}
          title={card.title}
          description={card.description}
          link={card.link}
          linkText={card.linkText}
          className={card.className}
        />
      );

    case "expanding":
      return (
        <ExpandingCards
          items={card.items}
          defaultActiveIndex={card.defaultActiveIndex}
          onCardClick={card.onCardClick}
          className={card.className}
        />
      );

    default:
      return null;
  }
}

export const Timeline = ({ data, header, className }: TimelineProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const updateHeight = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setHeight(rect.height);
      }
    };

    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 90%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height], {
    clamp: true,
  });
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className={cn(
        "w-full bg-transparent font-sans md:px-10",
        className
      )}
      ref={containerRef}
    >
      {header && (
        <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
          <h2 className="text-lg md:text-4xl mb-4 text-black dark:text-white max-w-4xl">
            {header.title}
          </h2>
          {header.description && (
            <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
              {header.description}
            </p>
          )}
        </div>
      )}

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="flex flex-col md:flex-row z-40 items-center self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center">
                <div className="h-6 w-6 rounded-full bg-neutral-200 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
                  <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                    {index + 1}
                  </span>
                </div>
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-5xl font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="md:hidden block text-2xl mb-4 text-left font-bold text-neutral-500 dark:text-neutral-500">
                {item.title}
              </h3>
              {renderCard(item.card)}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%] [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] bg-gradient-to-t from-purple-500 via-blue-500 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
