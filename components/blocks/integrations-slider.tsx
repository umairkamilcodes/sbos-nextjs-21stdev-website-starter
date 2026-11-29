import * as React from "react";
import { cn } from "@/lib/utils";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

interface IntegrationIconProps {
  children: React.ReactNode;
  className?: string;
  isCenter?: boolean;
}

const IntegrationIcon = ({
  children,
  className,
  isCenter = false,
}: IntegrationIconProps) => {
  return (
    <div
      className={cn(
        "bg-background relative z-20 flex size-10 md:size-14 rounded-full border",
        className
      )}
    >
      <div
        className={cn(
          "m-auto size-fit *:size-4 md:*:size-6",
          isCenter && "*:size-6 md:*:size-10"
        )}
      >
        {children}
      </div>
    </div>
  );
};

export interface IntegrationsSliderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Array of logo components to display in the sliders */
  logos: React.ReactNode[];
  /** Center logo component */
  centerLogo: React.ReactNode;
  /** Speed of the slider animation */
  speed?: number;
  /** Speed when hovering */
  speedOnHover?: number;
  /** Gap between items */
  gap?: number;
}

const IntegrationsSlider = React.forwardRef<
  HTMLDivElement,
  IntegrationsSliderProps
>(
  (
    {
      className,
      logos,
      centerLogo,
      speed = 20,
      speedOnHover = 10,
      gap = 24,
      ...props
    },
    ref
  ) => {
    // Create 4 shuffled variations of the logos for visual variety
    const shuffleArray = (arr: React.ReactNode[], seed: number) => {
      const shuffled = [...arr];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = (i + seed) % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return shuffled;
    };

    const row1 = shuffleArray(logos, 1);
    const row2 = shuffleArray(logos, 2);
    const row3 = shuffleArray(logos, 3);
    const row4 = shuffleArray(logos, 4);

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex items-center justify-center overflow-hidden",
          className
        )}
        {...props}
      >
        <div className="group relative w-full max-w-sm md:max-w-xl items-center justify-between space-y-4 md:space-y-8 py-6 md:py-10 bg-background/80 backdrop-blur-[2px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]">
          <div>
            <InfiniteSlider gap={gap} speed={speed} speedOnHover={speedOnHover}>
              {row1.map((logo, i) => (
                <IntegrationIcon key={i}>{logo}</IntegrationIcon>
              ))}
            </InfiniteSlider>
          </div>

          <div>
            <InfiniteSlider
              gap={gap}
              speed={speed}
              speedOnHover={speedOnHover}
              reverse
            >
              {row2.map((logo, i) => (
                <IntegrationIcon key={i}>{logo}</IntegrationIcon>
              ))}
            </InfiniteSlider>
          </div>

          <div>
            <InfiniteSlider gap={gap} speed={speed} speedOnHover={speedOnHover}>
              {row3.map((logo, i) => (
                <IntegrationIcon key={i}>{logo}</IntegrationIcon>
              ))}
            </InfiniteSlider>
          </div>

          <div>
            <InfiniteSlider
              gap={gap}
              speed={speed}
              speedOnHover={speedOnHover}
              reverse
            >
              {row4.map((logo, i) => (
                <IntegrationIcon key={i}>{logo}</IntegrationIcon>
              ))}
            </InfiniteSlider>
          </div>

          <div className="absolute inset-0 m-auto flex size-fit justify-center gap-2">
            <IntegrationIcon
              className="shadow-black-950/10 size-14 md:size-20 bg-white/25 shadow-xl backdrop-blur-md backdrop-grayscale dark:border-white/10 dark:shadow-white/15"
              isCenter={true}
            >
              {centerLogo}
            </IntegrationIcon>
          </div>
        </div>
      </div>
    );
  }
);

IntegrationsSlider.displayName = "IntegrationsSlider";

export { IntegrationsSlider, IntegrationIcon };
