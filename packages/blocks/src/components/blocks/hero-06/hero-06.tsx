/**
 * Hero 06 — a measured "canvas": rulers along two edges, dashed margin
 * guides at the content edges, centred copy, and three stat tiles that each sit on a scale with a
 * marker at its value.
 *
 * Placeholder copy and numbers for a made-up product. Each stat's `at` is the
 * marker position along its scale, 0–100.
 */
import ArrowRight from "lucide-solid/icons/arrow-right";
import { For } from "solid-js";

import { Ruler } from "@/components/effects/ruler";
import { Button } from "@/components/ui/button";

const STATS = [
  { label: "p50 latency", value: "84", unit: "ms", at: 28 },
  { label: "Uptime, 90 days", value: "99.98", unit: "%", at: 92 },
  { label: "Regressions caught", value: "1,204", unit: "", at: 64 },
];

export function Hero06() {
  return (
    <section class="relative isolate overflow-hidden bg-background px-4 py-10 sm:px-8">
      <div class="relative mx-auto max-w-6xl rounded-2xl border border-border bg-muted/30">
        <Ruler class="inset-x-0 top-0 ml-8" />
        <Ruler orientation="vertical" class="inset-y-0 left-0 mt-8" />
        <div class="absolute top-0 left-0 size-8 border-r border-b border-border bg-background" />

        <div
          class="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div class="absolute inset-y-0 left-6 border-l border-dashed border-brand/25 sm:left-12" />
          <div class="absolute inset-y-0 right-6 border-l border-dashed border-brand/25 sm:right-12" />
        </div>

        <div class="relative flex flex-col items-center px-6 pt-24 pb-14 text-center sm:px-12 sm:pt-28">
          <span class="rounded-md border border-brand/30 bg-background px-2 py-0.5 font-mono text-xs text-brand">
            Gauge / performance monitoring
          </span>
          <h1 class="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-foreground sm:text-6xl sm:leading-[1.05]">
            Measure every millisecond that matters
          </h1>
          <p class="mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg">
            Gauge benchmarks every pull request against production, so a slow query is a
            failed check, not a Friday incident.
          </p>
          <div class="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              variant="brand"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#start" {...p()} />}
            >
              Add to your repo
              <ArrowRight />
            </Button>
            <Button
              variant="outline"
              size="lg"
              class="h-11 px-5 text-base"
              asChild={(p) => <a href="#benchmarks" {...p()} />}
            >
              See the benchmarks
            </Button>
          </div>

          <div class="mt-16 grid w-full gap-4 text-left sm:grid-cols-3">
            <For each={STATS}>
              {(stat) => (
                <div class="rounded-xl border border-border bg-background p-4 shadow-[0_12px_30px_-18px_rgb(0_0_0/0.25)]">
                  <p class="text-xs text-muted-foreground">{stat.label}</p>
                  <p class="mt-1 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                    {stat.value}
                    <span class="ml-0.5 text-base font-medium text-muted-foreground">
                      {stat.unit}
                    </span>
                  </p>
                  <div class="relative mt-4 h-5">
                    <Ruler step={6} major={5} class="inset-x-0 bottom-0 h-3 rotate-180" />
                    <span
                      class="absolute -top-0.5 size-0 -translate-x-1/2 border-x-[5px] border-t-[7px] border-x-transparent border-t-brand"
                      style={{ left: `${stat.at}%` }}
                    />
                  </div>
                </div>
              )}
            </For>
          </div>
        </div>
      </div>
    </section>
  );
}
