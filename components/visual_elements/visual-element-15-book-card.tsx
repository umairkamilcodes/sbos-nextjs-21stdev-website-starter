import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductBoxProps {
  title: string;
  image?: string;
  accentColor?: string;
  className?: string;
  tiltAngle?: number;
  thickness?: number;
  wear?: number;
  height?: number;
  width?: number;
}

const ProductBox = ({
  title,
  image,
  accentColor = "#FFFFFF",
  className,
  tiltAngle = 15,
  thickness = 50,
  wear = 0,
  height = 400,
  width = 300,
}: ProductBoxProps) => {
  // Calculate edge dimensions based on thickness
  const edgeSize = Math.max(7, thickness / 10);
  
  // Calculate wear effects
  const wearOpacity = Math.min(wear / 100, 0.7);
  const wearPatternSize = 10 + (wear / 5);

  return (
    <div 
      className={cn(
        "relative group rounded-md ",
        className
      )}
      style={{
        perspective: "1500px",
        transformStyle: "preserve-3d",
        height: `${height}px`,
        width: `${width}px`,
      }}
    >
      {/* Main container with 3D transformation */}
      <div 
        className="w-full h-full transform-gpu transition-transform duration-300 ease-out will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateY(${tiltAngle}deg)`,
        }}
      >
        {/* Front cover - with rounded corners from ProductBox */}
        <div 
          className="absolute inset-0 bg-black rounded-md shadow-xl border border-neutral-800 transition-all duration-300 group-hover:shadow-2xl"
          style={{
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden",
            boxShadow: "0 20px 40px -25px rgba(0,0,0,0.7)",
          }}
        >
          {/* Image container - full height with title at bottom */}
          <div className="relative w-full h-full pb-16 ">
            {/* Wear effect overlay */}
            {wear > 0 && (
              <div 
                className="absolute inset-0 pointer-events-none mix-blend-overlay"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='${wearPatternSize}' height='${wearPatternSize}' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='${wearOpacity}'/%3E%3C/svg%3E")`,
                  opacity: wearOpacity,
                }}
              ></div>
            )}
            
            {/* Main image */}
            {image && (
              <div className="absolute inset-0 pb-16">
                <Image 
                  src={image} 
                  alt={title} 
                  fill 
                  style={{ objectFit: "contain" }} 
                  sizes={`(max-width: 768px) 100vw, ${width}px`}
                  priority
                  className="group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
            )}
            
            {/* Fallback gradient if no image provided */}
            {!image && (
              <div 
                className="absolute inset-0 pb-16"
                style={{ 
                  background: "linear-gradient(to bottom, #49a7e8, #f0c846)",
                }}
              ></div>
            )}
            
            {/* Title section at the bottom */}
            <div className="absolute bottom-0 left-0 right-0 z-10 px-4 py-3 bg-black bg-opacity-90 border-t border-neutral-700">
              <h3 
                className="text-xl font-bold leading-tight tracking-wider uppercase text-center"
                style={{ color: accentColor }}
              >
                {title}
              </h3>
            </div>
            
            {/* Subtle gloss effect overlay */}
            <div 
              className="absolute inset-0 opacity-20 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"
              style={{
                mixBlendMode: "soft-light"
              }}
            ></div>
            
            {/* Edge highlights */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/40"></div>
            <div className="absolute top-0 bottom-0 right-0 w-[1px] bg-white/20"></div>
            <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-black/20"></div>
            <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-black/30"></div>
          </div>
        </div>

        {/* Book spine */}
        <div 
          className="absolute left-0 top-0 bottom-0 shadow-inner transition-colors duration-300 rounded-l-sm"
          style={{
            width: `${thickness}px`,
            transformOrigin: "left center",
            transform: `rotateY(-90deg) translateX(-${thickness/2}px)`,
            background: "linear-gradient(to right, #333339, #444454, #333339)",
          }}
        >
          {/* Spine texture */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_rgba(255,255,255,0.2)_1px,_transparent_1px)_center_/_8px_8px]"></div>
          
          {/* Decorative lines on spine */}
          <div className="absolute inset-x-0 top-12 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          <div className="absolute inset-x-0 bottom-12 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          
          {/* Edge highlights for spine */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-white/30"></div>
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-black/30"></div>
        </div>

        {/* Pages edge (right side) */}
        <div 
          className="absolute right-0 top-0 bottom-0 rounded-r-sm"
          style={{
            width: `${edgeSize}px`,
            transformOrigin: "right center",
            transform: "rotateY(90deg) translateX(50%)",
            background: "linear-gradient(to bottom, #f0f0f0, #e0e0e0, #f0f0f0)",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          {/* Pages texture */}
          <div 
            className="absolute inset-0"
            style={{
              opacity: 0.3,
              backgroundImage: "linear-gradient(to bottom, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px, transparent 4px)",
              backgroundSize: `100% 7px`,
            }}
          ></div>
        </div>

        {/* Top edge */}
        <div 
          className="absolute top-0 left-0 right-0 rounded-t-sm"
          style={{
            height: `${edgeSize}px`,
            transformOrigin: "top center",
            transform: "rotateX(90deg) translateY(-50%)",
            background: "linear-gradient(to right, #e0e0e0, #f8f8f8, #e0e0e0)",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          {/* Pages texture */}
          <div 
            className="absolute inset-0"
            style={{
              opacity: 0.3,
              backgroundImage: "linear-gradient(to right, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px, transparent 4px)",
              backgroundSize: `7px 100%`,
            }}
          ></div>
        </div>

        {/* Bottom edge */}
        <div 
          className="absolute bottom-0 left-0 right-0 rounded-b-sm"
          style={{
            height: `${edgeSize}px`,
            transformOrigin: "bottom center",
            transform: "rotateX(-90deg) translateY(50%)",
            background: "linear-gradient(to right, #e0e0e0, #f8f8f8, #e0e0e0)",
            boxShadow: "inset 0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          {/* Pages texture */}
          <div 
            className="absolute inset-0"
            style={{
              opacity: 0.3,
              backgroundImage: "linear-gradient(to right, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px, transparent 4px)",
              backgroundSize: `7px 100%`,
            }}
          ></div>
        </div>
      </div>
      
      {/* Shadow beneath the product */}
      <div 
        className="absolute -bottom-5 left-0 right-0 h-8 bg-black/20 blur-xl rounded-full transform-gpu transition-all duration-300 group-hover:opacity-60 group-hover:-bottom-6 group-hover:blur-2xl"
        style={{
          transform: `rotateX(70deg) translateZ(-20px) scaleX(0.85) translateX(${thickness/6}px)`,
          width: '90%',
          marginLeft: '5%'
        }}
      ></div>
    </div>
  );
};

export default ProductBox;