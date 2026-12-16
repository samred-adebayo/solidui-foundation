import { EChartsPieChart } from "@solidui/charts/pie-chart";
import type { BackgroundVariant } from "@solidui/charts/pie-chart";
import { Switch, SwitchLabel } from "@solidui/ui/switch";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { createSignal, For } from "solid-js";

import { Example } from "~/components/docs/example";

import { DOCS_RENDERER } from "../_demos/renderer";
import { BROWSER_CONFIG, BROWSERS } from "./pie-chart.data";

const BACKGROUNDS: BackgroundVariant[] = [
  "dots",
  "grid",
  "cross-hatch",
  "diagonal-lines",
  "plus",
  "falling-triangles",
  "4-pointed-star",
  "tiny-checkers",
  "overlapping-circles",
  "wiggle-lines",
  "bubbles",
];

export default function PieChartExamples() {
  const [selected, setSelected] = createSignal<string | null>(null);
  const [loading, setLoading] = createSignal(false);

  // The toggle group holds a list; no selection is an empty one.
  const pressed = () => {
    const name = selected();
    return name ? [name] : [];
  };

  return (
    <>
      <Example title="Basic" note="A pie with a tooltip and a legend.">
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend />
          <EChartsPieChart.Pie />
        </EChartsPieChart>
      </Example>

      <Example
        title="Donut with gaps"
        note="An inner radius above zero makes a donut, a corner radius rounds each sector, and a positive padding angle leaves an even gap between them."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend />
          <EChartsPieChart.Pie innerRadius="55%" cornerRadius={4} paddingAngle={3} />
        </EChartsPieChart>
      </Example>

      <Example
        title="Overlapping sectors"
        note="A negative padding angle makes the sectors overlap, each one outlined in the background colour."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Pie paddingAngle={-8} cornerRadius={6} />
        </EChartsPieChart>
      </Example>

      <Example
        title="Inside labels"
        note="A label placed inside the pie part writes each value on its sector."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Pie>
            <EChartsPieChart.Label position="inside" />
          </EChartsPieChart.Pie>
        </EChartsPieChart>
      </Example>

      <Example
        title="Outside labels"
        note="With the label position set to outside, each sector's name sits past the rim on a leader line, so a smaller outer radius leaves it room."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Pie outerRadius="65%">
            <EChartsPieChart.Label position="outside" />
          </EChartsPieChart.Pie>
        </EChartsPieChart>
      </Example>

      <Example
        title="Half pie"
        note="The start angle and end angle limit the pie to an arc, here the lower half of a donut."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend />
          <EChartsPieChart.Pie startAngle={180} endAngle={0} innerRadius="45%" />
        </EChartsPieChart>
      </Example>

      <Example
        title="Background patterns"
        note="The background part draws a faded pattern behind the pie, chosen by its variant."
      >
        <div class="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <For each={BACKGROUNDS}>
            {(variant) => (
              <div>
                <p class="font-mono text-xs text-muted-foreground">{variant}</p>
                <EChartsPieChart
                  data={BROWSERS}
                  config={BROWSER_CONFIG}
                  dataKey="visitors"
                  nameKey="browser"
                  renderer={DOCS_RENDERER}
                  class="h-44 w-full"
                >
                  <EChartsPieChart.Background variant={variant} />
                  <EChartsPieChart.Pie innerRadius="45%" outerRadius="75%" />
                </EChartsPieChart>
              </div>
            )}
          </For>
        </div>
      </Example>

      <Example
        title="Click to select"
        note="When the pie and the legend are clickable, a click on a sector or its legend entry pops that sector out and dims the rest, and a second click clears it."
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend isClickable />
          <EChartsPieChart.Pie isClickable />
        </EChartsPieChart>
      </Example>

      <Example
        title="Controlled selection"
        note="Pass the selected sector and listen for selection changes to keep the selection in your own state, so other controls can set it too."
        actions={
          <ToggleGroup
            size="sm"
            variant="outline"
            aria-label="Selected sector"
            value={pressed()}
            onValueChange={(e) => setSelected(e.value[0] ?? null)}
          >
            <ToggleGroupItem value="chrome">Chrome</ToggleGroupItem>
            <ToggleGroupItem value="safari">Safari</ToggleGroupItem>
            <ToggleGroupItem value="firefox">Firefox</ToggleGroupItem>
          </ToggleGroup>
        }
      >
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
          selectedSector={selected()}
          onSelectionChange={(selection) => setSelected(selection?.dataKey ?? null)}
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend isClickable />
          <EChartsPieChart.Pie isClickable innerRadius="50%" />
        </EChartsPieChart>
      </Example>

      <Example
        title="Loading"
        note="The loading flag swaps the data for a shimmering placeholder and hides the legend until it is cleared."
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
        <EChartsPieChart
          data={BROWSERS}
          config={BROWSER_CONFIG}
          dataKey="visitors"
          nameKey="browser"
          renderer={DOCS_RENDERER}
          class="h-64 w-full"
          isLoading={loading()}
        >
          <EChartsPieChart.Tooltip />
          <EChartsPieChart.Legend />
          <EChartsPieChart.Pie innerRadius="55%" />
        </EChartsPieChart>
      </Example>
    </>
  );
}
