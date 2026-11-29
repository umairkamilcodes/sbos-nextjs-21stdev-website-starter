"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import React, {
  ComponentPropsWithoutRef,
  useEffect,
  useMemo,
  useState,
} from "react";

// Types for list items
export interface ListItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  time: string;
}

export interface AnimatedItemListProps {
  lists?: ListItem[];
  title?: string;
  showGradient?: boolean;
  maxItems?: number;
  animationDelay?: number;
  repeatCount?: number;
}

// Example component that demonstrates the AnimatedList
export default function AnimatedItemList({
  lists = [],
  title = "Your AI Agent Completes Lists Automatically",
  showGradient = true,
  maxItems = 5,
  animationDelay = 1500,
  repeatCount = 3,
}: AnimatedItemListProps) {
  // Default lists if none provided
  const defaultLists = [
    {
      id: "1",
      name: "Email draft completed",
      description: "Client newsletter",
      icon: "✉️",
      color: "#00C9A7",
      time: "2m ago"
    },
    {
      id: "2",
      name: "Meeting scheduled",
      description: "Product review with team",
      icon: "📅",
      color: "#FFB800",
      time: "5m ago"
    },
    {
      id: "3",
      name: "Document summarized",
      description: "Q4 financial report",
      icon: "📄",
      color: "#1E86FF",
      time: "8m ago"
    },
    {
      id: "4",
      name: "Research completed",
      description: "Competitor analysis",
      icon: "🔍",
      color: "#FF3D71",
      time: "12m ago"
    },
    {
      id: "5",
      name: "Blog post drafted",
      description: "AI productivity guide",
      icon: "✏️",
      color: "#9747FF",
      time: "15m ago"
    },
  ];
  
  // Use provided lists or default lists
  const listsToUse = lists.length > 0 ? lists : defaultLists;
  
  // Duplicate the lists to create a longer list for continuous animation
  const allLists: ListItem[] = [];
  for (let i = 0; i < repeatCount; i++) {
    allLists.push(...listsToUse);
  }

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden p-2">
      {title && title.trim() !== "" && (
        <h4 className="mb-4 text-center text-base font-semibold text-muted-foreground">
          {title}
        </h4>
      )}
      <AnimatedList delay={animationDelay} maxItems={maxItems}>
        {allLists.map((list, idx) => (
          <ListItemComponent key={`${list.id}-${idx}`} {...list} />
        ))}
      </AnimatedList>
      {showGradient && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-background"></div>
      )}
    </div>
  );
}

// Helper function to check if a string is a URL
const isImageUrl = (str: string): boolean => {
  return str.startsWith('http://') || str.startsWith('https://');
};

// Message-like list item component
const ListItemComponent = ({ name, description, icon, color, time }: ListItem) => {
  const isImage = isImageUrl(icon);
  
  return (
    <figure
      className={cn(
        "relative mx-auto min-h-fit w-full max-w-[400px] cursor-pointer overflow-hidden rounded-2xl p-4",
        // animation styles
        "transition-all duration-200 ease-in-out hover:scale-[103%]",
        // light styles
        "bg-white [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        // dark styles
        "transform-gpu dark:bg-transparent dark:backdrop-blur-md dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
      )}
    >
      <div className="flex flex-row items-center gap-3">
        {isImage ? (
          <div className="relative h-10 w-10 overflow-hidden rounded-full">
            <Image
              src={icon}
              alt={name}
              fill
              className="object-cover"
              sizes="40px"
            />
          </div>
        ) : (
          <div
            className="flex size-10 items-center justify-center rounded-2xl"
            style={{
              backgroundColor: color,
            }}
          >
            <span className="text-lg">{icon}</span>
          </div>
        )}
        <div className="flex flex-col overflow-hidden">
          <figcaption className="flex flex-row items-center whitespace-pre text-lg font-medium dark:text-white ">
            <span className="text-sm sm:text-lg">{name}</span>
            <span className="mx-1">·</span>
            <span className="text-xs text-gray-500">{time}</span>
          </figcaption>
          <p className="text-sm font-normal dark:text-white/60">
            {description}
          </p>
        </div>
      </div>
    </figure>
  );
};

export function AnimatedListItem({ children }: { children: React.ReactNode }) {
  const animations = {
    initial: { scale: 0.8, opacity: 0, y: 20 },
    animate: { scale: 1, opacity: 1, y: 0 },
    exit: { scale: 0.8, opacity: 0, y: -20 },
    transition: { type: "spring" as const, stiffness: 350, damping: 30 },
  };

  return (
    <motion.div {...animations} layout className="mx-auto w-full mb-3">
      {children}
    </motion.div>
  );
}

export interface AnimatedListProps extends ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode;
  delay?: number;
  maxItems?: number;
}

export const AnimatedList = React.memo(
  ({ children, className, delay = 1000, maxItems = 5, ...props }: AnimatedListProps) => {
    const [index, setIndex] = useState(0);
    const childrenArray = useMemo(
      () => React.Children.toArray(children),
      [children],
    );

    useEffect(() => {
      if (index < childrenArray.length - 1) {
        const timeout = setTimeout(() => {
          setIndex((prevIndex) => (prevIndex + 1) % childrenArray.length);
        }, delay);

        return () => clearTimeout(timeout);
      }
    }, [index, delay, childrenArray.length]);

    const itemsToShow = useMemo(() => {
      // Show more items at once to create a scrolling list effect
      const max = Math.min(maxItems, childrenArray.length);
      const start = Math.max(0, index - max + 1);
      const result = childrenArray.slice(start, index + 1).reverse();
      return result;
    }, [index, childrenArray, maxItems]);

    return (
      <div
        className={cn(`flex flex-col items-center gap-1`, className)}
        {...props}
      >
        <AnimatePresence>
          {itemsToShow.map((item) => (
            <AnimatedListItem key={(item as React.ReactElement).key}>
              {item}
            </AnimatedListItem>
          ))}
        </AnimatePresence>
      </div>
    );
  },
);

AnimatedList.displayName = "AnimatedList";