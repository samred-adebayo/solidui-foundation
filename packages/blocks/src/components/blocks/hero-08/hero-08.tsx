/**
 * Hero 08 — a "blueprint" hero between dashed guide rails: a release pill, a
 * headline whose second line turns serif and italic, two calls to action with
 * a small mono note, and a live API workbench below.
 *
 * The workbench is real markup: an endpoint list, a request editor, and a
 * response pane with status chips and a latency sparkline (a line chart with
 * its axes hidden). Placeholder copy and data for a made-up product, Keystone.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import Play from "lucide-solid/icons/play";
import { For, type JSX } from "solid-js";

import { GuideRails } from "@/components/effects/guide-rails";
import { WindowFrame } from "@/components/effects/window-frame";
import { EChartsLineChart } from "@/components/solid-charts/charts/line-chart";
import type { ChartConfig } from "@/components/solid-charts/charts/line-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type Method = "GET" | "POST" | "PATCH" | "DELETE";

const METHOD_TONES: Record<Method, string> = {
  GET: "text-success",
  POST: "text-brand",
  PATCH: "text-warning",
  DELETE: "text-destructive",
};

const ENDPOINTS: Array<{ method: Method; path: string; active?: boolean }> = [
  { method: "GET", path: "/v1/charges" },
  { method: "POST", path: "/v1/charges", active: true },
  { method: "GET", path: "/v1/charges/:id" },
  { method: "PATCH", path: "/v1/charges/:id" },
  { method: "POST", path: "/v1/refunds" },
  { method: "DELETE", path: "/v1/customers/:id" },
];

const LATENCY = [92, 88, 95, 81, 84, 79, 90, 86, 77, 83, 80, 84].map((ms, i) => ({
  t: String(i),
  ms,
}));

const LATENCY_CONFIG: ChartConfig = {
  ms: {
    label: "Latency (ms)",
    colors: { light: ["oklch(0.52 0.12 168)"], dark: ["oklch(0.76 0.13 168)"] },
  },
};

/** Hidden y-axis, fitted to the data (see stats-01 for why). */
const SPARKLINE = { yAxis: { type: "value", show: false, scale: true } };

/** A line of JSON, with the key in the brand colour. */
function Field(props: { name: string; value: string; last?: boolean; indent?: number }) {
  return (
    <div style={{ "padding-left": `${(props.indent ?? 1) * 1}rem` }}>
      <span class="text-brand">"{props.name}"</span>
      <span class="text-muted-foreground">: </span>
      <span class="text-foreground">{props.value}</span>
      {props.last ? "" : <span class="text-muted-foreground">,</span>}
    </div>
  );
}

function Pane(props: { title: JSX.Element; children: JSX.Element; class?: string }) {
  return (
    <div class={`flex min-w-0 flex-col ${props.class ?? ""}`}>
      <div class="flex h-10 items-center gap-2 border-b border-border px-4 text-xs">
        {props.title}
      </div>
      <div class="flex-1 p-4">{props.children}</div>
    </div>
  );
}

export function Hero08() {
  return (
    <section class="bg-background">
      <GuideRails top={false}>
        <div class="px-6 pt-20 pb-14 sm:pt-28">
          <a
            href="#changelog"
            class="inline-flex items-center gap-2 rounded-full border border-dashed border-border py-1 pr-3 pl-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <span class="rounded-full bg-brand px-2 py-0.5 font-mono text-[11px] text-brand-foreground">
              v3.2
            </span>
            Contract testing is live
            <ArrowRight class="size-3.5" />
          </a>
          <h1 class="mt-7 max-w-4xl text-5xl leading-[1.02] font-semibold tracking-tight text-foreground sm:text-7xl">
            Design the API.
            <br />
            <span class="font-serif font-normal text-brand italic">
              Ship the contract.
            </span>
          </h1>
          <p class="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            Keystone is one workbench for designing, mocking and testing your API, so the
            spec, the docs and the server never disagree.
          </p>
          <div class="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              variant="brand"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Open the workbench
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#docs" {...p()} />}
            >
              Read the docs
            </Button>
            <span class="font-mono text-xs text-muted-foreground sm:ml-3">
              free for solo devs · no card
            </span>
          </div>
        </div>
      </GuideRails>

      <GuideRails>
        <div class="px-4 py-10 sm:px-6">
          <WindowFrame
            address="keystone.dev/payments-api"
            contentClass="grid md:grid-cols-[200px_1fr_1fr]"
          >
            <aside class="border-r border-border bg-muted/30 max-md:hidden">
              <p class="px-4 pt-3 pb-2 text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                Payments API
              </p>
              <For each={ENDPOINTS}>
                {(endpoint) => (
                  <div
                    class="flex items-center gap-2 px-4 py-1.5 font-mono text-[11px]"
                    classList={{
                      "bg-background text-foreground": !!endpoint.active,
                      "text-muted-foreground": !endpoint.active,
                    }}
                  >
                    <span
                      class={`w-11 shrink-0 font-semibold ${METHOD_TONES[endpoint.method]}`}
                    >
                      {endpoint.method}
                    </span>
                    <span class="truncate">{endpoint.path}</span>
                  </div>
                )}
              </For>
            </aside>

            <Pane
              class="border-border md:border-r"
              title={
                <>
                  <span class="font-mono font-semibold text-brand">POST</span>
                  <span class="truncate font-mono text-foreground">/v1/charges</span>
                  <Button variant="brand" size="xs" class="ml-auto">
                    <Play />
                    Send
                  </Button>
                </>
              }
            >
              <div class="flex gap-4 border-b border-border pb-2 text-xs text-muted-foreground">
                <span class="font-medium text-foreground">Body</span>
                <span>Headers</span>
                <span>Auth</span>
              </div>
              <pre class="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed">
                <span class="text-muted-foreground">{"{"}</span>
                <Field name="amount" value="4800" />
                <Field name="currency" value={'"usd"'} />
                <Field name="customer" value={'"cus_8FqL2"'} />
                <Field name="capture" value="true" last />
                <span class="text-muted-foreground">{"}"}</span>
              </pre>
            </Pane>

            <Pane
              class="max-md:border-t max-md:border-border"
              title={
                <>
                  <Badge variant="success">201 Created</Badge>
                  <span class="font-mono text-muted-foreground">84 ms</span>
                  <span class="font-mono text-muted-foreground">1.2 KB</span>
                </>
              }
            >
              <pre class="overflow-x-auto font-mono text-[11px] leading-relaxed">
                <span class="text-muted-foreground">{"{"}</span>
                <Field name="id" value={'"ch_3Pz91"'} />
                <Field name="status" value={'"succeeded"'} />
                <Field name="amount" value="4800" />
                <Field name="livemode" value="false" last />
                <span class="text-muted-foreground">{"}"}</span>
              </pre>
              <div class="mt-4 rounded-lg border border-dashed border-border p-3">
                <div class="flex items-baseline justify-between text-[11px] text-muted-foreground">
                  <span>p50 latency, last 24h</span>
                  <span class="font-mono text-foreground">84 ms</span>
                </div>
                <div class="mt-1 h-12" aria-hidden="true">
                  <EChartsLineChart
                    data={LATENCY}
                    config={LATENCY_CONFIG}
                    xDataKey="t"
                    curveType="monotone"
                    chartOptions={SPARKLINE}
                    class="h-full w-full"
                  >
                    <EChartsLineChart.Line dataKey="ms" strokeWidth={2} />
                  </EChartsLineChart>
                </div>
              </div>
            </Pane>
          </WindowFrame>
        </div>
      </GuideRails>
    </section>
  );
}
