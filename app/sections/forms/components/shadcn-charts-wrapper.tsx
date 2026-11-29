"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import { ChartPieDonutText } from "./chart-pie-donut-text";
import { ChartRadialText } from "./chart-radial-text";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";

/**
 * Charts built the shadcn way: Recharts primitives composed inside
 * ChartContainer, colors from the chart config (--chart-N tokens via
 * var(--color-KEY)). No wrapper abstraction — this is the pattern for
 * NEW charts; the visual_elements charts above are pre-built displays.
 */

const monthlyData = [
  { month: "January", conversations: 186, bookings: 80 },
  { month: "February", conversations: 305, bookings: 200 },
  { month: "March", conversations: 237, bookings: 120 },
  { month: "April", conversations: 173, bookings: 190 },
  { month: "May", conversations: 209, bookings: 130 },
  { month: "June", conversations: 314, bookings: 240 },
];

const monthlyConfig = {
  conversations: {
    label: "Conversations",
    color: "var(--chart-1)",
  },
  bookings: {
    label: "Bookings",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export default function ShadcnChartsWrapper({
  charts = "all",
}: {
  charts?: "all" | "bars";
} = {}) {
  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div className="min-w-0">
        <h3 className="mb-4 font-semibold">Bar — grid, axis, tooltip, legend</h3>
        <ChartContainer config={monthlyConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={monthlyData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="conversations" fill="var(--color-conversations)" radius={4} />
            <Bar dataKey="bookings" fill="var(--color-bookings)" radius={4} />
          </BarChart>
        </ChartContainer>
      </div>

      <div className="min-w-0">
        <h3 className="mb-4 font-semibold">Area — stacked</h3>
        <ChartContainer config={monthlyConfig} className="min-h-[300px] w-full">
          <AreaChart accessibilityLayer data={monthlyData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
            <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              dataKey="bookings"
              type="natural"
              fill="var(--color-bookings)"
              fillOpacity={0.4}
              stroke="var(--color-bookings)"
              stackId="a"
            />
            <Area
              dataKey="conversations"
              type="natural"
              fill="var(--color-conversations)"
              fillOpacity={0.4}
              stroke="var(--color-conversations)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </div>

      {charts === "all" && (
        <>
          <div className="min-w-0">
            <h3 className="mb-4 font-semibold">Donut with center text</h3>
            <ChartPieDonutText />
          </div>

          <div className="min-w-0">
            <h3 className="mb-4 font-semibold">Radial with center text</h3>
            <ChartRadialText />
          </div>
        </>
      )}
    </div>
  );
}
