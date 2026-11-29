"use client";

import React from "react";
import { VideoPlayer } from "@/components/ui/video-player";

const AIReceptionistVideoDemo = () => {
  return (
    <div className="flex justify-center items-center px-2.5 sm:px-2.5 xl:px-0 mb-12">
      <div className="relative w-full max-w-md aspect-[9/16] rounded-[15px] overflow-hidden border-2 max-[840px]:border-[1px] border-primary shadow-[0_10px_20px] shadow-primary/30">
        <VideoPlayer
          url="https://iframe.mediadelivery.net/embed/349528/REPLACE-WITH-RECEPTIONIST-VIDEO-ID?autoplay=true&loop=false&muted=true&preload=true&responsive=true"
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default AIReceptionistVideoDemo;
