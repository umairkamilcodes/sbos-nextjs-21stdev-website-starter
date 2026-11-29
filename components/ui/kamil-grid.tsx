import { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface KamilGridProps extends ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  className?: string;
}

const KamilGrid = ({ children, className, ...props }: KamilGridProps) => {
  return (
    <div
      className={cn(
        "grid w-full auto-rows-[28rem] grid-cols-3 gap-4",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export { KamilGrid };
