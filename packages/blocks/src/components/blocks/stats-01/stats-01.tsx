/**
 * Stats 01 — four headline numbers, each with its change and a sparkline of
 * the last twelve periods.
 *
 * The sparklines are line charts with no axes, grid or tooltip, so they read
 * as shape, not as data to inspect, scaled to their own range. Each stat picks its own colour from TONES.
 * Placeholder numbers for a made-up product.
 */
import TrendingDown from "lucide-solid/icons/trending-down";
import TrendingUp from "lucide-solid/icons/trending-up";
import { For, Show } from "solid-js";

import { EChartsLineChart } from "@/components/solid-charts/charts/line-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/line-chart";

const TONES = {
  brand: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  success: { light: ["oklch(50% 0.14 148)"], dark: ["oklch(74% 0.15 148)"] },
};

/**
 * The sparklines hide the y-axis, and an axis that starts at zero flattens any
 * series that lives far from it (96 → 184 would use a third of the height).
 * `scale` fits the range to the data instead. chartOptions is merged shallowly,
 * so this replaces the chart's own (hidden) y-axis entirely.
 */
const SPARKLINE_OPTIONS = { yAxis: { type: "value", show: false, scale: true } };

const STATS: Array<{
  label: string;
  value: string;
  change: string;
  good: boolean;
  up: boolean;
  tone: keyof typeof TONES;
  series: number[];
}> = [
  {
    label: "Monthly recurring revenue",
    value: "$184k",
    change: "+12.4%",
    good: true,
    up: true,
    tone: "brand",
    series: [96, 104, 101, 112, 120, 118, 131, 140, 146, 158, 170, 184],
  },
  {
    label: "Active teams",
    value: "3,812",
    change: "+8.1%",
    good: true,
    up: true,
    tone: "brand",
    series: [2400, 2520, 2610, 2700, 2850, 2990, 3100, 3220, 3390, 3510, 3690, 3812],
  },
  {
    label: "Net revenue retention",
    value: "121%",
    change: "+3 pts",
    good: true,
    up: true,
    tone: "success",
    series: [108, 110, 109, 112, 114, 113, 116, 117, 118, 119, 120, 121],
  },
  {
    label: "Churn",
    value: "1.8%",
    change: "−0.6 pts",
    good: true,
    up: false,
    tone: "success",
    series: [3.1, 2.9, 3.0, 2.7, 2.6, 2.5, 2.4, 2.2, 2.1, 2.0, 1.9, 1.8],
  },
];

export function Stats01() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="text-sm font-medium text-brand">By the numbers</p>
            <h2 class="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              A year of compounding growth
            </h2>
          </div>
          <p class="text-sm text-muted-foreground">
            Trailing twelve months, updated daily
          </p>
        </div>

        <div class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <For each={STATS}>
            {(stat) => {
              const data = stat.series.map((value, i) => ({
                period: String(i + 1),
                value,
              }));
              const config: ChartConfig = {
                value: { label: stat.label, colors: TONES[stat.tone] },
              };
              return (
                <div class="rounded-2xl border border-border bg-muted/30 p-5">
                  <p class="text-sm text-muted-foreground">{stat.label}</p>
                  <p class="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                    {stat.value}
                  </p>
                  <p
                    class="mt-1 inline-flex items-center gap-1 text-xs font-medium"
                    classList={{
                      "text-success": stat.good,
                      "text-destructive": !stat.good,
                    }}
                  >
                    <Show when={stat.up} fallback={<TrendingDown class="size-3.5" />}>
                      <TrendingUp class="size-3.5" />
                    </Show>
                    {stat.change}
                  </p>
                  <div class="mt-4 h-14" aria-hidden="true">
                    <EChartsLineChart
                      data={data}
                      config={config}
                      xDataKey="period"
                      curveType="monotone"
                      chartOptions={SPARKLINE_OPTIONS}
                      class="h-full w-full"
                    >
                      <EChartsLineChart.Line dataKey="value" strokeWidth={2} />
                    </EChartsLineChart>
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </section>
  );
}
