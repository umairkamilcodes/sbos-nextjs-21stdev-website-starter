"use client";

import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { VideoPlayer } from "@/components/ui/video-player";

interface ModalCanvasProps {
  className?: string;
  height?: string;
  children?: ReactNode;
  videoUrl?: string;
  iframeUrl?: string;
  viewMode?: 'video' | 'iframe' | 'calendar' | 'custom';
}

export function ModalCanvas({
  className,
  height = "h-[500px]",
  children,
  videoUrl,
  iframeUrl,
  viewMode = 'video'
}: ModalCanvasProps) {
  const renderContent = () => {
    if (children) {
      return children;
    }

    switch (viewMode) {
      case 'video':
        if (videoUrl) {
          return <VideoPlayer url={videoUrl} />;
        }
        break;
      case 'iframe':
      case 'calendar':
        if (iframeUrl) {
          return (
            <iframe
              src={iframeUrl}
              className="w-full h-full border-0"
              title={viewMode === 'calendar' ? 'Book a meeting' : 'Embedded content'}
              allow="camera; microphone; autoplay; encrypted-media"
            />
          );
        }
        break;
      case 'custom':
        break;
    }

    return (
      <div className="w-full h-full flex items-center justify-center bg-muted">
        <p className="text-muted-foreground">No content available</p>
      </div>
    );
  };

  return (
    <Card className={cn("p-0 overflow-hidden bg-background", height, className)}>
      <div className="w-full h-full">
        {renderContent()}
      </div>
    </Card>
  );
}
