"use client";

import React from "react";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { cn } from "@/lib/utils";

export interface RadarDataPoint {
  axis: string;
  [key: string]: string | number;
}

export interface RadarChartDataset {
  name: string;
  dataKey: string;
  color: string;
  fillOpacity?: number;
  strokeWidth?: number;
}

// Define only the props we actually use for customization
interface AngleAxisCustomProps {
  className?: string;
  tick?: {
    fill?: string;
    fontSize?: number;
  };
}

interface PolarGridCustomProps {
  className?: string;
  gridType?: "polygon" | "circle";
  radialLines?: boolean;
}

interface LegendCustomProps {
  verticalAlign?: "top" | "middle" | "bottom";
  align?: "left" | "center" | "right";
  wrapperStyle?: React.CSSProperties;
  iconType?: "line" | "square" | "rect" | "circle" | "cross" | "diamond" | "star" | "triangle" | "wye";
}

export interface RadarChartProps {
  data: RadarDataPoint[];
  datasets: RadarChartDataset[];
  className?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  showTooltip?: boolean;
  gridType?: "polygon" | "circle";
  angleAxisProps?: AngleAxisCustomProps;
  polarGridProps?: PolarGridCustomProps;
  legendProps?: LegendCustomProps;
  chartMargin?: { top?: number; right?: number; bottom?: number; left?: number };
  animationDuration?: number;
  animationEasing?: "ease" | "ease-in" | "ease-out" | "ease-in-out" | "linear";
  domain?: [number, number];
  showRadiusAxis?: boolean;
}

const RadarChartVisual: React.FC<RadarChartProps> = ({
  data,
  datasets,
  className,
  showGrid = true,
  showLegend = true,
  showTooltip = true,
  gridType = "polygon",
  angleAxisProps = {},
  polarGridProps = {},
  legendProps = {},
  chartMargin = { top: 20, right: 30, bottom: 20, left: 30 },
  animationDuration = 300,
  animationEasing = "ease-out",
  domain = [0, 100],
  showRadiusAxis = false,
}) => {
  return (
    <div className={cn("w-full h-full", className)}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={chartMargin}>
          {showGrid && (
            <PolarGrid
              gridType={polarGridProps.gridType || gridType}
              radialLines={polarGridProps.radialLines !== false}
              className={polarGridProps.className || "opacity-20"}
            />
          )}
          <PolarAngleAxis
            dataKey="axis"
            className={angleAxisProps.className || "text-xs"}
            tick={angleAxisProps.tick || { fill: "currentColor", fontSize: 12 }}
          />
          <PolarRadiusAxis
            domain={domain}
            tick={showRadiusAxis}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />

          {datasets.map((dataset, index) => (
            <Radar
              key={`${dataset.dataKey}-${index}`}
              name={dataset.name}
              dataKey={dataset.dataKey}
              stroke={dataset.color}
              fill={dataset.color}
              fillOpacity={dataset.fillOpacity || 0.6}
              strokeWidth={dataset.strokeWidth || 2}
              animationDuration={animationDuration}
              animationEasing={animationEasing}
              isAnimationActive={true}
            />
          ))}

          {showLegend && (
            <Legend
              verticalAlign={legendProps.verticalAlign || "bottom"}
              align={legendProps.align || "center"}
              wrapperStyle={legendProps.wrapperStyle || { paddingTop: "20px" }}
              iconType={legendProps.iconType || "line"}
            />
          )}

          {showTooltip && (
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(30, 41, 59, 0.95)", // slate-800 with opacity
                border: "1px solid #475569", // slate-600
                borderRadius: "6px",
                fontSize: "12px",
                color: "#f1f5f9", // slate-100 for text
              }}
              formatter={(value: number | string) => `${value}%`}
            />
          )}
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RadarChartVisual;