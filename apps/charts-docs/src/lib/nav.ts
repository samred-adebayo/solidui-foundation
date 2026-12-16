/**
 * The site's own link tables, as data.
 *
 * Kept apart from the components that render them because
 * `scripts/build-seo.mts` reads the same list to check the build, and that
 * script is plain node: importing a .tsx would drag JSX and solid-js into a
 * post-build step.
 */
export type ChartLink = {
  /** The registry item and the docs page: `line-chart`. */
  name: string;
  label: string;
  /** The chart's page. */
  to: string;
  /** One line on what the chart is for and what it can do. */
  blurb: string;
};

const chart = (name: string, label: string, blurb: string): ChartLink => ({
  name,
  label,
  to: `/docs/charts/${name}`,
  blurb,
});

/** Charts, in the order the docs list them. */
export const CHART_LINKS: ChartLink[] = [
  chart(
    "line-chart",
    "Line",
    "Trends over time. Solid, dashed or moving strokes, five dot styles, a glow, and a brush to zoom.",
  ),
  chart(
    "area-chart",
    "Area",
    "Volume over time. Seven fills including three patterns, stacked or as shares of 100%.",
  ),
  chart(
    "bar-chart",
    "Bar",
    "Comparing amounts. Eight fills, upright or sideways, grouped, stacked or as percentages.",
  ),
  chart(
    "composed-chart",
    "Composed",
    "Bars and lines on one pair of axes, for a total with a trend drawn over it.",
  ),
  chart(
    "pie-chart",
    "Pie",
    "Parts of a whole. Pies, donuts and half circles, with labels and eleven background patterns.",
  ),
  chart(
    "radial-chart",
    "Radial",
    "Progress toward a total. Rings, half arcs and gauges, each with an optional track.",
  ),
  chart(
    "radar-chart",
    "Radar",
    "Several scores for the same things, as filled shapes or outlines on a round or straight-edged grid.",
  ),
  chart(
    "sankey-chart",
    "Sankey",
    "Where a quantity goes, step by step, with links coloured by source, target or both.",
  ),
];

/** Each chart used to have a demo page at `/<name>`; it now forwards to the chart's page. */
export const MOVED_PAGES = CHART_LINKS.map((entry) => ({
  from: `/${entry.name}`,
  to: entry.to,
}));

/** The header's links. */
export const OTHER_LINKS = [
  { to: "/docs/introduction", label: "Docs" },
  { to: "/docs/charts/line-chart", label: "Chart types" },
];
