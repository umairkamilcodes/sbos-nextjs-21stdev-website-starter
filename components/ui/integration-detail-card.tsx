import * as React from "react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface IntegrationDetailCardDataItem {
  label: string;
  value: string | number;
}

export interface IntegrationDetailCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  icon: React.ReactNode;
  /** Optional description text */
  description?: string;
  /** Optional key-value data pairs to display */
  data?: IntegrationDetailCardDataItem[];
  /** Optional list of items to display */
  list?: string[];
  link?: string;
  linkText?: string;
}

const IntegrationDetailCard = React.forwardRef<
  HTMLDivElement,
  IntegrationDetailCardProps
>(
  (
    {
      className,
      title,
      description,
      data,
      list,
      icon,
      link = "#",
      linkText = "Learn More",
      ...props
    },
    ref
  ) => {
    const hasContent = description || data || list;

    return (
      <Card ref={ref} className={cn("p-6", className)} {...props}>
        <div className="relative">
          <div className="*:size-10">{icon}</div>

          <div className="space-y-2 py-6">
            <Heading level="h4" className="text-base">
              {title}
            </Heading>

            {description && (
              <p className="text-muted-foreground line-clamp-2 text-sm">
                {description}
              </p>
            )}

            {data && data.length > 0 && (
              <div className="space-y-1.5">
                {data.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            )}

            {list && list.length > 0 && (
              <ul className="space-y-1 text-sm text-muted-foreground">
                {list.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {!hasContent && (
              <p className="text-muted-foreground text-sm italic">
                No details available
              </p>
            )}
          </div>

          <div className="flex gap-3 border-t border-dashed pt-6">
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="gap-1 pr-2 shadow-none"
            >
              <Link href={link}>
                {linkText}
                <ChevronRight className="ml-0 !size-3.5 opacity-50" />
              </Link>
            </Button>
          </div>
        </div>
      </Card>
    );
  }
);

IntegrationDetailCard.displayName = "IntegrationDetailCard";

export { IntegrationDetailCard };
