import { EChartsLineChart } from "@solidui/charts/line-chart";
import type { CurveType } from "@solidui/charts/line-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { DEVICE_CONFIG, GRADIENT_CONFIG, MONTHLY } from "./line-chart.data";

const CURVE_TYPES: CurveType[] = ["linear", "smooth", "step"];

export default function LineChartExamples() {
  const [loading, setLoading] = createSignal(true);

  return (
    <>
      <Example
        title="Basic"
        note="Two lines with a grid, both axes, a tooltip and dots, where clicking a line or its legend entry selects that series."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.YAxis />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Legend isClickable />
          <EChartsLineChart.Line dataKey="desktop" isClickable>
            <EChartsLineChart.Dot variant="border" />
            <EChartsLineChart.ActiveDot variant="colored-border" />
          </EChartsLineChart.Line>
          <EChartsLineChart.Line dataKey="mobile" isClickable>
            <EChartsLineChart.Dot variant="border" />
            <EChartsLineChart.ActiveDot variant="colored-border" />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </Example>

      <Example
        title="Curve types"
        note="The curve type, set on the root or on a single line, joins the points straight, smoothed or stepped."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={CURVE_TYPES}>
            {(curve) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{curve}</p>
                <EChartsLineChart
                  data={MONTHLY}
                  config={DEVICE_CONFIG}
                  xDataKey="month"
                  curveType={curve}
                  renderer={DOCS_RENDERER}
                  class="h-36 w-full"
                >
                  <EChartsLineChart.Line dataKey="desktop">
                    <EChartsLineChart.Dot variant="default" />
                  </EChartsLineChart.Line>
                </EChartsLineChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Gradient stroke"
        note="Give a series two colours in its config and the stroke and its dots blend from one to the other across the chart."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={GRADIENT_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="desktop">
            <EChartsLineChart.Dot variant="default" />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </Example>

      <Example
        title="Animated dashed stroke"
        note="Setting a line's stroke variant to animated dashed keeps its dashes moving along the line."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="desktop" strokeVariant="animated-dashed" />
        </EChartsLineChart>
      </Example>

      <Example title="Glow" note="The glowing prop puts a soft glow around a line.">
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="desktop" glowing curveType="smooth">
            <EChartsLineChart.Dot variant="default" />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </Example>

      <Example
        title="Buffer line"
        note="The buffer line prop dashes a line's last segment, for a forecast or a period that has not finished."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="desktop" enableBufferLine>
            <EChartsLineChart.Dot variant="border" />
          </EChartsLineChart.Line>
        </EChartsLineChart>
      </Example>

      <Example
        title="Hover highlight"
        note="With hover highlight on, pointing at one series dims the others."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          enableHoverHighlight
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Legend />
          <EChartsLineChart.Line dataKey="desktop" />
          <EChartsLineChart.Line dataKey="mobile" />
        </EChartsLineChart>
      </Example>

      <Example
        title="Hover reveal"
        note="With hover reveal on, each line is coloured up to the pointer and muted past it."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          enableHoverReveal
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Line dataKey="desktop" />
          <EChartsLineChart.Line dataKey="mobile" />
        </EChartsLineChart>
      </Example>

      <Example
        title="Brush"
        note="Adding the brush part puts a strip under the chart that you drag to zoom in on a range."
      >
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Brush formatLabel={(v) => v.slice(0, 3)} />
          <EChartsLineChart.Line dataKey="desktop" />
          <EChartsLineChart.Line dataKey="mobile" />
        </EChartsLineChart>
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
        <EChartsLineChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          isLoading={loading()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsLineChart.Grid />
          <EChartsLineChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsLineChart.YAxis />
          <EChartsLineChart.Tooltip />
          <EChartsLineChart.Legend />
          <EChartsLineChart.Line dataKey="desktop" />
          <EChartsLineChart.Line dataKey="mobile" />
        </EChartsLineChart>
      </Example>
    </>
  );
}
