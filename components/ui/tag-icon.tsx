"use client";

import React from "react";
import { 
  FileText, 
  HelpCircle, 
  BarChart, 
  Package, 
  Megaphone, 
  Code,
  MessageSquare,
  Twitter, 
  Facebook,
  Linkedin,
  Youtube,
  Instagram
} from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface TagIconProps {
  tag: string;
  className?: string;
  color?: string;
  backgroundColor?: string;
  variant?: "tag" | "platform";
  size?: number;
  title?: string;
}

export function TagIcon({
  tag,
  className = "",
  color = "#00c9a3",
  backgroundColor = "rgba(0, 201, 163, 0.1)",
  variant = "tag",
  size = 18,
  title
}: TagIconProps) {
  // Function to get the appropriate icon based on the tag
  const getTagIcon = (tagName: string) => {
    switch(tagName.toLowerCase()) {
      case 'content':
        return <FileText size={size} />;
      case 'support':
        return <HelpCircle size={size} />;
      case 'analytics':
        return <BarChart size={size} />;
      case 'product':
        return <Package size={size} />;
      case 'marketing':
        return <Megaphone size={size} />;
      case 'development':
        return <Code size={size} />;
      default:
        return <MessageSquare size={size} />;
    }
  };

  // Function to get platform icons
  const getPlatformIcon = (platform: string) => {
    switch(platform.toLowerCase()) {
      case 'twitter':
        return <Twitter size={size} />;
      case 'facebook':
        return <Facebook size={size} />;
      case 'instagram':
        return <Instagram size={size} />;
      case 'linkedin':
        return <Linkedin size={size} />;
      case 'youtube':
        return <Youtube size={size} />;
      case 'tiktok':
        // Custom TikTok icon using SVG path (Lucide doesn't have TikTok)
        return (
          <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM15 8a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM15 8v12a4 4 0 0 1-4 4M9 20v-8M15 0v8" />
          </svg>
        );
      default:
        // Fallback for unknown platforms
        return (
          <div className="flex items-center justify-center w-full h-full text-xs">
            {platform.charAt(0).toUpperCase()}
          </div>
        );
    }
  };

  // Get the first letter of the tag for the fallback
  // Removed unused fallbackText variable

  return (
    <div className="flex flex-col items-center">
      {title && <span className="text-xs text-muted-foreground mb-1">{title}</span>}
      <Avatar 
        className={cn(
          "flex items-center justify-center",
          variant === "platform" && "w-7 h-7 rounded-full bg-background/80 border border-border/30 hover:border-primary/30 transition-all duration-300",
          className
        )}
        style={variant === "tag" ? { backgroundColor } : {}}
      >
        <AvatarFallback
          className="bg-transparent"
          style={variant === "tag" ? { color } : {}}
        >
          {variant === "tag" ? getTagIcon(tag) : getPlatformIcon(tag)}
        </AvatarFallback>
      </Avatar>
    </div>
  );
}