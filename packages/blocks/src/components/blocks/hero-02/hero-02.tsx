/**
 * Hero 02 — split hero over a drifting fluid gradient: copy and calls to action
 * on the left, a live analytics dashboard in an app window on the right.
 *
 * The dashboard is real: KPI tiles and an ECharts area chart, so it stays sharp
 * at any size and follows the theme. Placeholder copy for a made-up product;
 * replace the strings, the numbers and the data.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import TrendingUp from "lucide-solid/icons/trending-up";
import { For } from "solid-js";

import { FluidGradient } from "@/components/effects/fluid-gradient";
import { WindowFrame } from "@/components/effects/window-frame";
import { EChartsAreaChart } from "@/components/solid-charts/charts/area-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/area-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const TRAFFIC = [
  { day: "Mon", thisWeek: 4200, lastWeek: 3900 },
  { day: "Tue", thisWeek: 5100, lastWeek: 4300 },
  { day: "Wed", thisWeek: 4800, lastWeek: 4700 },
  { day: "Thu", thisWeek: 6900, lastWeek: 5200 },
  { day: "Fri", thisWeek: 7400, lastWeek: 5600 },
  { day: "Sat", thisWeek: 6100, lastWeek: 5100 },
  { day: "Sun", thisWeek: 8300, lastWeek: 5900 },
];

const CONFIG: ChartConfig = {
  thisWeek: {
    label: "This week",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
  lastWeek: {
    label: "Last week",
    colors: { light: ["oklch(0.72 0.1 200)"], dark: ["oklch(0.78 0.1 200)"] },
  },
};

const KPIS = [
  { label: "Requests", value: "42.8k", change: "+18%" },
  { label: "p95 latency", value: "84ms", change: "−12%" },
  { label: "Error rate", value: "0.4%", change: "−31%" },
];

export function Hero02() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <FluidGradient class="opacity-60" />

      <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 lg:grid-cols-[1fr_1.15fr] lg:py-32">
        <div>
          <Badge variant="outline" class="rounded-full bg-background/60 backdrop-blur">
            Relay 2.0
          </Badge>
          <h1 class="mt-6 text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            See every request before your users do
          </h1>
          <p class="mt-6 max-w-lg text-base text-pretty text-muted-foreground sm:text-lg">
            Relay traces traffic across every service in real time, so a slow endpoint
            shows up on your dashboard minutes before it shows up in a support ticket.
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="brand"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Start free trial
              <ArrowRight />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#docs" {...p()} />}
            >
              Read the docs
            </Button>
          </div>
        </div>

        <WindowFrame
          address="app.relay.dev/overview"
          class="bg-background/80 backdrop-blur"
        >
          <div class="p-5">
            <div class="grid grid-cols-3 gap-3">
              <For each={KPIS}>
                {(kpi) => (
                  <div class="rounded-lg border border-border bg-background p-3">
                    <p class="text-xs text-muted-foreground">{kpi.label}</p>
                    <p class="mt-1 text-xl font-semibold tracking-tight text-foreground">
                      {kpi.value}
                    </p>
                    <p class="mt-1 inline-flex items-center gap-1 text-xs text-success">
                      <TrendingUp class="size-3" />
                      {kpi.change}
                    </p>
                  </div>
                )}
              </For>
            </div>
            <div class="mt-4 h-56 rounded-lg border border-border bg-background p-2">
              <EChartsAreaChart
                data={TRAFFIC}
                config={CONFIG}
                xDataKey="day"
                class="h-full w-full"
              >
                <EChartsAreaChart.Grid />
                <EChartsAreaChart.XAxis dataKey="day" />
                <EChartsAreaChart.Tooltip />
                <EChartsAreaChart.Area
                  dataKey="thisWeek"
                  variant="gradient"
                  strokeVariant="solid"
                  strokeWidth={2}
                />
                <EChartsAreaChart.Area
                  dataKey="lastWeek"
                  variant="none"
                  strokeVariant="dashed"
                  strokeWidth={1.5}
                />
              </EChartsAreaChart>
            </div>
          </div>
        </WindowFrame>
      </div>
    </section>
  );
}
