import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const statValueVariants = cva(
  "bg-linear-to-r from-zinc-950 to-zinc-600 bg-clip-text font-bold text-transparent dark:from-white dark:to-zinc-800",
  {
    variants: {
      size: {
        sm: "text-2xl md:text-3xl",
        default: "text-4xl md:text-5xl",
        lg: "text-5xl md:text-6xl",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

const statLabelVariants = cva("text-muted-foreground", {
  variants: {
    size: {
      sm: "text-xs md:text-sm",
      default: "text-sm md:text-base",
      lg: "text-base md:text-lg",
    },
  },
  defaultVariants: {
    size: "default",
  },
});

export interface StatProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof statValueVariants> {
  value: string;
  label: string;
}

const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ className, value, label, size, ...props }, ref) => {
    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        <div className={cn(statValueVariants({ size }))}>{value}</div>
        <p className={cn(statLabelVariants({ size }))}>{label}</p>
      </div>
    );
  }
);

Stat.displayName = "Stat";

export { Stat, statValueVariants, statLabelVariants };
