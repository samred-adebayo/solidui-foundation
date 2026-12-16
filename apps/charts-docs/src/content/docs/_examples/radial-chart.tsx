import { EChartsRadialChart } from "@solidui/charts/radial-chart";
import type { BackgroundVariant } from "@solidui/charts/radial-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { BROWSER_CONFIG, BROWSERS, SCORE, SCORE_CONFIG } from "./radial-chart.data";

const BACKGROUNDS: BackgroundVariant[] = ["dots", "grid", "cross-hatch", "bubbles"];

export default function RadialChartExamples() {
  const [loading, setLoading] = createSignal(false);

  return (
    <>
      <Example
        title="Basic"
        note="One ring per row with a tooltip and a legend; show background draws the faint track behind each ring."
      >
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.Legend />
          <EChartsRadialChart.RadialBar dataKey="visitors" showBackground />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Semi arc"
        note="The semi variant bends the rings over a half circle instead of a full one."
      >
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          variant="semi"
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.RadialBar dataKey="visitors" showBackground />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Gauge"
        note="A max fixes what a full sweep stands for, so a single value reads against a known total instead of filling the arc."
      >
        <EChartsRadialChart
          data={SCORE}
          config={SCORE_CONFIG}
          nameKey="metric"
          renderer={DOCS_RENDERER}
          variant="semi"
          max={100}
          innerRadius="60%"
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.RadialBar dataKey="value" barSize={28} showBackground />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Thick rings"
        note="The bar size and corner radius shape each ring, and a smaller inner radius makes room for thicker ones."
      >
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          innerRadius="20%"
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.Legend />
          <EChartsRadialChart.RadialBar
            dataKey="visitors"
            barSize={20}
            cornerRadius={10}
          />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Square caps"
        note="A corner radius of zero ends each ring with a flat edge instead of a rounded cap."
      >
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.RadialBar
            dataKey="visitors"
            cornerRadius={0}
            showBackground
          />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Background patterns"
        note="The background variant draws a faded pattern behind the rings; it takes the same names as the pie chart's background."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={BACKGROUNDS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsRadialChart
                  data={BROWSERS}
                  config={BROWSER_CONFIG}
                  nameKey="browser"
                  renderer={DOCS_RENDERER}
                  backgroundVariant={variant}
                  class="h-44 w-full"
                >
                  <EChartsRadialChart.RadialBar dataKey="visitors" showBackground />
                </EChartsRadialChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Click to select"
        note="When the bars and the legend are clickable, a click on a ring or its legend entry keeps that ring and dims the rest, and a second click clears it."
      >
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.Legend isClickable />
          <EChartsRadialChart.RadialBar dataKey="visitors" showBackground isClickable />
        </EChartsRadialChart>
      </Example>

      <Example
        title="Loading"
        note="The loading flag swaps the data for shimmering placeholder rings and hides the legend until it is cleared."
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
        <EChartsRadialChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
          isLoading={loading()}
        >
          <EChartsRadialChart.Tooltip />
          <EChartsRadialChart.Legend />
          <EChartsRadialChart.RadialBar dataKey="visitors" showBackground />
        </EChartsRadialChart>
      </Example>
    </>
  );
}
