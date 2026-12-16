import { EChartsAreaChart } from "@solidui/charts/area-chart";
import type { AreaVariant, StackType } from "@solidui/charts/area-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { DEVICE_CONFIG, GRADIENT_CONFIG, MONTHLY } from "./area-chart.data";

const FILL_VARIANTS: AreaVariant[] = [
  "gradient",
  "gradient-reverse",
  "solid",
  "dotted",
  "lines",
  "hatched",
  "none",
];

export default function AreaChartExamples() {
  const [stacking, setStacking] = createSignal<StackType>("stacked");
  const [selected, setSelected] = createSignal<string | null>(null);
  const [loading, setLoading] = createSignal(true);

  const pickStacking = (value: string | undefined) => {
    if (value === "default" || value === "stacked" || value === "expanded") {
      setStacking(value);
    }
  };

  const pickSelected = (value: string | undefined) => {
    if (value) setSelected(value === "none" ? null : value);
  };

  return (
    <>
      <Example
        title="Basic"
        note="Two areas with a grid, both axes, a tooltip and dots, where clicking an area or its legend entry selects that series."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.YAxis />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Legend isClickable />
          <EChartsAreaChart.Area dataKey="desktop" isClickable>
            <EChartsAreaChart.Dot variant="border" />
            <EChartsAreaChart.ActiveDot variant="colored-border" />
          </EChartsAreaChart.Area>
          <EChartsAreaChart.Area dataKey="mobile" isClickable>
            <EChartsAreaChart.Dot variant="border" />
            <EChartsAreaChart.ActiveDot variant="colored-border" />
          </EChartsAreaChart.Area>
        </EChartsAreaChart>
      </Example>

      <Example
        title="Stacking"
        note="The stack type decides how areas combine: overlapping, stacked on top of each other, or stacked and scaled to 100%."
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
            <ToggleGroupItem value="expanded">expanded</ToggleGroupItem>
          </ToggleGroup>
        }
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          stackType={stacking()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Legend />
          <EChartsAreaChart.Area dataKey="desktop" variant="solid" />
          <EChartsAreaChart.Area dataKey="mobile" variant="solid" />
          <EChartsAreaChart.Area dataKey="tablet" variant="solid" />
        </EChartsAreaChart>
      </Example>

      <Example
        title="Fill variants"
        note="The variant prop on an area picks its fill; dotted, lines and hatched need the canvas renderer."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={FILL_VARIANTS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsAreaChart
                  data={MONTHLY}
                  config={DEVICE_CONFIG}
                  xDataKey="month"
                  renderer={DOCS_RENDERER}
                  class="h-36 w-full"
                >
                  <EChartsAreaChart.Area dataKey="desktop" variant={variant} />
                </EChartsAreaChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Two-colour gradient"
        note="Give a series two colours in its config and the fill blends from one to the other across the chart while still fading downwards."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={GRADIENT_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Area dataKey="desktop">
            <EChartsAreaChart.Dot variant="default" />
          </EChartsAreaChart.Area>
        </EChartsAreaChart>
      </Example>

      <Example
        title="Buffer area"
        note="The buffer line prop draws an area's stroke solid and dashes its last segment, for a forecast or a period that has not finished."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Area dataKey="desktop" enableBufferLine>
            <EChartsAreaChart.Dot variant="border" />
          </EChartsAreaChart.Area>
        </EChartsAreaChart>
      </Example>

      <Example
        title="Hover highlight"
        note="With hover highlight on, pointing at one area dims the others."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          stackType="stacked"
          enableHoverHighlight
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Legend />
          <EChartsAreaChart.Area dataKey="desktop" variant="solid" />
          <EChartsAreaChart.Area dataKey="mobile" variant="solid" />
          <EChartsAreaChart.Area dataKey="tablet" variant="solid" />
        </EChartsAreaChart>
      </Example>

      <Example
        title="Hover reveal"
        note="With hover reveal on, each area is coloured up to the pointer and muted past it."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          enableHoverReveal
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Area dataKey="desktop" />
          <EChartsAreaChart.Area dataKey="mobile" />
        </EChartsAreaChart>
      </Example>

      <Example
        title="Controlled selection"
        note="Pass the selected data key to own the selection yourself: the chart shows the series you pass and reports clicks through the selection change callback."
        actions={
          <ToggleGroup
            variant="outline"
            size="sm"
            aria-label="Selected series"
            value={[selected() ?? "none"]}
            onValueChange={(e) => pickSelected(e.value[0])}
          >
            <ToggleGroupItem value="none">none</ToggleGroupItem>
            <ToggleGroupItem value="desktop">desktop</ToggleGroupItem>
            <ToggleGroupItem value="mobile">mobile</ToggleGroupItem>
          </ToggleGroup>
        }
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          selectedDataKey={selected()}
          onSelectionChange={setSelected}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Legend isClickable />
          <EChartsAreaChart.Area dataKey="desktop" isClickable />
          <EChartsAreaChart.Area dataKey="mobile" isClickable />
        </EChartsAreaChart>
      </Example>

      <Example
        title="Brush"
        note="Adding the brush part puts a strip under the chart that you drag to zoom in on a range."
      >
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          stackType="stacked"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Brush formatLabel={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.Area dataKey="desktop" variant="solid" />
          <EChartsAreaChart.Area dataKey="mobile" variant="solid" />
        </EChartsAreaChart>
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
        <EChartsAreaChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          xDataKey="month"
          isLoading={loading()}
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsAreaChart.Grid />
          <EChartsAreaChart.XAxis dataKey="month" tickFormatter={(v) => v.slice(0, 3)} />
          <EChartsAreaChart.YAxis />
          <EChartsAreaChart.Tooltip />
          <EChartsAreaChart.Legend />
          <EChartsAreaChart.Area dataKey="desktop" />
          <EChartsAreaChart.Area dataKey="mobile" />
        </EChartsAreaChart>
      </Example>
    </>
  );
}
