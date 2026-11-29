"use client";

import React from "react";
import { Badge } from "@/components/ui/badge";
import { TagIcon } from "./tag-icon";
import { cn } from "@/lib/utils";
import { Marquee } from "@/components/ui/marquee";

interface TagsStripProps {
  tags: string[];
  isHovering: boolean;
  title?: string;
  variant?: "default" | "secondary" | "platform";
  className?: string;
  showButton?: boolean; // Kept for backward compatibility
}

export function TagsStrip({ 
  tags = [], 
  isHovering, 
  title,
  variant = "default",
  className,
}: TagsStripProps) {
  const isPlatform = variant === "platform";

  return (
    <div className={cn("px-6 py-4 flex flex-col w-full relative", className)}>
      {/* Title section (only shown when title prop is provided) */}
      {title && (
        <div className="mb-2">
          <h4 className="text-sm font-medium text-muted-foreground">{title}</h4>
        </div>
      )}
      
      <div className="flex justify-between items-center w-full">
        <div className="relative h-8 overflow-hidden w-full">
          {tags.length > 0 ? (
            <Marquee 
              pauseOnHover={isHovering} 
              className="h-8 p-0"
              repeat={2}
            >
              {tags.map((tagText, index) => (
                isPlatform ? (
                  <TagIcon
                    key={index}
                    tag={tagText}
                    variant="platform"
                    className="group-hover:border-primary/30 mr-2"
                    size={20}
                  />
                ) : (
                  <Badge 
                    key={index}
                    variant={variant === "secondary" ? "outline" : "secondary"}
                    className="whitespace-nowrap mr-2"
                  >
                    {tagText}
                  </Badge>
                )
              ))}
            </Marquee>
          ) : null}
        </div>
      </div>
    </div>
  );
}