import { EChartsBarChart } from "@solidui/charts/bar-chart";
import type {
  BarAnimationType,
  BarLayout,
  BarVariant,
  StackType,
} from "@solidui/charts/bar-chart";
import { Button } from "@solidui/ui/button";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { createSignal, For, Show } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { DEVICE_CONFIG, MONTHLY } from "./bar-chart.data";

const FILL_VARIANTS: BarVariant[] = [
  "default",
  "gradient",
  "duotone",
  "duotone-reverse",
  "hatched",
  "stripped",
  "blocks",
  "expandable",
];

const ANIMATION_TYPES: BarAnimationType[] = [
  "left-to-right",
  "right-to-left",
  "center-out",
  "edges-in",
];

export default function BarChartExamples() {
  const [layout, setLayout] = createSignal<BarLayout>("vertical");
  const [stacking, setStacking] = createSignal<StackType>("stacked");
  const [run, setRun] = createSignal(1);
  const [loading, setLoading] = createSignal(true);

  const pickLayout = (value: string | undefined) => {
    if (value === "vertical" || value === "horizontal") setLayout(value);
  };

  const pickStacking = (value: string | undefined) => {
    if (value === "default" || value === "stacked" || value === "percent") {
      setStacking(value);
    }
  };

  return (
    <>
      <Example
        title="Basic"
        note="Two bar series with a grid, both axes and a tooltip, where clicking a bar or its legend entry selects that series."
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.YAxis />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Legend isClickable />
          <EChartsBarChart.Bar dataKey="desktop" isClickable />
          <EChartsBarChart.Bar dataKey="mobile" isClickable />
        </EChartsBarChart>
      </Example>

      <Example
        title="Fill variants"
        note="The variant prop on a bar picks its fill; hatched and blocks need the canvas renderer, and expandable bars stay thin until you point at them."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={FILL_VARIANTS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsBarChart
                  data={MONTHLY}
                  config={DEVICE_CONFIG}
                  xDataKey="month"
                  renderer={DOCS_RENDERER}
                  class="h-36 w-full"
                >
                  <EChartsBarChart.Bar dataKey="desktop" variant={variant} />
                </EChartsBarChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Layout"
        note="The horizontal layout turns the bars on their side, and the y axis part then describes the categories instead of the x axis part."
        actions={
          <ToggleGroup
            variant="outline"
            size="sm"
            aria-label="Layout"
            value={[layout()]}
            onValueChange={(e) => pickLayout(e.value[0])}
          >
            <ToggleGroupItem value="vertical">vertical</ToggleGroupItem>
            <ToggleGroupItem value="horizontal">horizontal</ToggleGroupItem>
          </ToggleGroup>
        }
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          layout={layout()}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis
            tickFormatter={layout() === "vertical" ? (v) => v.slice(0, 3) : undefined}
          />
          <EChartsBarChart.YAxis
            tickFormatter={layout() === "horizontal" ? (v) => v.slice(0, 3) : undefined}
          />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Bar dataKey="desktop" />
        </EChartsBarChart>
      </Example>

      <Example
        title="Stacking"
        note="The stack type decides how several series share a column: side by side, stacked, or stacked and scaled to 100%."
        actions={
          <ToggleGroup
            variant="outline"
            size="sm"
            aria-label="Stack type"
            value={[stacking()]}
            onValueChange={(e) => pickStacking(e.value[0])}
          >
            <ToggleGroupItem value="default">default</ToggleGroupItem>
            <ToggleGroupItem value="stacked">stacked</ToggleGroupItem>
            <ToggleGroupItem value="percent">percent</ToggleGroupItem>
          </ToggleGroup>
        }
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          stackType={stacking()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.YAxis />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Legend />
          <EChartsBarChart.Bar dataKey="desktop" />
          <EChartsBarChart.Bar dataKey="mobile" />
          <EChartsBarChart.Bar dataKey="tablet" />
        </EChartsBarChart>
      </Example>

      <Example title="Glow" note="The glowing prop puts a soft glow around each bar.">
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Bar dataKey="desktop" glowing />
        </EChartsBarChart>
      </Example>

      <Example
        title="Buffer bar"
        note="The buffer bar prop draws the last bar hatched and outlined, for a forecast or a period that has not finished."
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Bar dataKey="desktop" bufferBar />
        </EChartsBarChart>
      </Example>

      <Example
        title="Max value highlight"
        note="With max value highlight on, only the tallest column keeps its colour and the rest are muted."
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          enableMaxValueHighlight
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Bar dataKey="desktop" />
        </EChartsBarChart>
      </Example>

      <Example
        title="Grow-in order"
        note="The animation type sets the order in which the bars grow in when the chart first appears."
        actions={
          <Button variant="outline" size="sm" onClick={() => setRun(run() + 1)}>
            Replay
          </Button>
        }
      >
        <Show when={run()} keyed>
          <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <For each={ANIMATION_TYPES}>
              {(animationType) => (
                <div>
                  <p class="font-mono text-xs text-muted-foreground">{animationType}</p>
                  <EChartsBarChart
                    data={MONTHLY}
                    config={DEVICE_CONFIG}
                    xDataKey="month"
                    animationType={animationType}
                    renderer={DOCS_RENDERER}
                    class="h-36 w-full"
                  >
                    <EChartsBarChart.Bar dataKey="desktop" />
                  </EChartsBarChart>
                </div>
              )}
            </For>
          </div>
        </Show>
      </Example>

      <Example
        title="Hover highlight"
        note="With hover highlight on a bar series, pointing at one bar dims the rest."
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Bar dataKey="desktop" enableHoverHighlight />
        </EChartsBarChart>
      </Example>

      <Example
        title="Brush"
        note="Adding the brush part puts a strip under the chart that you drag to zoom in on a range."
      >
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Brush formatLabel={(v) => v.slice(0, 3)} />
          <EChartsBarChart.Bar dataKey="desktop" />
        </EChartsBarChart>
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
        <EChartsBarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          isLoading={loading()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsBarChart.Grid />
          <EChartsBarChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsBarChart.YAxis />
          <EChartsBarChart.Tooltip />
          <EChartsBarChart.Legend />
          <EChartsBarChart.Bar dataKey="desktop" />
          <EChartsBarChart.Bar dataKey="mobile" />
        </EChartsBarChart>
      </Example>
    </>
  );
}
