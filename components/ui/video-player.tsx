"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  url: string;
  className?: string;
}

export function VideoPlayer({ url, className }: VideoPlayerProps) {
  const [embedUrl, setEmbedUrl] = useState<string>("");

  useEffect(() => {
    // Convert various YouTube URL formats to embed URL
    if (url) {
      let videoId = "";
      
      // Handle youtube.com/watch URLs
      if (url.includes("youtube.com/watch")) {
        const urlParams = new URL(url).searchParams;
        videoId = urlParams.get("v") || "";
      } 
      // Handle youtu.be URLs
      else if (url.includes("youtu.be")) {
        videoId = url.split("/").pop() || "";
      }
      // Handle youtube.com/embed URLs
      else if (url.includes("youtube.com/embed")) {
        videoId = url.split("/").pop() || "";
      }
      // Direct video ID
      else if (url.match(/^[a-zA-Z0-9_-]{11}$/)) {
        videoId = url;
      }
      
      if (videoId) {
        // Create embed URL with additional parameters
        setEmbedUrl(`https://www.youtube.com/embed/${videoId}?autoplay=0&rel=0&modestbranding=1`);
      } else {
        // If not a YouTube URL, try to use directly (might be another provider)
        setEmbedUrl(url);
      }
    }
  }, [url]);

  if (!embedUrl) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-muted">
        <p className="text-muted-foreground">Video URL is invalid or processing...</p>
      </div>
    );
  }

  return (
    <div className={cn("w-full h-full", className)}>
      <iframe
        src={embedUrl}
        className="w-full h-full border-0"
        title="Video Player"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
