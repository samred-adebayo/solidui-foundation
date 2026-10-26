/**
 * Hero 04 — centred copy above a tilted app window holding a real product UI
 * (sidebar, bar chart, transactions), fading into a static row of logos.
 *
 * The product shot is built from live components rather than an image, so it
 * is sharp, themeable and costs no asset. Placeholder copy and data for a
 * made-up product; replace them.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import ChartColumn from "lucide-solid/icons/chart-column";
import CreditCard from "lucide-solid/icons/credit-card";
import FileText from "lucide-solid/icons/file-text";
import LayoutDashboard from "lucide-solid/icons/layout-dashboard";
import Settings from "lucide-solid/icons/settings";
import { For } from "solid-js";

import { WindowFrame } from "@/components/effects/window-frame";
import { EChartsBarChart } from "@/components/solid-charts/charts/bar-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/bar-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const NAV = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Payments", icon: CreditCard },
  { label: "Reports", icon: ChartColumn },
  { label: "Invoices", icon: FileText },
  { label: "Settings", icon: Settings },
];

const CASHFLOW = [
  { month: "Jan", inflow: 48, outflow: 31 },
  { month: "Feb", inflow: 52, outflow: 35 },
  { month: "Mar", inflow: 61, outflow: 38 },
  { month: "Apr", inflow: 58, outflow: 41 },
  { month: "May", inflow: 72, outflow: 44 },
  { month: "Jun", inflow: 80, outflow: 46 },
];

const CONFIG: ChartConfig = {
  inflow: {
    label: "Inflow",
    colors: { light: ["oklch(0.5 0.134 242.749)"], dark: ["oklch(0.7 0.13 240)"] },
  },
  outflow: {
    label: "Outflow",
    colors: { light: ["oklch(0.82 0.04 240)"], dark: ["oklch(0.45 0.05 240)"] },
  },
};

const PAYMENTS = [
  { name: "Northgate Supply", amount: "$12,400.00", status: "Paid" },
  { name: "Atlas Freight", amount: "$3,120.50", status: "Pending" },
  { name: "Juniper Studio", amount: "$860.00", status: "Paid" },
];

const LOGOS = [
  "Kitestring",
  "Harbor & Co",
  "Pinecrest",
  "Vantage",
  "Outlier",
  "Meridian",
];

export function Hero04() {
  return (
    <section class="relative isolate overflow-hidden bg-background">
      <div class="mx-auto flex max-w-6xl flex-col items-center px-6 pt-24 text-center sm:pt-32">
        <h1 class="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.05]">
          Close the books in days, not weeks
        </h1>
        <p class="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
          Ledgerline matches payments, chases invoices and reconciles every account
          automatically, so month-end is a review, not a rescue.
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button
            variant="brand"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#start" {...p()} />}
          >
            Get started
            <ArrowRight />
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="h-11 px-5 text-base"
            asChild={(p) => <a href="#sales" {...p()} />}
          >
            Talk to sales
          </Button>
        </div>

        <div class="relative mt-16 h-[420px] w-full overflow-hidden [perspective:1600px] sm:h-[500px]">
          <WindowFrame
            address="app.ledgerline.com"
            class="mx-auto max-w-5xl origin-top [transform:rotateX(14deg)]"
            contentClass="grid grid-cols-[180px_1fr] text-left max-sm:grid-cols-1"
          >
            <nav class="border-r border-border bg-muted/40 p-3 max-sm:hidden">
              <For each={NAV}>
                {(item) => (
                  <div
                    class="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground data-active:bg-background data-active:text-foreground data-active:shadow-xs"
                    data-active={item.active ? "" : undefined}
                  >
                    <item.icon class="size-4" />
                    {item.label}
                  </div>
                )}
              </For>
            </nav>
            <div class="p-5">
              <div class="flex items-baseline justify-between">
                <div>
                  <p class="text-xs text-muted-foreground">Net cash flow, H1</p>
                  <p class="text-2xl font-semibold tracking-tight text-foreground">
                    $148,230
                  </p>
                </div>
                <Badge variant="success">+24% vs last year</Badge>
              </div>
              <div class="mt-4 h-48">
                <EChartsBarChart
                  data={CASHFLOW}
                  config={CONFIG}
                  xDataKey="month"
                  class="h-full w-full"
                >
                  <EChartsBarChart.Grid />
                  <EChartsBarChart.XAxis dataKey="month" />
                  <EChartsBarChart.Tooltip />
                  <EChartsBarChart.Bar dataKey="inflow" />
                  <EChartsBarChart.Bar dataKey="outflow" />
                </EChartsBarChart>
              </div>
              <div class="mt-4 divide-y divide-border rounded-lg border border-border">
                <For each={PAYMENTS}>
                  {(payment) => (
                    <div class="flex items-center justify-between px-3 py-2 text-sm">
                      <span class="text-foreground">{payment.name}</span>
                      <span class="flex items-center gap-3">
                        <span class="text-muted-foreground tabular-nums">
                          {payment.amount}
                        </span>
                        <Badge
                          variant={payment.status === "Paid" ? "secondary" : "warning"}
                        >
                          {payment.status}
                        </Badge>
                      </span>
                    </div>
                  )}
                </For>
              </div>
            </div>
          </WindowFrame>
          <div class="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-background via-background/80 to-transparent" />
        </div>

        <div class="relative mt-8 w-full pb-20">
          <p class="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            Finance teams at
          </p>
          <div class="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            <For each={LOGOS}>
              {(name) => (
                <span class="text-lg font-semibold tracking-tight text-muted-foreground/70">
                  {name}
                </span>
              )}
            </For>
          </div>
        </div>
      </div>
    </section>
  );
}
