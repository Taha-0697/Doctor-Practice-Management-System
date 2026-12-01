import React from "react";
import { Card } from "@dpms/ui";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const BarChartEl = BarChart as unknown as React.ComponentType<
  Record<string, unknown>
>;
const XAxisEl = XAxis as unknown as React.ComponentType<
  Record<string, unknown>
>;
const YAxisEl = YAxis as unknown as React.ComponentType<
  Record<string, unknown>
>;
const TooltipEl = Tooltip as unknown as React.ComponentType<
  Record<string, unknown>
>;
const BarEl = Bar as unknown as React.ComponentType<Record<string, unknown>>;

export function EarningsChartCard({
  data,
}: {
  data: Array<{ name: string; amount: number }>;
}) {
  return (
    <Card title="Earnings Breakdown (PKR)">
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChartEl data={data}>
            <XAxisEl dataKey="name" />
            <YAxisEl />
            <TooltipEl />
            <BarEl dataKey="amount" fill="#0f766e" />
          </BarChartEl>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
