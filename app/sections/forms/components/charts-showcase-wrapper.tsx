"use client";

import RadarChartVisual from "@/components/visual_elements/visual-element-22-radar-chart";
import LineChartWithLabelsVisual from "@/components/visual_elements/visual-element-24-line-chart-with-labels";
import BarChartWithLabelsVisual from "@/components/visual_elements/visual-element-25-bar-chart-with-labels";

// Demo data themed on the pipeline the starter actually tracks:
// conversations in → leads → bookings → purchases.

const channelRadarData = [
  { axis: "WhatsApp", conversations: 82, bookings: 41 },
  { axis: "Instagram", conversations: 64, bookings: 22 },
  { axis: "Web Chat", conversations: 71, bookings: 35 },
  { axis: "Voice", conversations: 45, bookings: 28 },
  { axis: "Telegram", conversations: 30, bookings: 9 },
  { axis: "Messenger", conversations: 38, bookings: 12 },
];

const weeklyLeads = [
  { week: "W1", leads: 14, purchases: 3 },
  { week: "W2", leads: 22, purchases: 6 },
  { week: "W3", leads: 19, purchases: 5 },
  { week: "W4", leads: 31, purchases: 9 },
  { week: "W5", leads: 27, purchases: 11 },
  { week: "W6", leads: 36, purchases: 14 },
];

const funnelRevenue = [
  { funnel: "Receptionist", revenue: 3970 },
  { funnel: "WhatsApp", revenue: 2840 },
  { funnel: "Coaching", revenue: 2190 },
  { funnel: "Chocolate", revenue: 640 },
];

export default function ChartsShowcaseWrapper() {
  return (
    <div className="grid gap-12 lg:grid-cols-2">
      <div>
        <h3 className="mb-4 font-semibold">Radar — channel performance</h3>
        <RadarChartVisual
          data={channelRadarData}
          datasets={[
            { name: "Conversations", dataKey: "conversations", color: "#8b6dff", fillOpacity: 0.25 },
            { name: "Bookings", dataKey: "bookings", color: "#10b981", fillOpacity: 0.25 },
          ]}
          className="h-[320px]"
        />
      </div>

      <div>
        <h3 className="mb-4 font-semibold">Line — leads &amp; purchases by week</h3>
        <LineChartWithLabelsVisual
          data={weeklyLeads}
          xAxisDataKey="week"
          datasets={[
            { dataKey: "leads", name: "Leads", color: "#8b6dff", showLabel: true },
            { dataKey: "purchases", name: "Purchases", color: "#10b981", showLabel: true },
          ]}
          className="h-[320px]"
        />
      </div>

      <div>
        <h3 className="mb-4 font-semibold">Bar — revenue by funnel</h3>
        <BarChartWithLabelsVisual
          data={funnelRevenue}
          xAxisDataKey="funnel"
          datasets={[
            {
              dataKey: "revenue",
              name: "Revenue",
              color: "#2563eb",
              radius: [6, 6, 0, 0],
              showLabel: true,
              labelFormatter: (value: number) => `$${value}`,
            },
          ]}
          className="h-[320px]"
        />
      </div>

    </div>
  );
}
