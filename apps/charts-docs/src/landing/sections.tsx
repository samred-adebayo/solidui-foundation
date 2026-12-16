/** The home page's sections under the hero. */
import { EChartsAreaChart } from "@solidui/charts/area-chart";
import type { AreaVariant } from "@solidui/charts/area-chart";
import { EChartsBarChart } from "@solidui/charts/bar-chart";
import type { BarVariant } from "@solidui/charts/bar-chart";
import { EChartsLineChart } from "@solidui/charts/line-chart";
import { EChartsPieChart } from "@solidui/charts/pie-chart";
import type { BackgroundVariant } from "@solidui/charts/pie-chart";
import { EChartsSankeyChart } from "@solidui/charts/sankey-chart";
import type { LinkVariant } from "@solidui/charts/sankey-chart";
import { CodeBlock } from "@solidui/site/code";
import { SECTIONS } from "@solidui/site/config";
import { InstallCommand } from "@solidui/site/install-command";
import { SectionHeading } from "@solidui/site/section-heading";
import { Button } from "@solidui/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@solidui/ui/toggle-group";
import { Link } from "@tanstack/solid-router";
import ArrowUpRight from "lucide-solid/icons/arrow-up-right";
import { For, type JSX, Match, Show, Switch, createSignal } from "solid-js";

import { REGISTRY_URL } from "~/components/docs/command-block";
import { cn } from "~/lib/utils";

import { JOURNEY, SHARE_CONFIG, SHARES, WEEK, WEEK_CONFIG } from "./data";

const linkClass = "text-sm font-medium underline underline-offset-4";

/** Cells that draw their own right and bottom edges; the clip hides the outermost. */
function Cells(props: { class?: string; children: JSX.Element }) {
  return (
    <div class="overflow-hidden border-t border-dashed border-border">
      <div class={cn("-mr-px -mb-px grid *:min-w-0", props.class)}>{props.children}</div>
    </div>
  );
}

const cellClass = "border-r border-b border-dashed border-border";

// ─── Looks ────────────────────────────────────────────────────────────────────

const AREA_FILLS: AreaVariant[] = [
  "gradient",
  "gradient-reverse",
  "solid",
  "dotted",
  "lines",
  "hatched",
  "none",
];

const BAR_FILLS: BarVariant[] = [
  "default",
  "hatched",
  "duotone",
  "duotone-reverse",
  "gradient",
  "stripped",
  "blocks",
  "expandable",
];

const PIE_GROUNDS: BackgroundVariant[] = [
  "dots",
  "grid",
  "cross-hatch",
  "diagonal-lines",
  "plus",
  "falling-triangles",
  "tiny-checkers",
  "wiggle-lines",
];

const SANKEY_LINKS: LinkVariant[] = ["gradient", "solid", "source", "target"];

/** The line looks are different props, so each carries the code that turns it on. */
const LINE_LOOKS = [
  "solid",
  "dashed",
  "animated-dashed",
  "glowing",
  "smooth",
  "step",
  "buffer",
  "dots",
] as const;

type LineLook = (typeof LINE_LOOKS)[number];

const LINE_CODE: Record<LineLook, string> = {
  solid: 'strokeVariant="solid"',
  dashed: 'strokeVariant="dashed"',
  "animated-dashed": 'strokeVariant="animated-dashed"',
  glowing: "glowing",
  smooth: 'curveType="smooth"',
  step: 'curveType="step"',
  buffer: "enableBufferLine",
  dots: '<Dot variant="border" />',
};

/**
 * What each look is, in a few words, for the line above its code. Written
 * from the charts as they draw on this page.
 */
const AREA_CAPTION: Record<AreaVariant, string> = {
  gradient: "Fades from the line down to nothing",
  "gradient-reverse": "Fades from the baseline up",
  solid: "One flat tint",
  dotted: "A field of dots",
  lines: "Fine diagonal lines",
  hatched: "Broad diagonal bands",
  none: "The line alone",
};

const BAR_CAPTION: Record<BarVariant, string> = {
  default: "Solid bars",
  hatched: "Diagonal hatching",
  duotone: "Dark half, then light",
  "duotone-reverse": "Light half, then dark",
  gradient: "Fades toward the baseline",
  stripped: "A tint under a solid cap",
  blocks: "Stacked blocks on a muted track",
  expandable: "Thin until you point at one",
};

const LINE_CAPTION: Record<LineLook, string> = {
  solid: "A plain stroke",
  dashed: "A dashed stroke",
  "animated-dashed": "Dashes that travel along the line",
  glowing: "A soft halo around the stroke",
  smooth: "Curved between points",
  step: "Holds each value until the next",
  buffer: "The last segment dashed, for an unfinished period",
  dots: "A marker on every point",
};

const PIE_CAPTION: Partial<Record<BackgroundVariant, string>> = {
  dots: "Dots",
  grid: "A grid",
  "cross-hatch": "Cross-hatching",
  "diagonal-lines": "Diagonal lines",
  plus: "Plus signs",
  "falling-triangles": "Falling triangles",
  "tiny-checkers": "Tiny checkers",
  "wiggle-lines": "Wiggling lines",
};

const SANKEY_CAPTION: Record<LinkVariant, string> = {
  gradient: "Blends from the source's colour to the target's",
  solid: "Every band one neutral grey",
  source: "Each band takes its source's colour",
  target: "Each band takes its target's colour",
};

const SETS = [
  { id: "area", label: "Area", page: "charts/area-chart", count: AREA_FILLS.length },
  { id: "bar", label: "Bar", page: "charts/bar-chart", count: BAR_FILLS.length },
  { id: "line", label: "Line", page: "charts/line-chart", count: LINE_LOOKS.length },
  { id: "pie", label: "Pie", page: "charts/pie-chart", count: PIE_GROUNDS.length },
  {
    id: "sankey",
    label: "Sankey",
    page: "charts/sankey-chart",
    count: SANKEY_LINKS.length,
  },
] as const;

type SetId = (typeof SETS)[number]["id"];

/** One look: the chart, and under it what it is and the code that produces it. */
function Look(props: {
  caption?: string;
  code: string;
  tall?: boolean;
  children: JSX.Element;
}) {
  return (
    <figure class={cn("flex flex-col", cellClass)}>
      <div class={cn("px-3 pt-4", props.tall ? "h-56" : "h-36")}>{props.children}</div>
      <figcaption class="px-4 pt-2 pb-4">
        <Show when={props.caption}>
          <span class="block text-sm text-pretty">{props.caption}</span>
        </Show>
        <code class="mt-0.5 block font-mono text-xs break-words text-muted-foreground">
          {props.code}
        </code>
      </figcaption>
    </figure>
  );
}

function LineLookChart(props: { look: LineLook }) {
  const stroke = () =>
    props.look === "dashed" || props.look === "animated-dashed" ? props.look : "solid";
  const curve = () =>
    props.look === "smooth" || props.look === "glowing"
      ? "smooth"
      : props.look === "step"
        ? "step"
        : "linear";
  return (
    <EChartsLineChart
      data={WEEK}
      config={WEEK_CONFIG}
      xDataKey="day"
      class="h-full w-full"
    >
      <EChartsLineChart.Line
        dataKey="visits"
        strokeVariant={stroke()}
        curveType={curve()}
        glowing={props.look === "glowing"}
        enableBufferLine={props.look === "buffer"}
      >
        <Show when={props.look === "dots"}>
          <EChartsLineChart.Dot variant="border" />
        </Show>
      </EChartsLineChart.Line>
    </EChartsLineChart>
  );
}

/**
 * The range: the same few rows drawn every way a chart can draw them. Only the
 * chosen set is mounted, so the page runs eight small charts here, not forty.
 */
export function Looks() {
  const [set, setSet] = createSignal<SetId>("area");
  const current = () => SETS.find((entry) => entry.id === set()) ?? SETS[0];

  return (
    <>
      <SectionHeading
        title="One prop changes the look"
        lede="Fills, strokes and patterns are named options on the part they belong to. These are the same rows each time, with only that option changed."
      >
        <div class="max-w-full overflow-x-auto">
          <ToggleGroup
            aria-label="Chart"
            value={[set()]}
            // Pressing the current set again would leave none chosen.
            onValueChange={(e) => setSet((e.value[0] as SetId | undefined) ?? set())}
          >
            <For each={SETS}>
              {(entry) => (
                <ToggleGroupItem value={entry.id}>{entry.label}</ToggleGroupItem>
              )}
            </For>
          </ToggleGroup>
        </div>
      </SectionHeading>

      <Cells class="grid-cols-2 lg:grid-cols-4">
        <Switch>
          <Match when={set() === "area"}>
            <For each={AREA_FILLS}>
              {(variant) => (
                <Look
                  caption={AREA_CAPTION[variant]}
                  code={`<Area variant="${variant}" />`}
                >
                  <EChartsAreaChart
                    data={WEEK}
                    config={WEEK_CONFIG}
                    xDataKey="day"
                    class="h-full w-full"
                  >
                    <EChartsAreaChart.Area dataKey="visits" variant={variant} />
                  </EChartsAreaChart>
                </Look>
              )}
            </For>
          </Match>
          <Match when={set() === "bar"}>
            <For each={BAR_FILLS}>
              {(variant) => (
                <Look
                  caption={BAR_CAPTION[variant]}
                  code={`<Bar variant="${variant}" />`}
                >
                  <EChartsBarChart
                    data={WEEK}
                    config={WEEK_CONFIG}
                    xDataKey="day"
                    class="h-full w-full"
                  >
                    <EChartsBarChart.Bar dataKey="visits" variant={variant} />
                  </EChartsBarChart>
                </Look>
              )}
            </For>
          </Match>
          <Match when={set() === "line"}>
            <For each={LINE_LOOKS}>
              {(look) => (
                <Look caption={LINE_CAPTION[look]} code={LINE_CODE[look]}>
                  <LineLookChart look={look} />
                </Look>
              )}
            </For>
          </Match>
          <Match when={set() === "pie"}>
            <For each={PIE_GROUNDS}>
              {(variant) => (
                <Look
                  caption={PIE_CAPTION[variant]}
                  code={`<Background variant="${variant}" />`}
                  tall
                >
                  <EChartsPieChart
                    data={SHARES}
                    config={SHARE_CONFIG}
                    nameKey="part"
                    dataKey="share"
                    class="h-full w-full"
                  >
                    <EChartsPieChart.Background variant={variant} />
                    <EChartsPieChart.Pie
                      innerRadius="50%"
                      cornerRadius={4}
                      paddingAngle={3}
                    />
                  </EChartsPieChart>
                </Look>
              )}
            </For>
          </Match>
          <Match when={set() === "sankey"}>
            <For each={SANKEY_LINKS}>
              {(variant) => (
                <Look
                  caption={SANKEY_CAPTION[variant]}
                  code={`<Link variant="${variant}" />`}
                  tall
                >
                  <EChartsSankeyChart
                    data={JOURNEY}
                    config={SANKEY_LOOK_CONFIG}
                    class="h-full w-full"
                  >
                    <EChartsSankeyChart.Node />
                    <EChartsSankeyChart.Link variant={variant} />
                  </EChartsSankeyChart>
                </Look>
              )}
            </For>
          </Match>
        </Switch>
      </Cells>

      <p class="border-t border-dashed border-border px-4 py-4 text-sm text-muted-foreground sm:px-6">
        {current().count} of the {current().label.toLowerCase()} chart's looks.{" "}
        <Link
          to="/docs/$"
          params={{ _splat: current().page }}
          class="font-medium text-foreground underline underline-offset-4"
        >
          See every option with its code
        </Link>
      </p>
    </>
  );
}

/** The journey's stages in colours that follow the page's theme. */
const SANKEY_LOOK_CONFIG = Object.fromEntries(
  JOURNEY.nodes.map((node, index) => {
    const tones = Object.values(SHARE_CONFIG);
    return [node.name, { label: node.name, colors: tones[index % tones.length]!.colors }];
  }),
);

// ─── Compose ──────────────────────────────────────────────────────────────────

const PARTS = [
  { id: "grid", label: "Grid", code: "<EChartsLineChart.Grid />" },
  { id: "x", label: "X axis", code: '<EChartsLineChart.XAxis dataKey="day" />' },
  { id: "y", label: "Y axis", code: "<EChartsLineChart.YAxis />" },
  { id: "tooltip", label: "Tooltip", code: "<EChartsLineChart.Tooltip />" },
  { id: "legend", label: "Legend", code: "<EChartsLineChart.Legend />" },
  { id: "dots", label: "Dots", code: "" },
  { id: "brush", label: "Brush", code: "<EChartsLineChart.Brush />" },
] as const;

type PartId = (typeof PARTS)[number]["id"];

function composedCode(on: (id: PartId) => boolean): string {
  const line = (key: string) =>
    on("dots")
      ? [
          `  <EChartsLineChart.Line dataKey="${key}">`,
          '    <EChartsLineChart.Dot variant="border" />',
          "  </EChartsLineChart.Line>",
        ]
      : [`  <EChartsLineChart.Line dataKey="${key}" />`];
  return [
    '<EChartsLineChart data={week} config={config} xDataKey="day">',
    ...PARTS.filter((part) => part.code && on(part.id)).map((part) => `  ${part.code}`),
    ...line("visits"),
    ...line("sales"),
    "</EChartsLineChart>",
  ].join("\n");
}

/**
 * How a chart is put together: every feature is a child of the chart. Switch
 * parts on and off and both the chart and its code follow.
 */
export function Compose() {
  const [parts, setParts] = createSignal<string[]>(["grid", "x", "tooltip", "dots"]);
  const on = (id: PartId) => parts().includes(id);

  return (
    <>
      <SectionHeading
        title="Each feature is a part you add"
        lede="A chart starts as its series and nothing else. The grid, the axes, the tooltip, the legend and the brush are children: leave one out and it is not drawn."
      />
      <div class="overflow-x-auto border-t border-dashed border-border px-4 py-3 sm:px-6">
        <ToggleGroup
          multiple
          size="sm"
          aria-label="Parts"
          value={parts()}
          onValueChange={(e) => setParts(e.value)}
        >
          <For each={PARTS}>
            {(part) => <ToggleGroupItem value={part.id}>{part.label}</ToggleGroupItem>}
          </For>
        </ToggleGroup>
      </div>
      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-2">
        <CodeBlock
          flush
          live
          code={composedCode(on)}
          class="border-b border-dashed border-border lg:border-r lg:border-b-0"
        />
        <div class="h-80 p-3 sm:p-4">
          <EChartsLineChart
            data={WEEK}
            config={WEEK_CONFIG}
            xDataKey="day"
            class="h-full w-full"
          >
            <Show when={on("grid")}>
              <EChartsLineChart.Grid />
            </Show>
            <Show when={on("x")}>
              <EChartsLineChart.XAxis dataKey="day" />
            </Show>
            <Show when={on("y")}>
              <EChartsLineChart.YAxis />
            </Show>
            <Show when={on("tooltip")}>
              <EChartsLineChart.Tooltip />
            </Show>
            <Show when={on("legend")}>
              <EChartsLineChart.Legend />
            </Show>
            <Show when={on("brush")}>
              <EChartsLineChart.Brush />
            </Show>
            <EChartsLineChart.Line dataKey="visits">
              <Show when={on("dots")}>
                <EChartsLineChart.Dot variant="border" />
              </Show>
            </EChartsLineChart.Line>
            <EChartsLineChart.Line dataKey="sales">
              <Show when={on("dots")}>
                <EChartsLineChart.Dot variant="border" />
              </Show>
            </EChartsLineChart.Line>
          </EChartsLineChart>
        </div>
      </div>
    </>
  );
}

// ─── Install ──────────────────────────────────────────────────────────────────

function Step(props: { number: number; title: string; children: JSX.Element }) {
  return (
    <li class={cn("flex flex-col gap-3 p-4 sm:p-6", cellClass)}>
      <span class="font-mono text-sm text-muted-foreground tabular-nums">
        {props.number}
      </span>
      <h3 class="text-xl font-semibold tracking-[-0.02em]">{props.title}</h3>
      {props.children}
    </li>
  );
}

const stepText = "text-pretty text-muted-foreground";

/** The three things to do, in the order you do them. */
export function Install() {
  return (
    <>
      <SectionHeading
        title="Three steps to a chart in your app"
        lede="The files land in your project and are yours to change. Nothing is imported from a charts package afterwards."
      >
        <Link to="/docs/$" params={{ _splat: "installation" }} class={linkClass}>
          Read the full guide
        </Link>
      </SectionHeading>
      <div class="overflow-hidden border-t border-dashed border-border">
        <ol class="-mr-px -mb-px grid *:min-w-0 lg:grid-cols-3">
          <Step number={1} title="Add ECharts">
            <p class={stepText}>
              The one runtime dependency. The charts use Solid for everything else.
            </p>
            <CodeBlock code="pnpm add echarts" class="mt-auto" />
          </Step>
          <Step number={2} title="Tell the CLI where files go">
            <p class={stepText}>
              Write a <code class="font-mono text-sm">components.json</code> by hand; the
              guide has one to copy. Do not run{" "}
              <code class="font-mono text-sm">shadcn init</code>, which is for React.
            </p>
            <Link
              to="/docs/$"
              params={{ _splat: "installation" }}
              hash="steps"
              class={cn(linkClass, "mt-auto")}
            >
              Copy the components.json
            </Link>
          </Step>
          <Step number={3} title="Add a chart">
            <p class={stepText}>
              Each chart is its own item, and brings the shared helpers it needs.
            </p>
            <InstallCommand url={`${REGISTRY_URL}/line-chart.json`} class="mt-auto" />
          </Step>
        </ol>
      </div>
    </>
  );
}

// ─── Credit and the other two sites ───────────────────────────────────────────

function Sister(props: { href: string; title: string; body: string; class?: string }) {
  return (
    <a
      href={props.href}
      class={cn(
        "group flex flex-col gap-3 border-dashed border-border p-4 transition-colors hover:bg-muted/50 sm:p-6",
        props.class,
      )}
    >
      <div class="flex items-center justify-between">
        <h3 class="text-2xl font-semibold tracking-[-0.02em]">{props.title}</h3>
        <ArrowUpRight class="size-5 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>
      <p class="max-w-md text-pretty text-muted-foreground">{props.body}</p>
    </a>
  );
}

/** Where the designs come from, and the rest of the family. */
export function Credit() {
  return (
    <>
      <SectionHeading
        title="A SolidJS port of EvilCharts"
        lede="The chart designs, the variants and the way parts compose all come from EvilCharts by Gurbinder, used under the MIT licence. This set draws them with Apache ECharts in place of Recharts. If you write React, use the original."
      >
        <Button
          variant="outline"
          asChild={(p) => (
            <a href="https://evilcharts.com" target="_blank" rel="noreferrer" {...p()}>
              Visit EvilCharts
              <ArrowUpRight />
            </a>
          )}
        />
      </SectionHeading>
      <div class="grid border-t border-dashed border-border *:min-w-0 lg:grid-cols-2">
        <Sister
          href={SECTIONS.components.url}
          title="Components"
          body={`${SECTIONS.components.summary} The buttons, tabs and badges around these charts come from there.`}
          class="border-b lg:border-r lg:border-b-0"
        />
        <Sister
          href={SECTIONS.blocks.url}
          title="Blocks"
          body={`${SECTIONS.blocks.summary} Several of them have one of these charts inside.`}
        />
      </div>
    </>
  );
}
