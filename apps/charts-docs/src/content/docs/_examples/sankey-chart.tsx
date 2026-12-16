import { EChartsSankeyChart } from "@solidui/charts/sankey-chart";
import type { LinkVariant } from "@solidui/charts/sankey-chart";
import { Button } from "@solidui/ui/button";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { EARLY_CHURN, FUNNEL, FUNNEL_CONFIG } from "./sankey-chart.data";

const LINK_VARIANTS: LinkVariant[] = ["gradient", "solid", "source", "target"];

const ALIGNMENTS = ["justify", "left"] as const;

export default function SankeyChartExamples() {
  const [align, setAlign] = createSignal<"justify" | "left">("left");
  const [replay, setReplay] = createSignal(0);
  const [loading, setLoading] = createSignal(false);

  return (
    <>
      <Example
        title="Basic"
        note="Flows between named nodes, with each node's name and total beside it and a tooltip."
      >
        <EChartsSankeyChart
          data={FUNNEL}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-80 w-full"
        >
          <EChartsSankeyChart.Node radius={2}>
            <EChartsSankeyChart.NodeLabel position="outside" showValues />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>

      <Example
        title="Inside labels"
        note="With the node label position set to inside, each node becomes a card that holds its name and total, so the nodes need more width."
      >
        <EChartsSankeyChart
          data={FUNNEL}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          animation={false}
          nodeWidth={64}
          class="h-80 w-full"
        >
          <EChartsSankeyChart.Node radius={6}>
            <EChartsSankeyChart.NodeLabel position="inside" showValues />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>

      <Example
        title="Link variants"
        note="The link variant sets how a band is coloured: a blend of both ends, one neutral colour, or the colour of its source or its target."
      >
        <div class="grid gap-3 sm:grid-cols-2">
          <For each={LINK_VARIANTS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsSankeyChart
                  data={FUNNEL}
                  config={FUNNEL_CONFIG}
                  renderer={DOCS_RENDERER}
                  animation={false}
                  class="h-48 w-full"
                >
                  <EChartsSankeyChart.Node radius={2} />
                  <EChartsSankeyChart.Link variant={variant} />
                  <EChartsSankeyChart.Tooltip />
                </EChartsSankeyChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Straight bands"
        note="A link curvature of zero draws every band with straight edges."
      >
        <EChartsSankeyChart
          data={FUNNEL}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          animation={false}
          linkCurvature={0}
          nodeWidth={16}
          class="h-80 w-full"
        >
          <EChartsSankeyChart.Node radius={2}>
            <EChartsSankeyChart.NodeLabel position="outside" />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>

      <Example
        title="Column alignment"
        note="Align left puts a node that ends a flow early in the first column it can take; justify, the default, moves it to the last column."
        actions={
          <ToggleGroup
            size="sm"
            variant="outline"
            aria-label="Align"
            value={[align()]}
            // Pressing the current alignment again would leave none chosen.
            onValueChange={(e) => {
              const next = ALIGNMENTS.find((value) => value === e.value[0]);
              if (next) setAlign(next);
            }}
          >
            <For each={ALIGNMENTS}>
              {(value) => <ToggleGroupItem value={value}>{value}</ToggleGroupItem>}
            </For>
          </ToggleGroup>
        }
      >
        <EChartsSankeyChart
          data={EARLY_CHURN}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          animation={false}
          align={align()}
          class="h-80 w-full"
        >
          <EChartsSankeyChart.Node radius={2}>
            <EChartsSankeyChart.NodeLabel position="outside" />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>

      <Example
        title="Click to trace a flow"
        note="When the nodes are clickable, a click on one keeps it and the nodes it links to and dims the rest, and a second click clears it."
      >
        <EChartsSankeyChart
          data={FUNNEL}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          animation={false}
          class="h-80 w-full"
        >
          <EChartsSankeyChart.Node radius={2} isClickable>
            <EChartsSankeyChart.NodeLabel position="outside" showValues />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>

      <Example
        title="Intro animation"
        note="When the chart first appears its nodes open column by column and each band draws out of its source; setting animation to false skips it."
        actions={
          <Button variant="outline" size="sm" onClick={() => setReplay((n) => n + 1)}>
            Replay
          </Button>
        }
      >
        {/* The intro plays once per chart, so replaying it means mounting a new one. */}
        <For each={[replay()]}>
          {() => (
            <EChartsSankeyChart
              data={FUNNEL}
              config={FUNNEL_CONFIG}
              renderer={DOCS_RENDERER}
              class="h-80 w-full"
            >
              <EChartsSankeyChart.Node radius={2}>
                <EChartsSankeyChart.NodeLabel position="outside" showValues />
              </EChartsSankeyChart.Node>
              <EChartsSankeyChart.Tooltip />
            </EChartsSankeyChart>
          )}
        </For>
      </Example>

      <Example
        title="Loading"
        note="The loading flag swaps the data for a shimmering placeholder graph, and the chart draws in again once it is cleared."
        actions={
          <Switch
            size="sm"
            checked={loading()}
            onCheckedChange={(e) => setLoading(e.checked)}
          >
            <SwitchLabel>Loading</SwitchLabel>
          </Switch>
        }
      >
        <EChartsSankeyChart
          data={FUNNEL}
          config={FUNNEL_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-80 w-full"
          isLoading={loading()}
        >
          <EChartsSankeyChart.Node radius={2}>
            <EChartsSankeyChart.NodeLabel position="outside" showValues />
          </EChartsSankeyChart.Node>
          <EChartsSankeyChart.Tooltip />
        </EChartsSankeyChart>
      </Example>
    </>
  );
}
