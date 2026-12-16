/**
 * The top of the home page: the claim, then all eight charts at once as one
 * dashboard, then the command that installs whichever one you pick.
 */
import { InstallCommand } from "@solidui/site/install-command";
import { Badge, BadgeDot } from "@solidui/ui/badge";
import { Button } from "@solidui/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { Link } from "@tanstack/solid-router";
import { For, createSignal } from "solid-js";

import { REGISTRY_URL } from "~/components/docs/command-block";
import { CHART_LINKS } from "~/lib/nav";

import { Dashboard } from "./dashboard";

export function Hero() {
  const [name, setName] = createSignal(CHART_LINKS[0]!.name);
  const chart = () =>
    CHART_LINKS.find((entry) => entry.name === name()) ?? CHART_LINKS[0]!;

  return (
    <>
      <div class="grid *:min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <h1 class="px-4 pt-14 pb-8 text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance sm:px-6 sm:text-6xl lg:pt-16 lg:pb-12">
          Charts with the design already done.
          <span class="mt-1 block font-serif text-[1.18em] leading-[0.95] font-normal tracking-[-0.02em] text-brand italic">
            Compose the parts, keep the source.
          </span>
        </h1>
        <div class="px-4 pb-10 sm:px-6 lg:pb-12">
          <p class="max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
            {CHART_LINKS.length} chart types for SolidJS on Apache ECharts, with pattern
            fills, glowing lines and gradient strokes built in. One command copies a
            chart's source into your app, so there is no package to keep in step.
          </p>
          <div class="mt-6 flex flex-wrap items-center gap-2">
            <Button
              size="lg"
              asChild={(p) => (
                <Link to="/docs/$" params={{ _splat: "installation" }} {...p()}>
                  Get started
                </Link>
              )}
            />
            <Button
              variant="outline"
              size="lg"
              asChild={(p) => (
                <Link to="/docs/$" params={{ _splat: "charts/line-chart" }} {...p()}>
                  Browse the charts
                </Link>
              )}
            />
          </div>
          <p class="mt-5 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="outline">
              <BadgeDot class="bg-warning" />
              Pre-1.0
            </Badge>
            All eight charts work today. The API can still change.
          </p>
        </div>
      </div>

      <div class="border-t border-dashed border-border">
        <Dashboard />
      </div>

      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div class="px-4 py-6 sm:px-6">
          <p class="text-sm text-pretty text-muted-foreground">
            Every panel above is one of these, drawn live on a canvas. Pick one to get its
            install command.
          </p>
          <div class="-mx-4 mt-3 overflow-x-auto px-4 sm:-mx-6 sm:px-6">
            <ToggleGroup
              size="sm"
              aria-label="Chart"
              value={[name()]}
              // Pressing the current chart again would leave none chosen.
              onValueChange={(e) => setName(e.value[0] ?? name())}
            >
              <For each={CHART_LINKS}>
                {(entry) => (
                  <ToggleGroupItem value={entry.name}>{entry.label}</ToggleGroupItem>
                )}
              </For>
            </ToggleGroup>
          </div>
          <p class="mt-3 max-w-md text-sm text-pretty">{chart().blurb}</p>
        </div>
        <div class="border-t border-dashed border-border px-4 py-6 sm:px-6 lg:border-t-0 lg:border-l">
          <InstallCommand url={`${REGISTRY_URL}/${chart().name}.json`} />
          <Link
            to="/docs/$"
            params={{ _splat: `charts/${chart().name}` }}
            class="mt-3 inline-block text-sm font-medium underline underline-offset-4"
          >
            Open the {chart().label.toLowerCase()} chart's page
          </Link>
        </div>
      </div>
    </>
  );
}
