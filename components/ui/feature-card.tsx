'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { Heading } from '@/components/ui/heading'

export interface FeatureCardProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode
  label: string
  title: string
  titleMuted?: string
  children?: React.ReactNode
}

const FeatureCard = React.forwardRef<HTMLDivElement, FeatureCardProps>(
  ({ className, icon, label, title, titleMuted, children, ...props }, ref) => {
    return (
      <div ref={ref} className={cn('p-6 sm:p-12', className)} {...props}>
        <div className="relative z-10">
          <span className="text-muted-foreground flex items-center gap-2">
            {icon}
            {label}
          </span>
          <Heading level="h3" weight="semibold" className="my-8">
            {title}
            {titleMuted && (
              <span className="text-muted-foreground"> {titleMuted}</span>
            )}
          </Heading>
        </div>
        {children}
      </div>
    )
  }
)

FeatureCard.displayName = 'FeatureCard'

export { FeatureCard }
