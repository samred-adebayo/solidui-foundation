/**
 * The home page's showpiece: all eight chart types at once, as one dashboard
 * for a made-up shop. Every panel is the chart itself, drawn live, and is
 * labelled with the chart it is and linked to that chart's page.
 *
 * It sits on its own dark blue ground in both themes. The `dark` class on the
 * stage is what the charts read their colours through, so they draw for a dark
 * surface whatever the page around them is doing.
 */
import { EChartsAreaChart } from "@solidui/charts/area-chart";
import { EChartsBarChart } from "@solidui/charts/bar-chart";
import { EChartsComposedChart } from "@solidui/charts/composed-chart";
import { EChartsLineChart } from "@solidui/charts/line-chart";
import { EChartsPieChart } from "@solidui/charts/pie-chart";
import { EChartsRadarChart } from "@solidui/charts/radar-chart";
import { EChartsRadialChart } from "@solidui/charts/radial-chart";
import { EChartsSankeyChart } from "@solidui/charts/sankey-chart";
import { Link } from "@tanstack/solid-router";
import ArrowUpRight from "lucide-solid/icons/arrow-up-right";
import { type JSX, Show, createSignal, onCleanup, onMount } from "solid-js";

import { cn } from "~/lib/utils";

import {
  CHANNEL_CONFIG,
  CHANNELS,
  DEVICE_CONFIG,
  DEVICES,
  GOAL_CONFIG,
  GOALS,
  JOURNEY,
  JOURNEY_CONFIG,
  MONTHS,
  REVENUE_CONFIG,
  REVIEW_CONFIG,
  REVIEWS,
  SIGNUP_CONFIG,
  VISITOR_CONFIG,
} from "./data";

/** The stage's own surface colours, set over the dark theme's. */
const STAGE: JSX.CSSProperties = {
  "--background": "oklch(0.25 0.075 262)",
  "--foreground": "oklch(0.97 0.01 255)",
  "--muted": "oklch(0.31 0.08 262)",
  "--muted-foreground": "oklch(0.78 0.045 255)",
  "--popover": "oklch(0.21 0.07 262)",
  "--popover-foreground": "oklch(0.97 0.01 255)",
  "--border": "oklch(0.4 0.075 262)",
};

/**
 * One panel: what the numbers are, the chart type as a link to its page, and
 * the chart. Panels draw their own right and bottom edges; the stage clips the
 * outermost ones.
 */
function Panel(props: {
  title: string;
  figure: string;
  chart: string;
  /** The chart's page, as a docs slug: `charts/area-chart`. */
  page: string;
  /** A panel that sits two to a row on a phone, where only the title fits. */
  small?: boolean;
  class?: string;
  children: JSX.Element;
}) {
  return (
    <section
      class={cn(
        "flex min-w-0 flex-col border-r border-b border-dashed border-border",
        props.class,
      )}
    >
      <header class="flex items-baseline justify-between gap-3 px-4 pt-4">
        <h3 class="min-w-0 truncate text-sm font-medium">
          {props.title}
          <span
            class={cn(
              "ml-2 font-normal text-muted-foreground tabular-nums",
              props.small && "max-sm:hidden",
            )}
          >
            {props.figure}
          </span>
        </h3>
        <Link
          to="/docs/$"
          params={{ _splat: props.page }}
          class="group flex shrink-0 items-center gap-0.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {props.chart}
          <ArrowUpRight class="size-3 opacity-60 transition-opacity group-hover:opacity-100" />
        </Link>
      </header>
      <div class="min-h-0 grow px-2 pt-1 pb-2">{props.children}</div>
    </section>
  );
}

const short = (value: string) => value.slice(0, 3);

export function Dashboard() {
  // The sankey's stage names are drawn beside each node, which needs room a
  // phone does not have: there the tooltip carries them instead.
  const [roomy, setRoomy] = createSignal(false);
  onMount(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setRoomy(query.matches);
    update();
    query.addEventListener("change", update);
    onCleanup(() => query.removeEventListener("change", update));
  });

  return (
    <div class="dark overflow-hidden bg-background text-foreground" style={STAGE}>
      <div class="-mr-px -mb-px grid grid-cols-2 lg:grid-cols-12">
        <Panel
          title="Revenue"
          figure="$102k in December"
          chart="Area chart"
          page="charts/area-chart"
          class="col-span-2 h-64 lg:col-span-5 lg:h-72"
        >
          <EChartsAreaChart
            data={MONTHS}
            config={REVENUE_CONFIG}
            xDataKey="month"
            stackType="stacked"
            class="h-full w-full"
          >
            <EChartsAreaChart.Grid />
            <EChartsAreaChart.XAxis dataKey="month" />
            <EChartsAreaChart.Tooltip />
            <EChartsAreaChart.Area
              dataKey="plans"
              variant="gradient"
              strokeVariant="solid"
            />
            <EChartsAreaChart.Area
              dataKey="orders"
              variant="hatched"
              strokeVariant="solid"
            />
          </EChartsAreaChart>
        </Panel>

        <Panel
          title="Visitors"
          figure="740 a day"
          chart="Line chart"
          page="charts/line-chart"
          class="col-span-2 h-56 lg:col-span-4 lg:h-72"
        >
          <EChartsLineChart
            data={MONTHS}
            config={VISITOR_CONFIG}
            xDataKey="month"
            class="h-full w-full"
          >
            <EChartsLineChart.XAxis dataKey="month" />
            <EChartsLineChart.Tooltip />
            <EChartsLineChart.Line
              dataKey="lastYear"
              strokeVariant="dashed"
              curveType="smooth"
            />
            <EChartsLineChart.Line dataKey="visitors" glowing curveType="smooth" />
          </EChartsLineChart>
        </Panel>

        <Panel
          title="Targets"
          figure="3 regions"
          chart="Radial chart"
          page="charts/radial-chart"
          small
          class="h-56 lg:col-span-3 lg:h-72"
        >
          <EChartsRadialChart
            data={GOALS}
            config={GOAL_CONFIG}
            nameKey="region"
            max={100}
            innerRadius="35%"
            class="h-full w-full"
          >
            <EChartsRadialChart.Tooltip />
            <EChartsRadialChart.RadialBar
              dataKey="done"
              showBackground
              cornerRadius={10}
            />
          </EChartsRadialChart>
        </Panel>

        <Panel
          title="Devices"
          figure="9,850 sessions"
          chart="Pie chart"
          page="charts/pie-chart"
          small
          class="h-56 lg:order-last lg:col-span-3 lg:h-72"
        >
          <EChartsPieChart
            data={DEVICES}
            config={DEVICE_CONFIG}
            nameKey="device"
            dataKey="sessions"
            class="h-full w-full"
          >
            <EChartsPieChart.Pie innerRadius="55%" cornerRadius={4} paddingAngle={3} />
            <EChartsPieChart.Tooltip />
          </EChartsPieChart>
        </Panel>

        <Panel
          title="Orders by channel"
          figure="1,352"
          chart="Bar chart"
          page="charts/bar-chart"
          class="col-span-2 h-56 lg:col-span-4 lg:h-64"
        >
          <EChartsBarChart
            data={CHANNELS}
            config={CHANNEL_CONFIG}
            xDataKey="channel"
            class="h-full w-full"
          >
            <EChartsBarChart.XAxis dataKey="channel" />
            <EChartsBarChart.Tooltip />
            <EChartsBarChart.Bar dataKey="orders" variant="duotone" />
          </EChartsBarChart>
        </Panel>

        <Panel
          title="Customers"
          figure="245 in December"
          chart="Composed chart"
          page="charts/composed-chart"
          class="col-span-2 h-56 lg:col-span-4 lg:h-64"
        >
          <EChartsComposedChart
            data={MONTHS}
            config={SIGNUP_CONFIG}
            xDataKey="month"
            class="h-full w-full"
          >
            <EChartsComposedChart.XAxis dataKey="month" tickFormatter={short} />
            <EChartsComposedChart.Tooltip />
            <EChartsComposedChart.Bar dataKey="signups" variant="gradient" />
            <EChartsComposedChart.Line dataKey="returning" curveType="smooth">
              <EChartsComposedChart.Dot variant="border" />
            </EChartsComposedChart.Line>
          </EChartsComposedChart>
        </Panel>

        <Panel
          title="Reviews"
          figure="6 scores"
          chart="Radar chart"
          page="charts/radar-chart"
          class="col-span-2 h-64 lg:col-span-4 lg:h-64"
        >
          <EChartsRadarChart data={REVIEWS} config={REVIEW_CONFIG} class="h-full w-full">
            <EChartsRadarChart.PolarGrid />
            <EChartsRadarChart.PolarAngleAxis />
            <EChartsRadarChart.Tooltip />
            <EChartsRadarChart.Radar dataKey="lastYear" variant="lines" />
            <EChartsRadarChart.Radar dataKey="thisYear" />
          </EChartsRadarChart>
        </Panel>

        <Panel
          title="From visit to purchase"
          figure="41% buy"
          chart="Sankey chart"
          page="charts/sankey-chart"
          class="col-span-2 h-72 lg:col-span-9 lg:h-72"
        >
          <EChartsSankeyChart
            data={JOURNEY}
            config={JOURNEY_CONFIG}
            class="h-full w-full"
          >
            <EChartsSankeyChart.Node>
              <Show when={roomy()}>
                <EChartsSankeyChart.NodeLabel position="outside" />
              </Show>
            </EChartsSankeyChart.Node>
            <EChartsSankeyChart.Link />
            <EChartsSankeyChart.Tooltip />
          </EChartsSankeyChart>
        </Panel>
      </div>
    </div>
  );
}
