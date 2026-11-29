"use client";

import React from "react";
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend, LabelList } from "recharts";
import { cn } from "@/lib/utils";

export interface LineChartDataPoint {
  [key: string]: string | number;
}

export interface LineChartDataset {
  dataKey: string;
  name?: string;
  color?: string;
  strokeWidth?: number;
  type?: "basis" | "basisClosed" | "basisOpen" | "bumpX" | "bumpY" | "bump" | "linear" | "linearClosed" | "natural" | "monotoneX" | "monotoneY" | "monotone" | "step" | "stepBefore" | "stepAfter";
  showLabel?: boolean;
  labelPosition?: "top" | "bottom" | "left" | "right" | "center" | "insideLeft" | "insideRight" | "insideTop" | "insideBottom" | "insideTopLeft" | "insideBottomLeft" | "insideTopRight" | "insideBottomRight";
  labelOffset?: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  labelFormatter?: (value: any) => string;
  labelClassName?: string;
  labelFontSize?: number;
  showDots?: boolean;
  dotSize?: number;
  activeDotSize?: number;
  strokeDasharray?: string;
}

// Based on recharts type definitions - they use 'any' in their API
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AxisFormatter = (value: any, index: number) => string;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type TooltipFormatter = (value: any, name: any, props: any) => React.ReactNode;

export interface LineChartWithLabelsProps {
  data: LineChartDataPoint[];
  datasets: LineChartDataset[];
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
  lineProps?: {
    connectNulls?: boolean;
    animationDuration?: number;
    animationEasing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear";
  };
  animationDuration?: number;
  animationEasing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear";
}

const LineChartWithLabelsVisual: React.FC<LineChartWithLabelsProps> = ({
  data,
  datasets,
  xAxisDataKey,
  className,
  showGrid = true,
  showXAxis = true,
  showYAxis = false,
  showLegend = false,
  showTooltip = true,
  gridType = "horizontal",
  xAxisFormatter,
  yAxisFormatter,
  tooltipFormatter,
  chartMargin = { top: 20, right: 12, bottom: 10, left: 12 },
  xAxisProps = {},
  yAxisProps = {},
  lineProps = {},
  animationDuration = 1000,
  animationEasing = "ease-in-out",
}) => {
  const defaultXAxisProps = {
    tickLine: false,
    axisLine: false,
    tickMargin: 8,
    ...xAxisProps,
  };

  const defaultYAxisProps = {
    tickLine: false,
    axisLine: false,
    tickMargin: 8,
    ...yAxisProps,
  };

  const defaultLineProps = {
    connectNulls: true,
    animationDuration: lineProps.animationDuration ?? animationDuration,
    animationEasing: lineProps.animationEasing ?? animationEasing,
    isAnimationActive: (lineProps.animationDuration ?? animationDuration) > 0,
    ...lineProps,
  };

  const gridProps = {
    horizontal: showGrid && (gridType === "horizontal" || gridType === "both"),
    vertical: showGrid && (gridType === "vertical" || gridType === "both"),
    strokeDasharray: "3 3",
    stroke: "currentColor",
    className: "opacity-10",
  };

  return (
    <div className={cn("w-full h-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={chartMargin}>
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
              dataKey={xAxisDataKey}
              tickFormatter={xAxisFormatter}
              {...defaultXAxisProps}
            />
          )}

          {showYAxis && (
            <YAxis
              tickFormatter={yAxisFormatter}
              {...defaultYAxisProps}
            />
          )}

          {showTooltip && (
            <Tooltip
              formatter={tooltipFormatter}
              contentStyle={{
                backgroundColor: "rgba(30, 41, 59, 0.95)",     // slate-800 with opacity
                border: "1px solid #475569",                   // slate-600
                borderRadius: "6px",
                fontSize: "12px",
                color: "#f1f5f9",
              }}
              cursor={false}
            />
          )}

          {showLegend && (
            <Legend
              verticalAlign="bottom"
              align="center"
              wrapperStyle={{ paddingTop: "20px" }}
              iconType="line"
            />
          )}

          {datasets.map((dataset) => (
            <Line
              key={dataset.dataKey}
              name={dataset.name || dataset.dataKey}
              dataKey={dataset.dataKey}
              type={dataset.type || "monotone"}
              stroke={dataset.color || "var(--chart-1)"}
              strokeWidth={dataset.strokeWidth || 2}
              strokeDasharray={dataset.strokeDasharray}
              dot={dataset.showDots !== false ? {
                fill: dataset.color || "var(--chart-1)",
                r: dataset.dotSize || 4,
              } : false}
              activeDot={dataset.showDots !== false ? {
                r: dataset.activeDotSize || 6,
              } : false}
              {...defaultLineProps}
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
            </Line>
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LineChartWithLabelsVisual;