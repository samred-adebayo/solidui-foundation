import { EChartsRadarChart } from "@solidui/charts/radar-chart";
import type { GridType } from "@solidui/charts/radar-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { DEVICE_CONFIG, MONTHLY } from "./radar-chart.data";

const GRID_TYPES: GridType[] = ["polygon", "circle"];

const FILL_OPACITIES = [0.15, 0.3, 0.5, 0.8];

export default function RadarChartExamples() {
  const [gridType, setGridType] = createSignal<GridType>("polygon");
  const [loading, setLoading] = createSignal(false);

  return (
    <>
      <Example
        title="Basic"
        note="One shape per series over a polar grid, with the months around the edge, a dot at each point, a tooltip and a legend."
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Legend />
          <EChartsRadarChart.Radar dataKey="desktop">
            <EChartsRadarChart.Dot variant="default" />
          </EChartsRadarChart.Radar>
          <EChartsRadarChart.Radar dataKey="mobile">
            <EChartsRadarChart.Dot variant="default" />
          </EChartsRadarChart.Radar>
        </EChartsRadarChart>
      </Example>

      <Example
        title="Grid shape"
        note="The grid type draws the rings of the polar grid as straight-sided polygons or as circles."
        actions={
          <ToggleGroup
            size="sm"
            variant="outline"
            aria-label="Grid type"
            value={[gridType()]}
            // Pressing the current type again would leave none chosen.
            onValueChange={(e) => {
              const next = GRID_TYPES.find((type) => type === e.value[0]);
              if (next) setGridType(next);
            }}
          >
            <For each={GRID_TYPES}>
              {(type) => <ToggleGroupItem value={type}>{type}</ToggleGroupItem>}
            </For>
          </ToggleGroup>
        }
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid gridType={gridType()} />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Radar dataKey="desktop" />
        </EChartsRadarChart>
      </Example>

      <Example
        title="Radial scale"
        note="Adding the polar radius axis prints the value each ring stands for."
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid gridType="circle" />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.PolarRadiusAxis />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Legend />
          <EChartsRadarChart.Radar dataKey="desktop" fillOpacity={0.2} />
          <EChartsRadarChart.Radar dataKey="mobile" fillOpacity={0.2} />
        </EChartsRadarChart>
      </Example>

      <Example
        title="Lines only"
        note="The lines variant drops the fill and keeps the outline, which helps when shapes overlap."
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Legend />
          <EChartsRadarChart.Radar dataKey="desktop" variant="lines">
            <EChartsRadarChart.Dot variant="border" />
          </EChartsRadarChart.Radar>
          <EChartsRadarChart.Radar dataKey="mobile" variant="lines">
            <EChartsRadarChart.Dot variant="border" />
          </EChartsRadarChart.Radar>
        </EChartsRadarChart>
      </Example>

      <Example
        title="Fill opacity"
        note="The fill opacity sets how strongly a filled shape is tinted."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={FILL_OPACITIES}>
            {(fillOpacity) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{fillOpacity}</p>
                <EChartsRadarChart
                  data={MONTHLY}
                  config={DEVICE_CONFIG}
                  renderer={DOCS_RENDERER}
                  class="h-44 w-full"
                >
                  <EChartsRadarChart.PolarGrid />
                  <EChartsRadarChart.Radar dataKey="desktop" fillOpacity={fillOpacity} />
                </EChartsRadarChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Active dots"
        note="An active dot restyles the points of a shape while it is hovered; it changes their style, not their size."
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Radar dataKey="desktop">
            <EChartsRadarChart.Dot variant="colored-border" />
            <EChartsRadarChart.ActiveDot variant="default" />
          </EChartsRadarChart.Radar>
        </EChartsRadarChart>
      </Example>

      <Example
        title="Click to select"
        note="When the radars and the legend are clickable, a click on a shape or its legend entry keeps that series and dims the rest, and a second click clears it."
      >
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
        >
          <EChartsRadarChart.PolarGrid />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Legend isClickable />
          <EChartsRadarChart.Radar dataKey="desktop" isClickable />
          <EChartsRadarChart.Radar dataKey="mobile" isClickable />
        </EChartsRadarChart>
      </Example>

      <Example
        title="Loading"
        note="The loading flag swaps the chart for a shimmering placeholder shape and hides the legend until it is cleared."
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
        <EChartsRadarChart
          data={MONTHLY}
          config={DEVICE_CONFIG}
          renderer={DOCS_RENDERER}
          class="h-72 w-full"
          isLoading={loading()}
        >
          <EChartsRadarChart.PolarGrid />
          <EChartsRadarChart.PolarAngleAxis dataKey="month" />
          <EChartsRadarChart.Tooltip />
          <EChartsRadarChart.Legend />
          <EChartsRadarChart.Radar dataKey="desktop" />
          <EChartsRadarChart.Radar dataKey="mobile" />
        </EChartsRadarChart>
      </Example>
    </>
  );
}
