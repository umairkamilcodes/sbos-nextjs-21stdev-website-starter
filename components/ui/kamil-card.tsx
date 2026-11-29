import { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

// First, omit 'content' from the div props
type DivPropsWithoutContent = Omit<ComponentPropsWithoutRef<"div">, "content">;

// Then extend this type with our custom props
interface KamilCardProps extends DivPropsWithoutContent {
  name?: string;
  className?: string; // Make className optional
  background?: ReactNode; // Make background optional
  description?: string;
  borderEffect?: ReactNode;
  borderEffectLocation?: "background" | "text" | "card";
  backgroundEffect?: ReactNode; // Visual effect behind the background content
  backgroundEffectLocation?: "background" | "text"; // Control where background effect is displayed
  content?: ReactNode; // New: Allow simple content to be passed directly
  backgroundPosition?: "top" | "bottom"; // Controls whether background appears at top or bottom
}

const KamilCard = ({
  name,
  className = "", // Default value
  background,
  description,
  borderEffect,
  borderEffectLocation = "card", // Default to entire card
  backgroundEffect,
  backgroundEffectLocation = "background", // Default to background section
  content,
  backgroundPosition = "top", // Default to background on top
  ...props
}: KamilCardProps) => {
  // Check if only background is provided (no name or description)
  const isBackgroundOnly = !name && !description;
  
  // Create a default background if none is provided
  const renderedBackground = background || (
    <div className="flex items-center justify-center h-full w-full bg-muted/30">
      {content}
    </div>
  );

  // Background component with all its effects
  const BackgroundSection = () => (
    <div className={cn(
      "relative w-full overflow-hidden",
      isBackgroundOnly ? "h-full" : "flex-1 min-h-[200px] md:min-h-[300px]"
    )}>
      {/* Background section background effect */}
      {backgroundEffect && backgroundEffectLocation === "background" && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit]">
          {backgroundEffect}
        </div>
      )}
      
      {renderedBackground}
      
      {/* Background-level border effect */}
      {borderEffect && borderEffectLocation === "background" && (
        <div className="absolute inset-0 z-20 pointer-events-none rounded-[inherit]">
          {borderEffect}
        </div>
      )}
    </div>
  );

  // Text component with all its effects
  const TextSection = () => (
    <div className="relative flex w-full flex-col justify-between p-8 md:p-10 bg-background/80 backdrop-blur-sm dark:bg-background/80 z-10 flex-shrink-0">
      {/* Text section background effect */}
      {backgroundEffect && backgroundEffectLocation === "text" && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit]">
          {backgroundEffect}
        </div>
      )}
      
      <div className="flex flex-col gap-4 z-10">
        {name && (
          <h3 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
            {name}
          </h3>
        )}
        {description && (
          <p className="text-neutral-500 dark:text-neutral-400 leading-relaxed">{description}</p>
        )}
      </div>
      
      {/* Text-level border effect */}
      {borderEffect && borderEffectLocation === "text" && (
        <div className="absolute inset-0 z-20 pointer-events-none rounded-[inherit]">
          {borderEffect}
        </div>
      )}
    </div>
  );

  return (
    <div
      className={cn(
        "group relative col-span-3 flex flex-col rounded-xl",
        // light styles
        "bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)]",
        // dark styles
        "transform-gpu dark:bg-background dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_#ffffff1f_inset]",
        className,
      )}
      {...props}
    >
      {/* Card-level border effect */}
      {borderEffect && borderEffectLocation === "card" && (
        <div className="absolute inset-0 z-20 pointer-events-none rounded-[inherit]">
          {borderEffect}
        </div>
      )}
      
      {/* Card inner content container with overflow handling */}
      <div className="relative flex flex-col w-full h-full overflow-hidden rounded-[inherit]">
        {/* Render content based on backgroundPosition and whether text exists */}
        {isBackgroundOnly ? (
          <BackgroundSection />
        ) : (
          <>
            {backgroundPosition === "top" ? (
              <>
                <BackgroundSection />
                <TextSection />
              </>
            ) : (
              <>
                <TextSection />
                <BackgroundSection />
              </>
            )}
          </>
        )}
      </div>
      
      {/* Overlay effect for hover */}
      <div className="pointer-events-none absolute inset-0 transform-gpu transition-all duration-300 group-hover:bg-black/[.03] group-hover:dark:bg-neutral-800/10" />
    </div>
  );
};

export { KamilCard };