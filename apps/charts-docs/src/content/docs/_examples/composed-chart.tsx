import { EChartsComposedChart } from "@solidui/charts/composed-chart";
import type { BarVariant } from "@solidui/charts/composed-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { MONTHLY_REVENUE, REVENUE_CONFIG } from "./composed-chart.data";

const BAR_VARIANTS: BarVariant[] = [
  "default",
  "gradient",
  "duotone",
  "duotone-reverse",
  "hatched",
  "stripped",
];

export default function ComposedChartExamples() {
  const [loading, setLoading] = createSignal(true);

  return (
    <>
      <Example
        title="Basic"
        note="A bar series and a line on the same axes, with the line always drawn over the bars and both selectable by a click on them or on the legend."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.YAxis />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Legend isClickable />
          <EChartsComposedChart.Bar dataKey="revenue" isClickable />
          <EChartsComposedChart.Line dataKey="target" isClickable curveType="smooth">
            <EChartsComposedChart.Dot variant="border" />
            <EChartsComposedChart.ActiveDot variant="colored-border" />
          </EChartsComposedChart.Line>
        </EChartsComposedChart>
      </Example>

      <Example
        title="Multiple bars and lines"
        note="Several bar series sit side by side in each column, each with its own fill, and the lines run over them."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Legend />
          <EChartsComposedChart.Bar dataKey="revenue" variant="gradient" />
          <EChartsComposedChart.Bar dataKey="forecast" variant="hatched" />
          <EChartsComposedChart.Line dataKey="target" curveType="smooth" />
        </EChartsComposedChart>
      </Example>

      <Example
        title="Bar variants"
        note="The variant prop on a bar picks its fill from six of the bar chart's eight; hatched needs the canvas renderer."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={BAR_VARIANTS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsComposedChart
                  data={MONTHLY_REVENUE}
                  config={REVENUE_CONFIG}
                  xDataKey="month"
                  renderer={DOCS_RENDERER}
                  class="h-36 w-full"
                >
                  <EChartsComposedChart.Bar dataKey="revenue" variant={variant} />
                  <EChartsComposedChart.Line dataKey="target" />
                </EChartsComposedChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Glow"
        note="The glow prop puts a soft glow around a bar series or a line."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Bar dataKey="revenue" glow />
          <EChartsComposedChart.Line dataKey="target" glow curveType="smooth" />
        </EChartsComposedChart>
      </Example>

      <Example
        title="Animated dashed line"
        note="Setting a line's stroke variant to animated dashed keeps its dashes moving along the line."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Bar dataKey="revenue" variant="duotone" />
          <EChartsComposedChart.Line dataKey="target" strokeVariant="animated-dashed" />
        </EChartsComposedChart>
      </Example>

      <Example
        title="Hover highlight"
        note="With hover highlight on a bar series, pointing at one of its bars dims the others in that series and leaves the lines alone."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Bar dataKey="revenue" enableHoverHighlight />
          <EChartsComposedChart.Line dataKey="target" />
        </EChartsComposedChart>
      </Example>

      <Example
        title="Brush"
        note="Adding the brush part puts a strip under the chart that you drag to zoom in on a range."
      >
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Brush formatLabel={(v) => v.slice(0, 3)} />
          <EChartsComposedChart.Bar dataKey="revenue" />
          <EChartsComposedChart.Line dataKey="target" />
        </EChartsComposedChart>
      </Example>

      <Example
        title="Loading"
        note="The loading prop shows an animated skeleton in place of the chart until the data arrives."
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
        <EChartsComposedChart
          data={MONTHLY_REVENUE}
          config={REVENUE_CONFIG}
          xDataKey="month"
          isLoading={loading()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsComposedChart.Grid />
          <EChartsComposedChart.XAxis
            dataKey="month"
            tickFormatter={(v) => v.slice(0, 3)}
          />
          <EChartsComposedChart.YAxis />
          <EChartsComposedChart.Tooltip />
          <EChartsComposedChart.Legend />
          <EChartsComposedChart.Bar dataKey="revenue" />
          <EChartsComposedChart.Line dataKey="target" curveType="smooth" />
        </EChartsComposedChart>
      </Example>
    </>
  );
}
