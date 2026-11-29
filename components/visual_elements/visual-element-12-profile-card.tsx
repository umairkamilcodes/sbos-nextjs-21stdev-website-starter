"use client";

import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { TagsStrip } from "../ui/tags-strip";
import { IconType } from "react-icons";

// Default profile image
const DEFAULT_PROFILE_IMAGE = "/api/placeholder/300/300";

type ImageShape = "circle" | "square" | "rounded";

// Export the Channel interface
export interface Channel {
  name: string;
  icon: IconType;
  url?: string; // URL is now optional
}

// Export the MetaData interface
export interface MetaData {
  entity: string;
  number: number;
  icon: IconType;
}

interface ProfileCardProps {
  image?: string;
  tags: string[];
  channels?: Channel[];
  metaData?: MetaData[];
  alt?: string;
  imageShape?: ImageShape;
  imageSize?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

export default function ProfileCard({
  image = DEFAULT_PROFILE_IMAGE,
  tags,
  channels = [],
  metaData = [],
  alt = "Profile image",
  imageShape = "circle",
  imageSize = "lg",
  className,
}: ProfileCardProps) {
  // Define size classes based on imageSize prop
  const sizeClasses = {
    sm: "w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40",
    md: "w-40 h-40 md:w-44 md:h-44 lg:w-48 lg:h-48",
    lg: "w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64",
    xl: "w-56 h-56 md:w-72 md:h-72 lg:w-80 lg:h-80",
  };

  // Define shape classes based on imageShape prop
  const shapeClasses = {
    circle: "rounded-full",
    square: "rounded-none",
    rounded: "rounded-xl",
  };

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background/80" />
      
      {/* Profile Image - Centered with selected shape and size */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div 
          className={cn(
            "relative overflow-hidden border-4 border-primary/20 shadow-xl",
            sizeClasses[imageSize],
            shapeClasses[imageShape]
          )}
        >
          <div className="relative w-full h-full">
            <Image
              src={image}
              alt={alt}
              fill
              sizes={`(max-width: 768px) 100vw, ${imageSize === 'xl' ? '80vw' : '50vw'}`}
              className="object-cover"
              priority
            />
          </div>
          
          {/* Subtle overlay effect */}
          <div className="absolute inset-0 bg-primary/10 opacity-0 hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full bg-primary/5 blur-xl" />
        <div className="absolute bottom-1/3 right-1/3 w-24 h-24 rounded-full bg-secondary/5 blur-xl" />
      </div>

      {/* Channel Icons (right side) */}
      {channels.length > 0 && (
        <div className="absolute top-6 right-6 flex flex-col gap-3">
          {channels.map((channel, index) => {
            const ChannelIcon = channel.icon;
            const content = (
              <div
                className="w-8 h-8 flex items-center justify-center rounded-full bg-background/80 backdrop-blur-sm border border-primary/20 text-primary hover:bg-primary hover:text-white transition-colors hover:-translate-y-1 duration-200"
                title={channel.name}
              >
                <ChannelIcon size={16} />
              </div>
            );
            
            return channel.url ? (
              <a
                key={index}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content}
              </a>
            ) : (
              <div key={index}>{content}</div>
            );
          })}
        </div>
      )}

      {/* MetaData (left side) */}
      {metaData.length > 0 && (
        <div className="absolute top-6 left-6 flex flex-col gap-3">
          {metaData.map((item, index) => {
            const MetaIcon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background/80 backdrop-blur-sm border border-primary/20 text-primary"
                title={`${item.entity}: ${item.number}`}
              >
                <MetaIcon size={16} />
                <div className="flex flex-col">
                  <span className="text-xs font-semibold leading-tight">{item.number}</span>
                  <span className="text-xs font-medium leading-tight">{item.entity}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tags at the bottom - only render if tags exist and are not empty */}
      {tags && tags.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 p-6">
          <div className="bg-black/30 backdrop-blur-sm rounded-lg px-0 border border-primary/10">
            <TagsStrip 
              tags={tags} 
              isHovering={true} 
              title=""
              className="text-white w-full px-3 py-2"
              showButton={false}
            />
          </div>
        </div>
      )}
    </div>
  );
}
