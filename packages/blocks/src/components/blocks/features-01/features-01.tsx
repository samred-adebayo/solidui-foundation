/**
 * Features 01 — a bento grid of five tiles, each showing a feature rather than
 * describing it: a live chart, working controls, a typed code snippet, a stack
 * of alerts, and a 30-day uptime strip.
 *
 * Every visual is real markup and components, so it themes and scales. The
 * grid is six columns on large screens (4+2 on the first row, 2+2+2 on the
 * second) and stacks on small ones. Placeholder copy and data for a made-up
 * product.
 */
import Bell from "lucide-solid/icons/bell";
import { For, type JSX } from "solid-js";

import { PatternBackground } from "@/components/effects/pattern-background";
import { EChartsAreaChart } from "@/components/solid-charts/charts/area-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/area-chart";
import { SegmentGroup, SegmentGroupItem } from "@/components/ui/segment-group";
import { Switch, SwitchLabel } from "@/components/ui/switch";

const SIGNUPS = [
  { week: "W1", signups: 120 },
  { week: "W2", signups: 180 },
  { week: "W3", signups: 160 },
  { week: "W4", signups: 240 },
  { week: "W5", signups: 310 },
  { week: "W6", signups: 290 },
  { week: "W7", signups: 380 },
  { week: "W8", signups: 460 },
];

const CONFIG: ChartConfig = {
  signups: {
    label: "Signups",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
};

const ALERTS = [
  { title: "Checkout latency above 400ms", time: "now" },
  { title: "Deploy #482 finished", time: "2m" },
  { title: "New region: São Paulo", time: "1h" },
];

/** 30 days of uptime; one partial outage. */
const UPTIME = Array.from({ length: 30 }, (_, i) => (i === 19 ? "partial" : "up"));

const SNIPPET = `const report = await client.metrics({
  metric: "signups",
  range: "8w",
});

report.series[0].signups;
//               ^? number`;

function Tile(props: {
  title: string;
  description: string;
  class?: string;
  children: JSX.Element;
}) {
  return (
    <div
      class={`relative flex flex-col overflow-hidden rounded-2xl border border-border bg-muted/30 ${props.class ?? ""}`}
    >
      <div class="p-6 pb-0">
        <h3 class="text-base font-semibold text-foreground">{props.title}</h3>
        <p class="mt-1 text-sm text-muted-foreground">{props.description}</p>
      </div>
      <div class="relative flex-1 p-6">{props.children}</div>
    </div>
  );
}

export function Features01() {
  return (
    <section class="bg-background py-24">
      <div class="mx-auto max-w-6xl px-6">
        <p class="text-sm font-medium text-brand">Northstar</p>
        <h2 class="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl">
          Everything a product dashboard needs, already wired up
        </h2>
        <p class="mt-4 max-w-2xl text-base text-pretty text-muted-foreground">
          Metrics, settings, alerts and status pages that work together out of the box, so
          your team ships the product instead of the plumbing around it.
        </p>

        <div class="mt-12 grid gap-4 lg:grid-cols-6">
          <Tile
            title="Live metrics"
            description="Charts that update as events arrive, with no refresh and no query to write."
            class="lg:col-span-4"
          >
            <div class="h-48">
              <EChartsAreaChart
                data={SIGNUPS}
                config={CONFIG}
                xDataKey="week"
                class="h-full w-full"
              >
                <EChartsAreaChart.Grid />
                <EChartsAreaChart.XAxis dataKey="week" />
                <EChartsAreaChart.Tooltip />
                <EChartsAreaChart.Area
                  dataKey="signups"
                  variant="gradient"
                  strokeVariant="solid"
                  strokeWidth={2}
                />
              </EChartsAreaChart>
            </div>
          </Tile>

          <Tile
            title="Settings that feel native"
            description="Real controls, keyboard and screen-reader ready."
            class="lg:col-span-2"
          >
            <div class="flex flex-col gap-4 rounded-xl border border-border bg-background p-4">
              <Switch defaultChecked>
                <SwitchLabel>Weekly digest</SwitchLabel>
              </Switch>
              <Switch>
                <SwitchLabel>Slack alerts</SwitchLabel>
              </Switch>
              <SegmentGroup defaultValue="weekly">
                <SegmentGroupItem value="daily">Daily</SegmentGroupItem>
                <SegmentGroupItem value="weekly">Weekly</SegmentGroupItem>
                <SegmentGroupItem value="monthly">Monthly</SegmentGroupItem>
              </SegmentGroup>
            </div>
          </Tile>

          <Tile
            title="Typed end to end"
            description="One client, inferred types, no schema to keep in sync."
            class="lg:col-span-2"
          >
            <pre class="overflow-x-auto rounded-xl border border-border bg-background p-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
              <code>{SNIPPET}</code>
            </pre>
          </Tile>

          <Tile
            title="Alerts where you work"
            description="Routed to the right channel, grouped so nobody gets paged twice."
            class="lg:col-span-2"
          >
            <PatternBackground
              variant="dots"
              size={16}
              fade="radial"
              class="text-foreground/15"
            />
            <div class="relative flex flex-col gap-2">
              <For each={ALERTS}>
                {(alert, i) => (
                  <div
                    class="flex items-center gap-3 rounded-lg border border-border bg-background px-3 py-2 shadow-[0_8px_20px_-12px_rgb(0_0_0/0.3)]"
                    style={{
                      opacity: 1 - i() * 0.22,
                      transform: `scale(${1 - i() * 0.03})`,
                    }}
                  >
                    <span class="grid size-7 shrink-0 place-items-center rounded-md bg-brand/12 text-brand">
                      <Bell class="size-3.5" />
                    </span>
                    <span class="min-w-0 flex-1 truncate text-xs font-medium text-foreground">
                      {alert.title}
                    </span>
                    <span class="text-[10px] text-muted-foreground">{alert.time}</span>
                  </div>
                )}
              </For>
            </div>
          </Tile>

          <Tile
            title="A status page for free"
            description="Uptime your customers can check before they ask."
            class="lg:col-span-2"
          >
            <div class="rounded-xl border border-border bg-background p-4">
              <div class="flex items-baseline justify-between">
                <span class="text-sm font-medium text-foreground">API</span>
                <span class="text-xs text-success">99.97% uptime</span>
              </div>
              <div
                class="mt-3 flex h-8 gap-[3px]"
                role="img"
                aria-label="30 days of uptime, one partial outage"
              >
                <For each={UPTIME}>
                  {(day) => (
                    <span
                      class="flex-1 rounded-[2px]"
                      classList={{
                        "bg-success/70": day === "up",
                        "bg-warning": day === "partial",
                      }}
                    />
                  )}
                </For>
              </div>
              <div class="mt-2 flex justify-between text-[10px] text-muted-foreground">
                <span>30 days ago</span>
                <span>Today</span>
              </div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}
