"use client";

import React from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, LabelList } from "recharts";
import { cn } from "@/lib/utils";

export interface BarChartDataPoint {
  [key: string]: string | number;
}

export interface BarChartDataset {
  dataKey: string;
  name?: string;
  color?: string;
  radius?: number | [number, number, number, number];
  showLabel?: boolean;
  labelPosition?: "top" | "bottom" | "left" | "right" | "center" | "insideLeft" | "insideRight" | "insideTop" | "insideBottom" | "insideTopLeft" | "insideBottomLeft" | "insideTopRight" | "insideBottomRight" | "inside";
  labelOffset?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  labelFormatter?: (value: any) => string;
  labelClassName?: string;
  labelFontSize?: number;
  stackId?: string;
}

// Based on recharts type definitions - they use 'any' in their API
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AxisFormatter = (value: any, index: number) => string;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TooltipFormatter = (value: any, name: any, props: any) => React.ReactNode;

export interface BarChartWithLabelsProps {
  data: BarChartDataPoint[];
  datasets: BarChartDataset[];
  xAxisDataKey: string;
  className?: string;
  showGrid?: boolean;
  showXAxis?: boolean;
  showYAxis?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  gridType?: "horizontal" | "vertical" | "both";
  xAxisFormatter?: AxisFormatter;
  yAxisFormatter?: AxisFormatter;
  tooltipFormatter?: TooltipFormatter;
  chartMargin?: { top?: number; right?: number; bottom?: number; left?: number };
  xAxisProps?: {
    tickLine?: boolean;
    axisLine?: boolean;
    tickMargin?: number;
    angle?: number;
    textAnchor?: "start" | "middle" | "end";
  };
  yAxisProps?: {
    tickLine?: boolean;
    axisLine?: boolean;
    tickMargin?: number;
  };
  barProps?: {
    barCategoryGap?: number | string;
    barGap?: number | string;
    animationDuration?: number;
    animationEasing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear";
  };
  animationDuration?: number;
  animationEasing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear";
  layout?: "horizontal" | "vertical";
}

const BarChartWithLabelsVisual: React.FC<BarChartWithLabelsProps> = ({
  data,
  datasets,
  xAxisDataKey,
  className,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showLegend = false,
  showTooltip = true,
  gridType = "vertical",
  xAxisFormatter,
  yAxisFormatter,
  tooltipFormatter,
  chartMargin = { top: 20, right: 12, bottom: 10, left: 12 },
  xAxisProps = {},
  yAxisProps = {},
  barProps = {},
  animationDuration = 1000,
  animationEasing = "ease-in-out",
  layout = "horizontal",
}) => {
  const defaultXAxisProps = {
    tickLine: false,
    axisLine: false,
    tickMargin: 10,
    ...xAxisProps,
  };

  const defaultYAxisProps = {
    tickLine: false,
    axisLine: false,
    tickMargin: 8,
    ...yAxisProps,
  };

  const defaultBarProps = {
    barCategoryGap: "20%",
    barGap: 4,
    ...barProps,
  };

  const gridProps = {
    horizontal: showGrid && (gridType === "horizontal" || gridType === "both"),
    vertical: showGrid && (gridType === "vertical" || gridType === "both"),
    strokeDasharray: "3 3",
    stroke: "currentColor",
    className: "opacity-10",
  };

  const isVerticalLayout = layout === "vertical";

  return (
    <div className={cn("w-full h-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          data={data} 
          margin={chartMargin}
          layout={layout}
          barCategoryGap={defaultBarProps.barCategoryGap}
          barGap={defaultBarProps.barGap}
        >
          {showGrid && (
            <CartesianGrid
              horizontal={gridProps.horizontal}
              vertical={gridProps.vertical}
              strokeDasharray={gridProps.strokeDasharray}
              stroke={gridProps.stroke}
              className={gridProps.className}
            />
          )}
          
          {showXAxis && (
            <XAxis
              type={isVerticalLayout ? "number" : "category"}
              dataKey={isVerticalLayout ? undefined : xAxisDataKey}
              tickFormatter={xAxisFormatter}
              {...defaultXAxisProps}
            />
          )}
          
          {showYAxis && (
            <YAxis
              type={isVerticalLayout ? "category" : "number"}
              dataKey={isVerticalLayout ? xAxisDataKey : undefined}
              tickFormatter={yAxisFormatter}
              {...defaultYAxisProps}
            />
          )}
          
          {showTooltip && (
            <Tooltip
              formatter={tooltipFormatter}
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: "6px",
                fontSize: "12px",
              }}
              cursor={{ fill: "transparent" }}
            />
          )}
          
          {showLegend && (
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="rect"
            />
          )}
          
          {datasets.map((dataset) => (
            <Bar
              key={dataset.dataKey}
              name={dataset.name || dataset.dataKey}
              dataKey={dataset.dataKey}
              fill={dataset.color || "var(--chart-1)"}
              radius={dataset.radius || 8}
              stackId={dataset.stackId}
              animationDuration={animationDuration}
              animationEasing={animationEasing}
              isAnimationActive={animationDuration > 0}
            >
              {dataset.showLabel && (
                <LabelList
                  position={dataset.labelPosition || "top"}
                  offset={dataset.labelOffset || 12}
                  className={dataset.labelClassName || "fill-foreground"}
                  fontSize={dataset.labelFontSize || 12}
                  formatter={dataset.labelFormatter}
                />
              )}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BarChartWithLabelsVisual;