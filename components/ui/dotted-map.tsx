'use client'

import * as React from 'react'
import DottedMapLib from 'dotted-map'
import { cn } from '@/lib/utils'

const map = new DottedMapLib({ height: 55, grid: 'diagonal' })
const points = map.getPoints()

const svgOptions = {
  backgroundColor: 'var(--color-background)',
  color: 'currentColor',
  radius: 0.15,
}

export interface DottedMapProps extends React.SVGAttributes<SVGSVGElement> {}

const DottedMap = React.forwardRef<SVGSVGElement, DottedMapProps>(
  ({ className, ...props }, ref) => {
    const viewBox = '0 0 120 60'

    return (
      <svg
        ref={ref}
        viewBox={viewBox}
        style={{ background: svgOptions.backgroundColor }}
        className={cn(className)}
        {...props}
      >
        {points.map((point, index) => (
          <circle
            key={index}
            cx={point.x}
            cy={point.y}
            r={svgOptions.radius}
            fill={svgOptions.color}
          />
        ))}
      </svg>
    )
  }
)

DottedMap.displayName = 'DottedMap'

export { DottedMap }
